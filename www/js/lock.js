'use strict';
(()=>{
const{$,toast,esc,ic}=WN,LS=localStorage,K='wn_lk',F='wn_lkf',el=$('#lk'),GR=()=>{const v=LS.getItem('wn_lkg');return v===null?15000:Math.max(0,+v||0)};
if(!el)return;
const rd=k=>{try{return JSON.parse(LS.getItem(k)||'null')}catch{return null}},wr=(k,v)=>{try{LS.setItem(k,JSON.stringify(v))}catch{}};
const hx=a=>[...new Uint8Array(a)].map(x=>x.toString(16).padStart(2,'0')).join(''),un=h=>new Uint8Array(h.match(/../g).map(x=>parseInt(x,16)));
const kd=async(p,s)=>hx(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:120000},await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']),256));
const cfg=()=>{const c=rd(K);return c&&typeof c.h=='string'&&typeof c.s=='string'?c:null};
let cur=null,locked=false,hid=0,hold=0,cvr=0,ul=0;
const pl=()=>{try{const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()?(C.Plugins&&C.Plugins.BiometricAuthNative)||C.registerPlugin('BiometricAuthNative'):null}catch{return null}};
const bioOk=async()=>{const p=pl();if(!p)return false;try{const r=await p.checkBiometry();return!!(r&&r.isAvailable)}catch{return false}};
const bioAuth=async()=>{const p=pl();if(!p)return false;hold=Date.now()+60000;try{await p.internalAuthenticate({reason:'Unlock Wasib Notes',cancelTitle:'Use PIN',androidTitle:'Wasib Notes',androidSubtitle:'Verify it is you',allowDeviceCredential:false});return true}catch{return false}finally{hold=Date.now()+3000}};
const build=()=>{el.innerHTML=`<div class="lkc"><div class="lki">${ic('lock')}</div><h2 id="lkt"></h2><p id="lks" class="hint"></p><div id="lkd" class="lkd"></div><div class="lkp">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="b" id="lkb" aria-label="Fingerprint">${ic('fingerprint')}</button><button data-k="0">0</button><button data-k="d" aria-label="Delete">⌫</button></div><button data-k="ok" class="lkok">OK</button><p id="lkn" class="lkn" role="alert"></p><div class="lkf"><button data-k="x" id="lkx">Cancel</button><button data-k="f" id="lkq">Forgot PIN?</button></div></div>`};
const dots=()=>{const d=$('#lkd');if(d)d.innerHTML=Array.from({length:Math.max(4,cur?cur.buf.length:0)},(_,i)=>`<i class="${cur&&i<cur.buf.length?'on':''}"></i>`).join('')};
const shake=()=>{const d=$('#lkd');if(!d)return;d.classList.remove('bad');void d.offsetWidth;d.classList.add('bad')};
const show=()=>{el.hidden=false;el.classList.remove('cv');const a=document.activeElement;a&&a.blur&&a.blur()};
const hide=()=>{el.hidden=true;el.classList.remove('cv');locked=false;cur=null;cvr=0};
const fin=v=>{if(!cur)return;const r=cur.r;cur=null;r(v)};
const fp=async()=>{const c=cur;if(!c||!c.o.bio)return;if(await bioAuth()&&cur===c)fin('\0bio')};
const pad=(t,s,o={})=>new Promise(r=>{cur={r,buf:'',o};if(!$('#lkt'))build();$('#lkt').textContent=t;$('#lks').textContent=s||'';$('#lkn').textContent=o.note||'';$('#lkx').hidden=!o.cancel;$('#lkq').hidden=!o.forgot;$('#lkb').style.visibility=o.bio?'visible':'hidden';dots();show();if(o.bio&&o.auto)setTimeout(fp,350)});
el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||!cur)return;const k=b.dataset.k;if(k=='x')return fin(null);if(k=='f'){$('#lkn').textContent='A forgotten PIN cannot be recovered. Use your fingerprint if it is enabled. Otherwise clear the app data in Android settings (this deletes your notes, so keep backups).';return}if(k=='b')return fp();if(k=='d'){cur.buf=cur.buf.slice(0,-1);dots();return}if(k=='ok'){if(cur.buf.length>=4)fin(cur.buf);else shake();return}if(cur.buf.length<6){cur.buf+=k;dots();if(cur.buf.length==6)fin(cur.buf)}});
const lockout=()=>{const f=rd(F);return f&&f.u>Date.now()?Math.ceil((f.u-Date.now())/1e3):0};
const check=async p=>{const w=lockout();if(w){$('#lkn').textContent=`Too many attempts. Try again in ${w}s.`;return false}const c=cfg();if(!c)return true;const ok=await kd(p,un(c.s))===c.h;if(ok){try{LS.removeItem(F)}catch{}return true}const f=rd(F)||{n:0};f.n=(f.n||0)+1;if(f.n>=5)f.u=Date.now()+Math.min(900,30*2**(f.n-5))*1e3;wr(F,f);const w2=lockout();$('#lkn').textContent=w2?`Too many attempts. Try again in ${w2}s.`:'Wrong PIN';return false};
const unlock=async()=>{if(ul)return;ul=1;locked=true;let first=1,nt='';try{for(;;){const c=cfg();if(!c){hide();return}const p=await pad('Enter PIN','Wasib Notes is locked',{bio:!!c.b,forgot:1,auto:first,note:nt});first=0;if(p=='\0bio'){hide();return}if(p&&await check(p)){hide();return}nt=$('#lkn').textContent;shake()}}finally{ul=0}};
const savePin=async(p,b)=>{const s=crypto.getRandomValues(new Uint8Array(16));wr(K,{s:hx(s),h:await kd(p,s),b:b?1:0})};
const verifyCur=async()=>{let nt='';for(;;){const c=cfg();if(!c)return true;const p=await pad('Enter current PIN','',{cancel:1,bio:!!c.b,note:nt});if(p===null){hide();return false}if(p=='\0bio'){hide();return true}if(await check(p)){hide();return true}nt=$('#lkn').textContent;shake()}};
const setup=async()=>{let nt='';for(;;){const a=await pad('Create PIN','Choose 4 to 6 digits',{cancel:1,note:nt});if(a===null){hide();return false}if(a.length<4){nt='PIN must have at least 4 digits';continue}const b=await pad('Confirm PIN','Enter the same PIN again',{cancel:1});if(b===null){hide();return false}if(a===b){await savePin(a,(cfg()||{}).b);hide();return true}nt='PINs did not match. Try again.'}};
const bio=async on=>{const c=cfg();if(!c)return;if(on){if(await bioAuth()){c.b=1;wr(K,c);toast('Fingerprint unlock is on ✓')}else toast('Fingerprint was not confirmed')}else{c.b=0;wr(K,c);toast('Fingerprint unlock is off')}};
const menu=async()=>{const c=cfg(),bo=await bioOk();WN.modal(c?`<h2>🔒 App lock</h2><p class="hint">Lock is ON. The app asks for your PIN${c.b?' or fingerprint':''} when you open it.</p><div class="col1 ml"><button data-act="lkchg">${ic('lock')}<span>Change PIN</span></button>${bo?`<button data-act="lkbio">${ic('fingerprint')}<span>Fingerprint: ${c.b?'ON (tap to turn off)':'OFF (tap to turn on)'}</span></button>`:''}<button data-act="lkoff">${ic('trash-2')}<span>Turn off lock</span></button></div>`:`<h2>🔒 App lock</h2><p class="hint">Protect your notebooks with a PIN${bo?' and fingerprint':''}. A forgotten PIN cannot be recovered, so keep backups.</p><button class="dlk" data-act="lkset">Set PIN</button>`,'lk')};
Object.assign(WN.A,{
async lkset(){WN.shut();if(!await setup())return;toast('App lock is on ✓');if(await bioOk()&&await WN.ask('Enable fingerprint?',{text:'Unlock faster with your fingerprint. The PIN always works too.',ok:'Enable'}))await bio(true)},
async lkchg(){WN.shut();if(!await verifyCur())return;if(await setup())toast('PIN changed ✓')},
async lkbio(){const c=cfg();if(!c)return;await bio(!c.b);if($('#modal').classList.contains('on'))menu()},
async lkoff(){WN.shut();if(!await verifyCur())return;try{LS.removeItem(K);LS.removeItem(F)}catch{}toast('App lock is off')}
});
const bg=()=>{if(!cfg()||locked||cur||cvr)return;hid=Date.now();cvr=1;el.classList.add('cv');el.hidden=false};
const fg=()=>{if(!cvr)return;cvr=0;el.classList.remove('cv');if(Date.now()<hold||Date.now()-hid<GR()){el.hidden=true;return}unlock()};
document.addEventListener('visibilitychange',()=>document.hidden?bg():fg());
document.addEventListener('click',e=>{if(e.target&&e.target.type=='file')hold=Date.now()+180000},true);
try{const P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;P&&P.addListener('appStateChange',s=>s.isActive?fg():bg())}catch{}
window.LK={menu,info:async()=>{const c=cfg();return{on:!!c,bio:!!(c&&c.b),can:await bioOk(),gr:GR()}},grace:ms=>{try{LS.setItem('wn_lkg',String(ms))}catch{}},hold:ms=>{hold=Date.now()+ms},back(){if(el.hidden||el.classList.contains('cv'))return 0;if(cur&&cur.o.cancel){fin(null);return 1}try{Capacitor.Plugins.App.exitApp()}catch{}return 1}};
if(cfg()){build();unlock()}else el.hidden=true;
})();
