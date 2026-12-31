// Model 3D siap pakai. Satuan meter, y=0 tanah. Format part: [nama, bentuk, posisi, ukuran, warna, rotasi, bahan]
(root=>{
function build(kind,color){
 const P=[],add=(name,shape,position,size,c,rotation=[0,0,0],material='Polos')=>P.push({name,shape,position,size,color:c,rotation,material,transparency:0});
 const roof=(y,w,h,d,c)=>{add('atap','Wedge',[-w/4,y+h/2,0],[w/2,h,d],c);add('atap','Wedge',[w/4,y+h/2,0],[w/2,h,d],c,[0,180,0])};
 if(kind=='mobil'){const c=color||'#d92b2b';
  add('bodi','Block',[0,.75,0],[2,.6,4.2],c);add('kabin','Block',[0,1.4,-.2],[1.8,.7,2],c);
  add('kaca depan','Block',[0,1.42,.82],[1.6,.5,.08],'#8fd0ee');add('kaca belakang','Block',[0,1.42,-1.22],[1.6,.5,.08],'#8fd0ee');
  for(const x of[-.92,.92])add('kaca samping','Block',[x,1.42,-.2],[.08,.5,1.6],'#8fd0ee');
  for(const x of[-1,1])for(const z of[-1.35,1.35]){add('roda','Cylinder',[x,.45,z],[.9,.4,.9],'#161616',[0,0,90]);add('velg','Cylinder',[x*1.21,.45,z],[.45,.04,.45],'#c8ccd2',[0,0,90])}
  for(const x of[-.65,.65]){add('lampu depan','Ball',[x,.8,2.1],[.35,.25,.15],'#fff4bf');add('lampu belakang','Block',[x,.8,-2.12],[.4,.2,.06],'#ff1a1a')}}
 else if(kind=='rumah'){const c=color||'#f1dfbd';
  add('lantai','Block',[0,.15,0],[6.4,.3,5.4],'#9a9a96');add('dinding','Block',[0,1.8,0],[6,3,5],c);roof(3.3,6.8,2,5.6,'#a8432f');
  add('pintu','Block',[0,1.3,2.55],[1.1,2,.15],'#7a4a25');add('gagang','Ball',[.35,1.3,2.66],[.12,.12,.12],'#e0b83c');
  for(const x of[-1.9,1.9])for(const z of[-2.53,2.53]){add('kusen','Block',[x,2,z],[1.3,1.2,.1],'#ffffff');add('jendela','Block',[x,2,z*1.02],[1.1,1,.08],'#7ec4e8')}
  add('cerobong','Block',[1.8,4.8,-1],[.6,1.6,.6],'#8b3d30')}
 else if(kind=='pohon'){const c=color||'#3f8f32';
  add('batang','Cylinder',[0,1.5,0],[.7,3,.7],'#7a5232');
  for(const[x,y,z,s]of[[0,3.8,0,2.6],[-1,3.2,.3,1.7],[1,3.3,-.3,1.8],[.2,3.2,1,1.5],[-.2,3.4,-1,1.6],[0,4.9,0,1.6]])add('daun','Ball',[x,y,z],[s,s,s],c)}
 else if(kind=='karakter'){const c=color||'#2f78d0',skin='#f0bd93';
  for(const x of[-.25,.25]){add('kaki','Block',[x,.55,0],[.4,.9,.4],'#2b3550');add('sepatu','Block',[x,.1,.1],[.44,.2,.6],'#222222')}
  add('badan','Block',[0,1.55,0],[1,1.1,.55],c);
  for(const x of[-.66,.66]){add('lengan','Block',[x,1.65,0],[.3,.9,.32],c);add('tangan','Ball',[x,1.1,0],[.3,.3,.3],skin)}
  add('kepala','Ball',[0,2.52,0],[.85,.85,.85],skin);add('rambut','Ball',[0,2.82,-.08],[.88,.45,.88],'#2e1c10');
  for(const x of[-.16,.16])add('mata','Ball',[x,2.56,.4],[.11,.13,.08],'#111111');add('mulut','Block',[0,2.3,.39],[.24,.05,.05],'#8c2f2f')}
 else if(kind=='gunung'){const c=color||'#77706a';
  for(const[x,z,w,h]of[[0,0,20,13],[-7,2,13,8],[7,-2,14,9]])add('gunung','Cone',[x,h/2,z],[w,h,w],c);
  add('salju','Cone',[0,11.1,0],[6.2,4,6.2],'#f4f8fc')}
 else if(kind=='gedung'){const c=color||'#b9c0c9';
  add('badan','Block',[0,7.5,0],[7,15,6],c);
  for(let i=0;i<5;i++){const y=2.6+i*2.6;for(const z of[-3.03,3.03])add('jendela','Block',[0,y,z],[5.8,1.3,.1],'#4d9fd6');for(const x of[-3.53,3.53])add('jendela','Block',[x,y,0],[.1,1.3,4.8],'#4d9fd6')}
  add('pintu','Block',[0,.85,3.08],[1.8,1.7,.12],'#27323f');add('atap','Block',[0,15.2,0],[7.4,.4,6.4],'#5b636e')}
 else throw Error('Jenis tidak tersedia: '+kind);
 return P}
if(typeof module!='undefined')module.exports=build;else root.PREFAB=build})(this);
