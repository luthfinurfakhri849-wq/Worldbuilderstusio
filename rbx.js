// ===== Impor model Roblox berdasarkan ID (dipakai Toolbox) =====
window.RBX=(()=>{
const U=.28; // 1 stud = 0,28 m
const api=async q=>{const r=await fetch('api/roblox?'+q);
 if(!r.ok){let m='';try{m=(await r.json()).error}catch(e){}
  throw new Error(m||(r.status==404?'Server impor belum ada. Deploy ke Vercel.':'HTTP '+r.status))}
 return r};
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
function geom(pos,nor,uv,idx){const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 if(nor&&nor.length)g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
 if(uv&&uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 if(idx)g.setIndex(idx);
 if(!nor||!nor.length)g.computeVertexNormals();
 return g}
async function draco(buf){
 if(!T.DRACOLoader)await loadScript('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/DRACOLoader.js');
 const l=new T.DRACOLoader();l.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/libs/draco/');
 return new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('draco')),15000);
  try{l.decodeDracoFile(buf,g=>{clearTimeout(t);ok(g)})}catch(e){clearTimeout(t);no(e)}})}
// Format mesh Roblox versi 1 - 7
async function parseMesh(buf){
 const b=new Uint8Array(buf),dv=new DataView(buf),head=new TextDecoder().decode(b.subarray(0,13)),ver=parseFloat(head.slice(8,12));
 const pos=[],nor=[],uv=[];
 if(ver<2){const t=new TextDecoder().decode(b),v=[...t.slice(t.indexOf('[')).matchAll(/\[([^\]]+)\]/g)].map(m=>m[1].split(',').map(Number));
  const k=ver<1.01?.5:1;
  for(let i=0;i+2<v.length;i+=3){pos.push(v[i][0]*k,v[i][1]*k,v[i][2]*k);nor.push(...v[i+1]);uv.push(v[i+2][0],1-v[i+2][1])}
  return geom(pos,nor,uv)}
 const verts=(o,n,size)=>{for(let i=0;i<n;i++,o+=size){const f=k=>dv.getFloat32(o+k*4,true);
  pos.push(f(0),f(1),f(2));nor.push(f(3),f(4),f(5));uv.push(f(6),f(7))}};
 const faces=(o,from,to,size)=>{const a=[];for(let i=from;i<to;i++)for(let k=0;k<3;k++)a.push(dv.getUint32(o+i*size+k*4,true));return a};
 let p=13;
 if(ver>=6){
  while(p+16<=b.length){const tag=new TextDecoder().decode(b.subarray(p,p+8)),cv=dv.getUint32(p+8,true),len=dv.getUint32(p+12,true);p+=16;
   if(tag.startsWith('COREMESH')){
    if(cv==1){const n=dv.getUint32(p,true),o=p+4+n*40,nf=dv.getUint32(o,true);verts(p+4,n,40);return geom(pos,nor,uv,faces(o+4,0,nf,12))}
    return draco(buf.slice(p+4,p+4+dv.getUint32(p,true)))}
   p+=len}
  throw new Error('mesh tidak dikenal')}
 const hs=dv.getUint16(p,true);
 if(ver<4){const vs=dv.getUint8(p+2),fs=dv.getUint8(p+3);let nv,nf,nl=0;
  if(ver<3){nv=dv.getUint32(p+4,true);nf=dv.getUint32(p+8,true)}
  else{nl=dv.getUint16(p+6,true);nv=dv.getUint32(p+8,true);nf=dv.getUint32(p+12,true)}
  const vo=p+hs,fo=vo+nv*vs,lo=fo+nf*fs;verts(vo,nv,vs);
  const end=nl>1?dv.getUint32(lo+4,true):nf;
  return geom(pos,nor,uv,faces(fo,0,end||nf,fs))}
 const nv=dv.getUint32(p+4,true),nf=dv.getUint32(p+8,true),nl=dv.getUint16(p+12,true),bones=dv.getUint16(p+14,true);
 const vo=p+hs,fo=vo+nv*40+(bones?nv*8:0),lo=fo+nf*12;verts(vo,nv,40);
 const end=nl>1?dv.getUint32(lo+4,true):nf;
 return geom(pos,nor,uv,faces(fo,0,end||nf,12))}
async function texture(id){const blob=await (await api('raw='+id)).blob(),url=URL.createObjectURL(blob);
 try{const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});
  const k=Math.min(1,512/Math.max(img.width,img.height)),c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  const t=new T.CanvasTexture(c);t.flipY=false;t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;return t}
 finally{URL.revokeObjectURL(url)}}
function wedge(corner){const A=[-.5,-.5,-.5],B=[.5,-.5,-.5],C=[.5,-.5,.5],D=[-.5,-.5,.5],E=[-.5,.5,.5],F=[.5,.5,.5],G=[.5,.5,-.5];
 const tri=corner?[[A,B,C],[A,C,D],[B,G,C],[C,G,D],[D,G,A],[A,G,B]]
  :[[A,B,C],[A,C,D],[D,C,F],[D,F,E],[A,E,F],[A,F,B],[A,D,E],[B,F,C]];
 return geom(tri.flat(2))}
