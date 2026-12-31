// ===== TOOLBOX PRO — pencarian, kategori, favorit, terakhir, thumbnail 3D,
// drag & drop, pratinjau 3D, detail aset, indikator muat =====
window.insertModel=(name,at)=>{
 if(run)return say('Matikan Run dulu');
 const m=window.LIB&&LIB.find(name);if(!m)return say('Model tidak ada: '+name);
 const kids=m.parts.map((q,i)=>({id:uid(),type:'part',shape:q.shape,name:q.name||m.name+' '+(i+1),
  mat:q.mat,p:[...q.p],s:[...q.s],r:[...(q.r||[0,0,0])],color:q.color,alpha:q.alpha||0,glow:q.glow||0,
  cs:q.cs!==false,rs:q.cs!==false,vis:true}));
 const node={id:uid(),type:'model',name:m.name+' '+(nodes(world).length+1),kids};
 if(m.light)node.light={...m.light};
 const o=build(node,world,true);
 if(at)o.position.copy(at);
 else{const p=ahead();o.position.set(p.x,Math.max(0,p.y),p.z)}
 o.updateMatrixWorld(true);
 const low=new T.Box3().setFromObject(o).min.y;
 if(low<-.01&&o.position.y>=0)o.position.y-=low;
 let par=world,p2=sel&&sel[sel.length-1];
 while(p2&&p2!=world&&p2.userData.type!='folder')p2=p2.parent;
 if(p2&&p2!=world)par=p2;
 put(o,par);select(o);commit();refresh();
 try{const r=JSON.parse(localStorage.getItem('wbs-recent')||'[]').filter(x=>x!=name);
  r.unshift(name);localStorage.setItem('wbs-recent',JSON.stringify(r.slice(0,12)))}catch(e){}
 say(m.name+' ditambahkan');return o};

