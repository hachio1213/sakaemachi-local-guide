// Public review submission; ONLY approved reviews are returned publicly.
const VENUES = {"c-5w5ysg":"うりずん","c-22moe4":"ちゃるそば","c-1ng3v2u":"なかま商店","c-1spfbx5":"べんり屋 玉玲瓏","c-1fe7vdk":"めぇみち","c-f6esl0":"コーヒー ポトホト（potohoto）","c-1jxhnkr":"スタンド藤八","c-1v19hk":"大衆酒場 よりあい","c-978ud4":"島酒場くわっちー","c-dbuwx3":"拉麺とみなが","c-5fgtl5":"栄町ボトルネック","c-eb7z6x":"そば処 玉家 栄町店","c-1fujiu7":"全色 本店","c-2iq0qe":"PIZZA marutoku market 丸徳マーケット","c-1ljdc1j":"栄町ミチクサ 立呑酒場","c-1wcp6n2":"Lavie.","c-t02a39":"MOON HOP","c-1xdxskf":"The Sakaemachi Arcade Bakery","c-1spspsy":"menori_coffeestand","c-vzfgbh":"おとん","c-u4kypr":"かのう家","c-1x17myr":"きよみ","c-1cx517":"ちえ鳥","c-1s4fdsv":"ぱやお","c-wv7nb0":"まあぼう","c-u6o9uy":"もつ焼 あぶさん 栄町店","c-4j8l16":"もつ焼き 四番屋","c-al5r6k":"アイタル食堂","c-49w6cv":"クサワケ","c-1dfi9dg":"モラ・カフェ","c-bdssbk":"ヤマナカリー別邸","c-il20s3":"ワインバー ヴァン バン","c-1d85iw2":"一番餃子屋","c-noljhc":"中ちゃん","c-1du35md":"二代目ふみ坊亭","c-mmfxrv":"二軒目","c-1tckuem":"仁ぐゎー","c-1qo14wh":"元祖麻婆ホルモン 美味満福那覇栄町店","c-1v1utc9":"出汁ダシ","c-1578yjn":"創作ダイニングyy300","c-ocoza3":"大ちゃん酒場","c-10vnoeo":"寿司亭暖治","c-1bpy8u1":"居酒屋大都会","c-4s8inn":"島豚のやきとん居酒屋 きんかん","c-vs21mf":"島豚ステーキ琉球","c-76vysp":"心粋","c-4ppxqd":"拓水","c-17ra7f2":"日本酒BAR あうん屋","c-tk3uy1":"昭和茶屋","c-jvvazd":"栄ノ肉","c-cmb3fd":"焼き鳥天国 大統領","c-1t12xp9":"琉華","c-6wxncd":"茶わき","c-lj5luh":"蓮華","c-8qqlks":"野菜と果物Factoryコツコツ","c-1fv1m38":"鉄板酒場ますお","c-4uzjvt":"韓国食堂アリラン","c-1aiqp47":"食堂カフェとも","c-1temc7b":"馬んちゅ","c-1pma7dd":"骨汁屋","c-1havyf6":"黒ひげ","c-1jsnohe":"BAR STEREO","c-tb766i":"TAMAKI屋","c-19ey8mo":"popo cafe","c-p6dpl3":"いまきの芽","c-7ltxeo":"お食事処こうこう屋","c-19wu2z8":"たみえ","c-kgg7xh":"でんすけ商店 栄町店","c-g1k15t":"まぐろ酒場 わいわい","c-1cbxkfm":"ももすけ","c-ztkyqa":"アルコリスタ","c-lexp4d":"ウラ酔醒","c-kgbeg0":"コージーズ ベイクハウス","c-cswksb":"スタンド 末広","c-10tcmc":"ダーナー","c-1iho98e":"トミヤランドリー","c-jthdxr":"ドスコイバー フジ","c-zbadgs":"ハイサイ酒場","c-3n8rob":"ハーベストムーン","c-dtcagl":"パネッテリア ボーノ","c-13gc99h":"ビストロ グロワール","c-120vuf0":"ブーシェ","c-wew9h3":"ヘンサ森","c-cx0jj3":"マンダレー食堂","c-7euc6l":"ムジルシ （蒸印）","c-14ng50r":"モザイク","c-1pqcty5":"串焼あだん 別館","c-1utdue7":"串焼き あだん 本店","c-10uyhsn":"二万八千石","c-1y4bn2e":"二階の中華","c-13zdnv9":"五枝松","c-13ej9ug":"化け猫食堂","c-3u338g":"和飲食堂","c-19ye1dr":"喫酒 ヒデヤ","c-c7z1ag":"嘉例ー屋","c-1ruauvt":"地球屋 琉球安里駅前店","c-1a6948e":"大石餃子店","c-1kg18qp":"大衆酒場 八六","c-ipukz1":"宮古酒場 んみゃ～ち","c-olqc1t":"宮城菓子店","c-pp052p":"小料理屋松六","c-1e3poct":"居酒屋 ごなん坊","c-yr2gem":"居酒屋栄ちゃん栄町店","c-1fqp0pc":"山羊料理 美咲","c-xfqyen":"山羊料理二十番","c-h1gf36":"島中華 夏至南風・","c-1v6w7kl":"新小屋（アラコヤ）","c-1qqofw9":"日和","c-nwcm70":"栄町そば","c-eyfdsx":"栄町ステーキ","c-1nbecbk":"栄町天ぷらマーケットがじまる","c-10m6u28":"栄町市Bar ココジャスミン","c-15snhnk":"栄町麺処 琉家 栄町店","c-1i4takb":"永楽","c-13bi3ij":"沖縄炉端 ゆうなみ","c-c8vpyy":"潤旬庵","c-d0wvxl":"焼肉ホルモン きたや 栄町店","c-yf0yls":"煮込み屋㐂平（きへい）","c-126h1hd":"神翔","c-1r2y9yg":"缶太郎 栄町店","c-18i9wlj":"美ら島","c-10vnffi":"美食酒場 わんふぉあ 那覇栄町店","c-na1bry":"餃子専門店 上海","c-wxx23t":"魚まる 安里駅前 栄町店","c-1chbq8b":"323cu_rry","c-y9p9dl":"Ed's diner","c-d4836h":"HOUSE SANDWICH","c-1o5n9u":"Hanajii","c-8bqkxs":"LEEWAY COFFEE","c-1rfrxj5":"La Foresta","c-1fvfo4":"SAINO RESTAURANT","c-1wy29ps":"ini","c-1bi02z8":"kitchen Roots","c-1twex61":"うたいの~し家","c-19beim0":"えーる食堂","c-19g7m1r":"おふくろ","c-9rtymc":"おるたな","c-1xhmogz":"お酒とおばんざい なか邑","c-1dd6zz6":"たにもと","c-18r6juz":"となりの三梵","c-gok8fk":"はいさい","c-d2md90":"ふらんす料理オステルリーラベイ 沖縄","c-446iyr":"みのかずのBar","c-aobrk9":"むじ汁専門店 万富","c-19fc1hb":"やぎ料理 まるまん","c-1xillpj":"やす吉","c-b89a6r":"よか寿司","c-cvlrsr":"オキナワレーメン","c-1x8mm35":"グラル","c-85x2oi":"サウザンステーキ 栄町店","c-zot2og":"ダ ヴィレッジレストラン&バー","c-1o2c25w":"ダンスホール酒場 サンキュー","c-pw1zf3":"ツキノシタ","c-m0qikz":"フジタコス","c-1ettn":"モンキーキック","c-1n20tpz":"ルフュージュ","c-2xh4z9":"串六×九","c-1xwu514":"丸栄ホール","c-y4lnv4":"二階の酒場 こはく","c-8dbemw":"博多やきとり串猿 栄町店","c-da2pkh":"地鶏備長とり幻","c-jw7u4h":"塩らーめん イナミ","c-1l8aacl":"天然サバ出汁うどん Power Spot","c-dhmx99":"天猫","c-pot19x":"小料理ひとてま","c-e05pjc":"小料理酒場楽","c-au2jkg":"島中華 彌榮","c-1id0rlj":"栄町 西口商店","c-gwxnw1":"榮東","c-1igpptw":"比嘉商店","c-spulyv":"沖縄そば SOBA DAY","c-sv5hms":"焼肉酒場 よなや","c-egsy4f":"焼肉韓国キッチン 琉球庵","c-gjf4yi":"琉球ハイボール酒場 千鳥屋","c-n0wx6e":"福岡アバンギャルド","c-1egq5ok":"立呑み処 串豚＋","c-17o1yma":"笑桜屋","c-1j89fz2":"笑福","c-1p0mlor":"芝濱 Like a Whisky Bar","c-10na1m7":"酒と肉処 キンニク","c-1cp1yvr":"酔醒","c-6rzca0":"食べ呑み処 いっちゃん"};
const normalize = s => String(s||'').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
const exclude = /スナック|ラウンジ|キャバクラ|ガールズバー|カラオケ|snack\s*bar|hostess/i;
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const idOK=id=>typeof id==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id);
const init=async db=>db.batch([
 db.prepare("CREATE TABLE IF NOT EXISTS venue_reviews (id TEXT PRIMARY KEY,venue_key TEXT NOT NULL,venue_name TEXT NOT NULL,rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),body TEXT NOT NULL CHECK(length(body) BETWEEN 10 AND 500),status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','withdrawn')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,reviewed_at TEXT)"),
 db.prepare("CREATE INDEX IF NOT EXISTS venue_reviews_public_idx ON venue_reviews(venue_key,status,created_at)"),
 db.prepare("CREATE INDEX IF NOT EXISTS venue_reviews_pending_idx ON venue_reviews(status,created_at)")
]);
async function venueFor(db,key){
 if(typeof key!=='string'||key.length>50)return null;
 if(Object.hasOwn(VENUES,key))return {key,name:VENUES[key]};
 if(!key.startsWith('v-')||!idOK(key.slice(2)))return null;
 let row;try{row=await db.prepare('SELECT id,name,en,category FROM owner_venues WHERE id=?').bind(key.slice(2)).first()}catch{return null;}
 if(!row||!['izakaya','restaurant','bar'].includes(row.category)||exclude.test(row.name+' '+row.en))return null;
 const found=Object.entries(VENUES).find(([,n])=>normalize(n)===normalize(row.name)||normalize(n)===normalize(row.en));
 return found?{key:found[0],name:found[1]}:{key,name:row.name};
}
export async function onRequestGet({request,env}){
 try{const db=env.DB;await init(db);const params=new URL(request.url).searchParams;
 if(params.get('summary')==='all'){const rows=await db.prepare("SELECT venue_key AS venueKey,COUNT(*) AS count,AVG(rating) AS average FROM venue_reviews WHERE status='approved' GROUP BY venue_key").all();const summaries={};for(const r of rows.results){const count=Number(r.count||0);if(count>0&&r.average!==null)summaries[r.venueKey]={count,average:Number(r.average)}}return json({ok:true,summaries})}
 const venue=await venueFor(db,params.get('venue'));
 if(!venue)return json({error:'unknown_venue'},400);
 const result=await db.prepare("SELECT rating,body,created_at FROM venue_reviews WHERE venue_key=? AND status='approved' ORDER BY created_at DESC LIMIT 30").bind(venue.key).all();
 const summary=await db.prepare("SELECT COUNT(*) AS count,AVG(rating) AS average FROM venue_reviews WHERE venue_key=? AND status='approved'").bind(venue.key).first();
 return json({ok:true,reviews:result.results,count:Number(summary.count||0),average:summary.average===null?null:Number(summary.average)});
 }catch{return json({error:'unavailable'},503)}
}
export async function onRequestPost({request,env}){
 try{
 if(request.headers.get('Origin')!==new URL(request.url).origin||!request.headers.get('Content-Type')?.includes('application/json'))return json({error:'invalid_request'},403);
 if(Number(request.headers.get('Content-Length')||0)>6000)return json({error:'too_long'},413);
 const raw=await request.text();if(raw.length>6000)return json({error:'too_long'},413);
 let d;try{d=JSON.parse(raw)}catch{return json({error:'invalid_request'},400)}
 if(!d||typeof d!=='object'||Array.isArray(d)||d.website||d.confirmed!==true||!Number.isInteger(d.rating)||d.rating<1||d.rating>5||typeof d.body!=='string')return json({error:'invalid_fields'},400);
 const body=d.body.trim();const clean=body.normalize('NFKC');if(body.length<10||body.length>500||/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(body)||/https?:\/\/|www\.|\b[^\s@]+@[^\s@]+\.[a-z]{2,}|(?:\+81[-\s]?)?0\d{1,4}[-\s]?\d{1,4}[-\s]?\d{4}/i.test(clean))return json({error:'invalid_text'},400);
 const db=env.DB;await init(db);const v=await venueFor(db,d.venue);if(!v)return json({error:'unknown_venue'},400);
 const id=crypto.randomUUID();
 const r=await db.prepare("INSERT INTO venue_reviews(id,venue_key,venue_name,rating,body,status) SELECT ?,?,?,?,?,'pending' WHERE (SELECT COUNT(*) FROM venue_reviews WHERE created_at>=datetime('now','-1 hour'))<60 AND (SELECT COUNT(*) FROM venue_reviews WHERE created_at>=datetime('now','-1 day'))<200 AND (SELECT COUNT(*) FROM venue_reviews WHERE venue_key=? AND created_at>=datetime('now','-1 hour'))<12").bind(id,v.key,v.name,d.rating,body,v.key).run();
 if(!r.meta.changes)return json({error:'try_later'},429);
 return json({ok:true,id,status:'pending'},201);
 }catch{return json({error:'unavailable'},503)}
}
// Called only by owner.js after existing Cloudflare Access JWT verification.
export async function handleReviewAdmin(db,d){
 try{await init(db);
 if(d.action==='admin_reviews_list'){
 const pending=await db.prepare("SELECT id,venue_name,rating,body,created_at,status FROM venue_reviews WHERE status='pending' ORDER BY created_at ASC LIMIT 100").all();
 const approved=await db.prepare("SELECT id,venue_name,rating,body,created_at,reviewed_at,status FROM venue_reviews WHERE status='approved' ORDER BY reviewed_at DESC LIMIT 100").all();
 return json({ok:true,pending:pending.results,approved:approved.results});
 }
 if(d.action==='admin_reviews_decide'){
 if(!idOK(d.id)||d.confirmed!==true||!['approved','rejected','withdrawn'].includes(d.status))return json({error:'invalid_fields'},400);
 const expected=d.status==='withdrawn'?'approved':'pending';
 const r=await db.prepare("UPDATE venue_reviews SET status=?,reviewed_at=CURRENT_TIMESTAMP WHERE id=? AND status=?").bind(d.status,d.id,expected).run();
 return r.meta.changes?json({ok:true}):json({error:'not_found'},404);
 }
 return json({error:'invalid_request'},400);
 }catch{return json({error:'unavailable'},503)}
}