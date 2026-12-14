/* Public expansion: only explicitly published data. */
window.Reflections=(()=>{
 const publicUrl=new URL('../reflections-public.json',document.currentScript.src);
 const norm=s=>String(s||'').normalize('NFKC').replace(/\s/g,'');
 const key='sparks.public.expansion.v36';
 async function read(){const r=await fetch(publicUrl,{cache:'no-cache'});if(!r.ok)return {guests:[],selected:[]};const p=await r.json();if(p.format!=='SPARKS-REFLECTIONS-PUBLIC'||!Array.isArray(p.guests))return {guests:[],selected:[]};const guests=p.guests.filter(g=>g.playable===true).map(g=>({...clean(g),publicOnly:true,thumbnail:image(g.thumbnail),expansion:g.expansion||{}}));let selected=[];try{selected=JSON.parse(sessionStorage.getItem(key)||'[]')}catch{};return {guests,selected:guests.filter(g=>Array.isArray(selected)&&selected.includes(g.id)&&(!g.hiddenParentId||g.secretPlayable&&selected.includes(g.hiddenParentId))).map(g=>g.id)};}
 const save=async v=>{const d=await read();sessionStorage.setItem(key,JSON.stringify(d.guests.filter(g=>v.selected.includes(g.id)&&(!g.hiddenParentId||g.secretPlayable&&v.selected.includes(g.hiddenParentId))).map(g=>g.id)));};
 const image=v=>typeof v==='string'&&/^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(v)?v:'';
 function pairLayout(v){const n=(x,d,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,x)):d;const person=(p,x)=>({x:n(p?.x,x,-100,200),y:n(p?.y,50,-100,200),z:n(p?.z,1,.2,3),flip:p?.flip===true,art:Math.round(n(p?.art,0,0,999))});return {guest:person(v?.guest,66),front:person(v?.front,34),frontOnTop:v?.frontOnTop!==false,defaultPair:v?.defaultPair===true};}function clean(g){if(!g||typeof g.name!=='string'||!g.name.trim())throw Error('探索者名がありません');const id=String(g.id||crypto.randomUUID());const imageMaster={};for(const p of ['face','bust','knee','full','thumb','formation','cutin','card','crew','banner']){const v=g.imageMaster?.[p];if(v&&['x','y','zoom'].every(k=>Number.isFinite(v[k])))imageMaster[p]={x:Math.max(0,Math.min(100,v.x)),y:Math.max(0,Math.min(100,v.y)),zoom:Math.max(.1,Math.min(12,v.zoom))}}return {id,pairLayout:pairLayout(g.pairLayout),hiddenParentId:String(g.hiddenParentId||''),secretPlayable:g.secretPlayable===true,name:g.name.trim(),roman:String(g.roman||''),quote:String(g.quote||''),imageMaster,first:'GUEST_'+id.replace(/[^a-z0-9]/gi,'').toUpperCase(),player:String(g.player||''),scenario:String(g.scenario||''),ho:String(g.ho||''),role:String(g.role||''),description:String(g.description||''),partner:String(g.partner||''),color:/^#[0-9a-f]{6}$/i.test(g.color)?g.color:'#888888',image:image(g.image),playable:g.playable===true,profile:{'年齢':String(g.profile?.['年齢']||''),'身長':String(g.profile?.['身長']||''),'シナリオ':String(g.scenario||''),'HO':String(g.ho||''),'職業':String(g.job||g.profile?.['職業']||'')},job:String(g.job||g.profile?.['職業']||''),costumes:(Array.isArray(g.costumes)?g.costumes:[]).map(a=>({name:String(a.name||'差分'),image:image(a.image)})).filter(a=>a.image),personality:Object.fromEntries(Object.entries(g.personality||{}).filter(([k,v])=>typeof v==='string')),status:Object.fromEntries(Object.entries(g.status||{}).filter(([k,v])=>['STR','CON','POW','DEX','APP','SIZ','INT','EDU'].includes(k)&&Number.isFinite(v)))}}
 async function roster(base){if(new URLSearchParams(location.search).get('side')!=='reverse')return base;try{const d=await read(),names=new Set(base.map(c=>norm(c.name)));return base.concat(d.guests.filter(g=>g.playable&&(!g.hiddenParentId||g.secretPlayable===true)&&d.selected.includes(g.id)&&!names.has(norm(g.name))).map(clean))}catch(e){console.warn('REFLECTIONS',e);return base}}
 // Public files are display-only; never merge them into the private database.
 function publicRecord(g){const c=clean(g);return {id:c.id,pairLayout:c.pairLayout,name:c.name,roman:c.roman,player:c.player,scenario:c.scenario,ho:c.ho,job:c.job,role:c.role,partner:c.partner,color:c.color,quote:c.quote,description:c.description,image:c.image,thumbnail:image(g.thumbnail),costumes:c.costumes,profile:c.profile,personality:c.personality,status:c.status,statusMax:Number(g.statusMax)||20};}
 async function readDisplay(){return read();}

 // Display derivatives only: originals in IndexedDB are never changed.
 async function resizeArt(source,max,quality=.88){
   if(!source||!/^data:image\/(png|jpeg|webp|gif);base64,/i.test(source)||/^data:image\/gif;/i.test(source))return source;
   const im=new Image();im.src=source;await im.decode();
   const scale=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));
   const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.naturalWidth*scale));cv.height=Math.max(1,Math.round(im.naturalHeight*scale));
   try{const ctx=cv.getContext('2d');if(!ctx)return source;ctx.drawImage(im,0,0,cv.width,cv.height);const out=cv.toDataURL('image/webp',quality);return /^data:image\/webp;base64,/.test(out)&&out.length<source.length?out:source;}finally{cv.width=cv.height=1;}
 }
 async function safeResize(src,max,q){try{return await resizeArt(src,max,q)}catch(e){console.warn('Image optimization skipped',e);return src}}
 async function optimizedPublic(g){const c=publicRecord(g);c.thumbnail=await safeResize(c.image,480,.86);c.image=await safeResize(c.image,2000,.91);for(const a of c.costumes)a.image=await safeResize(a.image,2000,.91);return c;}
 const thumbCache=new Map();let thumbQueue=Promise.resolve();
 function thumbSource(src){if(!src||!src.startsWith('data:image/'))return Promise.resolve(src);if(thumbCache.has(src))return thumbCache.get(src);const task=thumbQueue.then(()=>safeResize(src,480,.86));thumbQueue=task.catch(()=>{});thumbCache.set(src,task);if(thumbCache.size>40)thumbCache.delete(thumbCache.keys().next().value);return task;}
 function lazyThumb(img,src){if(!src)return;const run=()=>thumbSource(src).then(v=>{if(img.isConnected){img.src=v;}});img.decoding='async';img.loading='lazy';if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();run()}},{rootMargin:'150px'});observer.observe(img); }else run();}
 return {publicEdition:true,pairLayout,norm,read,save,clean,roster,publicRecord,readDisplay,optimizedPublic,lazyThumb};
})();

/*CREW60*/
;(()=>{
 const api=window.Reflections
 if(!api||typeof api.roster!=='function'||!location.pathname.endsWith('/games/SPARKS-ARCADE.html')||new URLSearchParams(location.search).get('side')!=='reverse')return
 const norm=v=>String(v||'').normalize('NFKC').replace(/\s/g,'')
 async function ordered(base){
  const all=await api.roster(base)
  if(!Array.isArray(all)||!base.length)return all
  const guest=all.find(c=>c.playable===true&&!c.hiddenParentId&&norm(c.partner))
  if(!guest)return all
  const pair=all.find(c=>c!==guest&&c.playable!==true&&[c.first,c.name,c.slug].some(v=>norm(v)===norm(guest.partner)))
  if(!pair)return all
  return [pair,guest,...all.filter(c=>c!==guest&&c!==pair)]
 }
 window.Reflections={...api,roster:ordered}
})()
