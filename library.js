// library.js — World Builder Studio: Perpustakaan Model Pro (72 model, 7 kategori)
// Format part sama dengan prefabs.js: {name,shape,p,s,color,r,mat,alpha,glow,cs,rs}
// Satuan meter, y=0 tanah, model menghadap +z. cs/rs:false = tidak menghasilkan bayangan.
(root=>{
const B='Block',O='Ball',Cy='Cylinder',Co='Cone',W='Wedge',R='Corner Wedge';
const PI=Math.PI,HPI=PI/2,M=[];
const def=(cat,name,desc,fn)=>{
 const base=fn(),test=fn('#__pri__'),pri=[];
 base.forEach((q,i)=>{if(test[i]&&test[i].color=='#__pri__')pri.push(i)});
 M.push({cat,name,desc,parts:base.map(q=>({...q,p:[...q.p],s:[...q.s],r:[...q.r]})),pri,light:base.light?{...base.light}:null})};
const add=(P,name,shape,p,s,color,r,mat,alpha,glow,cs)=>{const q={name,shape,p,s,color,r:r||[0,0,0],mat:mat||'Polos',alpha:alpha||0,glow:glow||0};if(cs===false)q.cs=false;P.push(q)};
const flat=a=>[].concat(...a);
const wheel=(P,x,z,d,w,c)=>{w=w||.3;add(P,'roda',Cy,[x,d/2,z],[d,w,d],'#191b1e',[0,0,HPI],'Logam');add(P,'velg',Cy,[x,d/2,z],[d*.5,w+.05,d*.5],'#c8ccd2',[0,0,HPI],'Logam')};
const head=(P,c,skin,y,r)=>{r=r||1;
 add(P,'leher',Cy,[0,y-.28,0],[.2,.16,.2],skin);add(P,'kepala',O,[0,y,0],[.5,.56,.48],skin);
 add(P,'rambut',O,[0,y+.24,-.05],[.54,.4,.52],'#2e2416');add(P,'poni',O,[0,y+.14,.16],[.5,.2,.22],'#2e2416');
 for(const x of[-.11,.11]){add(P,'mata',O,[x,y+.03,.21],[.07,.09,.04],'#17181c');add(P,'alis',B,[x,y+.14,.21],[.11,.03,.03],'#2e2416')}
 add(P,'hidung',O,[0,y-.04,.24],[.07,.09,.07],skin);add(P,'mulut',B,[0,y-.15,.22],[.15,.035,.03],'#a04a3d')};

/* ============ KARAKTER ============ */
def('Karakter','Pria','Karakter pria dengan kaos, celana, dan rambut',c=>{c=c||'#3a7bd5';const skin='#e8b48c',P=[];
 for(const x of[-.17,.17]){add(P,'kaki',Cy,[x,.42,0],[.26,.84,.26],'#26324b');add(P,'sepatu',B,[x,.08,.05],[.28,.16,.56],'#22252a')}
 add(P,'badan',B,[0,1.28,0],[.78,.9,.4],c);
 for(const x of[-.5,.5]){add(P,'lengan',Cy,[x,1.28,0],[.2,.8,.2],c,[0,0,x<0?.1:-.1]);add(P,'tangan',O,[x*1.12,.85,0],[.22,.22,.22],skin)}
 head(P,c,skin,2.08);return P});
def('Karakter','Wanita','Karakter wanita dengan gaun dan rambut panjang',c=>{c=c||'#c2185b';const skin='#f0c8a0',P=[];
 for(const x of[-.13,.13]){add(P,'kaki',Cy,[x,.35,0],[.18,.7,.18],skin);add(P,'sepatu',B,[x,.08,.06],[.2,.14,.44],'#832b20',null);
  add(P,'hak',B,[x,.04,-.12],[.08,.08,.1],'#22252a')}
 add(P,'gaun',Cy,[0,.92,0],[.74,.6,.74],c);add(P,'badan',B,[0,1.42,0],[.56,.72,.34],c);
 for(const x of[-.37,.37]){add(P,'lengan',Cy,[x,1.38,0],[.15,.72,.15],skin,[0,0,x<0?.12:-.12]);add(P,'tangan',O,[x*1.15,.98,0],[.18,.18,.18],skin)}
 head(P,c,skin,2.02,.92);
 add(P,'rambut panjang',B,[0,1.62,-.2],[.42,.62,.18],'#4a2c14');return P});
def('Karakter','Anak','Anak-anak dengan kepala besar dan baju terang',c=>{c=c||'#fdd835';const skin='#f0bd93',P=[];
 for(const x of[-.14,.14]){add(P,'kaki',Cy,[x,.28,0],[.2,.56,.20],'#33691e');add(P,'sepatu',B,[x,.06,.04],[.22,.12,.42],'#d84315')}
 add(P,'badan',B,[0,.86,0],[.52,.58,.3],c);
 for(const x of[-.33,.33]){add(P,'lengan',Cy,[x,.88,0],[.13,.5,.13],c,[0,0,x<0?.15:-.15]);add(P,'tangan',O,[x*1.14,.6,0],[.15,.15,.15],skin)}
 head(P,c,skin,1.44,.94);
 add(P,'rambut',O,[0,1.6,-.03],[.48,.3,.46],'#5d4037');return P});
def('Karakter','Kartun','Karakter kartun dengan kepala jumbo',c=>{c=c||'#ff7043';const skin='#ffe0b2',P=[];
 for(const x of[-.16,.16]){add(P,'kaki',Cy,[x,.18,0],[.18,.36,.18],c);add(P,'sepatu',B,[x,.08,.1],[.26,.16,.5],'#ffffff');
  add(P,'telapak',O,[x,.06,.34],[.26,.1,.26],'#ffffff')}
 add(P,'badan',B,[0,.56,0],[.52,.44,.32],c);
 for(const x of[-.34,.34])add(P,'lengan',Cy,[x,.6,0],[.14,.34,.14],c,[0,0,x<0?.5:-.5]);
 add(P,'kepala',O,[0,1.18,0],[.74,.78,.68],skin);
 for(const x of[-.15,.15]){add(P,'putih mata',O,[x,1.26,.3],[.19,.23,.04],'#ffffff');add(P,'iris',O,[x,1.24,.32],[.08,.11,.02],'#26c6da')}
 add(P,'mulut',B,[0,.98,.31],[.26,.06,.03],'#5d2b20');add(P,'hidung',O,[0,1.1,.35],[.1,.09,.08],'#e8a87c');
 for(const x of[-.16,0,.16])add(P,'rambut',Co,[x,1.6,0],[.16,.3,.16],'#5d4037',[0,0,x?x*1.2:0]);return P});
def('Karakter','Pria Realistis','Karakter realistis dengan sendi tersegmentasi',c=>{c=c||'#37474f';const skin='#d9a173',P=[];
 for(const x of[-.17,.17]){add(P,'paha',Cy,[x,.5,0],[.25,.54,.25],'#263238');add(P,'betis',Cy,[x,1.03,.02],[.2,.5,.2],'#263238');
  add(P,'sepatu',B,[x,.09,.06],[.26,.18,.55],'#1a1c1f')}
 add(P,'pinggul',B,[0,.84,0],[.52,.22,.32],'#263238');add(P,'dada',B,[0,1.22,0],[.64,.44,.36],c);add(P,'perut',B,[0,.98,0],[.54,.26,.3],c);
 add(P,'sabuk',B,[0,.86,0],[.56,.07,.33],'#1a1c1f');add(P,'gesper',B,[0,.86,.17],[.1,.06,.02],'#e0b83c');
 for(const s of[-1,1]){const x=.4*s;add(P,'bahu',O,[x,1.38,0],[.2,.2,.2],c);add(P,'lengan atas',Cy,[x+.03*s,1.18,0],[.17,.4,.17],c,[0,0,-.08*s]);
  add(P,'siku',O,[x+.06*s,.99,.02],[.14,.14,.14],skin);add(P,'lengan bawah',Cy,[x+.06*s,.8,.04],[.14,.36,.14],skin,[.12,0,0]);
  add(P,'tangan',O,[x+.09*s,.6,.09],[.15,.2,.11],skin)}
 head(P,c,skin,1.96,.9);
 for(const s of[-1,1])add(P,'telinga',O,[.23*s,1.95,0],[.08,.13,.08],skin);
 add(P,'rambut atas',O,[0,2.14,-.04],[.48,.28,.46],'#241a10');add(P,'belakang rambut',B,[0,1.98,-.2],[.42,.3,.12],'#241a10');return P});
def('Karakter','Robot','Robot dengan panel logam dan visor neon',c=>{c=c||'#39d0ff';const P=[];
 for(const x of[-.2,.2]){add(P,'paha',Cy,[x,.6,0],[.26,.3,.26],'#3a3f46',null,'Logam');add(P,'kaki bawah',Cy,[x,.25,0],[.22,.5,.22],'#8a939e',null,'Logam');
  add(P,'kaki',B,[x,.08,.06],[.3,.16,.46],'#3a3f46',null,'Logam')}
 add(P,'pinggul',B,[0,.86,0],[.55,.2,.35],'#4a5058',null,'Logam');add(P,'torso',B,[0,1.32,0],[.72,.86,.42],'#8a939e',null,'Logam');
 add(P,'panel dada',B,[0,1.36,.22],[.4,.3,.05],c,null,'Neon',0,1.2);
 for(const s of[-1,1]){const x=.45*s;add(P,'bahu',O,[x,1.66,0],[.26,.26,.26],'#3a3f46',null,'Logam');
  add(P,'lengan',Cy,[x+.02*s,1.22,0],[.18,.7,.18],'#8a939e',null,'Logam');
  for(const z of[-.05,.05])add(P,'cakar',W,[x+.02*s,.82,z],[.1,.2,.1],'#3a3f46',[0,s>0?HPI:-HPI,0],'Logam')}
 add(P,'leher',Cy,[0,1.8,0],[.18,.16,.18],'#3a3f46',null,'Logam');add(P,'kepala',B,[0,2.0,0],[.46,.4,.44],'#8a939e',null,'Logam');
 add(P,'visor',B,[0,2.03,.22],[.36,.14,.05],c,null,'Neon',0,2);
 add(P,'antena',Cy,[0,2.3,0],[.04,.22,.04],'#3a3f46',null,'Logam');add(P,'lampu antena',O,[0,2.44,0],[.09,.09,.09],c,null,'Neon',0,1.5);return P});
def('Karakter','Tentara','Prajurit dengan helm, rompi, dan senapan',c=>{c=c||'#4a5d3a';const skin='#d9a173',P=[];
 for(const x of[-.17,.17]){add(P,'kaki',Cy,[x,.42,0],[.25,.84,.25],'#5d6b4a');add(P,'boot',B,[x,.1,.06],[.27,.2,.55],'#2b2f26')}
 add(P,'badan',B,[0,1.3,0],[.62,.62,.36],c);add(P,'rompi',B,[0,1.32,0],[.68,.66,.46],'#3d4d33');
 for(const y of[1.5,1.32,1.14])add(P,'kantong',B,[0,y,.25],[.16,.14,.08],'#2f3a26');
 add(P,'tas',B,[0,1.36,-.32],[.5,.55,.18],'#4a4438');
 for(const s of[-1,1]){const x=.46*s;add(P,'lengan',Cy,[x,1.32,0],[.18,.66,.18],c,[0,0,s*.08]);add(P,'tangan',O,[x*1.08,.9,0],[.18,.18,.18],skin)}
 head(P,c,skin,1.92,.88);
 add(P,'helm',O,[0,2.06,-.02],[.58,.42,.6],'#3d4d33');add(P,'bibir helm',Cy,[0,1.9,0],[.62,.07,.62],'#3d4d33');
 add(P,'senapan',B,[.1,1.18,.32],[.07,.16,.85],'#33363b',[0,0,.3]);add(P,'laras',Cy,[.28,1.3,.7],[.05,.4,.05],'#33363b',[HPI,0,.3]);return P});
def('Karakter','Penyihir','Karakter fantasi dengan jubah, topi, dan tongkat sihir',c=>{c=c||'#5e35b1';const skin='#f0c8a0',P=[];
 add(P,'jubah',Co,[0,.85,0],[1,1.6,1],c);add(P,'dada',B,[0,1.42,0],[.5,.4,.3],c);
 for(const s of[-1,1])add(P,'lengan',Cy,[.36*s,1.4,0],[.15,.6,.15],c,[0,0,s*.25]);
 add(P,'tangan',O,[.52,1.12,.1],[.16,.16,.16],skin);
 head(P,c,skin,1.95,.88);
 add(P,'jenggot',Co,[0,1.6,.14],[.28,.42,.18],'#dcdcdc',[PI,0,0]);
 add(P,'topi',Co,[0,2.46,-.02],[.5,.68,.5],c);add(P,'bibir topi',Cy,[0,2.16,-.02],[.98,.07,.98],c);
 add(P,'tongkat',Cy,[.6,1.15,.12],[.06,2.2,.06],'#6b4a2a',[0,0,.12],'Kayu');
 add(P,'orb',O,[.66,2.3,.12],[.22,.22,.22],'#7c4dff',null,'Neon',0,2);return P});
def('Karakter','Warga','NPC warga dengan topi dan pakaian kasual',c=>{c=c||'#8bc34a';const skin='#e8b48c',P=[];
 for(const x of[-.16,.16]){add(P,'kaki',Cy,[x,.4,0],[.24,.8,.24],'#6d4c41');add(P,'sepatu',B,[x,.07,.05],[.26,.14,.5],'#37474f')}
 add(P,'badan',B,[0,1.22,0],[.72,.84,.38],c);
 for(const s of[-1,1]){add(P,'lengan',Cy,[.46*s,1.2,0],[.18,.72,.18],c,[0,0,s*.06]);add(P,'tangan',O,[.5*s,.82,0],[.2,.2,.2],skin)}
 head(P,c,skin,1.98,.86);
 add(P,'topi',Cy,[0,2.14,0],[.5,.14,.5],'#37474f');add(P,'puncak topi',B,[0,2.26,0],[.44,.1,.44],'#37474f');add(P,'lidah topi',B,[0,2.08,.3],[.44,.04,.26],'#37474f');return P});
def('Karakter','Monster','Monster hijau dengan tanduk, taring, dan cakar',c=>{c=c||'#5aa832';const P=[];
 for(const x of[-.24,.24])add(P,'kaki',Cy,[x,.25,0],[.3,.5,.3],'#3e7323');
 add(P,'badan',O,[0,1.05,0],[1.1,1.3,.9],c);add(P,'perut',O,[0,.95,.24],[.72,.82,.6],'#c5e1a5');
 for(const s of[-1,1]){const x=.62*s;add(P,'lengan',Cy,[x,1.0,0],[.26,1.05,.26],c,[0,0,s*.55]);
  for(const z of[-.07,.07])add(P,'cakar',O,[x+.28*s,.55,z+.05],[.09,.12,.09],'#f2f6fa')}
 add(P,'kepala',O,[0,1.95,.08],[.75,.7,.7],c);
 for(const s of[-1,1])add(P,'tanduk',Co,[.24*s,2.32,.05],[.15,.32,.15],'#e8e4d8',[0,0,-.3*s]);
 for(const x of[-.14,.14])add(P,'mata',O,[x,2.06,.36],[.16,.16,.1],'#ffd93b',null,'Neon',0,1.4);
 for(const x of[-.18,-.06,.06,.18])add(P,'gigi',B,[x,1.78,.4],[.07,.1,.04],'#f2f6fa');
 add(P,'ekor',Cy,[0,.8,-.75],[.14,.7,.14],'#3e7323',[1,0,0]);add(P,'ujung ekor',O,[0,.95,-1.05],[.18,.18,.18],'#3e7323');return P});
def('Karakter','Anjing','Anjing peliharaan dengan kalung',c=>{c=c||'#b5824a';const P=[];
 add(P,'badan',B,[0,.6,0],[.5,.42,.95],c);
 for(const x of[-.17,.17])for(const z of[.3,-.32])add(P,'kaki',Cy,[x,.22,z],[.15,.44,.15],c);
 add(P,'kepala',O,[0,.88,.62],[.42,.4,.4],c);add(P,'moncong',O,[0,.8,.85],[.24,.2,.28],'#d9b98c');
 add(P,'hidung',O,[0,.83,.99],[.09,.09,.09],'#17181c');
 for(const s of[-1,1]){add(P,'telinga',B,[.19*s,1.1,.56],[.14,.28,.08],c,[0,0,s*.35]);
  add(P,'mata',O,[.12*s,.95,.8],[.06,.07,.03],'#17181c')}
 add(P,'kalung',Cy,[0,.72,.5],[.4,.08,.4],'#d32f2f');
 add(P,'ekor',Cy,[0,.74,-.55],[.09,.42,.09],c,[1,0,0]);return P});
def('Karakter','Naga Kecil','Makhluk naga muda dengan sayap dan tanduk',c=>{c=c||'#26a69a';const P=[];
 add(P,'badan',O,[0,.72,0],[1.05,.75,.8],c);add(P,'perut',O,[0,.6,.18],[.7,.45,.5],'#b2dfdb');
 for(const x of[-.3,.3])for(const z of[.25,-.28]){add(P,'kaki',Cy,[x,.25,z],[.18,.5,.18],c);add(P,'cakar',B,[x,.05,z+.08],[.2,.1,.28],'#b2dfdb')}
 add(P,'kepala',O,[0,1.0,.62],[.5,.42,.5],c);add(P,'moncong',B,[0,.9,.94],[.28,.2,.32],c);
 for(const s of[-1,1]){add(P,'tanduk',Co,[.14*s,1.24,.5],[.08,.24,.08],'#e8e4d8',[0,0,-.3*s]);
  add(P,'mata',O,[.16*s,1.1,.84],[.08,.09,.04],'#ffd93b',null,'Neon',0,1.2)}
 for(const s of[-1,1]){add(P,'sayap',W,[.55*s,1.15,-.05],[.95,.7,.06],'#00695c',[0,s*HPI,s*.25]);
  add(P,'tulang sayap',Cy,[.5*s,1.2,-.05],[.05,.8,.05],'#00695c',[0,0,s*.5])}
 for(let i=0;i<3;i++)add(P,'duri',Co,[0,1.1-i*.08,.25-i*.4],[.1,.22,.1],'#00695c');
 add(P,'ekor',Co,[0,.62,-.85],[.3,1,.3],c,[-1.9,0,0]);return P});

/* ============ KENDARAAN ============ */
const cars=c=>c||'#d92b2b';
def('Kendaraan','Mobil Sedan','Sedan keluarga dengan kaca miring dan spion',c=>{c=cars(c);const P=[];
 add(P,'bodi bawah',B,[0,.66,0],[1.9,.58,4.3],c);add(P,'bodi atas',B,[0,1.16,0],[1.82,.5,2.5],c);
 add(P,'kap',W,[0,1.46,.05],[1.74,.5,2.4],c,[0,HPI,0]);
 add(P,'kaca depan',B,[0,1.3,1.28],[1.6,.6,.06],'#8fd0ee',[-.55,0,0],null,.15);
 add(P,'kaca belakang',B,[0,1.3,-1.18],[1.6,.55,.06],'#8fd0ee',[.5,0,0],null,.15);
 for(const x of[-.93,.93])add(P,'kaca samping',B,[x,1.3,-.1],[.06,.45,1.9],'#8fd0ee',null,null,.15);
 add(P,'atap',B,[0,1.62,-.1],[1.66,.1,1.9],c);
 for(const s of[-1,1]){wheel(P,.98*s,1.45,.76);wheel(P,.98*s,-1.45,.76);
  add(P,'lampu depan',O,[.62*s,.82,2.16],[.34,.26,.14],'#fff4bf',null,'Neon',0,1.2);
  add(P,'lampu belakang',B,[.62*s,.82,-2.16],[.4,.18,.06],'#ff1a1a');
  add(P,'spion',B,[1.05*s,1.3,.9],[.12,.12,.2],c)}
 add(P,'grill',B,[0,.8,2.16],[1,.24,.06],'#263238');add(P,'bumper',B,[0,.5,2.2],[1.9,.18,.12],'#c8ccd2',null,'Logam');
 add(P,'bumper belakang',B,[0,.5,-2.2],[1.9,.18,.12],'#c8ccd2',null,'Logam');return P});
def('Kendaraan','Mobil Sport','Sport car rendah dengan spoiler dan intake',c=>{c=c||'#ff6d00';const P=[];
 add(P,'bodi',B,[0,.5,0],[2,.42,4.5],c);add(P,'hidung',W,[0,.5,2.5],[2,.42,.5],c,[0,-HPI,0]);
 add(P,'kabin',B,[0,.94,-.15],[1.5,.42,1.8],c);
 add(P,'kaca depan',B,[0,.98,.85],[1.34,.44,.06],'#8fd0ee',[-.7,0,0],null,.15);
 add(P,'kaca belakang',B,[0,.98,-1.05],[1.3,.4,.06],'#8fd0ee',[.7,0,0],null,.15);
 for(const x of[-.78,.78])add(P,'kaca samping',B,[x,.98,-.15],[.05,.36,1.5],'#8fd0ee',null,null,.15);
 add(P,'spoiler tiang',B,[.7,.82,-2.05],[.1,.3,.1],'#1a1c1f');add(P,'spoiler tiang 2',B,[-.7,.82,-2.05],[.1,.3,.1],'#1a1c1f');
 add(P,'spoiler',B,[0,1.02,-2.1],[2.1,.07,.55],'#1a1c1f');
 for(const x of[-1.05,1.05])add(P,'intake',B,[x,.62,-.6],[.14,.3,.9],'#1a1c1f');
 for(const s of[-1,1]){wheel(P,1.06*s,1.5,.84,.34);wheel(P,1.06*s,-1.5,.84,.34);
  add(P,'lampu depan',B,[.6*s,.62,2.72],[.4,.08,.06],'#ffffff',null,'Neon',0,1.6);
  add(P,'lampu belakang',B,[.6*s,.62,-2.28],[.42,.1,.05],'#ff1744',null,'Neon',0,1.4)}
 for(const x of[-.45,.45])add(P,'knalpot',Cy,[x,.34,-2.3],[.12,.3,.12],'#8a939e',[HPI,0,0],'Logam');
 add(P,'splitter',B,[0,.3,2.7],[2.1,.08,.4],'#1a1c1f');return P});
def('Kendaraan','Motor','Sepeda motor dengan tank dan setang',c=>{c=c||'#d32f2f';const P=[];
 add(P,'roda depan',Cy,[0,.42,1.0],[.84,.24,.84],'#191b1e',[0,0,HPI]);add(P,'velg depan',Cy,[0,.42,1.0],[.42,.28,.42],'#c8ccd2',[0,0,HPI]);
 add(P,'roda belakang',Cy,[0,.42,-.85],[.84,.28,.84],'#191b1e',[0,0,HPI]);add(P,'velg belakang',Cy,[0,.42,-.85],[.42,.32,.42],'#c8ccd2',[0,0,HPI]);
 add(P,'rangka',B,[0,.82,.1],[.28,.32,1.5],c,[.12,0,0]);add(P,'tangki',O,[0,1.08,.35],[.5,.4,.8],c);
 add(P,'jok',B,[0,1.02,-.5],[.4,.12,.85],'#22252a');add(P,'jok belakang',B,[0,1.1,-1.0],[.34,.16,.3],'#22252a');
 add(P,'setang',Cy,[0,1.28,.85],[.72,.06,.06],'#37474f',[0,0,HPI]);
 for(const s of[-1,1])add(P,'grip',Cy,[.36*s,1.28,.85],[.07,.12,.07],'#1a1c1f',[0,0,HPI]);
 add(P,'garpu',Cy,[0,.86,1.0],[.08,.74,.08],'#8a939e',[.32,0,0],'Logam');
 add(P,'lampu depan',O,[0,1.18,1.12],[.24,.24,.18],'#fff4bf',null,'Neon',0,1.6);
 add(P,'knalpot',Cy,[.2,.5,-.7],[.13,.95,.13],'#c8ccd2',[HPI,0,0],'Logam');
 add(P,'kaca',B,[0,1.5,.85],[.4,.35,.04],'#8fd0ee',[-.4,0,0],null,.2);return P});
def('Kendaraan','Bus','Bus kota dengan jendela memanjang',c=>{c=c||'#f9a825';const P=[];
 add(P,'bodi',B,[0,1.95,0],[2.5,2.5,10],c);add(P,'atap',B,[0,3.3,0],[2.54,.2,10.04],'#e0e0e0');
 add(P,'kotak AC',B,[0,3.5,-1],[1.6,.35,2.2],'#9e9e9e',null,'Logam');
 for(const x of[-1.27,1.27])add(P,'jendela',B,[x,2.65,0],[.06,1.05,8.6],'#7ec4e8');
 add(P,'kaca depan',B,[0,2.65,5.02],[2.2,1.05,.08],'#7ec4e8');
 add(P,'pintu',B,[1.28,1.7,3.6],[.06,1.9,1.1],'#37474f');add(P,'pintu 2',B,[1.28,1.7,-3.4],[.06,1.9,1.1],'#37474f');
 add(P,'strip',B,[0,1.35,0],[2.54,.32,10.02],'#d32f2f');
 for(const s of[-1,1]){wheel(P,1.16*s,3.5,1,.4);wheel(P,1.16*s,-3.4,1,.4);
  add(P,'lampu depan',B,[.7*s,1,5.02],[.4,.2,.08],'#fff4bf',null,'Neon',0,1.1);
  add(P,'lampu belakang',B,[.7*s,1.1,-5.02],[.4,.25,.08],'#ff1a1a')}
 add(P,'spion',B,[1.4,2.9,4.7],[.1,.3,.12],'#37474f');return P});
def('Kendaraan','Truk','Truk kargo dengan bak terbuka',c=>{c=c||'#455a64';const P=[];
 add(P,'sasis',B,[0,.55,0],[2,.4,8.6],'#263238');
 add(P,'kabin',B,[0,1.75,3.1],[2.4,2.2,2.2],c);add(P,'atap kabin',B,[0,2.9,3.1],[2.2,.2,2.0],c);
 add(P,'kaca depan',B,[0,2.2,4.22],[2,.9,.08],'#7ec4e8');
 for(const x of[-1.22,1.22])add(P,'kaca samping',B,[x,2.2,3.1],[.06,.8,1.8],'#7ec4e8');
 add(P,'bak lantai',B,[0,.95,-.9],[2.3,.2,5.6],'#6d4c41',null,'Kayu');
 add(P,'bak depan',B,[0,1.7,-3.6],[2.3,1.3,.15],'#6d4c41',null,'Kayu');
 for(const x of[-1.15,1.15]){add(P,'bak samping',B,[x,1.7,-.9],[.15,1.3,5.6],'#6d4c41',null,'Kayu')}
 for(const s of[-1,1]){wheel(P,1.1*s,3.3,1,.4);wheel(P,1.1*s,-1.3,1,.4);wheel(P,1.1*s,-2.7,1,.4)}
 add(P,'cerobong',Cy,[1.05,2.9,2.2],[.18,1.5,.18],'#c8ccd2',null,'Logam');
 for(const s of[-1,1])add(P,'lampu depan',B,[.7*s,1,4.22],[.35,.2,.08],'#fff4bf',null,'Neon',0,1.1);
 add(P,'bumper',B,[0,.55,4.3],[2.2,.3,.15],'#c8ccd2',null,'Logam');return P});
def('Kendaraan','Ambulans','Kendaraan darurat dengan lampu strobo',()=>{const c='#fafafa',P=[];
 add(P,'kotak',B,[0,1.8,-.6],[2.3,2.3,4.8],c);add(P,'kabin',B,[0,1.55,2.3],[2.2,1.9,1.7],c);
 add(P,'hidung',W,[0,1.3,3.35],[2.1,.9,.6],c,[0,-HPI,0]);
 add(P,'kaca depan',B,[0,2.1,3.1],[1.9,.7,.07],'#7ec4e8',[-.35,0,0]);
 add(P,'strip',B,[0,1.25,0],[2.34,.4,6.4],'#d32f2f');
 add(P,'palang 1',B,[0,2.2,-3.02],[1.2,.35,.1],'#d32f2f');add(P,'palang 2',B,[0,2.2,-3.02],[.35,1.2,.1],'#d32f2f');
 add(P,'lightbar',B,[0,3.05,1.6],[1.5,.16,.34],'#37474f');
 add(P,'strobo merah',B,[.4,3.22,1.6],[.5,.14,.28],'#ff1744',null,'Neon',0,2.4);
 add(P,'strobo biru',B,[-.4,3.22,1.6],[.5,.14,.28],'#2979ff',null,'Neon',0,2.4);
 for(const s of[-1,1]){wheel(P,1.1*s,2.1,.94,.36);wheel(P,1.1*s,-2.2,.94,.36);
  add(P,'lampu depan',B,[.6*s,.9,3.3],[.36,.2,.08],'#fff4bf',null,'Neon',0,1.1)}
 add(P,'bumper',B,[0,.6,3.45],[2.1,.25,.14],'#c8ccd2',null,'Logam');return P});
def('Kendaraan','Kereta','Lokomotif uap dengan gerbong',c=>{c=c||'#8d2f23';const P=[];
 add(P,'loko',B,[0,1.7,2.6],[2.2,2.4,3.8],c);add(P,'hidung loko',W,[0,1.7,4.9],[2.2,2.4,.8],c,[0,-HPI,0]);
 add(P,'kabin',B,[0,3.1,2.0],[2.0,1.2,2.2],c);
 add(P,'jendela kabin',B,[0,3.2,3.12],[1.5,.6,.06],'#7ec4e8');
 add(P,'cerobong',Cy,[0,3.3,4.2],[.5,.9,.5],'#263238');add(P,'cerobong atas',Cy,[0,3.85,4.2],[.7,.2,.7],'#263238');
 add(P,'gelondong',Cy,[0,1.8,4.4],[1.7,1.2,1.7],'#263238',[0,0,0],'Logam');
 add(P,'gerbong',B,[0,1.7,-2.8],[2.2,2.4,4.6],'#37474f');
 add(P,'jendela gerbong',B,[0,2.1,-2.8],[2.24,.7,3.4],'#7ec4e8');
 add(P,'penghubung',B,[0,1.1,.1],[1.2,.4,1.2],'#263238');
 for(const z of[3.6,2.0,-1.6,-3.8])for(const s of[-1,1])wheel(P,.95*s,z,.72,.22);
 for(const s of[-1,1])add(P,'sapi penangkal',W,[.7*s,.5,5.4],[.6,.7,.3],'#c62828',[0,s>0?HPI:-HPI,0]);
 add(P,'lampu depan',O,[0,2.4,5.32],[.3,.3,.2],'#fff4bf',null,'Neon',0,1.8);return P});
def('Kendaraan','Pesawat','Pesawat jet dengan mesin ganda',c=>{c=c||'#eceff1';const P=[];
 add(P,'fuselage',Cy,[0,2.3,0],[2.2,9,2.2],c,[HPI,0,0]);
 add(P,'hidung',Co,[0,2.3,4.9],[2.2,1.6,2.2],c,[HPI,0,0]);
 add(P,'ekor',Co,[0,2.5,-5.1],[1.5,1.5,1.5],c,[-HPI,0,0]);
 add(P,'sayap',B,[0,1.95,.2],[11,.16,2.1],c);
 for(const s of[-1,1]){add(P,'ujung sayap',W,[5.4*s,1.98,.2],[.8,.16,2.1],c,[0,s*HPI,0]);
  add(P,'mesin',Cy,[3.1*s,1.7,.9],[1.1,2.1,1.1],'#8a939e',[HPI,0,0],'Logam');
  add(P,'intake',Cy,[3.1*s,1.7,1.98],[1.16,.2,1.16],'#263238',[HPI,0,0],'Logam')}
 add(P,'sirip ekor',B,[0,3.5,-4.4],[.16,1.9,1.5],c);add(P,'sirip ekor atas',W,[0,4.5,-4.5],[.16,.9,1.2],c);
 add(P,'stabilizer',B,[0,2.9,-4.6],[4.2,.12,.95],c);
 add(P,'kokpit',B,[0,2.85,3.2],[1.2,.55,1.4],'#8fd0ee',[-.3,0,0],null,.2);
 add(P,'jendela',B,[0,2.6,.5],[2.24,.3,6],'#8fd0ee');
 for(const z of[2.6,-3.4])for(const x of[-.9,.9]){add(P,'strut',Cy,[x,.9,z],[.08,.9,.08],'#546e7a',null,'Logam');add(P,'roda',Cy,[x,.28,z],[.56,.3,.56],'#191b1e',[0,0,HPI])}
 return P});
def('Kendaraan','Helikopter','Helikopter dengan rotor utama dan ekor',c=>{c=c||'#2962ff';const P=[];
 add(P,'badan',O,[0,1.7,0],[1.7,1.6,3.2],c);
 add(P,'kabin',B,[0,1.62,1.55],[1.3,.85,.75],'#8fd0ee',[-.45,0,0],null,.18);
 add(P,'buntut',Cy,[0,2.1,-2.8],[.32,3.2,.32],c,[HPI,0,0]);
 add(P,'sirip ekor',W,[0,2.7,-4.3],[.14,1.1,.8],c);
 add(P,'tiang rotor',Cy,[0,2.62,0],[.16,.45,.16],'#37474f',null,'Logam');
 add(P,'hub rotor',O,[0,2.88,0],[.3,.3,.3],'#37474f',null,'Logam');
 add(P,'baling 1',B,[0,3.0,0],[9.5,.05,.32],'#263238');add(P,'baling 2',B,[0,3.0,0],[.32,.05,9.5],'#263238');
 add(P,'rotor ekor',B,[-.12,2.7,-4.3],[.05,1.7,.2],'#263238',[0,0,HPI]);
 for(const s of[-1,1]){add(P,'skid',Cy,[.6*s,.16,0],[.12,2.8,.12],'#c8ccd2',[HPI,0,0],'Logam');
  for(const z of[.7,-.7])add(P,'strut skid',Cy,[.6*s,.85,z],[.07,.75,.07],'#c8ccd2',null,'Logam')}
 add(P,'lampu ekor',O,[0,2.7,-4.75],[.14,.14,.14],'#ff1744',null,'Neon',0,1.5);return P});
def('Kendaraan','Perahu','Speedboat dengan motor belakang',c=>{c=c||'#fbc02d';const P=[];
 add(P,'lambung',B,[0,.52,0],[1.8,.72,4.4],c);
 add(P,'haluan',W,[0,.52,2.6],[1.8,.72,1],c,[0,-HPI,0]);
 add(P,'dek',B,[0,.92,0],[1.7,.12,4.1],'#8d6e63',null,'Kayu');
 add(P,'kaca depan',B,[0,1.35,.85],[1.4,.5,.06],'#8fd0ee',[-.5,0,0]);
 add(P,'kursi',B,[0,1.15,.1],[.5,.3,.5],'#37474f');add(P,'kursi 2',B,[0,1.15,-.7],[.5,.3,.5],'#37474f');
 add(P,'mesin',B,[0,1.1,-2.4],[.5,.8,.4],'#37474f');
 add(P,'baling 1',B,[0,.5,-2.65],[.08,.5,.12],'#8a939e',null,'Logam');add(P,'baling 2',B,[0,.5,-2.65],[.5,.08,.12],'#8a939e',null,'Logam');
 add(P,'strip',B,[0,.7,0],[1.84,.14,4.44],'#ffffff');return P});
def('Kendaraan','Kapal','Kapal kargo dengan kontainer dan anjungan',c=>{c=c||'#37474f';const P=[];
 add(P,'lambung',B,[0,1.3,0],[5,2.4,14],c);
 add(P,'haluan kiri',W,[2.5,1.3,7.4],[1.4,2.4,1.6],c,[0,HPI,0]);add(P,'haluan kanan',W,[-2.5,1.3,7.4],[1.4,2.4,1.6],c,[0,-HPI,0]);
 add(P,'dek',B,[0,2.6,0],[4.8,.3,13.8],'#78909c');
 add(P,'anjungan',B,[0,4.2,-4.8],[3.2,2.8,2.8],'#eceff1');
 add(P,'jendela anjungan',B,[0,4.6,-3.38],[2.8,.7,.08],'#7ec4e8');
 add(P,'cerobong',Cy,[0,5.6,-2.4],[1.2,1.9,1.2],'#c62828');add(P,'cerobong atas',Cy,[0,6.7,-2.4],[1.28,.25,1.28],'#263238');
 const kc=['#d32f2f','#fbc02d','#43a047','#1e88e5','#ef6c00','#7b1fa2'];
 kc.forEach((k,i)=>add(P,'kontainer '+(i+1),B,[-1.15+(i%2)*2.3,3.35+Math.floor(i/2)*1.25,.6+Math.floor(i/2)*.05],[2.2,1.2,2.0],k));
 for(const s of[-1,1])add(P,'sekoci',O,[2.6*s,3.0,-6],[1,.6,.6],'#ff7043');
 add(P,'tiang bendera',Cy,[0,3.6,-6.4],[.06,1.4,.06],'#c8ccd2',null,'Logam');
 add(P,'bendera',B,[.4,4.05,-6.4],[.8,.45,.04],'#d32f2f');return P});

/* ============ BANGUNAN ============ */
def('Bangunan','Rumah Modern','Rumah minimalis dengan atap datar dan kaca lebar',c=>{c=c||'#eceff1';const P=[];
 add(P,'lantai',B,[0,.15,0],[8,.3,7],'#9e9e9e',null,'Beton');
 add(P,'dinding',B,[0,1.75,0],[7.6,2.9,6.4],c);
 add(P,'kaca lebar',B,[-1.6,1.95,3.22],[2.8,2.2,.08],'#7ec4e8',null,null,.1);
 add(P,'kusen kaca',B,[-1.6,1.95,3.2],[2.95,2.35,.06],'#37474f');
 for(const x of[-2.4,-1.6,-.8])add(P,'jeruji kaca',B,[x,1.95,3.3],[.06,2.2,.05],'#37474f');
 for(let i=0;i<5;i++)add(P,'slat kayu '+(i+1),B,[1.2+i*.45,1.75,3.22],[.28,2.9,.08],'#8d6e63',null,'Kayu');
 add(P,'pintu',B,[3.1,1.15,3.22],[1.1,2.3,.1],'#37474f');add(P,'gagang',B,[3.45,1.15,3.3],[.06,.4,.06],'#c8ccd2',null,'Logam');
 add(P,'atap',B,[0,3.4,0],[8.5,.35,7.5],'#37474f');
 add(P,'teras',B,[0,.2,4.7],[4.5,.4,2.6],'#8d6e63',null,'Kayu');
 for(const x of[-3.4,3.4]){add(P,'pot',Cy,[x,.55,3],[.6,.5,.6],'#b36b47',null,'Keramik');
  add(P,'tanaman',O,[x,1.05,3],[.8,.7,.8],'#2e7d32',null,'Daun')}
 return P});
def('Bangunan','Rumah Tradisional','Rumah kampung dengan atap genteng dan beranda',c=>{c=c||'#f1dfbd';const P=[];
 add(P,'fondasi',B,[0,.25,0],[7,.5,6],'#9a9a96',null,'Batu');
 add(P,'dinding',B,[0,2,0],[6.4,3,5.4],c);
 add(P,'atap kiri',W,[-1.75,4.35,0],[3.7,2,6.2],'#a8432f',null,'Genteng');
 add(P,'atap kanan',W,[1.75,4.35,0],[3.7,2,6.2],'#a8432f',[0,PI,0],'Genteng');
 add(P,'bubungan',B,[0,5.5,0],[.6,.4,6.4],'#5d4037',null,'Kayu');
 add(P,'beranda',B,[0,.35,3.2],[6.8,.3,2.2],'#8d6e63',null,'Kayu');
 for(const x of[-2.7,2.7])add(P,'tiang',Cy,[x,1.4,3.6],[.24,2.4,.24],'#6d4c41',null,'Kayu');
 add(P,'pintu',B,[0,1.6,2.72],[1.2,2.2,.14],'#6d4c41',null,'Kayu');
 for(const x of[-2.1,2.1]){add(P,'kusen',B,[x,2.1,2.72],[1.4,1.4,.1],'#5d4037',null,'Kayu');
  add(P,'jendela',B,[x,2.1,2.76],[1.15,1.15,.06],'#7ec4e8');
  add(P,'jeruji 1',B,[x,2.1,2.8],[.05,1.15,.04],'#5d4037',null,'Kayu');
  add(P,'jeruji 2',B,[x,2.1,2.8],[1.15,.05,.04],'#5d4037',null,'Kayu')}
 add(P,'tangga',B,[0,.12,4.5],[1.6,.24,.9],'#9a9a96',null,'Beton');return P});
def('Bangunan','Apartemen','Blok apartemen dengan balkon bertingkat',c=>{c=c||'#cfd8dc';const P=[];
 add(P,'badan',B,[0,7,0],[9,14,7],c);
 for(let f=0;f<4;f++){const y=3.6+f*3;
  add(P,'band jendela '+f,B,[0,y+.9,0],[9.06,1.5,7.06],'#7ec4e8');
  for(const x of[-2.9,0,2.9]){add(P,'lantai balkon '+f+'-'+x,B,[x,y,3.75],[2.5,.15,1.3],'#b0bec5',null,'Beton');
   add(P,'pagar balkon '+f+'-'+x,B,[x,y+.55,4.32],[2.5,.8,.07],'#90a4ae',null,'Logam');
   add(P,'pintu balkon '+f+'-'+x,B,[x,y+.9,3.54],[1.1,1.7,.08],'#546e7a')}}
 add(P,'atap',B,[0,14.3,0],[9.4,.4,7.4],'#78909c');
 add(P,'tangki air',Cy,[2.5,15.4,-1.5],[1.8,1.6,1.8],'#455a64',null,'Logam');
 add(P,'pintu masuk',B,[0,1.3,3.54],[2.2,2.6,.1],'#37474f');
 add(P,'kanopi',B,[0,2.9,4.1],[3,.18,1.6],'#455a64');return P});
def('Bangunan','Pencakar Langit','Menara kaca tinggi dengan antena',c=>{c=c||'#90a4ae';const P=[];
 add(P,'badan bawah',B,[0,12,0],[9,24,9],c);
 for(let i=0;i<6;i++){const y=3.5+i*3.6;
  for(const z of[-4.55,4.55])add(P,'kaca z'+i+z,B,[0,y,z],[8.5,1.9,.08],'#7ec4e8');
  for(const x of[-4.55,4.55])add(P,'kaca x'+i+x,B,[x,y,0],[.08,1.9,8.5],'#7ec4e8')}
 add(P,'badan atas',B,[0,29,0],[7,10,7],c);
 for(let i=0;i<2;i++){const y=26.5+i*4;
  for(const z of[-3.55,3.55])add(P,'kaca atas z'+i,B,[0,y,z],[6.5,1.9,.08],'#7ec4e8');
  for(const x of[-3.55,3.55])add(P,'kaca atas x'+i,B,[x,y,0],[.08,1.9,6.5],'#7ec4e8')}
 add(P,'puncak',B,[0,35,0],[5,4,5],'#78909c');
 add(P,'antena',Cy,[0,39.5,0],[.22,6,.22],'#37474f',null,'Logam');
 add(P,'lampu antena',O,[0,42.6,0],[.3,.3,.3],'#ff1744',null,'Neon',0,2.2);
 add(P,'pintu masuk',B,[0,1.5,4.56],[3.4,3,.14],'#37474f');
 add(P,'kanopi',B,[0,3.3,5.4],[4.4,.2,1.8],'#37474f');return P});
def('Bangunan','Sekolah','Gedung sekolah dengan tiang bendera',c=>{c=c||'#fff8e1';const P=[];
 add(P,'badan',B,[0,2.6,0],[14,5.2,7],c);
 add(P,'atap',B,[0,5.45,0],[14.6,.5,7.6],'#8c3b2e',null,'Genteng');
 for(let i=0;i<6;i++){const x=-5+i*2;
  add(P,'jendela '+(i+1),B,[x,3,3.52],[1.5,1.6,.08],'#7ec4e8');
  add(P,'kusen '+(i+1),B,[x,3,3.5],[1.7,1.8,.06],'#8d6e63',null,'Kayu')}
 add(P,'pintu',B,[0,1.4,3.54],[2.2,2.8,.1],'#4e342e',null,'Kayu');
 for(const x of[-6.2,6.2])add(P,'tiang depan',Cy,[x,2.6,3.7],[.3,5.2,.3],'#e0e0e0',null,'Beton');
 add(P,'teras',B,[0,.15,4.4],[10,.3,2.4],'#9e9e9e',null,'Beton');
 add(P,'tiang bendera',Cy,[0,3.2,6.8],[.09,6.4,.09],'#c8ccd2',null,'Logam');
 add(P,'bendera',B,[.62,5.9,6.8],[1.2,.7,.04],'#d32f2f');
 add(P,'papan nama',B,[0,4.4,3.6],[3.4,1,.1],'#33691e');return P});
def('Bangunan','Rumah Sakit','Gedung rumah sakit dengan palang merah',c=>{c=c||'#fafafa';const P=[];
 add(P,'badan',B,[0,9,0],[12,18,8],c);
 for(let i=0;i<4;i++)add(P,'band jendela '+(i+1),B,[0,4+i*3.4,0],[12.06,1.3,8.06],'#7ec4e8');
 add(P,'palang 1',B,[0,15.5,4.06],[2.6,.8,.12],'#d32f2f');
 add(P,'palang 2',B,[0,15.5,4.06],[.8,2.6,.12],'#d32f2f');
 add(P,'pintu',B,[0,1.4,4.06],[2.6,2.8,.12],'#37474f');
 add(P,'kanopi',B,[0,3.2,5],[4,.22,2],'#90a4ae');
 add(P,'atap',B,[0,18.3,0],[12.5,.5,8.5],'#b0bec5');
 for(const x of[-3.5,0,3.5])add(P,'unit AC',B,[x,19.1,-1],[1.6,.9,1.4],'#78909c',null,'Logam');
 add(P,'jalan masuk',B,[0,.06,7],[5,.12,5],'#3c3e42',null,'Aspal');return P});
def('Bangunan','Toko','Ruko toko dengan etalase dan teralis',c=>{c=c||'#ffb74d';const P=[];
 add(P,'badan',B,[0,2.3,0],[8,4.6,6],c);
 add(P,'parapet',B,[0,4.9,0],[8.4,.6,6.4],'#ef6c00');
 add(P,'etalase',B,[0,1.9,3.02],[4.2,2.2,.1],'#7ec4e8',null,null,.1);
 add(P,'kusen etalase',B,[0,1.9,3.0],[4.4,2.4,.08],'#37474f');
 add(P,'pintu',B,[2.9,1.45,3.04],[1.2,2.9,.1],'#37474f');
 add(P,'papan nama',B,[0,3.95,3.15],[5.6,1,.14],'#33691e');
 for(const x of[-2,2])add(P,'lampu papan',O,[x,3.6,3.3],[.2,.2,.2],'#fff4bf',null,'Neon',0,1.6);
 add(P,'teras',B,[0,.06,4.4],[8,.12,3.2],'#3c3e42',null,'Aspal');return P});
def('Bangunan','Restoran','Restoran dengan payung dan teras makan',c=>{c=c||'#8d6e63';const P=[];
 add(P,'badan',B,[0,2.5,0],[9,5,6.5],c);
 add(P,'atap',B,[0,5.3,0],[9.6,.45,7.1],'#8c3b2e',null,'Genteng');
 for(const x of[-2.4,2.4]){add(P,'jendela',B,[x,2.3,3.27],[2.4,1.9,.1],'#7ec4e8',null,null,.1);
  add(P,'kusen',B,[x,2.3,3.25],[2.6,2.1,.08],'#5d4037',null,'Kayu')}
 add(P,'pintu ganda',B,[0,1.5,3.27],[1.8,3,.1],'#4e342e',null,'Kayu');
 add(P,'papan nama',B,[0,4.3,3.4],[4.6,.85,.14],'#4e342e');
 add(P,'lampu papan',O,[0,3.9,3.55],[.22,.22,.22],'#ffd180',null,'Neon',0,1.8);
 for(const s of[-1,1]){const x=3.4*s;
  add(P,'tiang payung',Cy,[x,1.2,5.2],[.07,2.4,.07],'#c8ccd2',null,'Logam');
  add(P,'payung',Co,[x,2.55,5.2],[2.6,1,2.6],'#d84315');
  add(P,'meja teras',B,[x,1,5.2],[.9,.08,.9],'#8d6e63',null,'Kayu');
  add(P,'kaki meja',B,[x,.5,5.2],[.12,1,.12],'#5d4037',null,'Kayu');
  for(const z of[4.6,5.8]){add(P,'kursi teras',B,[x+s*.9-.9*s,0.65,z],[.45,.1,.45],'#5d4037',null,'Kayu');
   add(P,'sandaran kursi',B,[x+s*.9-.9*s,1.05,z+(z<5.2?.2:-.2)],[.45,.8,.08],'#5d4037',null,'Kayu')}}
 add(P,'teras',B,[0,.06,5],[9,.12,3.6],'#3c3e42',null,'Aspal');return P});
def('Bangunan','Pabrik','Gudang pabrik dengan cerobong dan tangki',c=>{c=c||'#78909c';const P=[];
 add(P,'gudang',B,[0,3.5,0],[12,7,9],c);
 for(let i=0;i<4;i++)add(P,'atap gergaji '+(i+1),W,[-4.5+i*3,7.55,0],[3,1.3,9],'#546e7a',[0,i%2?PI:0,0]);
 add(P,'cerobong',Cy,[4.2,10,-3],[1.7,9,1.7],'#a84a36',null,'Bata');
 add(P,'ring cerobong',Cy,[4.2,13.8,-3],[1.9,.5,1.9],'#78909c',null,'Beton');
 for(const s of[-1,1]){add(P,'tangki',Cy,[3.4*s,1.9,6.6],[2.4,3.4,2.4],'#b0bec5',null,'Logam');
  add(P,'tutup tangki',Co,[3.4*s,3.9,6.6],[2.4,.5,2.4],'#78909c',null,'Logam')}
 add(P,'pintu gudang',B,[0,2.1,4.52],[4.4,4.2,.14],'#455a64');
 add(P,'band jendela',B,[0,5.6,0],[12.06,1,9.06],'#7ec4e8');
 add(P,'pipa',Cy,[0,3.2,5.4],[.3,7,.3],'#8a939e',[HPI,0,0],'Logam');
 add(P,'dock',B,[0,.25,6.2],[7,.5,3],'#9e9e9e',null,'Beton');return P});
def('Bangunan','Kastil','Benteng dengan 4 menara dan gerbang lengkung',c=>{c=c||'#9e9e9e';const P=[];
 add(P,'badan',B,[0,5,0],[10,10,8],c,null,'Batu');
 for(const x of[-5.5,5.5])for(const z of[-4.5,4.5]){
  add(P,'menara',Cy,[x,7,z],[2.8,14,2.8],c,null,'Batu');
  add(P,'atap menara',Co,[x,15.5,z],[3.2,3,3.2],'#5c6bc0');
  add(P,'tiang bendera',Cy,[x,17.8,z],[.06,1.2,.06],'#c8ccd2',null,'Logam');
  add(P,'bendera',B,[x+.3,18.2,z],[.7,.4,.04],'#d32f2f')}
 for(const x of[-3.9,-2.6,0,2.6,3.9])add(P,'merlon depan',B,[x,10.4,4.05],[.9,.9,.35],c,null,'Batu');
 for(const x of[-3.9,-2.6,0,2.6,3.9])add(P,'merlon belakang',B,[x,10.4,-4.05],[.9,.9,.35],c,null,'Batu');
 add(P,'gerbang',B,[0,2,4.05],[3,4,.2],'#4e342e',null,'Kayu');
 add(P,'lengkung gerbang',W,[0,4.5,4.05],[3.2,1,.2],c,[PI,0,0],'Batu');
 for(const s of[-1,1])for(const y of[6,8.2])add(P,'jendela sempit',B,[s*2.5,y,4.06],[.5,1.4,.1],'#263238');
 return P});
def('Bangunan','Kantor','Gedung kantor dengan lobi kaca',c=>{c=c||'#b0bec5';const P=[];
 add(P,'badan',B,[0,8,0],[10,16,10],c);
 for(let i=0;i<5;i++){const y=3.2+i*2.9;
  for(const z of[-5.04,5.04])add(P,'kaca z'+i+z,B,[0,y,z],[9,1.7,.08],'#7ec4e8');
  for(const x of[-5.04,5.04])add(P,'kaca x'+i+x,B,[x,y,0],[.08,1.7,9],'#7ec4e8')}
 add(P,'lobi',B,[0,2,5.06],[6.4,4,.12],'#7ec4e8',null,null,.1);
 add(P,'pintu lobi',B,[0,1.4,5.14],[2.2,2.8,.1],'#37474f');
 add(P,'atap',B,[0,16.3,0],[10.5,.5,10.5],'#78909c');
 for(const x of[-2.5,2.5])add(P,'unit AC',B,[x,17.2,0],[2,1.2,1.6],'#90a4ae',null,'Logam');
 add(P,'tiang antena',Cy,[0,18.2,-3],[.12,2.4,.12],'#37474f',null,'Logam');
 add(P,'papan nama',B,[0,4.6,5.2],[3,.8,.1],'#1e88e5');return P});

/* ============ ENVIRONMENT ============ */
def('Environment','Pohon Ek','Pohon rimbun dengan dua cabang',c=>{c=c||'#3f8f32';const P=[];
 add(P,'batang',Cy,[0,1.6,0],[.75,3.2,.75],'#7a5232',null,'Kulit pohon');
 add(P,'cabang 1',Cy,[.7,2.7,0],[.35,1.6,.35],'#7a5232',[0,0,-.7],'Kulit pohon');
 add(P,'cabang 2',Cy,[-.6,2.9,.2],[.3,1.4,.3],'#7a5232',[.4,0,.6],'Kulit pohon');
 for(const[x,y,z,s]of[[0,3.9,0,2.8],[-1.2,3.3,.4,1.8],[1.3,3.4,-.3,1.9],[.3,3.3,1.1,1.6],[-.3,3.5,-1.1,1.7],[0,5.2,0,1.8],[.8,4.6,.8,1.3]])
  add(P,'daun',O,[x,y,z],[s,s,s],c,null,'Daun');return P});
def('Environment','Pohon Pinus','Pohon cemara bertingkat',c=>{c=c||'#2e5e28';const P=[];
 add(P,'batang',Cy,[0,1.4,0],[.9,2.8,.9],'#5d4037',null,'Kulit pohon');
 for(let i=0;i<4;i++)add(P,'tajuk '+(i+1),Co,[0,3+i*1.5,0],[4.4-i*.95,2.2,4.4-i*.95],i%2?'#356e2c':c,null,'Daun');
 add(P,'puncak',Co,[0,9.2,0],[.9,1.4,.9],c,null,'Daun');return P});
def('Environment','Pohon Palem','Palem dengan daun kipas',c=>{c=c||'#2e7d32';const P=[];
 add(P,'batang',Cy,[0,1.6,0],[.5,3.2,.5],'#8d6e63',null,'Kulit pohon');
 add(P,'batang atas',Cy,[.3,4.4,0],[.4,2.6,.4],'#8d6e63',[0,0,-.22],'Kulit pohon');
 for(let i=0;i<7;i++){const a=i/7*PI*2;
  add(P,'daun kipas',W,[.62+Math.cos(a)*1.1,5.5,Math.sin(a)*1.1],[3,.1,.8],c,[0,-a,-.55],'Daun')}
 for(const s of[-1,1])add(P,'kelapa',O,[.62+s*.3,5.2,.2],[.3,.3,.3],'#6d4c41');return P});
def('Environment','Rumput Hias','Seperempat rumput hias',c=>{c=c||'#4f8f35';const P=[];
 for(let i=0;i<12;i++){const x=(i%4-1.5)*.5,z=(Math.floor(i/4)-1.5)*.5;
  add(P,'helai '+(i+1),W,[x,.55,z],[.1,1.1,.3],c,[0,i*.9,(i%2?1:-1)*.12],'Rumput',0,0,false)}
 return P});
def('Environment','Bunga Taman','Petak bunga dengan 9 tangkai',c=>{const P=[];
 add(P,'petak tanah',B,[0,.2,0],[3.6,.4,3.6],'#4d3a29',null,'Lumpur');
 const cols=['#e53935','#fdd835','#ec407a','#ab47bc','#ff7043'];
 for(let i=0;i<9;i++){const x=(i%3-1)*1.1,z=(Math.floor(i/3)-1)*1.1,col=cols[i%5];
  add(P,'tangkai',Cy,[x,.75,z],[.07,.7,.07],'#3d8b37',null,'Rumput');
  add(P,'kelopak',O,[x,1.2,z],[.42,.3,.42],col,null,'Daun');
  add(P,'tengah',O,[x,1.24,z+.05],[.16,.1,.16],'#fdd835')}
 return P});
def('Environment','Semak Hias','Semak dengan bunga kecil',c=>{c=c||'#3d7a2c';const P=[];
 for(const[x,y,z,s]of[[0,.8,0,2],[1,.6,.3,1.4],[-.9,.55,-.4,1.3],[.3,.5,.9,1.1]])
  add(P,'daun',O,[x,y,z],[s,s*1.2,s],c,null,'Daun');
 for(const[x,z,col]of[[.9,.9,'#ec407a'],[-1.1,.5,'#fdd835'],[.2,-1,'#e53935']]){
  add(P,'bunga',O,[x,1.1,z],[.22,.22,.22],col,null,'Daun')}
 return P});
def('Environment','Batu Raksasa','Formasi batu besar berlumut',c=>{c=c||'#83878c';const P=[];
 add(P,'batu utama',O,[0,1.5,0],[5,3.6,4.2],c,[0,.3,.1],'Batu');
 add(P,'batu lumut',O,[2,.8,1.2],[2.6,2,2.4],'#4d6b45',null,'Batu lumut');
 add(P,'batu kecil',O,[-2.2,.5,.8],[1.6,1.2,1.5],c,[0,.8,.05],'Batu');
 add(P,'kerikil 1',O,[1.5,.25,-1.8],[.7,.5,.7],'#98928a',null,'Kerikil');
 add(P,'kerikil 2',O,[-1.2,.2,-1.5],[.5,.4,.5],'#98928a',null,'Kerikil');return P});
def('Environment','Gunung','Tiga puncak dengan salju',c=>{c=c||'#77706a';const P=[];
 for(const[x,z,w,h]of[[0,0,20,13],[-7,2,13,8],[7,-2,14,9]])
  add(P,'puncak',Co,[x,h/2,z],[w,h,w],c,null,'Batu');
 add(P,'salju',Co,[0,11.1,0],[6.2,4,6.2],'#f2f6fa',null,'Salju');return P});
def('Environment','Perbukitan','Bukit hijau melandai',c=>{c=c||'#4f8f35';const P=[];
 add(P,'dasar',B,[0,.3,0],[16,.6,16],'#7a5232',null,'Tanah');
 for(const[x,z,s,h,col]of[[-4,-3,9,3,'#4f8f35'],[3,2,11,4,c],[5,-4,8,2.4,'#3d7a2c'],[-2,5,9,2.6,'#4f8f35']])
  add(P,'bukit',O,[x,h-.2,z],[s,h*2,s],col,null,'Rumput');return P});
def('Environment','Kolam','Kolam batu dengan air jernih',c=>{const P=[];
 add(P,'dasar',B,[0,.12,0],[4.6,.24,4.6],'#d8c089',null,'Pasir');
 for(let i=0;i<8;i++){const a=i/8*PI*2;
  add(P,'bibir',O,[Math.cos(a)*2.2,.4,Math.sin(a)*2.2],[1.6,.9,1.4],'#83878c',[0,a,.08],'Batu')}
 add(P,'air',B,[0,.4,0],[4.4,.34,4.4],'#2e80c4',null,'Air',.35,false);
 for(const[x,z,s]of[[.8,-.6,1],[-.9,.7,.8],[0,1.2,.6]])
  add(P,'teratai',O,[x,.6,z],[s,.08,s*.7],'#3d7a2c',null,'Daun',0,0,false);
 return P});
def('Environment','Pulau','Pulau kecil dengan palem',c=>{const P=[];
 add(P,'dasar',Co,[0,-1,0],[8,3,8],'#d8c089',[PI,0,0],'Pasir');
 add(P,'rumput',B,[0,.35,0],[7.2,.8,7.2],'#4f8f35',null,'Rumput');
 add(P,'batang',Cy,[.5,2.2,0],[.45,3.4,.45],'#8d6e63',[0,0,-.12],'Kulit pohon');
 for(let i=0;i<6;i++){const a=i/6*PI*2;
  add(P,'daun palem',W,[.9+Math.cos(a)*.9,4,Math.sin(a)*.9],[2.6,.09,.7],'#2e7d32',[0,-a,-.5],'Daun')}
 add(P,'batu',O,[-1.8,.7,1.4],[1.2,.9,1.1],'#83878c',null,'Batu');
 add(P,'rumput rimbun',O,[1.5,.8,-1.8],[1.4,1,1.4],'#3d7a2c',null,'Daun');return P});
def('Environment','Awan','Gugusan awan melayang',c=>{const P=[];
 for(const[x,y,z,s]of[[0,0,0,2.2],[1.6,-.2,.3,1.6],[-1.5,-.1,-.2,1.7],[.5,.5,-.8,1.4],[-.6,.3,.8,1.3],[2.6,.1,-.4,1.1]])
  add(P,'gumpal',O,[x,y,z],[s,s*.6,s],'#f4f8fc',null,'Salju',0,0,false);
 return P});
def('Environment','Air Mancur','Fountain taman dengan lampu',c=>{const P=[];
 add(P,'kolam',Cy,[0,.35,0],[3.6,.7,3.6],'#9e9e9e',null,'Beton');
 add(P,'air kolam',Cy,[0,.5,0],[3.3,.4,3.3],'#2e80c4',null,'Air',.35,false);
 add(P,'pilar',Cy,[0,1.5,0],[.5,2,.5],'#e8e5df',null,'Marmer');
 add(P,'mangkuk',Cy,[0,2.6,0],[1.7,.3,1.7],'#e8e5df',null,'Marmer');
 add(P,'air mangkuk',Cy,[0,2.72,0],[1.5,.14,1.5],'#2e80c4',null,'Air',.35,false);
 add(P,'jet',Co,[0,3.1,0],[.4,.7,.4],'#9fd8f0',null,'Air',.4,false);
 for(const s of[-1,1])add(P,'lampu kolam',O,[s*.9,.5,0],[.3,.3,.3],'#80deea',null,'Neon',0,1.6,false);
 return P});

/* ============ FURNITURE ============ */
def('Furniture','Meja','Meja kayu empat kaki',c=>{c=c||'#a8743f';const P=[];
 add(P,'permukaan',B,[0,.78,0],[1.7,.09,1.05],c,null,'Kayu');
 for(const x of[-.72,.72])for(const z of[-.4,.4])add(P,'kaki',B,[x,.37,z],[.11,.74,.11],c,null,'Kayu');
 add(P,'apron depan',B,[0,.66,.42],[1.5,.12,.05],c,null,'Kayu');
 add(P,'apron belakang',B,[0,.66,-.42],[1.5,.12,.05],c,null,'Kayu');return P});
def('Furniture','Kursi','Kursi kayu bersandar',c=>{c=c||'#a8743f';const P=[];
 add(P,'dudukan',B,[0,.46,0],[.5,.07,.5],c,null,'Kayu');
 add(P,'sandaran',B,[0,.78,-.22],[.5,.6,.06],c,[-.09,0,0],'Kayu');
 for(const x of[-.2,.2])for(const z of[-.2,.2])add(P,'kaki',B,[x,.22,z],[.06,.44,.06],c,null,'Kayu');return P});
def('Furniture','Sofa','Sofa tiga dudukan dengan bantal',c=>{c=c||'#c62828';const P=[];
 add(P,'dasar',B,[0,.38,0],[2,.42,.95],c);
 add(P,'sandaran',B,[0,.78,-.38],[2,.68,.22],c);
 for(const s of[-1,1])add(P,'arm',B,[1.02*s,.58,0],[.24,.78,.95],c);
 for(const x of[-.6,0,.6])add(P,'bantal duduk',B,[x,.63,.06],[.58,.18,.78],'#e57373');
 for(const x of[-.6,0,.6])add(P,'bantal sandaran',B,[x,.95,-.32],[.55,.4,.16],'#e57373');
 for(const x of[-.85,.85])for(const z of[-.35,.35])add(P,'kaki',B,[x,.08,z],[.08,.16,.08],'#5d4037',null,'Kayu');return P});
def('Furniture','Tempat Tidur','Ranjang dengan selimut dan bantal',c=>{const P=[];
 add(P,'rangka',B,[0,.25,0],[1.65,.5,2.25],'#a8743f',null,'Kayu');
 add(P,'kasur',B,[0,.62,0],[1.55,.26,2.15],'#eceff1');
 add(P,'selimut',B,[0,.72,-.35],[1.6,.2,1.45],'#1976d2');
 add(P,'kepala ranjang',B,[0,.85,1.2],[1.65,1,.12],'#a8743f',null,'Kayu');
 for(const x of[-.38,.38])add(P,'bantal',B,[x,.85,.85],[.62,.18,.4],'#fafafa');
 for(const x of[-.72,.72])for(const z of[-1,.9])add(P,'kaki',B,[x,.06,z],[.12,.12,.12],'#5d4037',null,'Kayu');return P});
def('Furniture','Lemari','Lemari pakaian dua pintu',c=>{c=c||'#795548';const P=[];
 add(P,'badan',B,[0,1.15,0],[1.5,2.3,.62],c,null,'Kayu');
 for(const s of[-1,1]){add(P,'pintu',B,[.37*s,1.15,.33],[.7,2.14,.05],'#8d6e63',null,'Kayu');
  add(P,'gagang',Cy,[.12*s,1.15,.38],[.04,.3,.04],'#e0b83c',null,'Logam')}
 add(P,'mahkota',B,[0,2.36,0],[1.56,.12,.68],'#5d4037',null,'Kayu');
 for(const x of[-.62,.62])add(P,'kaki',B,[x,.04,.1],[.1,.08,.4],'#5d4037',null,'Kayu');return P});
def('Furniture','Pintu','Pintu panel dengan kusen',c=>{const P=[];
 add(P,'kusen kiri',B,[-.58,1.15,0],[.14,2.3,.16],'#5d4037',null,'Kayu');
 add(P,'kusen kanan',B,[.58,1.15,0],[.14,2.3,.16],'#5d4037',null,'Kayu');
 add(P,'kusen atas',B,[0,2.32,0],[1.3,.14,.16],'#5d4037',null,'Kayu');
 add(P,'daun pintu',B,[0,1.1,.02],[1,2.2,.09],'#795548',null,'Kayu');
 add(P,'panel atas',B,[0,1.62,.08],[.7,.72,.03],'#8d6e63',null,'Kayu');
 add(P,'panel bawah',B,[0,.62,.08],[.7,.72,.03],'#8d6e63',null,'Kayu');
 add(P,'gagang',O,[.36,1.08,.1],[.1,.1,.1],'#e0b83c',null,'Logam');return P});
def('Furniture','Jendela','Jendela ganda dengan daun jendela',c=>{const P=[];
 for(const s of[-1,1])add(P,'tiang kusen',B,[.9*s,1.1,0],[.12,2.2,.14],'#eceff1');
 add(P,'kusen atas',B,[0,2.22,0],[1.92,.12,.14],'#eceff1');
 add(P,'kusen bawah',B,[0,.02,0],[1.92,.14,.2],'#eceff1');
 for(const s of[-1,1])add(P,'kaca',B,[.45*s,1.1,.02],[.82,2.05,.05],'#7ec4e8',null,null,.15);
 add(P,'palang tengah',B,[0,1.1,.05],[.05,2.05,.04],'#eceff1');
 add(P,'palang horizontal',B,[0,1.6,.05],[1.78,.05,.04],'#eceff1');
 add(P,'ambang',B,[0,-.06,.08],[2.1,.08,.3],'#e0e0e0',null,'Marmer');return P});
def('Furniture','Komputer','Meja kerja dengan PC lengkap',c=>{const P=[];
 add(P,'meja',B,[0,.76,0],[1.8,.07,.9],'#8d6e63',null,'Kayu');
 for(const x of[-.8,.8])add(P,'kaki meja',B,[x,.38,0],[.08,.76,.7],'#5d4037',null,'Kayu');
 add(P,'monitor',B,[0,1.14,-.15],[.72,.46,.05],'#263238');
 add(P,'layar',B,[0,1.14,-.11],[.64,.38,.01],'#35f2ff',null,'Neon',0,.5);
 add(P,'kaki monitor',Cy,[0,.87,-.15],[.07,.14,.07],'#37474f',null,'Logam');
 add(P,'dasar monitor',B,[0,.8,-.15],[.3,.03,.2],'#37474f');
 add(P,'keyboard',B,[0,.82,.22],[.5,.04,.18],'#37474f');
 add(P,'mouse',O,[.4,.81,.22],[.09,.05,.13],'#455a64');
 add(P,'tower',B,[.62,.45,.15],[.22,.9,.45],'#263238');
 add(P,'lampu tower',O,[.62,.85,.39],[.05,.05,.02],'#39d0ff',null,'Neon',0,1.6);return P});
def('Furniture','Televisi','TV layar lebar dengan kaki',c=>{const P=[];
 add(P,'panel',B,[0,.95,0],[1.7,1,.07],'#111318');
 add(P,'layar',B,[0,.95,.045],[1.6,.9,.01],'#123a6b',null,'Neon',0,.4);
 add(P,'kaki kiri',B,[-.5,.09,.05],[.08,.18,.3],'#263238');
 add(P,'kaki kanan',B,[.5,.09,.05],[.08,.18,.3],'#263238');
 add(P,'lemari tv',B,[0,.25,0],[1.9,.5,.7],'#5d4037',null,'Kayu');
 add(P,'remote',B,[.5,.53,.1],[.06,.03,.16],'#263238');return P});
def('Furniture','Dapur Set','Kontrer dapur dengan kompor, sink, dan kulkas',c=>{c=c||'#eceff1';const P=[];
 add(P,'kontrer',B,[0,.5,0],[2.4,1,.7],c);
 add(P,'top table',B,[0,1.03,0],[2.5,.07,.8],'#e8e5df',null,'Marmer');
 for(const x of[-.5,0,.5])for(const z of[-.15,.15])add(P,'tungku',Cy,[x-.2,1.08,z+.1],[.24,.03,.24],'#263238',null,'Logam');
 add(P,'oven',B,[0,.5,.36],[1,.6,.03],'#37474f');
 add(P,'gagang oven',Cy,[0,.82,.39],[.03,.7,.03],'#c8ccd2',null,'Logam');
 add(P,'sink',B,[.8,1.05,.1],[.6,.06,.45],'#b0bec5',null,'Logam');
 add(P,'kran 1',Cy,[.8,1.25,-.08],[.05,.35,.05],'#c8ccd2',null,'Logam');
 add(P,'kran 2',Cy,[.8,1.4,0],[.05,.2,.05],'#c8ccd2',[HPI,0,0],'Logam');
 add(P,'kulkas',B,[2,1,0],[.85,2,.72],'#e0e0e0');
 add(P,'gagang kulkas',Cy,[1.65,1.3,.38],[.04,.7,.04],'#9e9e9e',null,'Logam');
 add(P,'pemisah kulkas',B,[2,1.15,.37],[.87,.03,.02],'#9e9e9e');return P});
def('Furniture','Dekorasi','Vas bunga, kanvas, dan lilin',c=>{const P=[];
 add(P,'vas',Cy,[0,.32,0],[.42,.64,.42],'#2e7d32',null,'Keramik');
 add(P,'tanaman',O,[0,.85,0],[.5,.4,.5],'#3d7a2c',null,'Daun');
 for(const s of[-1,1])add(P,'kaki easel',B,[.35*s,.6,-.2],[.07,1.3,.07],'#6d4c41',[.12,0,s*-.16],'Kayu');
 add(P,'kaki belakang',B,[0,.6,-.5],[.07,1.3,.07],'#6d4c41',[-.3,0,0],'Kayu');
 add(P,'bingkai',B,[0,1.15,-.05],[.95,.75,.05],'#6d4c41',null,'Kayu');
 add(P,'kanvas',B,[0,1.15,-.02],[.82,.62,.02],'#e8e5df');
 add(P,'lukisan bukit',O,[0,1.1,-.015],[.6,.2,.01],'#4f8f35');
 add(P,'lilin',Cy,[.85,.3,.4],[.12,.5,.12],'#f4f4f4');
 add(P,'nyala lilin',O,[.85,.62,.4],[.09,.14,.09],'#ffb300',null,'Neon',0,2);
 add(P,'alas lilin',Cy,[.85,.06,.4],[.2,.12,.2],'#e0b83c',null,'Logam');return P});

/* ============ INFRASTRUKTUR ============ */
def('Infrastruktur','Jalan Aspal','Segmen jalan dua lajur',c=>{const P=[];
 add(P,'aspal',B,[0,.06,0],[6,.12,16],'#3c3e42',null,'Aspal');
 for(let i=0;i<7;i++)add(P,'marka '+(i+1),B,[0,.13,-6+i*2],[.18,.02,1.1],'#e8e5df');
 for(const s of[-1,1])add(P,'garis pinggir',B,[2.7*s,.13,0],[.15,.02,16],'#e8e5df');return P});
def('Infrastruktur','Jembatan','Jembatan dengan pilar dan lengkung',c=>{c=c||'#9e9e9e';const P=[];
 add(P,'dek',B,[0,2.6,0],[5,.4,18],c,null,'Beton');
 for(const s of[-1,1]){add(P,'pagar atas',B,[2.4*s,3.5,0],[.12,.12,18],'#78909c',null,'Logam');
  for(let i=0;i<9;i++)add(P,'tiang pagar',B,[2.4*s,3.05,-8+i*2],[.1,.75,.1],'#78909c',null,'Logam');
  for(let i=0;i<3;i++)add(P,'balok lengkung',B,[2.4*s,4.3+Math.sin(i*1.1)*.9,-6+i*6],[.2,.35,6.2],'#78909c',[i?-.42:.42,0,0],'Beton')}
 for(const x of[-1.9,1.9])for(const z of[-6.5,6.5])add(P,'pilar',Cy,[x,1.2,z],[1.3,2.4,1.3],c,null,'Beton');
 add(P,'lampu kiri',O,[2.4,3.9,8],[.25,.25,.25],'#fff4bf',null,'Neon',0,1.4);
 add(P,'lampu kanan',O,[-2.4,3.9,8],[.25,.25,.25],'#fff4bf',null,'Neon',0,1.4);return P});
def('Infrastruktur','Trotoar','Trotoar beton dengan curb',c=>{const P=[];
 add(P,'slab',B,[0,.15,0],[3,.3,12],'#a4a4a0',null,'Beton');
 add(P,'curb',B,[0,.17,1.55],[3,.34,.22],'#9a9a96',null,'Beton');
 for(let i=0;i<5;i++)add(P,'garis ekspansi',B,[0,.305,-4.8+i*2.4],[3,.02,.04],'#8d8d8d');return P});
def('Infrastruktur','Lampu Jalan','Tiang lampu jalan melengkung',c=>{c=c||'#546e7a';const P=[];
 add(P,'dasar',Cy,[0,.16,0],[.5,.32,.5],'#37474f',null,'Beton');
 add(P,'tiang',Cy,[0,3.3,0],[.16,6,.16],c,null,'Logam');
 add(P,'lengan',Cy,[0,6.35,.55],[.09,1.1,.09],c,[HPI,0,0],'Logam');
 add(P,'kepala',B,[0,6.42,1.15],[.5,.16,.95],'#37474f',null,'Logam');
 add(P,'lampu',B,[0,6.3,1.15],[.4,.06,.75],'#fff4bf',null,'Neon',0,1.9);return P});
def('Infrastruktur','Lampu Lalu Lintas','APILL dengan tiga lampu',c=>{const P=[];
 add(P,'dasar',Cy,[0,.16,0],[.44,.32,.44],'#37474f',null,'Beton');
 add(P,'tiang',Cy,[0,2.3,0],[.14,4.1,.14],'#37474f',null,'Logam');
 add(P,'lengan',Cy,[0,4.35,.6],[.08,1.2,.08],'#37474f',[HPI,0,0],'Logam');
 add(P,'kotak',B,[0,4.35,1.25],[.42,1.15,.32],'#263238',null,'Logam');
 add(P,'lampu merah',O,[0,4.65,1.42],[.24,.24,.08],'#ff1744',null,'Neon',0,1.8);
 add(P,'lampu kuning',O,[0,4.35,1.42],[.24,.24,.08],'#ffd600',null,'Neon',0,1.8);
 add(P,'lampu hijau',O,[0,4.05,1.42],[.24,.24,.08],'#00e676',null,'Neon',0,1.8);return P});
def('Infrastruktur','Rambu Jalan','Rambu larangan dengan tiang ganda',c=>{const P=[];
 for(const s of[-1,1])add(P,'tiang',Cy,[.75*s,1.1,0],[.07,2.2,.07],'#c8ccd2',null,'Logam');
 add(P,'papan',B,[0,2.45,0],[1.9,1.3,.07],'#d32f2f');
 add(P,'dalam papan',B,[0,2.45,.05],[1.65,1.05,.04],'#eceff1');
 add(P,'garis papan',B,[0,2.45,.08],[1.1,.22,.02],'#d32f2f');
 add(P,'papan kecil',B,[0,1.75,.04],[.8,.4,.04],'#1e88e5');return P});
def('Infrastruktur','Pagar','Pagar papan dengan rel ganda',c=>{c=c||'#8d6e63';const P=[];
 for(let i=0;i<6;i++)add(P,'tiang '+(i+1),B,[-3+i*1.2,.9,0],[.15,1.8,.15],c,null,'Kayu');
 add(P,'rel atas',B,[0,1.5,0],[6.7,.18,.07],c,null,'Kayu');
 add(P,'rel bawah',B,[0,.8,0],[6.7,.18,.07],c,null,'Kayu');
 for(let i=0;i<6;i++)add(P,'puncak',Co,[-3+i*1.2,1.92,0],[.16,.18,.16],c,null,'Kayu');return P});
def('Infrastruktur','Rel Kereta','Segmen rel dengan bantalan',c=>{const P=[];
 add(P,'balast',B,[0,.08,0],[3.2,.16,16],'#98928a',null,'Kerikil');
 for(let i=0;i<11;i++)add(P,'bantalan '+(i+1),B,[0,.2,-7+i*1.4],[2.6,.12,.5],'#6d4c41',null,'Kayu');
 for(const s of[-1,1])add(P,'rel',Cy,[.75*s,.27,0],[.12,16,.12],'#8a939e',[HPI,0,0],'Logam');return P});
def('Infrastruktur','Area Parkir','Lahan parkir dengan garis lajur',c=>{c=c||'#e0e0e0';const P=[];
 add(P,'aspal',B,[0,.05,0],[12,.1,10],'#3c3e42',null,'Aspal');
 for(let i=0;i<7;i++)add(P,'garis '+(i+1),B,[-4.8+i*1.6,.11,0],[.12,.02,5.4],'#e8e5df');
 add(P,'tiang tanda',Cy,[5,0.9,4.2],[.07,1.8,.07],'#c8ccd2',null,'Logam');
 add(P,'papan P',B,[5,1.9,4.2],[.85,.85,.05],'#1565c0');
 add(P,'palang',Cy,[5,.9,2.8],[.09,1.4,.09],c,[0,0,-.4],'Logam');return P});

/* ============ LAMPU (PRAKTikal + FX) ============ */
const lamp=(P,light)=>{P.light=light;return P};
def('Lampu','Lampu Meja','Lampu meja hangat (PointLight)',c=>{const P=[];
 add(P,'dasar',Cy,[0,.06,0],[.5,.12,.5],'#37474f',null,'Logam');
 add(P,'tiang',Cy,[0,.5,0],[.07,.85,.07],'#37474f',[0,0,.14],'Logam');
 add(P,'lengan',Cy,[.12,.9,0],[.07,.45,.07],'#37474f',[0,0,-.7],'Logam');
 add(P,'tudung',Co,[0,1.08,.14],[.52,.32,.52],'#eceff1',null,'Logam');
 add(P,'bohlam',O,[0,1.0,.14],[.16,.16,.16],'#ffd9a0',null,'Neon',0,2.6);
 return lamp(P,{p:[0,1,.14],color:'#ffd9a0',intensity:1.1,distance:9})});
def('Lampu','Lampu Gantung','Lampu langit-langit (PointLight)',c=>{const P=[];
 add(P,'kabel',Cy,[0,2.75,0],[.035,.5,.035],'#263238');
 add(P,'tudung',Co,[0,2.4,0],[.6,.3,.6],'#b0bec5',null,'Logam');
 add(P,'bohlam',O,[0,2.2,0],[.18,.22,.18],'#ffd9a0',null,'Neon',0,2.6);
 return lamp(P,{p:[0,2.1,0],color:'#ffd9a0',intensity:1.3,distance:14})});
def('Lampu','Obor Api','Obor dengan nyala api (PointLight)',c=>{const P=[];
 add(P,'tiang',Cy,[0,1.05,0],[.12,2.1,.12],'#5d4037',null,'Kayu');
 add(P,'mangkuk',Cy,[0,2.2,0],[.42,.22,.42],'#37474f',null,'Logam');
 add(P,'api',Co,[0,2.55,0],[.32,.65,.32],'#ff9100',null,'Neon',0,2.2,false);
 add(P,'inti api',Co,[0,2.42,0],[.16,.35,.16],'#ffd600',null,'Neon',0,2.6,false);
 return lamp(P,{p:[0,2.6,0],color:'#ff9800',intensity:1.6,distance:11,flicker:true})});
def('Lampu','Neon Strip','Strip neon dengan RectAreaLight',c=>{c=c||'#00e5ff';const P=[];
 add(P,'bar',B,[0,2.6,0],[3,.12,.12],c,null,'Neon',0,2);
 for(const s of[-1,1])add(P,'klip',B,[1.45*s,2.6,0],[.08,.2,.2],'#37474f',null,'Logam');
 return lamp(P,{kind:'rect',p:[0,2.6,.3],color:c,intensity:1.4,w:3,h:.14})});
def('Lampu','Softbox','Lampu studio lembut (RectAreaLight)',c=>{c=c||'#fff4e0';const P=[];
 add(P,'tiang',Cy,[0,1,0],[.09,2,.09],'#37474f',null,'Logam');
 add(P,'kaki 1',Cy,[.4,.06,.3],[.07,.12,.6],'#37474f',[0,.6,0],'Logam');
 add(P,'kaki 2',Cy,[-.4,.06,.3],[.07,.12,.6],'#37474f',[0,-.6,0],'Logam');
 add(P,'kaki 3',Cy,[0,.06,-.45],[.6,.12,.07],'#37474f',null,'Logam');
 add(P,'rangka',B,[0,2.4,0],[2.5,1.7,.12],'#263238');
 add(P,'panel lembut',B,[0,2.4,-.08],[2.3,1.5,.03],c,null,'Neon',0,1.6);
 return lamp(P,{kind:'rect',p:[0,2.4,-.15],color:c,intensity:1.6,w:2.3,h:1.5})});
def('Lampu','Uap Panas','Emisor uap volumetrik (FX)',c=>{const P=[];
 add(P,'sumber',Cy,[0,.25,0],[1.2,.5,1.2],'#78909c',null,'Logam');
 add(P,'gril',B,[0,.55,0],[1,.06,1],'#546e7a',null,'Logam');
 return lamp(P,{fx:'steam',density:6,size:2.2,speed:.55,opacity:.4,color:'#e8f0f4',wind:[.2,.1],height:4})});
def('Lampu','Berkas Cahaya','Godray kerucut volumetrik (FX)',c=>{c=c||'#fff4d6';const P=[];
 add(P,'lampu',B,[0,3.4,0],[.5,.4,.5],'#37474f',null,'Logam');
 add(P,'bohlam',O,[0,3.2,0],[.3,.3,.3],c,null,'Neon',0,2.4);
 return lamp(P,{fx:'godray',height:3.2,radius:.9,color:c,opacity:.3})});

/* ============ AKSES ============ */
const ALIAS={mobil:'Mobil Sedan',car:'Mobil Sedan',sport:'Mobil Sport',motor:'Motor',motorcycle:'Motor',bus:'Bus',truck:'Truk',
 ambulans:'Ambulans',emergency:'Ambulans',kereta:'Kereta',train:'Kereta',pesawat:'Pesawat',airplane:'Pesawat',plane:'Pesawat',
 helikopter:'Helikopter',helicopter:'Helikopter',perahu:'Perahu',boat:'Perahu',kapal:'Kapal',ship:'Kapal',
 rumah:'Rumah Modern',house:'Rumah Modern',rumahtradisional:'Rumah Tradisional',apartemen:'Apartemen',apartment:'Apartemen',
 gedung:'Pencakar Langit',skyscraper:'Pencakar Langit',sekolah:'Sekolah',school:'Sekolah',rumahsakit:'Rumah Sakit',hospital:'Rumah Sakit',
 toko:'Toko',shop:'Toko',restoran:'Restoran',restaurant:'Restoran',pabrik:'Pabrik',factory:'Pabrik',kastil:'Kastil',castle:'Kastil',kantor:'Kantor',office:'Kantor',
 pohon:'Pohon Ek',tree:'Pohon Ek',pinus:'Pohon Pinus',pine:'Pohon Pinus',palem:'Pohon Palem',palm:'Pohon Palem',
 rumput:'Rumput Hias',grass:'Rumput Hias',bunga:'Bunga Taman',flower:'Bunga Taman',semak:'Semak Hias',bush:'Semak Hias',
 batu:'Batu Raksasa',rock:'Batu Raksasa',gunung:'Gunung',mountain:'Gunung',bukit:'Perbukitan',hills:'Perbukitan',
 kolam:'Kolam',pond:'Kolam',water:'Kolam',pulau:'Pulau',island:'Pulau',awan:'Awan',cloud:'Awan',airmancur:'Air Mancur',fountain:'Air Mancur',
 meja:'Meja',table:'Meja',kursi:'Kursi',chair:'Kursi',sofa:'Sofa',tempattidur:'Tempat Tidur',bed:'Tempat Tidur',
 lemari:'Lemari',cabinet:'Lemari',pintu:'Pintu',door:'Pintu',jendela:'Jendela',window:'Jendela',
 komputer:'Komputer',computer:'Komputer',tv:'Televisi',televisi:'Televisi',dapur:'Dapur Set',kitchen:'Dapur Set',dekorasi:'Dekorasi',
 jalan:'Jalan Aspal',road:'Jalan Aspal',jembatan:'Jembatan',bridge:'Jembatan',trotoar:'Trotoar',sidewalk:'Trotoar',
 lampujalan:'Lampu Jalan',streetlight:'Lampu Jalan',lampu:'Lampu Lalu Lintas',traffic:'Lampu Lalu Lintas',
 rambu:'Rambu Jalan',sign:'Rambu Jalan',pagar:'Pagar',fence:'Pagar',rel:'Rel Kereta',railway:'Rel Kereta',parkir:'Area Parkir',parking:'Area Parkir',
 karakter:'Pria',character:'Pria',pria:'Pria',male:'Pria',wanita:'Wanita',female:'Wanita',anak:'Anak',child:'Anak',
 kartun:'Kartun',cartoon:'Kartun',robot:'Robot',tentara:'Tentara',soldier:'Tentara',penyihir:'Penyihir',wizard:'Penyihir',
 npc:'Warga',monster:'Monster',anjing:'Anjing',dog:'Anjing',naga:'Naga Kecil',dragon:'Naga Kecil',
 lampumeja:'Lampu Meja',lampugantung:'Lampu Gantung',obor:'Obor Api',torch:'Obor Api',neon:'Neon Strip',softbox:'Softbox',uap:'Uap Panas',steam:'Uap Panas',godray:'Berkas Cahaya'};
const find=kind=>{const k=String(kind||'').toLowerCase().replace(/\s+/g,'');
 const byName=M.find(m=>m.name.toLowerCase().replace(/\s+/g,'')==k);
 return byName||M.find(m=>(ALIAS[k]||'').toLowerCase().replace(/\s+/g,'')==m.name.toLowerCase().replace(/\s+/g,''))};
const cats=()=>{const o={};for(const m of M)(o[m.cat]=o[m.cat]||[]).push(m.name);return o};
const build=(kind,color)=>{
 const m=find(kind);
 if(!m){const legacy=root.PREFAB?root.PREFAB(kind,color):null;
  if(!legacy)throw Error('Model tidak tersedia: '+kind);
  return{parts:legacy,name:kind}}
 const P=m.parts.map((q,i)=>{const p={...q,p:[...q.p],s:[...q.s],r:[...q.r]};
  if(color&&m.pri.includes(i))p.color=color;return p});
 if(m.light)P.light={...m.light};
 return{parts:P,name:m.name}};
root.LIB={list:M,find,cats,build,ALIAS};
if(typeof module!='undefined')module.exports=root.LIB})(this);
