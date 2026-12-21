'use strict';
(()=>{
const{$,toast,ask,esc,ic,S,sv,A,DF,PC,COLS}=WN,LS=localStorage,root=document.documentElement;
const HM=[1.45,1.2,1.1,1,.92,.84],HC=['#1d4ed8','#7c3aed','#db2777','#ea580c','#0f766e','#b45309'];
const TH={purple:{c:'#7138E8'},green:{h:150,s:.85,l:.58,c:'#1b8c54'},red:{h:350,s:1,l:.9,c:'#e51e3f'},blue:{h:216,s:.9,l:.88,c:'#246dd9'},teal:{h:178,s:.85,l:.58,c:'#1b8c88'}};
const h2l=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,s,l]};
const l2x=(h,s,l)=>{const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,v=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return v.map(q=>Math.round((q+m)*255).toString(16).padStart(2,'0')).join('')};
const recolor=(css,t)=>css.replace(/#([0-9a-f]{6})([0-9a-f]{2})?\b/gi,(m,a,al)=>{const[h,s,l]=h2l(parseInt(a.slice(0,2),16),parseInt(a.slice(2,4),16),parseInt(a.slice(4),16));if(h<250||h>290||s<.2)return m;return'#'+l2x(t.h,Math.min(1,s*t.s),Math.min(.97,l>.8?l:l*t.l))+(al||'')});
const applyTheme=async()=>{const el=$('#thm'),t=TH[S.th];if(!t||!t.h){el&&el.remove();return}try{const css=await window.WN_CSSTXT(),x=el||document.createElement('style');x.id='thm';x.textContent=recolor(css,t);if(!el)document.head.append(x)}catch{}};
const hs=()=>{S.hm.forEach((v,i)=>root.style.setProperty('--h'+(i+1),v));S.hc.forEach((c,i)=>root.style.setProperty('--c'+(i+1),c))};
const hpx=i=>Math.round((S.fs+1)*S.hm[i]);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const sw=(k,on,act)=>`<button class="sw ${on?'on':''}" role="switch" aria-checked="${!!on}" data-act="${act||'sgt'}" data-k="${k}"><i></i></button>`;
const seg=(k,o,cur)=>`<div class="sgm">${o.map(([v,t])=>`<button data-act="sgv" data-k="${k}" data-v="${v}" class="${String(cur)==String(v)?'on':''}">${t}</button>`).join('')}</div>`;
const R=(t,s,c,kw,only)=>({k:(t+' '+(s||'')+' '+(kw||'')).toLowerCase(),only,h:`<div class="mr2"><div class="ml2"><b>${t}</b>${s?`<small>${s}</small>`:''}</div>${c?`<div class="mc2">${c}</div>`:''}</div>`});
const X=(h,only,k)=>({k:k||'',only,h});
const hr=i=>`<div class="shr"><div class="t"><b>H${i+1}</b><input type="range" min="0.7" max="2.4" step="0.05" value="${S.hm[i]}" data-in="hm" data-i="${i}" aria-label="Heading ${i+1} size"><span class="v" id="hv${i}">${hpx(i)}px</span><input type="color" value="${S.hc[i]}" data-in="hc" data-i="${i}" aria-label="Heading ${i+1} colour"></div><div class="p" id="hp${i}" style="font-size:${hpx(i)}px;color:${S.hc[i]}">Heading ${i+1} preview</div></div>`;
let view='',q='',C=null;
const load=async()=>{
let L={on:false,bio:false,can:false,gr:15000},tc=0,su='';
try{if(window.LK)L=await LK.info()}catch{}
try{tc=(await WN.dbAll()).filter(n=>n.del).length}catch{}
try{const e=await navigator.storage.estimate();if(e&&e.usage)su=(e.usage/1048576).toFixed(1)+' MB'}catch{}
C={L,tc,su,nm:WN.gn(),ver:window.WN_VER?WN_VER():''}};
const secs=()=>{const{L,tc,su,ver}=C;return{
theme:{t:'Appearance',c:'#BF5AF2',i:'palette',v:cap(S.th),g:[
{h:'Accent colour',f:'Changes buttons, highlights and icons across the app.',rows:[X(`<div class="thc">${Object.keys(TH).map(k=>`<button class="thb ${S.th==k?'on':''}" style="--c:${TH[k].c}" data-act="sgv" data-k="th" data-v="${k}" aria-label="${k} theme"><span style="background:${TH[k].c}">${S.th==k?'✓':''}</span>${cap(k)}</button>`).join('')}</div>`,0,'theme accent colour purple green red blue teal appearance')]}]},
text:{t:'Text & Fonts',c:'#0A84FF',i:'heading',v:S.fs+' px',g:[
{h:'Paragraph',rows:[
X(`<div class="spv" style="font-size:${S.fs}px;line-height:${S.ls}px;color:${S.col};text-align:${S.al}">Paragraph preview. This is how your normal text looks in a notebook.</div>`,'d'),
R('Paragraph size','Normal text in every new notebook.',`<div class="stp"><b>${S.fs} px</b><div class="sb"><button data-act="sgf" data-d="-1" aria-label="Smaller">−</button><button data-act="sgf" data-d="1" aria-label="Bigger">+</button></div></div>`,'font size text paragraph'),
R('Line spacing','',seg('ls',[[24,'Tight'],[28,'Normal'],[36,'Wide']],S.ls),'line height'),
R('Paper','',seg('pp',[['r','Ruled'],['g','Grid'],['d','Dots'],['p','Plain']],S.pp),'ruled grid dots plain background'),
R('Alignment','',seg('al',[['left','Left'],['center','Center'],['right','Right']],S.al),'align'),
R('Text colour','',COLS.slice(0,8).map(c=>`<button class="sdot ${S.col.toLowerCase()==c.toLowerCase()?'on':''}" style="background:${c}" data-act="sgv" data-k="col" data-v="${c}" aria-label="Colour ${c}"></button>`).join(''),'color ink')]},
{h:'Headings',f:'Size and colour apply to all notebooks and exported PDFs.',rows:[
...[0,1,2,3,4,5].map(i=>X(hr(i),'d')),
X(`<button class="mr" data-act="sgo" data-v="text"><b>Heading sizes and colours</b><i class="mc">›</i></button>`,'s','heading headings h1 h2 h3 h4 h5 h6 title size colour color'),
R('Reset headings','',`<button class="sgb" data-act="sghr">Reset</button>`,'default','d')]},
{h:'All notebooks',f:'Sets paragraph size, spacing, paper, colour and alignment on every notebook you already have.',rows:[R('Apply to all notebooks','',`<button class="sgb" data-act="sgap">Apply</button>`,'update existing')]}]},
editor:{t:'Editor',c:'#FF9F0A',i:'pencil',v:'',g:[
{rows:[
R('Open in edit mode','Start typing right away instead of read mode.',sw('oe',S.oe),'open notebook'),
R('Auto-embed links','Turn pasted or typed links into images and video cards.',sw('em',S.em),'link url image video'),
R('Autosave speed','',seg('as',[[400,'Fast'],[1000,'Normal'],[2500,'Saver']],S.as),'save battery')]},
{h:'Scanner',f:'Used by the camera text scanner.',rows:[R('Scan text language','',seg('ol',[['eng','English'],['urd','Urdu'],['both','Both']],S.ol),'ocr camera scan')]}]},
security:{t:'Security',c:'#34C759',i:'lock',v:L.on?'On':'Off',g:[
{f:'A forgotten PIN cannot be recovered. Keep a backup of your notebooks.',rows:[
R('App lock',L.on?'The app locks when you leave it.':'Protect your notebooks with a PIN.',L.on?`<button class="sgb" data-act="sglk" data-f="lkchg">Change PIN</button><button class="sgb rd" data-act="sglk" data-f="lkoff">Turn off</button>`:`<button class="sgb" data-act="sglk" data-f="lkset">Set PIN</button>`,'pin password lock security'),
...(L.on&&L.can?[R('Fingerprint','Unlock with your fingerprint.',sw('bio',L.bio,'sglk').replace('data-k="bio"','data-f="lkbio"'),'biometric finger touch')]:[]),
...(L.on?[R('Lock after leaving app','How long the app can stay in the background.',seg('gr',[[0,'Now'],[15000,'15 s'],[60000,'1 min'],[300000,'5 min']],L.gr),'auto lock timeout')]:[])]}]},
pdf:{t:'PDF Export',c:'#FF453A',i:'file-text',v:['Fast','Normal','Sharp'][S.pq],g:[
{f:'Fast exports quickest. Sharp is clearest but slower and bigger. The Wasib Notes logo is always added.',rows:[
R('Quality','',seg('pq',[[0,'Fast'],[1,'Normal'],[2,'Sharp']],S.pq),'resolution size export pdf'),
R('Long single page','Every export is one continuous page with the Wasib Notes logo at the end.','','long page logo watermark')]}]},
data:{t:'Data & Storage',c:'#8E8E93',i:'save',v:tc?tc+' in Trash':'',g:[
{rows:[
R('Backup and restore','Save everything to one file or restore it.',`<button class="sgb" data-act="bk">Open</button>`,'export import'),
R('Trash',tc?tc+' notebook'+(tc>1?'s':'')+' waiting':'Nothing in Trash',`<button class="sgb" data-act="tr">Open</button>`,'deleted restore'),
...(su?[R('Storage used',su,'','space memory')]:[])]}]},
app:{t:'About & Updates',c:'#5E5CE6',i:'settings',v:'',g:[
{rows:[
R('Version',esc(ver||'Wasib Notes 7.0.0'),`<button class="sgb" data-act="upd">Check update</button>`,'update about'),
R('Developer info','',`<button class="sgb" data-act="dv">Open</button>`,'contact whatsapp email')]},
{f:'Fonts, theme and options go back to default. Your notebooks stay safe.',rows:[R('Reset all settings','',`<button class="sgb rd" data-act="sgrs">Reset</button>`,'default restore')]}]}}};
const grp=(g,m)=>{const rows=g.rows.filter(r=>m=='s'?r.only!='d':r.only!='s');if(!rows.length)return'';return(g.h&&m!='s'?`<div class="mgh">${g.h}</div>`:'')+`<div class="mg">${rows.map(r=>r.h).join('')}</div>`+(g.f&&m!='s'?`<p class="mf">${g.f}</p>`:'')};
const nav=(id,s)=>`<button class="mr" data-act="sgo" data-v="${id}"><span class="mi" style="background:${s.c}">${ic(s.i)}</span><b>${s.t}</b>${s.v?`<em>${esc(s.v)}</em>`:''}<i class="mc">›</i></button>`;
const list=()=>{const Sx=secs();
if(q){let o='';for(const id in Sx){const s=Sx[id],g=s.g.map(g=>({...g,rows:g.rows.filter(r=>r.only!='d'&&(r.k.includes(q)||s.t.toLowerCase().includes(q)&&r.k))})).filter(g=>g.rows.length);if(g.length)o+=`<div class="msl">${s.t}</div>`+g.map(x=>grp(x,'s')).join('')}return o||`<p class="mf" style="text-align:center;margin-top:30px">No results for “${esc(q)}”</p>`}
const nm=C.nm;
return`<button class="mpf" data-act="en"><span class="mav">${esc((nm||'W').charAt(0).toUpperCase())}</span><span><b>${esc(nm||'Set your name')}</b><small>Wasib Notes · tap to edit your name</small></span></button>`+
`<div class="mg">${['theme','text','editor'].map(i=>nav(i,Sx[i])).join('')}</div><div style="height:14px"></div>`+
`<div class="mg">${['security','pdf','data'].map(i=>nav(i,Sx[i])).join('')}</div><div style="height:14px"></div>`+
`<div class="mg">${nav('app',Sx.app)}</div><p class="sft">Made by Wasib Sahb</p>`};
const render=async()=>{
if(document.body.dataset.s!='stg')return;
const b=$('#stgb');if(!b)return;
await load();
const Sx=secs();
if(view&&Sx[view]){const s=Sx[view];b.innerHTML=`<div class="mbk"><button class="mbb" data-act="sgb"><span>‹</span> Settings</button></div><h1 class="mt">${s.t}</h1>${s.g.map(g=>grp(g,'d')).join('')}`}
else{view='';b.innerHTML=`<h1 class="mt">Settings</h1><div class="msb"><i>${ic('search')}</i><input id="sgq" type="search" placeholder="Search" autocomplete="off" value="${esc(q)}"></div><div id="sgl">${list()}</div>`}
};
$('#stgb').addEventListener('input',e=>{const t=e.target;if(t.id=='sgq'){q=t.value.trim().toLowerCase();$('#sgl').innerHTML=list();return}const k=t.dataset.in;if(!k)return;const i=+t.dataset.i;if(k=='hm'){S.hm[i]=Math.min(2.4,Math.max(.7,+t.value||HM[i]));sv();hs();const p=hpx(i);$('#hv'+i).textContent=p+'px';$('#hp'+i).style.fontSize=p+'px'}else if(k=='hc'&&/^#[0-9a-f]{6}$/i.test(t.value)){S.hc[i]=t.value;sv();hs();$('#hp'+i).style.color=t.value}});
const ob=new MutationObserver(()=>{if(document.body.dataset.s=='stg'&&!$('#modal').classList.contains('on')&&!$('#dlg').classList.contains('on'))setTimeout(render,60)});
['#modal','#dlg'].forEach(s=>ob.observe($(s),{attributes:true,attributeFilter:['class']}));
const top=()=>{const e=$('#stg');if(e)e.scrollTop=0};
Object.assign(A,{
sgo(_,b){const v=b.dataset.v;if(!v)return;view=v;q='';render().then(top)},
sgb(){view='';render().then(top)},
sgt(_,b){const k=b.dataset.k;if(!['em','oe'].includes(k))return;S[k]=S[k]?0:1;sv();render()},
sgv(_,b){const k=b.dataset.k,v=b.dataset.v;
if(k=='ls'&&[24,28,36].includes(+v))S.ls=+v;
else if(k=='as'&&[400,1000,2500].includes(+v))S.as=+v;
else if(k=='pq'&&['0','1','2'].includes(v))S.pq=+v;
else if(k=='pp'&&['r','g','d','p'].includes(v))S.pp=v;
else if(k=='al'&&['left','center','right'].includes(v))S.al=v;
else if(k=='col'&&/^#[0-9a-f]{6}$/i.test(v))S.col=v;
else if(k=='ol'&&['eng','urd','both'].includes(v))S.ol=v;
else if(k=='th'&&Object.prototype.hasOwnProperty.call(TH,v)){S.th=v;applyTheme()}
else if(k=='gr'&&window.LK&&[0,15000,60000,300000].includes(+v))LK.grace(+v);
else return;
sv();render()},
sgf(_,b){S.fs=WN.clamp(S.fs+(+b.dataset.d||0),12,36);sv();render()},
async sglk(_,b){const f=b.dataset.f;if(!['lkset','lkchg','lkoff','lkbio'].includes(f)||!A[f])return;try{await A[f]()}catch{}render()},
sghr(){S.hm=[...HM];S.hc=[...HC];sv();hs();render()},
async sgap(){if(!await ask('Apply to all notebooks?',{text:'Paragraph size, line spacing, paper, text colour and alignment of every notebook will be changed to these defaults.',ok:'Apply'}))return;toast('Applying…');let c=0;try{for(const m of await WN.dbAll()){if(m.del||m.type=='pdf')continue;const n=await WN.dbGet(m.id);if(!n)continue;n.s=Object.assign(n.s||{},{fs:S.fs,ls:S.ls,col:S.col,al:S.al,pp:S.pp,sz:4});await WN.dbPut(n);c++}}catch{return toast('Could not update all notebooks')}toast(c+' notebook'+(c==1?'':'s')+' updated ✓')},
async sgrs(){if(!await ask('Reset all settings?',{text:'Fonts, theme and options go back to default. Notebooks, folders and the app lock are not changed.',ok:'Reset'}))return;Object.assign(S,{fs:DF,ls:28,col:PC,al:'left',pp:'r',em:1,oe:0,as:400,pq:1,ol:'eng',th:'purple',hm:[...HM],hc:[...HC],gc:'auto',ns:'n1'});sv();hs();applyTheme();try{LS.removeItem('wn_lkg')}catch{}render();toast('Settings reset ✓')}
});
hs();applyTheme();
window.SG={render,recolor,applyTheme,open(){view='';q='';render().then(top)},back(){if(view){view='';render().then(top);return true}return false}};
if(document.body.dataset.s=='stg')window.SG.open();
})();
