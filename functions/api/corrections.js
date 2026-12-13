const reply = (data, status = 200) => new Response(JSON.stringify(data), {status, headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
export async function onRequestPost({request, env}) {
  try {
    const origin = request.headers.get('Origin');
    if (origin !== new URL(request.url).origin || !request.headers.get('Content-Type')?.includes('application/json')) return reply({error:'invalid_request'},403);
    if (Number(request.headers.get('Content-Length') || 0) > 10000) return reply({error:'too_long'},413);
    const raw = await request.text();
    if (raw.length > 10000) return reply({error:'too_long'},413);
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data) || data.website) return reply({error:'invalid_request'},400);
    const str = (key, max) => typeof data[key] === 'string' && data[key].trim().length <= max ? data[key].trim() : '';
    const venue = str('venue',120), category = str('category',30), hours = str('hours',300), smoking = str('smoking',300), payment = str('payment',300), evidence = str('evidence',500), notes = str('notes',500);
    if (!venue || !['izakaya','restaurant','bar'].includes(category) || !(hours || smoking || payment || notes) || !evidence) return reply({error:'invalid_fields'},400);
    if (/スナック|キャバクラ|ガールズバー|snack bar|hostess club/i.test(venue)) return reply({error:'ineligible_category'},400);
    const id = crypto.randomUUID();
    const saved = await env.DB.prepare("INSERT INTO corrections (id,venue,category,hours,smoking,payment,evidence,notes) SELECT ?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM corrections WHERE created_at >= datetime('now','-1 hour')) < 60 AND (SELECT COUNT(*) FROM corrections WHERE created_at >= datetime('now','-1 day')) < 200").bind(id,venue,category,hours,smoking,payment,evidence,notes).run();
    if (!saved.meta.changes) return reply({error:'try_later'},429);
    return reply({ok:true,id},201);
  } catch (error) { return reply({error:'submission_unavailable'},503); }
}
export function onRequestGet(){return reply({error:'method_not_allowed'},405);}