function primitive(q){
 if(q.shape==0)return new T.SphereGeometry(.5,24,16);
 if(q.shape==2){const g=new T.CylinderGeometry(.5,.5,1,24);g.rotateZ(Math.PI/2);return g}
 if(q.shape==3||q.shape==4)return wedge(q.shape==4);
 return new T.BoxGeometry(1,1,1)}
async function build3D(data,note){
 const cache=new Map(),once=(k,f)=>{if(!cache.has(k))cache.set(k,f().catch(()=>null));return cache.get(k)};
 const root=new T.Group();let done=0,bad=0;
 for(const q of data.parts){
  if(++done%10==1)note('Menyusun '+done+'/'+data.parts.length+'…');
  let g=null,tex=null;
  if(q.mesh){g=await once('m'+q.mesh,async()=>parseMesh(await (await api('raw='+q.mesh)).arrayBuffer()));if(!g)bad++}
  if(q.tex)tex=await once('t'+q.tex,()=>texture(q.tex));
  const neon=q.mat==288,metal=q.mat==1040||q.mat==1088;
  const m=new T.MeshStandardMaterial({color:new T.Color(...(tex?[1,1,1]:q.color)).convertSRGBToLinear(),map:tex,
   roughness:metal?.35:q.mat==272?.3:.8,metalness:metal?.8:0,transparent:q.alpha>0,opacity:1-q.alpha});
  if(neon)m.emissive.copy(m.color);
  let mesh;
  if(g){g=g.clone();
   if(q.scale)g.scale(...q.scale);
   else{g.computeBoundingBox();const c=g.boundingBox.getCenter(new T.Vector3()),s=g.boundingBox.getSize(new T.Vector3());
    g.translate(-c.x,-c.y,-c.z);g.scale(q.s[0]/(s.x||1),q.s[1]/(s.y||1),q.s[2]/(s.z||1))}
   mesh=new T.Mesh(g,m)}
  else{mesh=new T.Mesh(primitive(q),m);mesh.scale.set(...q.s)}
  const r=q.r,M=new T.Matrix4().set(r[0],r[1],r[2],q.p[0], r[3],r[4],r[5],q.p[1], r[6],r[7],r[8],q.p[2], 0,0,0,1);
  const w=new T.Group();M.decompose(w.position,w.quaternion,w.scale);w.name=q.name;
  if(q.offset)mesh.position.set(...q.offset);
  w.add(mesh);root.add(w)}
 root.scale.setScalar(U);root.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(root),c=box.getCenter(new T.Vector3());
 root.position.set(-c.x,-box.min.y,-c.z);
 const top=new T.Group();top.add(root);return{top,bad}}
let busy=false;
async function get(text,note){
 if(busy)return;
 if(run)return note('Matikan Run dulu');
 // terima angka, rbxassetid://123, atau link Creator Store
 const id=(String(text).match(/(?:^\s*|assetid:\/\/|asset\/|library\/|[?&]id=)(\d+)/i)||[])[1];
 if(!id)return note('Masukkan ID model (angka).');
 busy=true;
 try{note('Mengambil model…');
  const data=await (await api('id='+id)).json();
  const{top,bad}=await build3D(data,note);
  const glb=await new Promise(ok=>new T.GLTFExporter().parse(top,ok,{binary:true}));
  const aid=uid(),name=data.name&&data.name!='Model'?data.name:'Roblox '+id;
  await addAsset(aid,name+'.glb',glb);
  const o=build({id:uid(),type:'asset',asset:aid,name,locked:true},world);
  const p=ahead();o.position.set(p.x,0,p.z);put(o,world);select(o);commit();
  const miss=[bad&&bad+' mesh jadi kotak',data.unions&&data.unions+' union jadi kotak',data.skipped&&data.skipped+' part dilewati'].filter(Boolean);
  note(name+' masuk ke Workspace'+(miss.length?' ('+miss.join(', ')+')':''))}
 catch(e){note('Gagal: '+e.message)}
 finally{busy=false}}
let last='';
function ui(box){const row=document.createElement('div');row.style.cssText='display:flex;gap:6px;margin:4px 0';
 const inp=document.createElement('input');inp.placeholder='ID model Roblox';inp.inputMode='numeric';
 inp.style.cssText='flex:1;min-width:0;box-sizing:border-box;font-size:12px;padding:5px 8px';
 const b=document.createElement('button');b.textContent='Get';
 const note=m=>{last=m;const el=document.getElementById('rbxNote');if(el)el.textContent=m;say(m)};
 b.onclick=()=>get(inp.value,note);inp.onkeydown=e=>{if(e.key=='Enter')b.onclick()};
 const n=document.createElement('div');n.id='rbxNote';n.textContent=last;n.style.cssText='font-size:10px;color:#9aa0a6';
 row.append(inp,b);box.append(row,n)}
// objek terkunci: boleh dipilih, tidak boleh disalin atau dihapus
const locked=o=>{let r=false;o.traverse(c=>{if(c.userData.locked)r=true});return r};
const free=list=>{const l=list.filter(o=>!locked(o));if(l.length<list.length)say('Model Roblox tidak bisa diduplikat atau dihapus');return l};
return{ui,get,locked,free,parseMesh}})();
