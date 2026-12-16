// Owner-submitted storefront photos.
// Submissions are private until an administrator approves them (see owner.js
// admin_photo_* actions). Images are stored in the existing D1 database, so
// no new service, contract, or authentication is required.
const reply = (data, status = 200) => new Response(JSON.stringify(data), {status, headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export const initPhotos = async db => db.prepare(
  "CREATE TABLE IF NOT EXISTS photo_submissions (id TEXT PRIMARY KEY, venue_key TEXT NOT NULL, venue_name TEXT NOT NULL, contact TEXT NOT NULL DEFAULT '', mime TEXT NOT NULL, image BLOB NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, decided_at TEXT)"
).run();
const MAX_BYTES = 900000; // client resizes to <=1280px JPEG first; D1 row cap is 2MB
const excluded = /スナック|キャバクラ|ガールズバー|snack\s*bar|hostess\s*club/i;

export async function onRequestPost({request, env}) {
  try {
    const origin = request.headers.get('Origin');
    if (origin !== new URL(request.url).origin || !request.headers.get('Content-Type')?.includes('application/json')) return reply({error:'invalid_request'},403);
    if (Number(request.headers.get('Content-Length') || 0) > 1400000) return reply({error:'too_long'},413);
    const raw = await request.text();
    if (raw.length > 1400000) return reply({error:'too_long'},413);
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data) || data.website) return reply({error:'invalid_request'},400);
    const str = (key, max) => typeof data[key] === 'string' && data[key].trim().length <= max ? data[key].trim() : '';
    const venueKey = str('venueKey', 40), venueName = str('venueName', 120), contact = str('contact', 200);
    if (!/^c-[a-z0-9]+$/.test(venueKey) || !venueName || excluded.test(venueName)) return reply({error:'invalid_fields'},400);
    if (data.consent !== true) return reply({error:'consent_required'},400);
    if (typeof data.image !== 'string' || !data.image.startsWith('data:image/jpeg;base64,')) return reply({error:'invalid_image'},400);
    const b64 = data.image.slice('data:image/jpeg;base64,'.length);
    if (!/^[A-Za-z0-9+/=]+$/.test(b64)) return reply({error:'invalid_image'},400);
    let bytes;
    try { bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); } catch { return reply({error:'invalid_image'},400); }
    if (bytes.length < 10000 || bytes.length > MAX_BYTES) return reply({error:'invalid_image_size'},400);
    // JPEG magic bytes; the client re-encodes via canvas, which also strips EXIF.
    if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) return reply({error:'invalid_image'},400);
    await initPhotos(env.DB);
    const id = crypto.randomUUID();
    const saved = await env.DB.prepare(
      "INSERT INTO photo_submissions (id,venue_key,venue_name,contact,mime,image) SELECT ?,?,?,?,?,? " +
      "WHERE (SELECT COUNT(*) FROM photo_submissions WHERE created_at >= datetime('now','-1 hour')) < 10 " +
      "AND (SELECT COUNT(*) FROM photo_submissions WHERE created_at >= datetime('now','-1 day')) < 30 " +
      "AND (SELECT COUNT(*) FROM photo_submissions WHERE venue_key=? AND status='pending') < 3"
    ).bind(id, venueKey, venueName, contact, 'image/jpeg', bytes, venueKey).run();
    if (!saved.meta.changes) return reply({error:'try_later'},429);
    return reply({ok:true, id}, 201);
  } catch { return reply({error:'submission_unavailable'},503); }
}

export async function onRequestGet({request, env}) {
  try {
    await initPhotos(env.DB);
    const url = new URL(request.url);
    const id = url.searchParams.get('id') || '';
    if (id) {
      if (!/^[a-f0-9-]{36}$/.test(id)) return reply({error:'not_found'},404);
      const row = await env.DB.prepare("SELECT mime,image FROM photo_submissions WHERE id=? AND status='approved'").bind(id).first();
      if (!row) return reply({error:'not_found'},404);
      return new Response(row.image, {headers:{'Content-Type':row.mime,'Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'}});
    }
    // Latest approved photo per venue, for card/detail banners.
    const {results} = await env.DB.prepare(
      "SELECT venue_key AS venueKey, id, decided_at AS approvedAt FROM photo_submissions WHERE status='approved' ORDER BY decided_at DESC LIMIT 300"
    ).all();
    const seen = new Set(), photos = [];
    for (const r of results) { if (!seen.has(r.venueKey)) { seen.add(r.venueKey); photos.push(r); } }
    return new Response(JSON.stringify({ok:true, photos}), {headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=300','X-Content-Type-Options':'nosniff'}});
  } catch { return reply({error:'unavailable'},503); }
}

// Admin operations, dispatched from owner.js after Cloudflare Access checks.
export async function handlePhotoAdmin(db, d) {
  await initPhotos(db);
  const id = typeof d.id === 'string' ? d.id : '';
  if (d.action === 'admin_photos_list') {
    const pending = await db.prepare("SELECT id,venue_key,venue_name,contact,created_at FROM photo_submissions WHERE status='pending' ORDER BY created_at DESC LIMIT 50").all();
    const approved = await db.prepare("SELECT id,venue_key,venue_name,decided_at FROM photo_submissions WHERE status='approved' ORDER BY decided_at DESC LIMIT 100").all();
    return reply({ok:true, pending:pending.results, approved:approved.results});
  }
  if (d.action === 'admin_photo_image') {
    if (!/^[a-f0-9-]{36}$/.test(id)) return reply({error:'invalid_fields'},400);
    const row = await db.prepare("SELECT mime,image FROM photo_submissions WHERE id=? AND status IN ('pending','approved')").bind(id).first();
    if (!row) return reply({error:'not_found'},404);
    let bin = '';
    const bytes = new Uint8Array(row.image);
    for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return reply({ok:true, image:'data:' + row.mime + ';base64,' + btoa(bin)});
  }
  if (d.action === 'admin_photo_decide') {
    if (!/^[a-f0-9-]{36}$/.test(id) || !['approved','rejected','removed'].includes(d.status) || d.confirmed !== true) return reply({error:'invalid_fields'},400);
    const from = d.status === 'removed' ? "'approved'" : "'pending'";
    // On approval, supersede any older approved photo for the same venue.
    if (d.status === 'approved') {
      const row = await db.prepare("SELECT venue_key FROM photo_submissions WHERE id=? AND status='pending'").bind(id).first();
      if (!row) return reply({error:'not_found'},404);
      await db.prepare("UPDATE photo_submissions SET status='removed',decided_at=CURRENT_TIMESTAMP WHERE venue_key=? AND status='approved'").bind(row.venue_key).run();
    }
    const r = await db.prepare(`UPDATE photo_submissions SET status=?,decided_at=CURRENT_TIMESTAMP WHERE id=? AND status IN (${from})`).bind(d.status, id).run();
    return r.meta.changes ? reply({ok:true}) : reply({error:'not_found'},404);
  }
  return reply({error:'invalid_request'},400);
}
