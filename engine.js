// Mesin perintah: menjalankan tool MCP pada scene.
(()=>{
const num=(v,d,lo=-500,hi=500)=>Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):d;
const vec=(v,d,lo,hi)=>d.map((x,i)=>num(v&&v[i],x,lo,hi));
const get=id=>{const o=find(String(id));if(!o)throw Error('Objek '+id+' tidak ditemukan');return o};
const rad=Math.PI/180,isColor=c=>/^#[0-9a-f]{6}$/i.test(c);
function look(d,a){if(isColor(a.color))d.color=a.color;const m=MATS.find(x=>x[0]==a.material);if(m)d.mat=m[0];
 if(a.glow!==undefined)d.glow=num(a.glow,0,0,3);if(a.transparency!==undefined)d.alpha=num(a.transparency,0,0,.85);
 if(a.roughness!==undefined||a.metalness!==undefined)d.pbr=MAT.clean({...d.pbr,rough:a.roughness??d.pbr?.rough,metal:a.metalness??d.pbr?.metal})}
// arahkan kamera ke objek baru
function frame(ids){const b=new T.Box3();ids.forEach(id=>{const o=find(id);o.updateMatrixWorld(true);b.expandByObject(o)});
 if(b.isEmpty()||run)return;const c=b.getCenter(V()),r=Math.max(4,b.getSize(V()).length());
 cam.position.set(c.x,c.y+r*.6,c.z+r*1.3);yaw=0;pitch=-Math.atan2(.6,1.3)}
const tools={
 inspect_scene(){const l=[];world.traverse(o=>{const d=o.userData;if(d.id&&l.length<150&&(o.parent==world||o.parent.userData.type!='model'))l.push({id:d.id,name:o.name,type:d.type,position:o.position.toArray().map(n=>+n.toFixed(2))})});return{project:pname,objects:l}},
 create_model(a){const parts=(a.parts||[]).slice(0,60),at=(a.positions||[]).slice(0,100);
  if(!parts.length||!at.length)throw Error('parts dan positions wajib diisi');if(parts.length*at.length>600)throw Error('Maksimal 600 part per panggilan');
  const bad=parts.find(q=>!Object.hasOwn(geo,q.shape));if(bad)throw Error('Bentuk tidak ada: '+bad.shape+'. Pilihan: '+Object.keys(geo));
  const out={ids:at.map((p,i)=>{const kids=parts.map(q=>{const n={id:uid(),type:'part',shape:q.shape,name:String(q.name||q.shape).slice(0,40),p:vec(q.position,[0,0,0]),s:vec(q.size,[1,1,1],.05,500),r:vec(q.rotation,[0,0,0],-360,360).map(x=>x*rad),color:'#cccccc',mat:'Polos',alpha:0,vis:true,cs:q.cs!==false};look(n,q);return n});
   const g=build({id:uid(),type:'model',name:String(a.name||'Model').slice(0,40)+' '+(i+1),p:vec(p,[0,0,0]),kids},world);g.updateMatrixWorld(true);const low=new T.Box3().setFromObject(g).min.y;if(low<-.01&&g.position.y>=0)g.position.y-=low;
   return g.userData.id})};frame(out.ids);return out},
 create_prefab(a){const k=num(a.scale,1,.1,10),kind=String(a.kind||''),col=isColor(a.color)?a.color:null;
  const src=(window.LIB&&LIB.build(kind,col))||null;
  const map=q=>({name:q.name,shape:q.shape,position:q.p.map(v=>v*k),size:q.s.map(v=>v*k),rotation:(q.r||[0,0,0]).map(v=>v/Math.PI*180),color:q.color,material:q.mat,glow:q.glow,transparency:q.alpha});
  const parts=src?src.parts.map(map):PREFAB(kind,col).map(q=>({...q,position:q.position.map(v=>v*k),size:q.size.map(v=>v*k)}));
  return tools.create_model({name:src?src.name:kind,positions:a.positions?.length?a.positions:[[0,0,0]],parts})},
 list_models(){const out={prefabs:Object.keys(PREFAB)};
  if(window.LIB){out.categories=LIB.cats();out.total=LIB.list.length;
   out.usage='create_prefab dengan kind = nama model (mis. "Mobil Sport", "Pohon Palem", "Softbox"). Tambahkan color #rrggbb untuk mewarnai bagian utama.'}
  return out},
 update_objects(a){const list=(a.ids||[]).map(get);for(const o of list){if(a.position)o.position.fromArray(vec(a.position,o.position.toArray()));
   if(a.rotation)o.rotation.set(...vec(a.rotation,[0,0,0],-360,360).map(x=>x*rad));if(a.scale!==undefined)o.scale.multiplyScalar(num(a.scale,1,.05,20));
   o.traverse(c=>{const d=c.userData;if(d.type=='part'&&(!a.only||c.name.toLowerCase().includes(String(a.only).toLowerCase()))){look(d,a);paint(c)}})}return{updated:list.length}},
 delete_objects(a){const list=(a.ids||[]).map(get).filter(o=>!RBX.locked(o));if(!confirm('AI ingin menghapus '+list.length+' objek. Lanjutkan?'))return{cancelled:true};tc.detach();list.forEach(o=>o.parent.remove(o));sel=[];return{deleted:list.length}},
 animate_object(a){const o=get(a.id),dur=num(a.duration,2,.1,120);
  const keys=(a.keys||[]).slice(0,60).map(k=>({t:num(k.t,0,0,dur),p:vec(k.position,[0,0,0]),r:vec(k.rotation,[0,0,0],-3600,3600),s:vec(k.scale,[1,1,1],.05,20)}));
  if(keys.length<2)throw Error('Minimal 2 keyframe');
  const n=build({id:uid(),type:'animation',name:'Animasi AI',anim:{dur,delay:0,repeat:1,loop:!!a.loop,reverse:false,easing:'Smooth',keys}},world);put(n,o);return{animation:n.userData.id}}};
window.CMD={external(name,args){
 if(run)throw Error('Studio sedang Play Mode');
 if(name=='undo_action'){if(!hist[hi-1])throw Error('Tidak ada yang bisa dibatalkan');step(-1);return{undone:true,project:pname}}
 if(!Object.hasOwn(tools,name))throw Error('Tool tidak dikenal');
 let out,error;try{out=tools[name](args||{})}catch(e){error=e}
 if(name!='inspect_scene'&&!(out&&out.cancelled))commit();
 if(error)throw error;return out}};
})();
