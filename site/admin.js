const el=id=>document.getElementById(id);
const fields=['url','title','tag','poster','description','mode'];
let key='',current=null,busy=false;
function notice(text='',bad=false) {
  el('message').textContent=text;
  el('message').className=bad?'bad':'';
  if(text) window.scrollTo(0,0);
}
function edit(p=null) {
  current=p;
  el('edit').reset();
  if(p) fields.forEach(f=>el(f).value=p[f]||(f==='mode'?'auto':''));
  el('hide').checked=!!p?.hidden;
  el('heading').textContent=p?'Edit project':'Add a project';
  el('save').textContent=p?'Save changes':'Publish';
  el('cancel').hidden=!p;
  el('remove').hidden=!p||!!p.original;
  el('remove').textContent=p?.id.startsWith('base-')?'Restore original':'Delete';
  window.scrollTo(0,0);
}
function draw(items) {
  el('total').textContent='Projects ('+items.length+')';
  el('rows').replaceChildren();
  for(const p of items) {
    const row=document.createElement('div'),info=document.createElement('div'),status=document.createElement('small'),button=document.createElement('button');
    row.className='row';info.textContent=p.title;
    status.textContent=(p.hidden?'Hidden · ':'')+(p.original?'Original · ':'')+p.kind;
    button.textContent='Edit';button.onclick=()=>{notice();edit(p)};
    info.append(status);row.append(info,button);el('rows').append(row);
  }
}
function signOut() {
  key='';el('login').reset();el('login').hidden=false;
  el('toolbar').hidden=el('panel').hidden=true;
  el('rows').replaceChildren();edit();notice();
}
async function request(method,payload) {
  if(busy) return;
  busy=true;notice('Connecting…');
  document.querySelectorAll('button,input,textarea,select').forEach(b=>b.disabled=true);
  try {
    const res=await fetch('/api/projects',{method,headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(payload),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
    if(!res.headers.get('content-type')?.includes('application/json')) throw new Error('The portfolio API is missing. Deploy the complete site folder on Cloudflare Pages.');
    const data=await res.json();
    if(res.status===401) signOut();
    if(!res.ok) throw new Error(data.error||'Request failed.');
    el('login').hidden=true;el('key').value='';el('panel').hidden=el('toolbar').hidden=false;
    draw(data.items);edit();
    notice(method==='POST'?'':'Saved. Refresh your portfolio to see the update.');
  } catch(e) {notice(e.message||'Check the connection and sign in again.',true)}
  finally {busy=false;document.querySelectorAll('button,input,textarea,select').forEach(b=>b.disabled=false)}
}
el('login').onsubmit=e=>{e.preventDefault();key=el('key').value.trim();request('POST',{})};
el('logout').onclick=signOut;
el('cancel').onclick=()=>{notice();edit()};
el('url').onchange=()=>{
  if(current && current.url!==el('url').value.trim() && el('poster').value===current.poster) el('poster').value='';
};
el('edit').onsubmit=e=>{
  e.preventDefault();
  const item={id:current?.id,hidden:el('hide').checked};
  fields.forEach(f=>item[f]=el(f).value.trim());
  request('PUT',item);
};
el('remove').onclick=()=>{
  if(!current) return;
  if(confirm((current.id.startsWith('base-')?'Restore the original version of ':'Delete ')+current.title+'?')) request('DELETE',{id:current.id});
};
window.addEventListener('pagehide',signOut);
if(location.protocol==='file:') {
  notice('Open /admin on your deployed Cloudflare Pages site to sign in.',true);
  el('login').hidden=true;
}
