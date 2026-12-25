// Cloudflare Pages advanced mode. Bind DB to D1, and set ADMIN_USERNAME (default ankush) and encrypted ADMIN_KEY (password).
const originals = [
  {
    "id": "base-1",
    "url": "assets/ai-advertising-paradox.mp4",
    "poster": "assets/poster-ai-advertising-paradox.jpg",
    "title": "The AI Advertising Paradox",
    "tag": "AI AD FILM · 60 SEC",
    "description": "A vertical concept film on what AI does to advertising — recreate the ad, or enable something new?",
    "kind": "video",
    "original": true
  },
  {
    "id": "base-2",
    "url": "assets/video-261222.mp4",
    "poster": "assets/poster-video-261222.jpg",
    "title": "“Uh, Santa? We've Got a Problem”",
    "tag": "AI CARTOON STORY · 25 SEC",
    "description": "A character-driven cartoon short — story, expressions and subtitles built for vertical viewing.",
    "kind": "video",
    "original": true
  },
  {
    "id": "base-3",
    "url": "assets/Cover_Instagram_Post_4x5.jpg",
    "poster": "",
    "title": "Your Ad Has 3 Seconds",
    "tag": "INSTAGRAM COVER · 4:5",
    "description": "Cover creative for a post on hook rules — the first three seconds decide if anyone stays.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-4",
    "url": "assets/Thumbnail_Your_Ad_Has_3_Seconds.jpg",
    "poster": "",
    "title": "Your Ad Has 3 Seconds — v2",
    "tag": "THUMBNAIL · 9:16",
    "description": "Bold-number thumbnail concept designed to stop the thumb mid-scroll.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-5",
    "url": "assets/3danimation.mp4",
    "poster": "assets/poster-3danimation.jpg",
    "title": "Gear Mein Kyun?",
    "tag": "3D HINGLISH EXPLAINER · 31 SEC",
    "description": "A 3D-animated Hinglish explainer — everyday questions turned into watchable short-form content.",
    "kind": "video",
    "original": true
  },
  {
    "id": "base-6",
    "url": "assets/Thumbnail_Concept_2.jpg",
    "poster": "",
    "title": "Stop The Skip",
    "tag": "THUMBNAIL CONCEPT",
    "description": "Thumbnail built around the skip button itself — make the viewer choose to stay.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-7",
    "url": "assets/Thumbnail_Concept_3.jpg",
    "poster": "",
    "title": "3 Seconds To Hook Them",
    "tag": "THUMBNAIL CONCEPT",
    "description": "High-contrast red creative where one giant number carries the whole hook.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-8",
    "url": "assets/design-5.jpg",
    "poster": "",
    "title": "The Real Value Of AI",
    "tag": "EDITORIAL CREATIVE",
    "description": "Newspaper-style post comparing two brands, one technology — recreate vs enable.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-9",
    "url": "assets/design-2.jpg",
    "poster": "",
    "title": "Same AI, Different Value",
    "tag": "SOCIAL POST DESIGN",
    "description": "Split-frame creative on using the same AI tools to create very different value.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-10",
    "url": "assets/untitled-dec08.mp4",
    "poster": "assets/poster-untitled-dec08.jpg",
    "title": "Three Seconds",
    "tag": "HOOK FILM · 31 SEC",
    "description": "A minimal, typography-led film about the three seconds every ad gets.",
    "kind": "video",
    "original": true
  },
  {
    "id": "base-11",
    "url": "assets/design-3.jpg",
    "poster": "",
    "title": "Forgot Santa?",
    "tag": "AI POSTER DESIGN",
    "description": "Cinematic character poster from the Santa cartoon series.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-12",
    "url": "assets/design-4.jpg",
    "poster": "",
    "title": "No Letters?",
    "tag": "CARTOON POSTER",
    "description": "Expressive cartoon poster — the hook is the question on the characters' faces.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-13",
    "url": "assets/design-1.jpg",
    "poster": "",
    "title": "Santa & The Empty Mailbox",
    "tag": "AI CHARACTER DESIGN",
    "description": "Character and scene design for the Santa story world.",
    "kind": "image",
    "original": true
  },
  {
    "id": "base-14",
    "url": "assets/generated-video-dec13.mp4",
    "poster": "assets/poster-generated-video-dec13.jpg",
    "title": "Product Film Concept",
    "tag": "AI PRODUCT VIDEO · 10 SEC",
    "description": "A dark, cinematic product shot concept generated and graded for an ad feel.",
    "kind": "video",
    "original": true
  },
  {
    "id": "base-15",
    "url": "assets/translate.mp4",
    "poster": "assets/poster-translate.jpg",
    "title": "Voice Translation Demo",
    "tag": "AI WORKFLOW VIDEO · 24 SEC",
    "description": "“Let's send the final proposal” — spoken words turned into translated output.",
    "kind": "video",
    "original": true
  },
  {
    "id": "base-16",
    "url": "assets/ai_chip_motion.mp4",
    "poster": "assets/poster-ai_chip_motion.jpg",
    "title": "AI Chip Motion Graphic",
    "tag": "MOTION GRAPHIC · 5 SEC",
    "description": "Clean product-style motion graphic with sound, made for intros and ads.",
    "kind": "video",
    "original": true
  }
];
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const json=(data,status=200)=>Response.json(data,{status,headers});
const error=(message,status=400)=>json({error:message},status);
const validID=/^(base-([1-9]|1[0-6])|[0-9a-f-]{36})$/;
const clean=(s,n)=>typeof s==='string'?s.trim().slice(0,n):'';
function address(raw) {
  if(!raw || raw.length>2048) return '';
  if(/^assets\/[A-Za-z0-9_.-]+\.(mp4|webm|jpe?g|png|webp|gif|avif)$/i.test(raw)) return raw;
  try {
    const u=new URL(raw);
    return u.protocol==='https:' && !u.username && !u.password ? u.href : '';
  } catch {return ''}
}
function driveFile(url) {
  let u;
  try {u=new URL(url)} catch {return null}
  if(u.origin!=='https://drive.google.com'||u.username||u.password) return null;
  const match=u.pathname.match(/^\/file\/(?:u\/\d+\/)?d\/([\w-]{10,200})(?:\/(?:view|preview|edit))?\/?$/);
  const id=match?.[1]||(/^\/(?:open|uc)\/?$/.test(u.pathname)&&u.searchParams.get('id'));
  if(!id||!/^[-\w]{10,200}$/.test(id)) return null;
  const resource=u.searchParams.get('resourcekey');
  const prefix='https://drive.google.com/file/d/'+id+'/preview';
  return {id,embed:prefix+(resource?'?resourcekey='+encodeURIComponent(resource):'')};
}
function identify(url,mode) {
  const u=new URL(url,'https://portfolio.invalid'), host=u.hostname.replace(/^(www\.|m\.|music\.)/,'');
  let id;
  if(mode==='link') return {kind:'link'};
  const drive=driveFile(url);
  if(drive) return {kind:mode==='image'?'image':'video',embed:drive.embed,provider:'drive'};
  if(host==='youtu.be') id=u.pathname.slice(1).split('/')[0];
  if(['youtube.com','youtube-nocookie.com'].includes(host))
    id=u.searchParams.get('v') || u.pathname.match(/^\/(shorts|embed|live)\/([\w-]+)/)?.[2];
  if(/^[\w-]{11}$/.test(id||'')) return {kind:'video',embed:'https://www.youtube-nocookie.com/embed/'+id};
  if(['vimeo.com','player.vimeo.com'].includes(host)) {
    id=u.pathname.match(/^\/(?:video\/)?(\d+)\/?$/)?.[1];
    if(id && !u.searchParams.has('h')) return {kind:'video',embed:'https://player.vimeo.com/video/'+id};
  }
  if(mode==='image'||mode==='video') return {kind:mode};
  return {kind:/\.(mp4|webm|m4v)$/i.test(u.pathname)?'video':/\.(jpe?g|png|webp|gif|avif)$/i.test(u.pathname)?'image':'link'};
}
function credentials(request){
  try{
    const raw=request.headers.get('X-Portfolio-Login');
    if(!raw||raw.length>4096)return null;
    const pair=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw),c=>c.charCodeAt(0))));
    if(Array.isArray(pair)&&pair.length===2&&pair.every(s=>typeof s==='string')&&pair[0].trim()&&pair[0].length<=64&&pair[1].length>=12&&pair[1].length<=256)return pair;
  }catch{}
  return null;
}
const encodeText=s=>new TextEncoder().encode(s);
const digestText=s=>crypto.subtle.digest('SHA-256',encodeText(s));
async function allowed(request,env){
  const pair=credentials(request);
  if(!pair)return false;
  const expected=[env.ADMIN_USERNAME||'ankush',env.ADMIN_KEY];
  return crypto.subtle.timingSafeEqual(await digestText(JSON.stringify(pair)),await digestText(JSON.stringify(expected)));
}
const table='CREATE TABLE IF NOT EXISTS portfolio_v1 (id TEXT PRIMARY KEY, content TEXT NOT NULL, media TEXT UNIQUE NOT NULL)';
const heroTable='CREATE TABLE IF NOT EXISTS portfolio_hero (id INTEGER PRIMARY KEY, content TEXT NOT NULL)';
async function readHero(db){
  try {
    const row=await db.prepare('SELECT content FROM portfolio_hero WHERE id=1').first();
    return row ? JSON.parse(row.content) : null;
  } catch(e){if(/no such table/i.test(e.message))return null;throw e}
}
async function list(db,admin) {
  const hero=await readHero(db);
  const {results}=await db.prepare('SELECT content FROM portfolio_v1 ORDER BY rowid DESC').all();
  const items=results.map(r=>{
    const p=JSON.parse(r.content);
    // Upgrade pre-embed Drive links once. Explicit external links saved later stay external.
    if(!p.driveFormat && driveFile(p.url)) {
      const mode=p.mode==='image'?'image':'auto';
      return {...p,mode,...identify(p.url,mode)};
    }
    return p;
  });
  if(!admin) return json({hero,items:items.filter(p=>!p.hidden||p.id.startsWith('base-')).map(p=>p.hidden?{id:p.id,hidden:true}:p)});
  const effective=originals.map(p=>items.find(q=>q.id===p.id)||p);
  return json({hero,items:[...items.filter(p=>!p.id.startsWith('base-')),...effective]});
}
async function api(request,env) {
  const method=request.method;
  if(!env.DB) return error('Connect a D1 database named DB, then redeploy.',503);
  if(method==='GET') {
    try {return await list(env.DB,false)}
    catch(e) {if(/no such table/i.test(e.message)) return json({hero:null,items:[]}); throw e}
  }
  if(!['POST','PUT','DELETE'].includes(method)) return error('Unsupported request.',405);
  if(!/^[A-Za-z0-9_-]{32,256}$/.test(env.ADMIN_KEY||'')) return error('Set the ADMIN_KEY secret to 32–256 random letters, numbers, dashes or underscores, then redeploy.',503);
  if(!await allowed(request,env)) return error('Incorrect username or password.',401);
  await env.DB.prepare(table).run();
  if(method==='POST') return list(env.DB,true);
  if(!request.headers.get('Content-Type')?.startsWith('application/json')) return error('Expected JSON.',415);
  const raw=await request.text();
  if(raw.length>12000) return error('Project details too long.',413);
  let p;
  try {p=JSON.parse(raw)} catch {return error('Invalid data.')}
  if(!p || typeof p!=='object') return error('Missing project.');
  if(p.section==='hero' && method==='PUT'){
    const hero={};
    for(const [field,max] of Object.entries({headline:100,accent:100,subtext:600,mobile:600})){
      if(typeof p[field]!=='string'||p[field].length>max)return error('Please check the hero text lengths.');
      hero[field]=p[field].trim();
    }
    if(!hero.headline||!hero.subtext)return error('Main text and subtext are required.');
    await env.DB.prepare(heroTable).run();
    await env.DB.prepare('INSERT INTO portfolio_hero(id,content) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET content=excluded.content').bind(JSON.stringify(hero)).run();
    return json({hero});
  }
  const id=p.id||crypto.randomUUID();
  if(typeof id!=='string'||!validID.test(id)) return error('Invalid ID.');
  if(method==='DELETE') {
    if(!p.id) return error('Missing ID.');
    await env.DB.prepare('DELETE FROM portfolio_v1 WHERE id=?').bind(id).run();
  } else {
    const url=address(clean(p.url,2049)),poster=address(clean(p.poster,2049));
    if(!url|| (p.poster&&!poster)) return error('Use public HTTPS links or a local assets/ filename.');
    const mode=['video','image','link'].includes(p.mode)?p.mode:'auto';
    const media=identify(url,mode);
    const tag=clean(p.tag,60)||({video:'VIDEO',image:'DESIGN',link:'PROJECT'})[media.kind];
    const title=clean(p.title,100)||new URL(url,'https://portfolio.invalid').hostname.replace(/^www\./,'');
    const item={id,title,url,poster,tag,mode,driveFormat:1,description:clean(p.description,500),hidden:p.hidden===true,...media};
    const drive=driveFile(url);
    const key=drive?'drive:'+drive.id:(media.embed || url.split('#')[0]);
    if(drive) {
      const {results}=await env.DB.prepare('SELECT content FROM portfolio_v1 WHERE id<>?').bind(id).all();
      if(results.some(r=>driveFile(JSON.parse(r.content).url)?.id===drive.id)) return error('That Drive file is already in the portfolio. Edit the existing project.',409);
    }
    if(originals.some(o=>o.id!==id && o.url===url)) return error('Already in the original portfolio. Edit that project instead.',409);
    try {
      await env.DB.prepare('INSERT INTO portfolio_v1 (id,content,media) VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET content=excluded.content, media=excluded.media').bind(id,JSON.stringify(item),key).run();
    } catch(e) {
      if(/unique constraint/i.test(e.message)) return error('That link is already in the portfolio.',409);
      throw e;
    }
  }
  return list(env.DB,true);
}
export default {
  async fetch(request,env) {
    if(new URL(request.url).pathname!=='/api/projects') return env.ASSETS.fetch(request);
    try {return await api(request,env)}
    catch {return error('Could not access the portfolio. Check your D1 binding and try again.',503)}
  }
};
