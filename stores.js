// Public records are loaded only from the verified directory API.
const STORES=[];
window.addEventListener('DOMContentLoaded',()=>{
const by=id=>document.getElementById(id);const make=(tag,text)=>{const x=document.createElement(tag);x.textContent=text;return x};
if(location.hostname!=='sakaemachi-local-guide.pages.dev')return;
if(location.hash==='#admin'&&location.pathname!=='/admin'){location.replace('/admin');return;}
const isAdmin=location.pathname==='/admin';
const info=document.querySelector('main > .note');if(info){info.dataset.ja='管理者が確認した店舗と、本人確認済みオーナーによる更新を掲載します。営業状況は変更されることがあります。';info.dataset.en='Listings are approved by the editor and may be updated by verified owners. Details may change.';info.textContent=info.dataset.ja}
// The unfinished owner UI and admin URL are not advertised to public visitors.
const panel=document.createElement('section');panel.className='panel';panel.id='owner';panel.innerHTML='<h2>店舗オーナー専用 / Owner access</h2><p class="note">本人確認を済ませたオーナーのみ、自店舗の情報を更新できます。 / Verified owners can update their own listing.</p><form id="ownerLogin"><label for="ownerVenue">店舗 / Venue</label><select id="ownerVenue" required></select><label for="ownerKey">店舗専用キー / Owner key</label><input id="ownerKey" type="password" autocomplete="off" required><button type="submit" style="margin-top:12px">認証 / Sign in</button></form><p id="ownerMsg" role="status"></p><div id="ownerEdit" hidden></div>';
// Keep the existing owner controls available to the internal sync code, but hide them until the feature is ready.
panel.hidden=true;panel.style.display='none';by('correction').after(panel);
const ap=document.createElement('section');ap.className='panel';ap.id='admin';ap.innerHTML='<h2>管理者用</h2><p>登録メールアドレスで認証した管理者専用ページです。</p><p id="adminMsg" role="status"></p><div id="adminArea" hidden><button id="adminLogout" type="button">ログアウト</button><h3>承認待ちの来店者申請</h3><div id="pending"></div><h3>レビュー管理（全件承認制）</h3><p class="note">実際の来店体験、個人情報・誹謗中傷・広告・転載がないことを確認してから公開してください。</p><button id="reviewAdminReload" type="button">レビュー一覧を更新</button><p id="adminReviewMsg" role="status"></p><h4>承認待ち</h4><div id="pendingReviews"></div><h4>公開済み（最新100件）</h4><div id="approvedReviews"></div><h3>店外写真管理（全件承認制）</h3><p class="note">自店の店外写真か、人物の顔がはっきり写っていないか、他店・第三者の権利を侵害していないかを確認してから承認してください。</p><button id="photoAdminReload" type="button">写真一覧を更新</button><p id="adminPhotoMsg" role="status"></p><h4>承認待ち</h4><div id="pendingPhotos"></div><h4>掲載中</h4><div id="approvedPhotos"></div><h3>掲載済み店舗</h3><div id="venues"></div><button id="newVenue" type="button">確認済み店舗を新規登録</button><div id="adminEdit"></div><pre id="history" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre></div>';
panel.after(ap);ap.hidden=!isAdmin;if(isAdmin){document.querySelector('main').prepend(ap);ap.scrollIntoView();}
const call=async (data,url='/api/owner')=>{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify(data)});let j;try{j=await r.json()}catch{throw Error('http_'+r.status+'_non_json')}if(!r.ok||!j.ok)throw Error('http_'+r.status+'_'+(j.error||'unavailable'));return j};
const msg=(id,t,err=false)=>{by(id).textContent=t;by(id).className=err?'error':'success'};
const sync=async()=>{try{let r=await fetch('/api/owner',{cache:'no-store'}),j=await r.json();if(!r.ok||!j.ok||!Array.isArray(j.stores))throw Error();STORES.splice(0,STORES.length,...j.stores);render();const sel=by('ownerVenue'),old=sel.value;sel.replaceChildren(new Option(STORES.length?'店舗を選ぶ / Select venue':'登録店舗はありません / No listings yet',''));for(const v of STORES)sel.add(new Option(v.name+' / '+v.en,v.id));if(STORES.some(v=>v.id===old))sel.value=old}catch{msg('ownerMsg','店舗一覧を取得できません。 / Directory unavailable.',true)}};
const editor=(target,store,onSave,creating=false)=>{const f=document.createElement('form');f.className='formgrid';target.replaceChildren(f);const field=(name,label,type='input',options=[])=>{const div=document.createElement('div'),l=make('label',label);l.htmlFor=target.id+'-'+name;const el=document.createElement(type);el.id=l.htmlFor;el.name=name;if(type==='select')for(const [value,title] of options)el.add(new Option(title,value));if(type!=='select')el.maxLength=300;el.value=store[name]||'';el.required=!['smokingJa','smokingEn'].includes(name);div.append(l,el);f.append(div);return el};if(creating){field('name','店名（日本語）');field('en','店名（英語）');field('category','店舗の種類','select',[['','選択'],['izakaya','居酒屋'],['restaurant','飲食店'],['bar','一般のバー']]);field('address','住所') }else{const h=make('h3',store.name+' / '+store.en);h.className='full';f.append(h)}field('hours','営業時間・定休日（日本語） / Hours (Japanese)','textarea');field('hoursEn','営業時間・定休日（英語） / Hours (English)','textarea');field('smoking','喫煙条件 / Smoking','select',[['','選択 / Select'],['no','禁煙 / Non-smoking'],['yes','喫煙可 / Smoking allowed'],['heated','加熱式・電子タバコのみ / Heated tobacco / e-cigarettes only'],['mixed','分煙・条件あり / Separate areas or restrictions']]);field('smokingJa','喫煙条件の補足（日本語） / Details JA','textarea');field('smokingEn','喫煙条件の補足（英語） / Details EN','textarea');const pay=document.createElement('div');pay.className='full';pay.append(make('strong','決済方法 / Payment'));for(const [val,label] of [['cash','現金 / Cash'],['card','カード / Card'],['qr','QR決済 / QR'],['electronic','電子マネー / E-money']]){const l=make('label',' '+label),x=document.createElement('input');x.type='checkbox';x.name='payment';x.value=val;x.style.width='auto';x.checked=(store.payment||[]).includes(val);l.prepend(x);pay.append(l)}f.append(pay);const cert=make('label',' 更新内容を確認しました。 / I confirm the information is accurate.');cert.className='full';const ck=document.createElement('input');ck.type='checkbox';ck.required=true;ck.style.width='auto';cert.prepend(ck);f.append(cert);const b=make('button',creating?'確認済み情報を公開':'確認済み情報を更新 / Publish update');b.type='submit';f.append(b);f.onsubmit=async e=>{e.preventDefault();const fd=new FormData(f),data=Object.fromEntries(fd);data.payment=fd.getAll('payment');data.confirmed=ck.checked;data.revision=store.revision;data.id=store.id;if(!data.payment.length||(data.smoking==='mixed'&&(!data.smokingJa.trim()||!data.smokingEn.trim()))){alert('決済方法と必要な喫煙条件を入力してください。 / Complete payment and smoking details.');return}b.disabled=true;try{await onSave(data)}catch{alert("保存できませんでした。入力内容を確認してください。 / Save failed.")}finally{b.disabled=false}}};
by('ownerLogin').onsubmit=async e=>{e.preventDefault();const id=by('ownerVenue').value,key=by('ownerKey').value;by('ownerEdit').hidden=true;try{const j=await call({action:'owner_get',key,id});by('ownerKey').value='';by('ownerEdit').hidden=false;const setup=store=>editor(by('ownerEdit'),store,async data=>{try{const a=await call({...data,action:'owner_update',key,id});await sync();msg('ownerMsg','更新を公開しました。 / Update published.');setup(a.store);by('ownerEdit').prepend(out)}catch(err){msg('ownerMsg','更新できません。再認証してください。 / Update failed. Sign in again.',true)}});setup(j.store);msg('ownerMsg','認証済み / Verified');const out=make('button','ログアウト / Sign out');out.type='button';out.onclick=()=>{by('ownerEdit').replaceChildren();by('ownerEdit').hidden=true;msg('ownerMsg','ログアウトしました。 / Signed out.')};by('ownerEdit').prepend(out)}catch{msg('ownerMsg','認証できません。店舗とキーを確認してください。 / Check your venue and key.',true)}};
const adminCall=(action,data={})=>call({...data,action},'/admin');
const loadReviews=async()=>{
 if(!isAdmin)return;
 const status=by('adminReviewMsg');status.textContent='レビューを取得中…';
 try{
  const j=await adminCall('admin_reviews_list');
  const panel=(id,rows,approved)=>{
   const el=by(id);el.replaceChildren();
   if(!rows.length){el.append(make('p',approved?'公開済みレビューはありません。':'承認待ちレビューはありません。'));return}
   for(const x of rows){
    const box=document.createElement('div');box.className='panel';
    const body=make('p',x.body);body.style.whiteSpace='pre-wrap';
    box.append(make('strong',x.venue_name+' / ★ '+x.rating+'/5'),make('p','受付：'+x.created_at),body);
    const action=(label,next,prompt)=>{const b=make('button',label);b.type='button';b.style.margin='4px';b.onclick=async()=>{if(!confirm(prompt))return;b.disabled=true;try{await adminCall('admin_reviews_decide',{id:x.id,status:next,confirmed:true});await loadReviews();status.textContent=next==='approved'?'承認し公開しました。':'処理しました。';}catch{status.textContent='処理できませんでした。';}finally{b.disabled=false}};return b};
    if(approved)box.append(action('公開を取り下げる','withdrawn','このレビューを非公開にしますか？'));
    else box.append(action('確認して公開','approved','実際の来店体験であり、個人情報・誹謗中傷・広告・転載がないことを確認し、公開しますか？'),action('却下','rejected','このレビューを却下し、非公開のままにしますか？'));
    el.append(box);
   }
  };
  panel('pendingReviews',j.pending,false);panel('approvedReviews',j.approved,true);
  status.textContent='レビュー一覧を取得しました。';
 }catch{status.textContent='レビュー一覧を取得できませんでした。'}
};
by('reviewAdminReload').onclick=loadReviews;
const loadPhotos=async()=>{
 if(!isAdmin)return;
 const status=by('adminPhotoMsg');status.textContent='写真を取得中…';
 try{
  const j=await adminCall('admin_photos_list');
  const panel=(id,rows,approved)=>{
   const el=by(id);el.replaceChildren();
   if(!rows.length){el.append(make('p',approved?'掲載中の写真はありません。':'承認待ちの写真はありません。'));return}
   for(const x of rows){
    const box=document.createElement('div');box.className='panel';
    box.append(make('p',x.venue_name+'（'+x.venue_key+'）'+(x.contact?' 連絡先：'+x.contact:'')+' '+(x.created_at||x.decided_at||'')));
    const img=document.createElement('img');img.alt=x.venue_name+'の投稿写真';img.style.maxWidth='100%';img.style.borderRadius='12px';box.append(img);
    if(approved){img.src='/api/photos?id='+encodeURIComponent(x.id)}
    else{adminCall('admin_photo_image',{id:x.id}).then(r=>{img.src=r.image}).catch(()=>{img.alt='写真を取得できませんでした'})}
    const action=(label,next,prompt)=>{const b=make('button',label);b.type='button';b.style.margin='4px';b.onclick=async()=>{if(!confirm(prompt))return;b.disabled=true;try{await adminCall('admin_photo_decide',{id:x.id,status:next,confirmed:true});await loadPhotos();status.textContent=next==='approved'?'承認し掲載しました。':'処理しました。'}catch{status.textContent='処理できませんでした。'}finally{b.disabled=false}};return b};
    if(approved)box.append(action('掲載を取り下げる','removed','この写真の掲載を取り下げますか？'));
    else box.append(action('承認して掲載','approved','自店の店外写真で、人物・権利の問題がないことを確認しましたか？'),action('却下','rejected','この写真を却下しますか？'));
    el.append(box);
   }
  };
  panel('pendingPhotos',j.pending,false);panel('approvedPhotos',j.approved,true);
  status.textContent='';
 }catch{status.textContent='写真一覧を取得できませんでした。'}
};
by('photoAdminReload').onclick=loadPhotos;

