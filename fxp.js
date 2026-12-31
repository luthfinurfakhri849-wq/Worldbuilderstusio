// ===== FX PRO — 10 fitur rendering lanjutan (Noise, Softbox, Bump, Scatter,
// Roughness, Air, Lampu Praktikal, Uap/Berkas, DOF, Color Grade) =====
window.FXP=(()=>{
const cfg={master:true,dof:false,focus:12,aperture:.55,maxblur:16,grade:true,exposure:1,contrast:1.06,sat:1.05,temp:0,vig:.18,grain:.02,
 practical:true,sunDim:1,water:true,waveSpeed:1,waveScale:1.2,quality:'Seimbang',
 noise:{mode:'bump',scale:6,oct:4,contrast:1,seed:7,bump:.6,mix:.45},
 sc:{count:80,radius:6,svar:.4,rot:180,seed:1}};
try{const s=JSON.parse(localStorage.getItem('wbs-fxp')||'{}');
 ['master','dof','grade','water','practical'].forEach(k=>{if(s[k]!==undefined)cfg[k]=s[k]});
 ['focus','aperture','maxblur','exposure','contrast','sat','temp','vig','grain','sunDim','waveSpeed','waveScale'].forEach(k=>{if(typeof s[k]=='number')cfg[k]=s[k]});
 if(s.quality)cfg.quality=s.quality;Object.assign(cfg.noise,s.noise||{});Object.assign(cfg.sc,s.sc||{})}catch(e){}
const save=()=>{try{localStorage.setItem('wbs-fxp',JSON.stringify(cfg))}catch(e){}};
const mulberry32=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

// --- tekstur prosedural ---
const steamTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.5,'rgba(255,255,255,.32)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const steamGeo=new T.PlaneGeometry(1,1);
function rippleNormal(s,ph){const c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d'),img=g.createImageData(s,s);
 const h=(x,y)=>Math.sin(x*.55+ph)*.5+Math.sin(y*.42+1.7+ph)*.35+Math.sin((x+y)*.3+4.2)*.3+Math.sin(Math.hypot(x-s/2,y-s/2)*.24)*.4;
 for(let y=0;y<s;y++)for(let x=0;x<s;x++){const i=(y*s+x)*4,hx=(h(x+1,y)-h(x-1,y))*.5,hy=(h(x,y+1)-h(x,y-1))*.5,nx=-hx,ny=-hy,nz=1,l=Math.hypot(nx,ny,nz);
  img.data[i]=(nx/l*.5+.5)*255;img.data[i+1]=(ny/l*.5+.5)*255;img.data[i+2]=(nz/l*.5+.5)*255;img.data[i+3]=255}
 g.putImageData(img,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(6,6);return t}
const wTex=rippleNormal(256,0),wTex2=rippleNormal(256,2.4);

// --- air (refraction-style normal animasi) ---
let waterSet=new Set(),lastScan=0;
function waterScan(){waterSet.clear();world.traverse(o=>{const d=o.userData;if(d&&d.type=='part'&&d.mat=='Air')waterSet.add(o.material)});
 waterSet.forEach(m=>{if(!m.normalMap){m.normalMap=wTex;m.roughness=Math.min(m.roughness==null?.5:m.roughness,.16);m.metalness=Math.max(m.metalness,.06);m.needsUpdate=true}})}
function waterOff(){waterSet.forEach(m=>{m.normalMap=null;m.needsUpdate=true});waterSet.clear()}

// --- registry lampu & fx ---
const steam=[],godrays=[],flicker=[];let shadowLights=0,sunBase=null;
function attachLight(o){const q=o.userData.light||{};
 if(q.fx)return attachFx(o);
 let L;
 if(q.kind=='rect'&&T.RectAreaLight){T.RectAreaLightUniformsLib&&T.RectAreaLightUniformsLib.init();L=new T.RectAreaLight(q.color||'#fff4e0',q.intensity==null?.9:q.intensity,q.w||2,q.h||1.4)}
 else{L=new T.PointLight(q.color||'#ffd9a0',q.intensity==null?1.2:q.intensity,q.distance||16,2);
  if(cfg.practical&&shadowLights<2){L.castShadow=true;L.shadow.mapSize.set(512,512);L.shadow.bias=-.004;shadowLights++}}
 L.position.fromArray(q.p||[0,0,0]);o.add(L);o.lightRef=L;
 if(q.flicker)flicker.push({L,base:L.intensity,ph:Math.random()*9});return L}
function attachFx(o){const q=o.userData.fx||((o.userData.light&&o.userData.light.fx)?o.userData.light:null);
 if(!q)return;if(q.fx=='steam')makeSteam(o,q);else if(q.fx=='godray')makeGodray(o,q)}
function makeSteam(o,q){const g=new T.Group();g.position.fromArray(q.p||[0,0,0]);o.add(g);
 const mats=[],n=Math.max(2,Math.min(14,q.density||6));
 for(let i=0;i<n;i++){const m=new T.MeshBasicMaterial({map:steamTex,transparent:true,depthWrite:false,opacity:q.opacity==null?.4:q.opacity,color:q.color||'#e8f0f4'});mats.push(m);
  const pl=new T.Mesh(steamGeo,m);pl.position.set((Math.random()-.5)*.8,(q.height||4)*i/n,(Math.random()-.5)*.8);
  pl.scale.setScalar((q.size||2)*(.7+Math.random()*.6));pl.userData.ph=Math.random();pl.userData.fx=1;g.add(pl)}
 steam.push({o,g,mats,q})}
function makeGodray(o,q){const g=new T.Group();g.position.fromArray(q.p||[0,0,0]);o.add(g);
 const geo=new T.ConeGeometry(1,1,24,1,true);geo.translate(0,-.5,0);
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{col:{value:new T.Color(q.color||'#ffe9b0')},op:{value:q.opacity==null?.25:q.opacity}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 col;uniform float op;varying vec2 vUv;void main(){float a=pow(vUv.y,1.4)*op;gl_FragColor=vec4(col,a);}'});
 const cone=new T.Mesh(geo,mat);cone.scale.set(q.radius||2.2,q.height||6,q.radius||2.2);cone.userData.fx=1;g.add(cone);
 godrays.push({o,g,mat,q})}

// --- pipeline post-processing (DOF + grade) ---
const gl2=R.capabilities.isWebGL2;
let rtM=null,rtB=null,rtC=null;const sz=new T.Vector2();
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2));qs.add(quad);
const blurM=new T.ShaderMaterial({uniforms:{t:{value:null},d:{value:new T.Vector2(1,0)}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec4 s=texture2D(t,v)*.227+texture2D(t,v+d*1.384)*.316+texture2D(t,v-d*1.384)*.316+texture2D(t,v+d*3.23)*.07+texture2D(t,v-d*3.23)*.07;gl_FragColor=s;}'});
const compM=new T.ShaderMaterial({uniforms:{tD:{value:null},tB:{value:null},tDep:{value:null},res:{value:new T.Vector2(1,1)},nf:{value:new T.Vector2(.1,500)},
 focus:{value:12},aperture:{value:.55},maxblur:{value:16},exposure:{value:1},contrast:{value:1.06},sat:{value:1.05},temp:{value:0},vig:{value:.18},grain:{value:.02},time:{value:0},dofOn:{value:false}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D tD,tB,tDep;uniform vec2 res,nf;uniform float focus,aperture,maxblur,exposure,contrast,sat,temp,vig,grain,time;uniform bool dofOn;varying vec2 v;
float lin(float d){float ndc=d*2.-1.;return (2.*nf.x*nf.y)/(nf.y+nf.x-ndc*(nf.y-nf.x));}
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(tD,v).rgb;
 if(dofOn){float d=lin(texture2D(tDep,v).x);float coc=clamp(aperture*abs(d-focus)/max(.001,maxblur),0.,1.);
  if(coc>.01){vec3 b=texture2D(tB,v).rgb*.4;b+=texture2D(tB,v+vec2(1.,0.)/res).rgb*.15;b+=texture2D(tB,v-vec2(1.,0.)/res).rgb*.15;
   b+=texture2D(tB,v+vec2(0.,1.)/res).rgb*.15;b+=texture2D(tB,v-vec2(0.,1.)/res).rgb*.15;c=mix(c,b,coc);}}
 c*=exposure;c=(c-.5)*contrast+.5;
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
 c.r+=temp*.1;c.b-=temp*.1;
 c*=1.-vig*smoothstep(.35,.9,distance(v,vec2(.5)));
 c+=(rnd(v*res+fract(time))-.5)*grain;
 gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(.4545)),1.);}`});
function ensureRT(w,h){if(rtM&&rtM.width==w&&rtM.height==h)return;
 [rtM,rtB,rtC].forEach(r=>r&&r.dispose());
 rtM=new T.WebGLRenderTarget(w,h);rtM.depthTexture=new T.DepthTexture(w,h);
 rtB=new T.WebGLRenderTarget(w,h);rtC=new T.WebGLRenderTarget(w,h)}
let t=0;
function render(dt){t+=dt;tickFx(dt);if(window.FXPcheck)FXPcheck();
 const post=cfg.master&&(cfg.dof||cfg.grade)&&gl2;
 if(!post){FX.render();return}
 FX.syncMirrors();
 R.getDrawingBufferSize(sz);ensureRT(sz.x,sz.y);
 R.setRenderTarget(rtM);R.clear();R.render(S,cam);
 if(cfg.dof){quad.material=blurM;
  blurM.uniforms.t.value=rtM.texture;blurM.uniforms.d.value.set(1.5/sz.x,0);R.setRenderTarget(rtB);R.render(qs,qc);
  blurM.uniforms.t.value=rtB.texture;blurM.uniforms.d.value.set(0,1.5/sz.y);R.setRenderTarget(rtC);R.render(qs,qc)}
 quad.material=compM;
 compM.uniforms.tD.value=rtM.texture;compM.uniforms.tB.value=rtC.texture;compM.uniforms.tDep.value=rtM.depthTexture;
 compM.uniforms.res.value.set(sz.x,sz.y);compM.uniforms.nf.value.set(cam.near,cam.far);
 compM.uniforms.focus.value=cfg.focus;compM.uniforms.aperture.value=cfg.aperture;compM.uniforms.maxblur.value=cfg.maxblur;
 compM.uniforms.dofOn.value=!!cfg.dof;
 compM.uniforms.exposure.value=cfg.exposure;compM.uniforms.contrast.value=cfg.contrast;compM.uniforms.sat.value=cfg.sat;
 compM.uniforms.temp.value=cfg.temp;compM.uniforms.vig.value=cfg.vig;compM.uniforms.grain.value=cfg.grain;
 compM.uniforms.time.value=t;
 R.setRenderTarget(null);R.render(qs,qc);
 if(FX.cfg.bloom)FX.bloom()}

// --- animasi live: air, uap, berkas, kedip ---
function tickFx(dt){
 if(cfg.water){if(performance.now()-lastScan>2500){waterScan();lastScan=performance.now()}
  wTex.offset.set(t*.014*cfg.waveSpeed,t*.021*cfg.waveSpeed);wTex2.offset.set(-t*.011*cfg.waveSpeed,t*.016*cfg.waveSpeed);
  const ws=.6*cfg.waveScale;waterSet.forEach(m=>{m.normalScale.set(ws,ws)})}
 const cq=cam.quaternion,qq=new T.Quaternion();
 for(let i=steam.length-1;i>=0;i--){const s=steam[i];
  if(!s.o.parent){s.mats.forEach(m=>m.dispose());steam.splice(i,1);continue}
  if(!cfg.master)continue;
  s.o.getWorldQuaternion(qq).invert();
  s.g.children.forEach(pl=>{const ph=((t*(s.q.speed||.5)*.14)+pl.userData.ph)%1;
   pl.position.y=ph*(s.q.height||4);
   pl.material.opacity=(s.q.opacity==null?.4:s.q.opacity)*(1-ph)*(.75+.25*Math.sin(t*2+pl.userData.ph*7));
   pl.quaternion.copy(qq).multiply(cq)});
  s.g.position.x=(s.q.wind?s.q.wind[0]:0)*Math.sin(t*.6)*.4;s.g.position.z=(s.q.wind?s.q.wind[1]:0)*Math.cos(t*.5)*.4}
 for(let i=godrays.length-1;i>=0;i--){const g=godrays[i];
  if(!g.o.parent){g.mat.dispose();godrays.splice(i,1);continue}
  if(cfg.master)g.mat.uniforms.op.value=(g.q.opacity==null?.25:g.q.opacity)*(.9+.1*Math.sin(t*1.7))}
 flicker.forEach(f=>{if(f.L.parent&&cfg.master&&cfg.practical)f.L.intensity=f.base*(.86+.22*Math.sin(t*11+f.ph)+.06*Math.sin(t*23+f.ph*3))})}

// --- instance scattering ---
const fxGroup=new T.Group();S.add(fxGroup);
let scatterList=[];const ray=new T.Raycaster(),DOWN=new T.Vector3(0,-1,0);
function groundY(x,z){ray.set(new T.Vector3(x,240,z),DOWN);
 const seen=o=>{for(let p=o;p;p=p.parent){if(p===fxGroup||p===marks||p===grid||p===axes)return false}return true};
 const hs=ray.intersectObjects(world.children,true).filter(h=>seen(h.object)&&!h.object.userData.fx).slice(0,4);
 let y=1e9;hs.forEach(h=>y=Math.min(y,h.point.y));return y<1e8?Math.max(0,y):0}
function clearScatter(){scatterList.forEach(im=>fxGroup.remove(im));scatterList=[]}
function scatter(){const src=sel&&sel[sel.length-1];if(!src||src==world)return say('Pilih objek dulu untuk disebar');
 clearScatter();src.updateMatrixWorld(true);
 const inv=new T.Matrix4().copy(src.matrixWorld).invert(),items=[];
 src.traverse(p=>{if(p.userData&&p.userData.type=='part'&&p.visible)items.push({geo:p.geometry,mat:p.material,cs:p.userData.cs!==false,local:new T.Matrix4().multiplyMatrices(inv,p.matrixWorld)})});
 if(!items.length)return say('Objek tidak punya part');
 const cap={Hemat:60,Seimbang:120,Tinggi:220,Ultra:400}[cfg.quality]||120;
 const count=Math.max(1,Math.min(cfg.sc.count|0,cap)),rnd=mulberry32(cfg.sc.seed|0||1);
 const bases=[];
 for(let i=0;i<count;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*cfg.sc.radius;
  const x=src.position.x+Math.cos(a)*r,z=src.position.z+Math.sin(a)*r,y=groundY(x,z);
  const k=Math.max(.05,.35+rnd()*cfg.sc.svar*1.8),ry=rnd()*cfg.sc.rot*Math.PI/180;
  bases.push(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),ry),new T.Vector3(k,k,k)))}
 const m=new T.Matrix4();
 items.forEach(it=>{const im=new T.InstancedMesh(it.geo,it.mat,count);
  for(let i=0;i<count;i++){m.multiplyMatrices(bases[i],it.local);im.setMatrixAt(i,m)}
  im.castShadow=it.cs;im.userData.type='scatter';fxGroup.add(im);scatterList.push(im)});
 say(count+' instance disebar dari '+src.name)}

// --- procedural noise (bump / roughness / warna) ---
let noiseCanvasEl=null,noiseURL=null,noiseTargets=null;
function genNoise(){const o=cfg.noise,s=256,c=document.createElement('canvas');c.width=c.height=s;
 const g=c.getContext('2d'),img=g.createImageData(s,s);
 const h2=(x,y)=>{const n=Math.sin(x*127.1+y*311.7+o.seed*13.73)*43758.5453;return n-Math.floor(n)};
 const sm=v=>v*v*(3-2*v),wrap=v=>((v%256)+256)%256;
 const val=(x,y,per)=>{const ix=Math.floor(x),iy=Math.floor(y),fx=sm(x-ix),fy=sm(y-iy);
  const a=h2(wrap(ix)%per,wrap(iy)%per),b=h2(wrap(ix+1)%per,wrap(iy)%per),c2=h2(wrap(ix)%per,wrap(iy+1)%per),d=h2(wrap(ix+1)%per,wrap(iy+1)%per);
  return a+(b-a)*fx+(c2-a)*fy+(a-b-c2+d)*fx*fy};
 const per0=Math.max(2,Math.round(o.scale));
 for(let y=0;y<s;y++)for(let x=0;x<s;x++){let v=0,amp=.55,per=per0;
  for(let oc=0;oc<o.oct;oc++){v+=amp*val(x/s*per,y/s*per,per);amp*=.5;per=Math.min(256,per*2)}
  v=Math.min(1,Math.max(0,(v-.5)*o.contrast+.5));
  const i=(y*s+x)*4,w=v*255;img.data[i]=img.data[i+1]=img.data[i+2]=w;img.data[i+3]=255}
 g.putImageData(img,0,0);noiseCanvasEl=c;noiseURL=c.toDataURL();return noiseURL}
function noiseTargetsNow(){if(noiseTargets&&noiseTargets.length&&noiseTargets[0].parent)return noiseTargets;
 const out=[];(sel&&sel.length?sel:[]).forEach(s=>{if(s.userData&&s.userData.type=='part')out.push(s);
  else if(s&&s.traverse)s.traverse(p=>{if(p.userData&&p.userData.type=='part')out.push(p)})});
 return out}
function applyNoise(){const o=cfg.noise,targets=noiseTargetsNow();
 if(!targets.length)return say('Pilih part/model dulu');
 genNoise();
 targets.forEach(o2=>{const d=o2.userData;d.pbr={...(d.pbr||{})};
  if(o.mode=='bump'){d.pbr.bumpMap=noiseURL;d.pbr.bump=o.bump}
  else if(o.mode=='rough'){d.pbr.roughnessMap=noiseURL;d.pbr.rough=1}
  else{const im=o2.material&&o2.material.map&&o2.material.map.image;
   const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
   if(im)g.drawImage(im,0,0,256,256);else{g.fillStyle=d.color||'#888888';g.fillRect(0,0,256,256)}
   g.globalAlpha=o.mix;g.drawImage(noiseCanvasEl,0,0,256,256);
   d.pbr.map=c.toDataURL();d.color='#ffffff'}
  paint(o2)});
 noiseTargets=targets;commit();say('Noise '+o.mode+' diterapkan ke '+targets.length+' part')}
function clearNoise(){const targets=noiseTargetsNow();if(!targets.length)return;
 targets.forEach(o=>{const d=o.userData;d.pbr={...(d.pbr||{})};delete d.pbr.bumpMap;delete d.pbr.bump;delete d.pbr.roughnessMap;delete d.pbr.map;paint(o)});
 commit();say('Noise dihapus')}

// --- preset kualitas ---
const QUAL={Hemat:{pr:.75,shadow:1024,bloom:false,dof:false,mirror:256},'Seimbang':{pr:0,shadow:2048,bloom:true,dof:false,mirror:512},
 'Tinggi':{pr:1.5,shadow:2048,bloom:true,dof:false,mirror:512},Ultra:{pr:2,shadow:2048,bloom:true,dof:true,mirror:1024}};
function applyQuality(name){const q=QUAL[name];if(!q)return;cfg.quality=name;
 if(q.pr)R.setPixelRatio(Math.min(q.pr,devicePixelRatio||1));R.setSize(innerWidth,innerHeight);
 sun.shadow.mapSize.set(q.shadow,q.shadow);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
 R.shadowMap.needsUpdate=true;FX.cfg.bloom=q.bloom;FX.cfg.mirror=q.mirror;cfg.dof=q.dof;
 try{localStorage.setItem('wbs-fx',JSON.stringify(FX.cfg))}catch(e){}
 save();syncUI&&syncUI();say('Kualitas: '+name)}
function focusDof(){const o=sel&&sel[sel.length-1];if(!o||o==world)return say('Pilih objek dulu');
 const b=new T.Box3().setFromObject(o);if(b.isEmpty())return say('Objek kosong');
 cfg.focus=cam.position.distanceTo(b.getCenter(new T.Vector3()));save();syncUI&&syncUI();say('Fokus DOF: '+cfg.focus.toFixed(1)+' m')}
function addSteamToSel(){const o=sel&&sel[sel.length-1];if(!o||o==world)return say('Pilih objek dulu');
 o.userData.fx={fx:'steam',p:[0,0,0],density:6,size:2.2,speed:.55,opacity:.4,color:'#e8f0f4',wind:[.2,.1],height:4};
 attachFx(o);commit();say('Uap ditambahkan ke '+o.name)}
function addGodrayToSel(){const o=sel&&sel[sel.length-1];if(!o||o==world)return say('Pilih objek dulu');
 o.userData.fx={fx:'godray',p:[0,0,0],color:'#ffe9b0',opacity:.25,radius:2.2,height:6};
 attachFx(o);commit();say('Berkas cahaya ditambahkan ke '+o.name)}
function togglePractical(){cfg.practical=!cfg.practical;
 world.traverse(o=>{if(o.lightRef)o.lightRef.visible=cfg.practical});
 if(cfg.practical&&sunBase==null){sunBase=1.5}
 sun.intensity=1.5*(cfg.practical?cfg.sunDim:Math.min(cfg.sunDim,1));
 save();syncUI&&syncUI();say('Lampu praktikal '+(cfg.practical?'ON':'OFF'))}
function reset(){steam.forEach(s=>s.mats.forEach(m=>m.dispose()));steam.length=0;
 godrays.forEach(g=>g.mat.dispose());godrays.length=0;flicker.length=0;shadowLights=0;
 clearScatter();waterOff();lastScan=0;noiseTargets=null}

// --- UI panel ---
let syncUI=null;
{const panel=document.createElement('details');panel.id='fxp';
 panel.style.cssText='position:absolute;left:8px;bottom:56px;z-index:6;background:#222c;color:#eee;padding:6px 10px;border-radius:10px;font:12px system-ui;max-width:240px';
 panel.innerHTML='<summary style="cursor:pointer;min-height:26px;display:flex;align-items:center;user-select:none">✨ Grafis Pro</summary><div id=fxpBody></div>';
 $('app').append(panel);const body=panel.querySelector('#fxpBody');
 const sec=(title,open)=>{const d=document.createElement('details');d.open=!!open;
  d.innerHTML='<summary>'+title+'</summary>';body.append(d);return d};
 const row=(p,label,min,max,step,get,set)=>{const d=document.createElement('div');d.className='row';
  d.innerHTML='<label>'+label+'</label><input type=range min='+min+' max='+max+' step='+step+'><output></output>';
  const i=d.querySelector('input'),o=d.querySelector('output');i.value=get();o.textContent=(+get()).toFixed(step<1?2:0);
  i.oninput=()=>{set(+i.value);o.textContent=(+i.value).toFixed(step<1?2:0);save()};p.append(d);return i};
 const chk=(p,label,get,set)=>{const l=document.createElement('label');l.className='row';
  l.innerHTML='<input type=checkbox style="flex:0 0 auto"><span style="flex:1">'+label+'</span>';
  const i=l.querySelector('input');i.checked=get();i.oninput=()=>{set(i.checked);save()};p.append(l);return i};
 const acts=(p,defs)=>{const d=document.createElement('div');d.className='acts';
  defs.forEach(([lb,fn])=>{const b=document.createElement('button');b.textContent=lb;b.onclick=fn;d.append(b)});p.append(d);return d};
 function buildLightSec(p){p.innerHTML='';
  const o=sel&&sel[0];
  if(!o||!o.lightRef){p.innerHTML='<div class=row style="color:#9aa0a6">Pilih part lampu (Softbox, Obor Api, Lampu Jalan, dst.) lalu atur di sini.</div>';return}
  const q=o.userData.light||{};p.append(Object.assign(document.createElement('div'),{className:'row',textContent:'● '+o.name,style:'color:#ffd97a;margin-bottom:2px'}));
  row(p,'Intensitas',0,4,.05,()=>o.lightRef.intensity,v=>{o.lightRef.intensity=v;o.userData.light.intensity=v});
  if(!q.kind||q.kind!='rect')row(p,'Jarak',2,40,.5,()=>o.lightRef.distance,v=>{o.lightRef.distance=v;o.userData.light.distance=v});
  const cr=document.createElement('div');cr.className='row';cr.innerHTML='<label>Warna</label><input type=color style="flex:1;height:22px;background:none;border:none">';
  const ci=cr.querySelector('input');ci.value=o.lightRef.color.getStyle();
  ci.oninput=()=>{o.lightRef.color.set(ci.value);o.userData.light.color=ci.value};p.append(cr);
  row(p,'Redup matahari',0,1.5,.05,()=>cfg.sunDim,v=>{cfg.sunDim=v;if(cfg.practical)sun.intensity=1.5*v});
  chk(p,'Lampu aktif',()=>cfg.practical,()=>togglePractical())}
 function build(){body.innerHTML='';
  const sq=sec('⚙ Kualitas Render',true);
  const selq=document.createElement('div');selq.className='row';selq.innerHTML='<label>Preset</label><select style="flex:1;font-size:11px"></select>';
  const ss=selq.querySelector('select');
  ['Hemat','Seimbang','Tinggi','Ultra'].forEach(n=>{const op=document.createElement('option');op.value=n;op.textContent=n;ss.append(op)});
  ss.value=cfg.quality;ss.onchange=()=>applyQuality(ss.value);sq.append(selq);
  const sL=sec('💡 Lampu Praktikal',true);sL.id='secLight';buildLightSec(sL);
  const actsL=acts(sL,[['+ Softbox',()=>window.insertModel?insertModel('Softbox'):say('Toolbox belum siap')],
   ['+ Uap',addSteamToSel],['+ Berkas Cahaya',addGodrayToSel]]);
  const sN=sec('🧱 Noise Prosedural');
  const mrow=document.createElement('div');mrow.className='row';mrow.innerHTML='<label>Mode</label><select style="flex:1;font-size:11px"></select>';
  const ms=mrow.querySelector('select');
  [['bump','Bump (relief)'],['rough','Roughness'],['warna','Warna']].forEach(([v,l])=>{const op=document.createElement('option');op.value=v;op.textContent=l;ms.append(op)});
  ms.value=cfg.noise.mode;ms.onchange=()=>{cfg.noise.mode=ms.value;save()};sN.append(mrow);
  row(sN,'Skala',2,24,1,()=>cfg.noise.scale,v=>cfg.noise.scale=v);
  row(sN,'Oktaf',1,6,1,()=>cfg.noise.oct,v=>cfg.noise.oct=v);
  row(sN,'Kontras',.4,2.5,.05,()=>cfg.noise.contrast,v=>cfg.noise.contrast=v);
  row(sN,'Seed',1,99,1,()=>cfg.noise.seed,v=>cfg.noise.seed=v);
  row(sN,'Bump skala',0,3,.05,()=>cfg.noise.bump,v=>cfg.noise.bump=v);
  row(sN,'Mix warna',0,1,.05,()=>cfg.noise.mix,v=>cfg.noise.mix=v);
  acts(sN,[['Terapkan ke pilihan',applyNoise],['Hapus',clearNoise]]);
  const sS=sec('🌿 Instance Scattering');
  row(sS,'Jumlah',4,400,4,()=>cfg.sc.count,v=>cfg.sc.count=v);
  row(sS,'Radius',1,40,.5,()=>cfg.sc.radius,v=>cfg.sc.radius=v);
  row(sS,'Var. skala',0,1,.05,()=>cfg.sc.svar,v=>cfg.sc.svar=v);
  row(sS,'Var. putar',0,360,10,()=>cfg.sc.rot,v=>cfg.sc.rot=v);
  row(sS,'Seed',1,99,1,()=>cfg.sc.seed,v=>cfg.sc.seed=v);
  acts(sS,[['Sebar pilihan',scatter],['Hapus sebaran',()=>{clearScatter();say('Sebaran dihapus')}]]);
  const sW=sec('🌊 permukaan air');
  chk(sW,'Animasi air aktif',()=>cfg.water,v=>{cfg.water=v;if(!v)waterOff();else waterScan()});
  row(sW,'Kecepatan gelombang',0,4,.1,()=>cfg.waveSpeed,v=>cfg.waveSpeed=v);
  row(sW,'Skala gelombang',.2,4,.1,()=>cfg.waveScale,v=>cfg.waveScale=v);
  const sD=sec('🎞 Depth of Field');
  chk(sD,'DOF aktif (butuh WebGL2)',()=>cfg.dof,v=>{cfg.dof=v;save()});
  row(sD,'Fokus (m)',1,80,.5,()=>cfg.focus,v=>cfg.focus=v);
  row(sD,'Bukaan',0.05,2,.05,()=>cfg.aperture,v=>cfg.aperture=v);
  row(sD,'Blur maks',4,40,1,()=>cfg.maxblur,v=>cfg.maxblur=v);
  acts(sD,[['Fokus ke pilihan',focusDof]]);
  const sG=sec('🎨 Color Grade');
  chk(sG,'Grade aktif',()=>cfg.grade,v=>{cfg.grade=v;save()});
  row(sG,'Exposure',.4,2,.05,()=>cfg.exposure,v=>cfg.exposure=v);
  row(sG,'Kontras',.5,1.8,.05,()=>cfg.contrast,v=>cfg.contrast=v);
  row(sG,'Saturasi',0,2,.05,()=>cfg.sat,v=>cfg.sat=v);
  row(sG,'Suhu warna',-1,1,.05,()=>cfg.temp,v=>cfg.temp=v);
  row(sG,'Vignette',0,.8,.05,()=>cfg.vig,v=>cfg.vig=v);
  row(sG,'Grain',0,.12,.01,()=>cfg.grain,v=>cfg.grain=v);
  const prow=document.createElement('div');prow.className='row';prow.innerHTML='<label>Preset</label><select style="flex:1;font-size:11px"></select>';
  const ps=prow.querySelector('select');
  [['Netral',[1,1.06,1.05,0,.18,.02]],['Sinema',[1.05,1.18,.9,-.25,.3,.04]],['Hangat',[1.02,1.04,1.1,.4,.2,.02]],['Dingin',[.98,1.08,.95,-.45,.22,.02]],['Nostalgia',[1.08,.94,.7,.35,.34,.06]],['Malam',[.75,1.1,.85,-.5,.42,.05]]]
   .forEach(([n,v])=>{const op=document.createElement('option');op.value=n;op.textContent=n;op.dataset.v=JSON.stringify(v);ps.append(op)});
  ps.onchange=()=>{const v=JSON.parse(ps.selectedOptions[0].dataset.v);
   [cfg.exposure,cfg.contrast,cfg.sat,cfg.temp,cfg.vig,cfg.grain]=v;cfg.grade=true;save();build()};
  sG.append(prow);
  const sM=sec('🎛 Master');
  chk(sM,'Semua efek pro aktif',()=>cfg.master,v=>{cfg.master=v;save()})}
 syncUI=()=>{if(panel.open)build()};
 build();
 let lastLS='?',fr=0;
 window.FXPcheck=()=>{fr++;if(fr%45!=0)return;const o=sel&&sel[0];const k=o&&o.lightRef?o.userData.id:null;
  if(k===lastLS)return;lastLS=k;const s2=panel.querySelector('#secLight');if(s2&&panel.open)buildLightSec(s2)}}

return{render,attachLight,attachFx,reset,cfg,scatter,clearScatter,applyNoise,clearNoise,applyQuality,focusDof,
 addSteamToSel,addGodrayToSel,togglePractical,setWater:on=>{cfg.water=on;if(!on)waterOff();else waterScan();save()}}})();
