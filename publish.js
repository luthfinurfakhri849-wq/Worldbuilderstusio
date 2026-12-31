// Publish workspace ke Realtime Database; dibaca oleh project Player.
(()=>{
const ls=(k,v)=>{try{if(v===undefined)return localStorage[k];localStorage[k]=v}catch(e){}};
const gid=ls('wbsGame')||newKey();ls('wbsGame',gid);
function show(){const el=$('box');el.hidden=false;el.dataset.k='pub';el.innerHTML='<b>Game sudah dipublish</b><p>Alamat Player (isi sekali)</p>';
btn(el,'✕ Tutup',()=>el.hidden=true);
const inp=(v,ph)=>{const i=document.createElement('input');i.value=v;i.placeholder=ph;i.style.cssText='width:100%;box-sizing:border-box;margin:4px 0';el.append(i);return i};
const url=inp(ls('wbsPlayer')||'','https://player-kamu.vercel.app');el.append('Link game');const link=inp('','');link.readOnly=true;
const upd=()=>{const u=url.value.trim().replace(/\/+$/,'');ls('wbsPlayer',u);link.value=u?u+'/?g='+gid:gid};url.oninput=upd;upd();
btn(el,'Salin',async()=>{try{await navigator.clipboard.writeText(link.value);say('Disalin')}catch(e){link.select();say('Salin manual')}})}
window.publish=()=>{if(run)return say('Stop preview dulu');job('Publish',async()=>{
if(!navigator.onLine)throw Error('Tidak ada internet');
const a={};for(const k in assets)a[k]={name:assets[k].name,b:b64(assets[k].buf)};
const json=JSON.stringify({data:snap(),assets:a});
if(json.length>=MAXC)throw Error('Game terlalu besar (model GLB)');
try{const {user}=await firebase.auth().signInAnonymously();
let t;await Promise.race([firebase.database().ref('games/'+gid).set({owner:user.uid,at:firebase.database.ServerValue.TIMESTAMP,json}),new Promise((_,no)=>t=setTimeout(()=>no(Error('Waktu habis, cek Realtime Database sudah dibuat')),60000))]).finally(()=>clearTimeout(t))}
catch(e){if(/auth\/(operation-not-allowed|admin-restricted|configuration-not-found)/.test(e.code))throw Error('Aktifkan Anonymous di Firebase Authentication');if(/permission/i.test(e.code||e.message))throw Error('Ditolak: pasang database.rules.json');throw e}
show()})};
})();
