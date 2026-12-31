// ===== 1× CLICK — duplicate placement mode (touch + mouse, ghost preview, undo/redo) =====
window.DUPE=(()=>{
const C=R.domElement,gG=new T.Group();S.add(gG);
const gm=new T.MeshBasicMaterial({color:'#39d0ff',transparent:true,opacity:.4,depthWrite:false});
const ray=new T.Raycaster();ray.layers.enableAll();
let on=false,ghost=null,src=null,pid=null,movedD=0,sx=0,sy=0;
const off=new T.Vector3();
const ndc=e=>{const b=rot?{left:0,top:0,width:C.clientWidth,height:C.clientHeight}:C.getBoundingClientRect(),[px,py]=at(e);
 return{x:(px-b.left)/b.width*2-1,y:1-(py-b.top)/b.height*2}};
const seen=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
function pick(e){ray.setFromCamera(ndc(e),cam);
 const hit=ray.intersectObjects(world.children,true).find(h=>seen(h.object));
 return hit}
function toggle(b){if(run)return say('Matikan Run dulu');on=!on;
 if(b)b.classList.toggle('on',on);
 if(!on)clear();
 else{mode='select';for(const k in tools)tools[k].classList.toggle('on',k=='select');refresh()}
 say(on?'1× Click ON — sentuh objek terpilih lalu geser untuk menduplikat':'1× Click OFF — kembali ke mode Pilih')}
function clear(){if(ghost){gG.remove(ghost);ghost=null}src=null;pid=null;off.set(0,0,0);movedD=0}
function down(e){if(!on||tc.dragging||run||!sel.length)return false;
 const hit=pick(e);if(!hit)return false;
 // target = leluhur teratas dari titik sentuh yang ada di dalam seleksi
 let t=null;for(let p=hit.object;p&&p!=world;p=p.parent)if(sel.includes(p))t=p;
 if(!t||!RBX.free([t]).length)return false;
 src=t;pid=e.pointerId;sx=e.clientX;sy=e.clientY;movedD=0;
 off.copy(src.getWorldPosition(new T.Vector3())).sub(hit.point);
 ghost=build(ser(src),gG,true);
 ghost.traverse(m=>{if(m.isMesh){m.material=gm;m.castShadow=false;m.receiveShadow=false}m.userData.type='ghost'});
 ghost.position.copy(src.getWorldPosition(new T.Vector3()));
 return true}
function move(e){if(!ghost||pid!==e.pointerId)return false;
 movedD=Math.max(movedD,Math.hypot(e.clientX-sx,e.clientY-sy));
 if(movedD<6)return true;
 ray.setFromCamera(ndc(e),cam);
 const hit=ray.intersectObjects(world.children,true).find(h=>seen(h.object)&&!h.object.userData.fx);
 let p=hit?hit.point.clone():new T.Vector3();
 if(!hit&&!ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),p))return true;
 p.add(off);
 const sn=(+$('mi').value)||0;
 if(sn>0){p.x=Math.round(p.x/sn)*sn;p.z=Math.round(p.z/sn)*sn}
 ghost.position.copy(p);return true}
function up(e){if(pid!==e.pointerId)return false;
 if(ghost&&movedD>=6&&e.type=='pointerup'&&!run)place();
 clear();return true}
function place(){const wp=ghost.position.clone(),wq=ghost.quaternion.clone(),ws=ghost.scale.clone();
 const sp=src.getWorldPosition(new T.Vector3());
 const dup=build(ser(src),world,true);
 dup.position.copy(wp);dup.quaternion.copy(wq);dup.scale.copy(ws);
 if(dup.position.distanceTo(sp)<.25)dup.position.x+=(+$('mi').value||1);
 put(dup,src.parent);select(dup);commit();say('Duplikat ditempatkan: '+dup.name)}
return{toggle,down,move,up,get on(){return on}}})();