window.TBX=(()=>{
const favGet=()=>{try{return JSON.parse(localStorage.getItem('wbs-fav')||'[]')}catch(e){return[]}};
const favSet=a=>{try{localStorage.setItem('wbs-fav',JSON.stringify(a))}catch(e){}};
const recGet=()=>{try{return JSON.parse(localStorage.getItem('wbs-recent')||'[]')}catch(e){return[]}};
let cat='Semua',q='',thumbs=new Map(),queue=[],pumping=false,el=null,grid=null,cnt=null;
const CATS=['Semua','★ Favorit','⟲ Terakhir',...(window.LIB?Object.keys(LIB.cats()):[])];
// --- renderer thumbnail 3D ---
let tr=null,ts=null,tc=null;
function ensureTr(){if(tr)return;
 tr=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 tr.setSize(128,128);tr.setPixelRatio(1);tr.outputEncoding=T.sRGBEncoding;
 ts=new T.Scene();tc=new T.PerspectiveCamera(35,1,.1,2000);
 ts.add(new T.HemisphereLight(0xffffff,0x555544,.95));
 const d=new T.DirectionalLight(0xffffff,.95);d.position.set(3,6,4);ts.add(d);
 const d2=new T.DirectionalLight(0xdde6ff,.35);d2.position.set(-4,2,-3);ts.add(d2)}
function genThumb(m){if(thumbs.has(m.name))return thumbs.get(m.name);ensureTr();
 const tmp=new T.Group();
 const grp=build({type:'model',name:'_t',kids:m.parts.map(q=>({type:'part',shape:q.shape,name:q.name||q.shape,
  mat:q.mat,p:q.p,s:q.s,r:q.r||[0,0,0],color:q.color,alpha:q.alpha||0,glow:q.glow||0,cs:false,rs:false}))},tmp,true);
 ts.add(tmp);tmp.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(tmp),c=b.getCenter(new T.Vector3()),r=Math.max(.001,b.getSize(new T.Vector3()).length());
 tc.position.set(c.x+r*.72,c.y+r*.55,c.z+r*.72);tc.lookAt(c);
 tr.render(ts,tc);const url=tr.domElement.toDataURL();
 ts.remove(tmp);thumbs.set(m.name,url);return url}
function pump(){if(!queue.length){pumping=false;updCount();renderGridIf();return}
 const m=queue.shift();try{genThumb(m)}catch(e){}
 updCount();if(grid)renderGrid();setTimeout(pump,16)}
function requestThumbs(list){let added=0;
 list.forEach(m=>{if(!thumbs.has(m.name)&&!queue.find(x=>x.name==m.name)){queue.push(m);added++}});
 if(added&&!pumping){pumping=true;setTimeout(pump,16)}updCount()}
function updCount(){if(cnt)cnt.textContent=queue.length?'— memuat thumbnail '+queue.length+'…':'— '+LIB.list.length+' model'}
function renderGridIf(){if(grid)renderGrid()}
// --- grid ---
function models(){let l=LIB.list;
 if(cat=='★ Favorit'){const f=favGet();l=l.filter(m=>f.includes(m.name))}
 else if(cat=='⟲ Terakhir')l=recGet().map(n=>LIB.find(n)).filter(Boolean);
 else if(cat!='Semua')l=l.filter(m=>m.cat==cat);
 if(q)l=l.filter(m=>(m.name+' '+m.desc+' '+m.cat).toLowerCase().includes(q));
 return l}
function renderChips(){const bar=el.querySelector('#tbcChips');bar.innerHTML='';
 CATS.forEach(c=>{const b=document.createElement('button');b.textContent=c;
  b.className=cat==c?'on':'';b.onclick=()=>{cat=c;renderChips();renderGrid()};bar.append(b)})}
function renderGrid(){if(!grid)return;grid.innerHTML='';
 const l=models();
 l.forEach(m=>{const it=document.createElement('div');it.className='tbi';
  const f=favGet().includes(m.name);
  it.innerHTML='<button class="e" title="Pratinjau 3D">'+icon('eye')+'</button>'+
   '<button class="f'+(f?' on':'')+'" title="Favorit">'+icon('star')+'</button>'+
   (thumbs.has(m.name)?'<img alt="" src="'+thumbs.get(m.name)+'">':'<div style="height:54px;display:flex;align-items:center;justify-content:center"><span class=spin></span></div>')+
   '<b>'+esc(m.name)+'</b><small>'+esc(m.cat)+'</small>';
  const star=it.querySelector('.f'),eye=it.querySelector('.e');
  star.onclick=ev=>{ev.stopPropagation();const a=favGet(),i=a.indexOf(m.name);
   if(i>=0)a.splice(i,1);else a.unshift(m.name);favSet(a);renderGrid()};
  eye.onclick=ev=>{ev.stopPropagation();preview(m)};
  it.onclick=()=>insertModel(m.name);
  it.onpointerdown=ev=>{if(ev.target.closest&&ev.target.closest('button'))return;
   dragMaybe(m,ev)};
  grid.append(it)});
 requestThumbs(l)}
// --- drag & drop ---
function dragMaybe(m,ev){
 if(window.DUPE&&DUPE.on)return;
 let started=false,g=null,dropped=false;
 const sx=ev.clientX,sy=ev.clientY;
 const ray2=new T.Raycaster();ray2.layers.enableAll();
 const C=R.domElement;
 const ndc2=e2=>{const b=rot?{left:0,top:0,width:C.clientWidth,height:C.clientHeight}:C.getBoundingClientRect(),[px,py]=at(e2);
  return{x:(px-b.left)/b.width*2-1,y:1-(py-b.top)/b.height*2}};
 const seen2=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
 const mv=e2=>{if(started&&window.DUPE&&DUPE.on)return end(false);
  if(!started&&Math.hypot(e2.clientX-sx,e2.clientY-sy)<12)return;
  if(!started){started=true;
   const mm=LIB.find(m.name);
   g=new T.Group();S.add(g);
   build({type:'model',name:'_d',kids:mm.parts.map(q2=>({type:'part',shape:q2.shape,name:q2.name||q2.shape,
    mat:q2.mat,p:q2.p,s:q2.s,r:q2.r||[0,0,0],color:q2.color,alpha:q2.alpha||0,glow:q2.glow||0,cs:false,rs:false}))},g,true);
   g.traverse(x=>x.userData.type='ghost');g.visible=false}
  e2.preventDefault&&e2.preventDefault();
  ray2.setFromCamera(ndc2(e2),cam);
  const hit=ray2.intersectObjects(world.children,true).find(h=>seen2(h.object)&&!h.object.userData.fx);
  let p=hit?hit.point.clone():new T.Vector3();
  if(!hit&&!ray2.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),p))return;
  g.visible=true;g.position.copy(p);dropped=true;window._tbxDrop=p.clone()};
 const end=place=>{window.removeEventListener('pointermove',mv);
  window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancel);
  if(g)S.remove(g);
  if(place&&dropped&&window._tbxDrop&&!run)insertModel(m.name,window._tbxDrop);
  g=null;window._tbxDrop=null};
 const up=e2=>end(true),cancel=()=>end(false);
 window.addEventListener('pointermove',mv);
 window.addEventListener('pointerup',up,{once:true});
 window.addEventListener('pointercancel',cancel,{once:true})}