const adminRefresh=async()=>{const j=await adminCall('admin_list');by('adminArea').hidden=false;by('pending').replaceChildren();by('venues').replaceChildren();if(!j.pending.length)by('pending').append(make('p','承認待ちはありません。'));const btn=(label,run)=>{const b=make('button',label);b.type='button';b.style.margin='4px';b.onclick=async()=>{b.disabled=true;try{await run()}catch{msg('adminMsg','処理できませんでした。',true)}finally{b.disabled=false}};return b};
for(const x of j.pending){const box=document.createElement('div');box.className='panel';box.append(make('strong',x.venue),make('p','受付：'+x.created_at+' / '+x.category));const p=make('p','営業時間：'+x.hours+'\n喫煙：'+x.smoking+'\n決済：'+x.payment+'\n根拠：'+x.evidence+'\n補足：'+x.notes);p.style.whiteSpace='pre-wrap';box.append(p,btn('反映済みとして承認',async()=>{if(!confirm('内容を確認し、必要な店舗情報を公開・更新済みですか？'))return;await adminCall('admin_review',{id:x.id,status:'approved',confirmed:true});await adminRefresh()}),btn('却下',async()=>{if(!confirm('この申請を却下しますか？'))return;await adminCall('admin_review',{id:x.id,status:'rejected',confirmed:true});await adminRefresh()}));by('pending').append(box)}
for(const v of j.stores){const box=document.createElement('div');box.className='panel';box.append(make('strong',v.name+'（'+(v.active?'オーナー有効':'オーナー未認証')+'）'),make('p','更新日：'+v.verifiedAt),btn('店舗情報を編集',()=>editor(by('adminEdit'),v,async data=>{await adminCall('admin_update',data);await sync();await adminRefresh();by('adminEdit').replaceChildren();msg('adminMsg','更新を公開しました。')})),btn('オーナーキー発行・再発行',async()=>{if(!confirm('本人確認済みのオーナーに発行しますか？古いキーは失効します。'))return;const r=await adminCall('admin_issue',{id:v.id,confirmed:true});const keybox=make('textarea',r.key);keybox.readOnly=true;box.append(make('p','このキーは一度だけ表示します。本人にだけ安全に渡してください。'),keybox);msg('adminMsg','発行しました。画面更新前にキーを控えてください。')}),btn('権限停止',async()=>{if(!confirm('この店舗の編集キーを無効にしますか？'))return;await adminCall('admin_revoke',{id:v.id});await adminRefresh()}),btn('更新履歴',async()=>{const r=await adminCall('admin_history',{id:v.id});by('history').textContent=JSON.stringify(r.history,null,2)}));by('venues').append(box)}
by('newVenue').onclick=()=>editor(by('adminEdit'),{},async data=>{await adminCall('admin_create',data);await sync();await adminRefresh();by('adminEdit').replaceChildren();msg('adminMsg','確認済み店舗を公開しました。')},true)};
if(isAdmin){msg('adminMsg','管理画面を読み込み中…');adminRefresh().then(()=>{msg('adminMsg','管理者認証済み。');loadReviews();loadPhotos()}).catch(e=>{by('adminArea').hidden=true;const code=/^http_\d{3}_[a-z_]+$/.test(e.message)?e.message:'network_error';msg('adminMsg','管理画面を開けませんでした。診断コード：'+code,true)})}
by('adminLogout').onclick=()=>{location.assign('/cdn-cgi/access/logout')};
sync();
});
