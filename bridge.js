// Panel koneksi MCP: menghubungkan klien AI mana pun ke Studio.
(()=>{
const css=document.createElement('style');
css.textContent='#mcT{position:absolute;left:0;top:50%;z-index:21;width:34px;height:48px}#mcP{position:absolute;left:0;top:0;bottom:0;width:min(320px,80%);overflow:auto;z-index:20;background:#23262d;color:#eee;padding:10px;box-sizing:border-box;font:13px sans-serif;transform:translateX(-101%);transition:transform .2s;visibility:hidden;user-select:text}#mcP.on{transform:none;visibility:visible}#mcP button{min-height:40px;margin:4px 4px 4px 0}#mcP textarea{width:100%;box-sizing:border-box;height:64px}';
const box=document.createElement('section'),tg=document.createElement('button');box.id='mcP';tg.id='mcT';tg.textContent='→';tg.setAttribute('aria-label','Koneksi MCP');
box.innerHTML='<b>Koneksi MCP</b> · <span>Disconnected</span><p><button>Hubungkan</button><button>Cabut akses</button></p><div hidden>URL server MCP (autentikasi: No Authentication)<textarea readonly></textarea>Klien yang hanya mendukung stdio<textarea readonly></textarea></div><p>URL ini rahasia dan berlaku 7 hari. Biarkan Studio tetap terbuka saat AI bekerja.</p><p id="mcL"></p>';
$('app').append(css,box,tg);
tg.onclick=()=>{const o=box.classList.toggle('on');tg.textContent=o?'←':'→';tg.style.left=o?box.offsetWidth+'px':'0'};
['keydown','keyup','pointerdown','wheel'].forEach(e=>box.addEventListener(e,x=>x.stopPropagation()));
const [st]=box.getElementsByTagName('span'),[on,off]=box.getElementsByTagName('button'),[url,cfg]=box.getElementsByTagName('textarea'),info=url.parentNode;
let active=false,timer;
const call=async body=>{const r=await fetch('/api/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json();if(!r.ok)throw Object.assign(Error(j.error),{status:r.status});return j};
async function poll(){clearTimeout(timer);if(!active)return;
 try{const {command:c}=await call({action:'poll'});st.textContent='Connected';
  if(c){let result;try{result=CMD.external(c.name,c.args)}catch(e){result={error:e.message}}
   st.textContent='Connected';$('mcL').textContent='Perintah terakhir: '+c.name+(result.error?' gagal: '+result.error:' ✓');await call({action:'result',id:c.id,result})}}
 catch(e){if(e.status==401){active=false;st.textContent='Disconnected';return}st.textContent='Error: '+e.message}
 timer=setTimeout(poll,3000)}
on.onclick=async()=>{try{const j=await call({action:'connect'});info.hidden=false;url.value=j.url;cfg.value=JSON.stringify({mcpServers:{'world-builder':{command:'npx',args:['-y','mcp-remote',j.url]}}});[url,cfg].forEach(x=>x.onfocus=()=>x.select());active=true;poll()}catch(e){st.textContent='Error: '+e.message}};
off.onclick=async()=>{try{await call({action:'revoke'});active=false;info.hidden=true;url.value=cfg.value='';st.textContent='Disconnected'}catch(e){st.textContent='Error: '+e.message}};
call({action:'poll'}).then(()=>{active=true;poll()},()=>{});
})();