// --- pratinjau 3D ---
function preview(m){const old=document.getElementById('tbv');if(old)old.remove();
 const tmp=new T.Group();
 build({type:'model',name:'_p',kids:m.parts.map(q2=>({type:'part',shape:q2.shape,name:q2.name||q2.shape,
  mat:q2.mat,p:q2.p,s:q2.s,r:q2.r||[0,0,0],color:q2.color,alpha:q2.alpha||0,glow:q2.glow||0,cs:false,rs:false}))},tmp,true);
 tmp.updateMatrixWorld(true);
 const bb=new T.Box3().setFromObject(tmp),dim=bb.isEmpty()?null:bb.getSize(new T.Vector3());
 const ov=document.createElement('div');ov.id='tbv';
 ov.innerHTML='<div class=card><b>'+esc(m.name)+'</b> <small>· '+esc(m.cat)+'</small>'+
  '<canvas id=tbc width=240 height=240></canvas>'+
  '<p class=det style="font-size:11px;color:#9aa0a6;margin:6px 0">'+esc(m.desc)+'<br>'+m.parts.length+' part · '+
  (dim?dim.x.toFixed(1)+'×'+dim.y.toFixed(1)+'×'+dim.z.toFixed(1)+' m':'')+' · geser kanvas untuk memutar</p>'+
  '<div><button id=tbAdd style="background:#1769d2">Masukkan ke Scene</button> <button id=tbX>Tutup</button></div></div>';
 document.body.append(ov);
 const pv=new T.WebGLRenderer({canvas:ov.querySelector('#tbc'),antialias:true,alpha:true});
 pv.setSize(240,240,false);pv.setPixelRatio(Math.min(devicePixelRatio||1,2));pv.outputEncoding=T.sRGBEncoding;
 const ps=new T.Scene();
 ps.add(new T.HemisphereLight(0xffffff,0x555544,.95));
 const d1=new T.DirectionalLight(0xffffff,.95);d1.position.set(3,6,4);ps.add(d1);
 ps.add(tmp);
 const bbx=new T.Box3().setFromObject(tmp),cc=bbx.getCenter(new T.Vector3()),rr=Math.max(.001,bbx.getSize(new T.Vector3()).length());
 const pc=new T.PerspectiveCamera(35,1,.1,3000);
 pc.position.set(cc.x+rr*.72,cc.y+rr*.55,cc.z+rr*.72);pc.lookAt(cc);
 let ry=0,dragging=false,lx=0,raf;
 const loop=()=>{if(!ov.isConnected){pv.dispose();return}
  if(!dragging)ry+=.008;
  tmp.rotation.y=ry;pv.render(ps,pc);raf=requestAnimationFrame(loop)};
 loop();
 const cnv=ov.querySelector('#tbc');cnv.style.touchAction='none';
 cnv.onpointerdown=e=>{dragging=true;lx=e.clientX;cnv.setPointerCapture(e.pointerId)};
 cnv.onpointermove=e=>{if(dragging)ry+=(e.clientX-lx)*.012;lx=e.clientX};
 cnv.onpointerup=cnv.onpointercancel=()=>dragging=false;
 ov.onclick=e=>{if(e.target==ov)close()};
 ov.querySelector('#tbX').onclick=close;
 ov.querySelector('#tbAdd').onclick=()=>{insertModel(m.name);close()};
 function close(){cancelAnimationFrame(raf);pv.dispose();ov.remove()}}
// --- UI utama ---
function ui(box){el=box;box.innerHTML='';
 const head=document.createElement('div');head.style.cssText='display:flex;align-items:center;gap:6px;margin:4px 0';
 head.innerHTML='<b style="font-size:12px">Toolbox Pro</b><span id=tbcCount style="font-size:10px;color:#9aa0a6"></span>';
 box.append(head);cnt=head.querySelector('#tbcCount');
 if(window.RBX)RBX.ui(box);
 const si=document.createElement('input');si.placeholder='Cari model… (mis. mobil, pohon, softbox)';
 si.style.cssText='width:100%;box-sizing:border-box;font-size:12px;padding:5px 8px';
 si.oninput=()=>{q=si.value.toLowerCase().trim();renderGrid()};box.append(si);
 const chips=document.createElement('div');chips.id='tbcChips';chips.className='chips';box.append(chips);
 grid=document.createElement('div');grid.className='tbgrid';box.append(grid);
 renderChips();renderGrid()}
return{ui}})();
