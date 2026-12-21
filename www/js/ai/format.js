'use strict';
(()=>{
const{$,toast,go,esc,clamp}=WN,W=360,BL='#1d4ed8',OR='#f26a00',BR='#8b4513';
const CL={red:'#dc2626',green:'#15803d',purple:'#7e22ce',teal:'#0f766e',pink:'#db2777',gray:'#4b5563',black:'#000000',blue:BL,orange:'#ea580c',brown:BR,navy:'#1e3a8a',maroon:'#9f1239',magenta:'#c026d3'};
const PROMPT=[
"ROLE: You are a study-notes designer for the \"Wasib Notes\" app, which has lined notebook paper.",
"TASK: Turn everything we already discussed in this chat (plus any text I paste below) into ONE rich, colorful, easy study page.",
"ACTION: Do it now. Never ask questions and never ask me to send the content.",
"CONTENT: Keep every fact, number, name, step and example. Add easy meanings, real-life examples, memory tricks and a \"Quick Recap\". Never invent facts.",
"LANGUAGE: Write in the same language as my content (English, Urdu, Roman Urdu or Hindi).",
"OUTPUT: Reply with exactly ONE code block that starts with ```text and ends with ```. Write nothing before or after it. No other ``` inside.",
"NO HTML: Do not write HTML, CSS, cards or boxes. Use only the formats below.",
"TEXT FIRST: Explain in normal text so it sits on the notebook lines. Use visuals to support the text, not to replace it.",
"TITLE: One \"# \" main title. \"## \" for sections and \"### \" for sub-sections. Start each section heading with a fitting emoji.",
"LISTS: Bullets start with \"- \". Numbered steps start with \"1. \". Use **bold** for key words.",
"TIPS: Start special lines with \"Example:\", \"Tip:\", \"Important:\" or \"Remember:\".",
"COLOR: Color key words like {red}word{/red}. Allowed: red, green, blue, orange, purple, teal, pink, brown, navy, maroon, magenta, gray. Never color headings.",
"MUST USE: At least 1 table, at least 5 different @ visual types, and at least 1 @svg drawing, chosen to fit the content.",
"TABLE: Markdown table (| A | B | then |---|---|) for comparing or listing items with 2 or more details. Short cells.",
"VISUAL RULE: Each visual is ONE single line: @type then one space then valid JSON. Never break it into more lines.",
"VISUAL RULE: Straight double quotes, no trailing commas, 1 to 6 words per label. Put each visual right after the text it explains.",
"FLOW (steps or process): @flow {\"title\":\"T\",\"steps\":[{\"t\":\"Step 1\",\"d\":\"detail\"},{\"t\":\"Step 2\"},{\"t\":\"Step 3\"}]}",
"CYCLE (repeating loop): @cycle {\"title\":\"T\",\"center\":\"Mid\",\"steps\":[\"A\",\"B\",\"C\"]}",
"TIMELINE (dates or history): @timeline {\"title\":\"T\",\"events\":[{\"t\":\"1947\",\"h\":\"Headline\",\"d\":\"detail\"},{\"t\":\"1956\",\"h\":\"Headline\"},{\"t\":\"1973\",\"h\":\"Headline\"}]}",
"MINDMAP (one topic, many ideas): @mindmap {\"center\":\"Topic\",\"branches\":[{\"t\":\"Idea\",\"c\":[\"point\"]},{\"t\":\"Idea\",\"c\":[\"point\"]},{\"t\":\"Idea\",\"c\":[\"point\"]}]}",
"TREE (types or hierarchy): @tree {\"title\":\"T\",\"root\":\"Top\",\"children\":[{\"t\":\"Child\",\"c\":[\"Leaf\",\"Leaf\"]},{\"t\":\"Child\",\"c\":[\"Leaf\"]}]}",
"COMPARE (A vs B): @compare {\"title\":\"T\",\"items\":[{\"t\":\"A\",\"points\":[\"point\",\"point\"]},{\"t\":\"B\",\"points\":[\"point\",\"point\"]}]}",
"STATS (key numbers): @stats {\"title\":\"T\",\"items\":[{\"v\":\"85%\",\"l\":\"Label\"},{\"v\":\"12\",\"l\":\"Label\"}]}",
"VENN (same and different): @venn {\"title\":\"T\",\"sets\":[{\"t\":\"A\",\"items\":[\"only A\"]},{\"t\":\"B\",\"items\":[\"only B\"]}],\"both\":[\"shared\"]}",
"PYRAMID (levels): @pyramid {\"title\":\"T\",\"levels\":[\"Top\",\"Middle\",\"Base\"]}",
"CHART (real numbers only): @chart {\"type\":\"bar\",\"title\":\"T\",\"labels\":[\"A\",\"B\"],\"series\":[{\"name\":\"N\",\"data\":[10,20]}]}",
"CHART TYPES: bar, line, pie or doughnut. Each data list must be as long as labels.",
"DRAWING (maps, objects, science pictures): @svg <svg viewBox=\"0 0 300 180\">shapes and text with fill and stroke attributes, no background box, no CSS classes</svg> all on ONE line.",
"CHECK: Before replying, check that every @ line is one line of valid JSON or SVG."
].join('\n');
let GN=0;
const PAL=['#7138E8','#FF7185','#3FA7F0','#34C98B','#F5B335','#FF8A5B'],TC='#19264A',HC=['#1d4ed8','#7c3aed','#db2777','#ea580c','#0f766e','#b45309'],BM=['●','▪','▸','–'],BC=['#7138E8','#db2777','#0f766e','#68718A'];
const TP=[['#6D3FE0','#F5EEFF','#B58CFF'],['#E8505F','#FFF0F2','#FFA3AD'],['#2F7BEA','#EEF5FF','#9CC3F7'],['#1E9E6A','#EAF9F2','#8DDDB8'],['#E8772E','#FFF3EA','#F7BE97'],['#14919B','#E9F8F9','#8FD3D8'],['#D6409F','#FFEEF8','#F2A5D6'],['#4F46E5','#EFEEFF','#A9A4F5']];
let TN=Math.floor(Math.random()*TP.length),CN=Math.floor(Math.random()*6);
const xe=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const mc=document.createElement('canvas').getContext('2d');
const mw=(t,b)=>{mc.font=(b?'700 ':'500 ')+'11px sans-serif';return mc.measureText(t).width};
const wrapT=(t,w,b)=>{const o=[];let l='';for(let wd of String(t).split(/\s+/)){while(mw(wd,b)>w&&wd.length>1){let k=wd.length-1;while(k>1&&mw(wd.slice(0,k),b)>w)k--;if(l){o.push(l);l=''}o.push(wd.slice(0,k));wd=wd.slice(k)}const tr=l?l+' '+wd:wd;if(!l||mw(tr,b)<=w)l=tr;else{o.push(l);l=wd}}o.push(l);return o};
const NUMR=/^[\s$€£]*[-+]?\d[\d.,]*\s*(%|k|K|M|Rs\.?|PKR)?\s*$/;
const tblSvgs=(rows,ci)=>{const P=TP[(ci!=null?ci:TN++)%TP.length],n=Math.max(...rows.map(r=>r.length)),TW=292,PX=8,LH=14;rows=rows.map(r=>Array.from({length:n},(_,i)=>String(r[i]==null?'':r[i])));
const nat=Array.from({length:n},(_,c)=>Math.max(34,Math.min(150,Math.max(...rows.map((r,ri)=>mw(r[c],!ri||!c)))+2*PX+2))),mn=Array.from({length:n},(_,c)=>Math.max(30,Math.max(...rows.map((r,ri)=>Math.max(...r[c].split(/\s+/).map(w=>mw(w,!ri||!c)))))+2*PX+3)),sn=mn.reduce((a,b)=>a+b,0),cw=sn>=TW?mn.map(x=>x*TW/sn):(()=>{const ex=nat.map((x,i)=>Math.max(0,x-mn[i])),se=ex.reduce((a,b)=>a+b,0)||1;return mn.map((x,i)=>x+(TW-sn)*ex[i]/se)})();
const ce=rows.map((r,ri)=>r.map((t,c)=>wrapT(t,cw[c]-2*PX,!ri||!c))),rh=ce.map((r,ri)=>Math.max(...r.map(l=>l.length))*LH+(ri?12:16)),H=rh.reduce((a,b)=>a+b,0);
let y=0,b='';
rows.forEach((r,ri)=>{b+=`<rect x="0" y="${y}" width="${TW}" height="${rh[ri]}" fill="${ri?(ri%2?'#FFFFFF':P[1]):GR(P[0])}"/>`;let x=0;ce[ri].forEach((ls,c)=>{const num=ri&&c&&NUMR.test(rows[ri][c]),tx=num?x+cw[c]-PX:x+PX;ls.forEach((t,li)=>{b+=`<text x="${tx.toFixed(1)}" y="${y+(ri?17:19)+li*LH}" text-anchor="${num?'end':'start'}" font-family="sans-serif" font-size="11" font-weight="${ri&&c?500:700}" fill="${ri?(c?TC:P[0]):'#fff'}">${xe(t)}</text>`});x+=cw[c]});y+=rh[ri];if(ri&&ri<rows.length-1)b+=`<line x1="${PX}" y1="${y}" x2="${TW-PX}" y2="${y}" stroke="${P[2]}" stroke-opacity=".4"/>`});
const body=`<g transform="translate(4,3)"><rect width="${TW}" height="${H}" rx="12" fill="#fff"/><clipPath id="tc"><rect width="${TW}" height="${H}" rx="12"/></clipPath><g clip-path="url(#tc)">${b}</g><rect x=".5" y=".5" width="${TW-1}" height="${H-1}" rx="12" fill="none" stroke="${P[2]}" stroke-opacity=".7"/></g>`;
return[SV(H+8,body,null,P[0])]};
const fm=v=>{const a=Math.abs(v);return a>=1e6?+(v/1e6).toFixed(1)+'M':a>=1e3?+(v/1e3).toFixed(1)+'k':String(+v.toFixed(2))};
const cut=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t;
const chartSvg=d=>{const kk=d.ci!=null?(+d.ci||0)%6:(d.ci=CN++%6),PL=PAL.slice(kk).concat(PAL.slice(0,kk));const ty=String(d.type||'bar').toLowerCase(),lb=(d.labels||[]).map(String),sr=(d.series||(d.data?[{name:'',data:d.data}]:[])).map(q=>({n:String(q.name||''),d:(q.data||[]).map(v=>+v||0)})).filter(q=>q.d.length);
if(!lb.length||!sr.length)return null;const W=300,H=225,tt=d.title?`<text x="150" y="20" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="${TC}">${xe(cut(String(d.title),42))}</text>`:'';let b='';
if(ty=='pie'||ty=='doughnut'){const v=sr[0].d.map(x=>Math.max(0,x)),tot=v.reduce((a,c)=>a+c,0)||1,cx=95,cy=128,r=70;let a0=-Math.PI/2;
v.forEach((x,i)=>{const a1=a0+x/tot*Math.PI*2,c=PL[i%6];if(x/tot>.9999)b+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${GR(c)}"/>`;else if(x>0)b+=`<path d="M${cx} ${cy}L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)}A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)}Z" fill="${GR(c)}" stroke="#fff" stroke-width="2"/>`;
if(x/tot>.06){const m=(a0+a1)/2;b+=`<text x="${(cx+r*.62*Math.cos(m)).toFixed(1)}" y="${(cy+r*.62*Math.sin(m)+4).toFixed(1)}" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#fff">${Math.round(x/tot*100)}%</text>`}a0=a1});
if(ty=='doughnut')b+=`<circle cx="${cx}" cy="${cy}" r="${r*.5}" fill="#fff"/><text x="${cx}" y="${cy+2}" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" fill="${TC}">${fm(tot)}</text><text x="${cx}" y="${cy+14}" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#68718A">TOTAL</text>`;
b+=lb.slice(0,v.length).map((t,i)=>`<rect x="180" y="${58+i*20}" width="10" height="10" rx="3" fill="${PL[i%6]}"/><text x="196" y="${67+i*20}" font-family="sans-serif" font-size="10" fill="${TC}">${xe(cut(t,13))} (${fm(sr[0].d[i])})</text>`).slice(0,8).join('')}
else{const all=sr.flatMap(q=>q.d),hi=Math.max(0,...all),lo=Math.min(0,...all),raw=((hi-lo)||1)/4,mg=10**Math.floor(Math.log10(raw)),st=[1,2,2.5,5,10].map(x=>x*mg).find(x=>x>=raw),top=Math.ceil(hi/st)*st,bot=Math.floor(lo/st)*st,px=40,pw=W-px-12,py=34,ph=H-py-(sr.length>1?58:44),Y=v=>py+ph-(v-bot)/((top-bot)||1)*ph,n=lb.length,gw=pw/n;
for(let v=bot,k=0;v<=top+st/1e3&&k<9;v+=st,k++){const y=Y(v).toFixed(1);b+=`<line x1="${px}" y1="${y}" x2="${W-12}" y2="${y}" stroke="${v==0?'#B7A6DD':'#E4DAF7'}"${v==0?'':' stroke-dasharray="3 3"'}/><text x="${px-5}" y="${(+y+3).toFixed(1)}" text-anchor="end" font-family="sans-serif" font-size="9" fill="#68718A">${fm(v)}</text>`}
const fs=n>7?8:9;lb.forEach((t,i)=>{b+=`<text x="${(px+gw*(i+.5)).toFixed(1)}" y="${py+ph+14}" text-anchor="middle" font-family="sans-serif" font-size="${fs}" fill="#68718A">${xe(cut(t,n>7?6:10))}</text>`});
if(ty=='line')sr.forEach((q,k)=>{const c=PL[k%6],pt=q.d.slice(0,n).map((v,i)=>[px+gw*(i+.5),Y(v)]);if(sr.length==1&&pt.length>1)b+=`<path d="M${pt[0][0].toFixed(1)} ${Y(0).toFixed(1)}L${pt.map(a=>a[0].toFixed(1)+' '+a[1].toFixed(1)).join('L')}L${pt[pt.length-1][0].toFixed(1)} ${Y(0).toFixed(1)}Z" fill="${GR(c)}" opacity=".2"/>`;b+=`<polyline points="${pt.map(a=>a[0].toFixed(1)+','+a[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`+pt.map((a,i)=>`<circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="3.5" fill="#fff" stroke="${c}" stroke-width="2"/>${sr.length==1&&n<=9?`<text x="${a[0].toFixed(1)}" y="${(a[1]-8).toFixed(1)}" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="${TC}">${fm(q.d[i])}</text>`:''}`).join('')});
else{const bw=Math.min(34,gw*.76/sr.length);sr.forEach((q,k)=>q.d.slice(0,n).forEach((v,i)=>{const x=px+gw*i+(gw-bw*sr.length)/2+bw*k,y0=Y(0),y1=Y(v);b+=`<rect x="${x.toFixed(1)}" y="${Math.min(y0,y1).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1,Math.abs(y0-y1)).toFixed(1)}" rx="5" fill="${GR(PL[k%6])}"/>`;if(sr.length==1&&n<=9)b+=`<text x="${(x+bw/2).toFixed(1)}" y="${(Math.min(y0,y1)-4).toFixed(1)}" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="${TC}">${fm(v)}</text>`}))}
if(sr.length>1){let x=px;sr.forEach((q,k)=>{const t=cut(q.n||'Series '+(k+1),12);b+=`<rect x="${x}" y="${H-16}" width="10" height="10" rx="3" fill="${PL[k%6]}"/><text x="${x+14}" y="${H-7}" font-family="sans-serif" font-size="10" fill="${TC}">${xe(t)}</text>`;x+=24+t.length*5.6})}}
return SV(H,tt+b,null,PL[0])};
const tryJ=c=>{try{const t=c.replace(/^\s*json\s*\n/i,'').trim();if(t[0]!='{')return null;const d=JSON.parse(t);return d&&typeof d=='object'?d:null}catch{return null}};
const tryChart=c=>{try{const t=c.replace(/^\s*(chart|json)\s*\n/i,'').trim();if(t[0]!='{')return null;const d=JSON.parse(t);return d&&(d.labels||d.series||d.data)?d:null}catch{return null}};
const hx=c=>CL[c.toLowerCase()]||(/^#[0-9a-f]{6}$/i.test(c)?c:null);
const inl=s=>{
let t=esc(s);
t=t.replace(/!\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1');
t=t.replace(/`([^`]+)`/g,'<span style="font-family:monospace;color:#0f766e">$1</span>');
t=t.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/__([^_]+)__/g,'<b>$1</b>');
t=t.replace(/(^|[\s(>])\*([^*\s][^*]*?)\*(?=[\s).,;:!?<]|$)/g,'$1<i>$2</i>').replace(/(^|[\s(>])_([^_\s][^_]*?)_(?=[\s).,;:!?<]|$)/g,'$1<i>$2</i>');
for(let k=0;k<3;k++)t=t.replace(/\{(#[0-9a-fA-F]{6}|[a-zA-Z]+)\}([\s\S]*?)\{\/(?:#?\w+)?\}/g,(m,c,x)=>{const h=hx(c);return h?`<span style="color:${h}">${x}</span>`:x});
return t.replace(/\{\/?(?:red|green|purple|teal|pink|gray|black|blue|orange|brown|navy|maroon|magenta)?\}/g,m=>m=='{}'?m:'')
};
const plain=s=>s.replace(/!\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/\{\/?\w*\}/g,'').replace(/[*_`]/g,'').trim();
const EX=/^(example|examples|eg|e\.g\.|misaal|misal|مثال)\b\s*[:\-–.]?/i;
const FS=(t,w,fs,b)=>wrapT(t,w*11/fs,b);
const TX=(x,y,t,fs,c,a,b)=>`<text x="${x}" y="${y}" text-anchor="${a||'start'}" font-family="sans-serif" font-size="${fs}" font-weight="${b?700:500}" fill="${c}">${xe(t)}</text>`;
const LN=(t,w,fs,b,mx)=>{let L=FS(String(t),w,fs,b);if(mx&&L.length>mx){L=L.slice(0,mx);L[mx-1]=L[mx-1].replace(/.?$/,'…')}return L};
const TB=(x,y,L,fs,lh,c,a,b)=>L.map((l,i)=>TX(x,y+i*lh,l,fs,c,a,b)).join('');
let LSZ=28;
const mix=(c,p)=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v+(255-v)*p).toString(16).padStart(2,'0');return'#'+f(n>>16&255)+f(n>>8&255)+f(n&255)};
const GCOL=[...new Set([...PAL,...TP.map(t=>t[0]),'#7138E8'])];
const GR=c=>`url(#g${String(c).slice(1).toLowerCase()})`;
const DEFS=df=>`<defs><linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#F7F2FF"/></linearGradient>${GCOL.map(c=>`<linearGradient id="g${c.slice(1).toLowerCase()}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(c,.28)}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}<filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#2a1a66" flood-opacity=".16"/></filter>${df?`<marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${df}"/></marker>`:''}</defs>`;
const SV=(H,b,df,ac)=>{const s=.96,k=292/300,Hc=H*s+14,m=Math.max(2,Math.ceil((Hc*k+4)/LSZ)),PH=+((m*LSZ-4)/k).toFixed(2),oy=((PH-H*s)/2).toFixed(2),ox=(300*(1-s)/2).toFixed(2);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 ${PH}" width="300" height="${PH}">${DEFS(df)}<g transform="translate(${ox},${oy}) scale(${s})">${b}</g></svg>`};
const HT=d=>d&&d.title?String(d.title).slice(0,48):'';
const TTL=t=>t?TX(150,20,t,13,TC,'middle',1):'';
const arr=a=>(Array.isArray(a)?a:[]).filter(x=>x!=null&&x!=='');
const sp=s=>{const m=/^(.{1,14}?)\s*[:\-–]\s+(.+)$/.exec(String(s));return m?{t:m[1],d:m[2]}:{t:String(s)}};
const pages=(bl,gap,title,df)=>{const out=[];let cur=[],y=title?34:12,first=1;const flush=()=>{if(cur.length){out.push(SV(y-gap+10,(first&&title?TTL(title):'')+cur.join(''),df));first=0}cur=[];y=12};for(const b of bl){if(cur.length&&y+b.h>1e9)flush();cur.push(b.s(y));y+=b.h+gap}flush();return out};
const dFlow=d=>{const st=arr(d.steps||d.items).slice(0,16).map(x=>typeof x=='object'?x:{t:String(x)});if(st.length<2)return null;const bl=st.map((s,i)=>{const c=PAL[i%6],T=LN(s.t||s.title||'',196,12,1,2),D=s.d||s.desc?LN(s.d||s.desc,196,10,0,3):[],h=Math.max(40,14+T.length*15+(D.length?D.length*13+2:0)+8);return{h,s:y=>`<rect x="12" y="${y}" width="276" height="${h}" rx="12" fill="#fff" stroke="${c}" stroke-opacity=".35" stroke-width="1.2"/><circle cx="36" cy="${y+h/2}" r="13" fill="${GR(c)}"/>${TX(36,y+h/2+4.5,i+1,12,'#fff','middle',1)}${TB(60,y+20,T,12,15,TC,'start',1)}${D.length?TB(60,y+20+T.length*15,D,10,13,'#4a5470'):''}${i<st.length-1?`<path d="M150 ${y+h+1}V${y+h+14}" stroke="#8a8fb0" stroke-width="2" fill="none" marker-end="url(#ar)"/>`:''}`}});return pages(bl,16,HT(d),'#8a8fb0')};
const dTime=d=>{const ev=arr(d.events||d.items).slice(0,16).map(x=>typeof x=='object'?x:sp(x));if(ev.length<2)return null;const bl=ev.map((e,i)=>{const c=PAL[i%6],H1=e.h?LN(e.h,200,11,1,2):[],D=e.d?LN(e.d,200,10,0,4):[],h=Math.max(34,10+H1.length*14+D.length*12.5+8);return{h,s:y=>`<path d="M70 ${y-2}V${y+h+8}" stroke="#CFC3EE" stroke-width="2"/><circle cx="70" cy="${y+10}" r="6.5" fill="${GR(c)}" stroke="#fff" stroke-width="2"/>${TB(58,y+14,LN(e.t||'',52,11,1,2),11,12,c,'end',1)}${TB(84,y+14,H1,11,14,TC,'start',1)}${TB(84,y+14+H1.length*14,D,10,12.5,'#4a5470')}`}});return pages(bl,6,HT(d))};
const dTree=d=>{const rows=[],walk=(n,dep,pi)=>{if(rows.length>=36||dep>3)return;const o=n&&typeof n=='object'?n:{t:String(n)};const me=rows.length;rows.push({t:String(o.t||o.name||o.title||''),dep,pi});arr(o.c||o.children).forEach(ch=>walk(ch,dep+1,me))};const rt=d.root&&typeof d.root=='object'?d.root:{t:String(d.root||HT(d)||'Topic'),c:d.children||d.c};walk(rt,0,-1);if(rows.length<2)return null;const out=[],per=rows.length,tt=HT(d);for(let p=0;p<rows.length;p+=per){const ch=rows.slice(p,p+per),y0=p==0&&tt?34:12;let b='';ch.forEach((r,k)=>{const y=y0+k*32,x=10+r.dep*26,c=PAL[r.dep%6],w=Math.min(290-x,Math.max(60,mw(r.t,r.dep<2)*1.1+24)),pk=r.pi-p;if(pk>=0&&pk<k){const px=10+rows[r.pi].dep*26+10;b+=`<path d="M${px} ${y0+pk*32+26}V${y+13}H${x}" stroke="#CFC3EE" stroke-width="1.6" fill="none"/>`}b+=`<rect x="${x}" y="${y}" width="${w}" height="26" rx="9" fill="${r.dep?'#fff':GR(c)}" stroke="${c}" stroke-opacity="${r.dep?.45:1}" stroke-width="1.2"${r.dep?'':''}/>`+TX(x+w/2,y+17,LN(r.t,w-14,11,r.dep<2,1)[0],11,r.dep?TC:'#fff','middle',r.dep<2)});out.push(SV(y0+ch.length*32+4,(p==0&&tt?TTL(tt):'')+b))}return out};
const dCycle=d=>{const st=arr(d.steps||d.items).map(x=>String(typeof x=='object'?x.t:x));if(st.length<3)return null;if(st.length>6)return dFlow(d);const n=st.length,rx=100,ry=n<=4?72:84,bw=92,bh=36,tt=HT(d),cx=150,cy=(tt?34:10)+ry+bh/2+4,H=cy+ry+bh/2+10,E=a=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)],A=i=>-Math.PI/2+i*2*Math.PI/n;let b='';const inB=(p,c)=>Math.abs(p[0]-c[0])<bw/2+3&&Math.abs(p[1]-c[1])<bh/2+3;for(let i=0;i<n;i++){const j=(i+1)%n,a0=A(i),a1=i==n-1?A(0)+2*Math.PI:A(j),ci=E(a0),cj=E(a1);let s=a0,e=a1;while(inB(E(s),ci)&&s<a1)s+=.02;while(inB(E(e),cj)&&e>s)e-=.02;if(e-s>.12){const p=E(s),q=E(e);b+=`<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${rx} ${ry} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#8a8fb0" stroke-width="2" fill="none" marker-end="url(#ar)"/>`}}
if(d.center){b+=`<circle cx="${cx}" cy="${cy}" r="28" fill="#F5EEFF" stroke="#B58CFF" stroke-width="1.4"/>`+TB(cx,cy-(Math.min(3,LN(d.center,46,10,1,3).length)-1)*6+3.5,LN(d.center,46,10,1,3),10,12,'#6D3FE0','middle',1)}
st.forEach((t,i)=>{const c=E(A(i)),L=LN(t,bw-10,10,1,2),col=PAL[i%6];b+=`<rect x="${(c[0]-bw/2).toFixed(1)}" y="${(c[1]-bh/2).toFixed(1)}" width="${bw}" height="${bh}" rx="11" fill="${GR(col)}"/>`+TB(+c[0].toFixed(1),+(c[1]-(L.length-1)*6+3.5).toFixed(1),L,10,12,'#fff','middle',1)});return SV(H,(tt?TTL(tt):'')+b,'#8a8fb0')};
const dMind=d=>{const br=arr(d.branches||d.items).slice(0,8).map(x=>typeof x=='object'?x:sp(x));if(br.length<2)return null;const tt=HT(d),cw=108,cols=[[],[]];br.forEach((x,i)=>{const T=LN(x.t||x.title||'',cw-16,11,1,2),P=arr(x.c||x.children||(x.d?[x.d]:[])).slice(0,4).map(q=>LN('• '+(typeof q=='object'?q.t:q),cw-16,9.5,0,2)),ph=P.reduce((a,l)=>a+l.length*11.5,0),h=10+T.length*13+(P.length?4+ph:0)+8;cols[i%2].push({T,P,h,i})});const y0=tt?34:10,pos=[0,1].map(k=>{let y=y0;return cols[k].map(c=>{const o={...c,y};y+=c.h+8;return o})}),hh=Math.max(...pos.map(p=>p.length?p[p.length-1].y+p[p.length-1].h:y0))+8,cy=(hh+y0)/2;let b='',cd='';
pos.forEach((p,k)=>p.forEach(c=>{const x=k?188:4,ex=k?x:x+cw,my=c.y+c.h/2,col=TP[c.i%8];b+=`<path d="M150 ${cy}Q${(150+ex)/2} ${my} ${ex} ${my}" stroke="${col[2]}" stroke-width="2.2" fill="none"/>`;cd+=`<rect x="${x}" y="${c.y}" width="${cw}" height="${c.h}" rx="11" fill="#fff" stroke="${col[2]}" stroke-width="1.2"/>`+TB(x+9,c.y+18,c.T,11,13,col[0],'start',1)+TB(x+9,c.y+18+c.T.length*13+4,c.P.flat(),9.5,11.5,'#3b4560')}));
const cL=LN(d.center||tt||'Topic',62,10.5,1,3);b+=`<circle cx="150" cy="${cy}" r="37" fill="${GR('#7138E8')}"/>`+TB(150,cy-(cL.length-1)*6+4,cL,10.5,12,'#fff','middle',1);return SV(hh,b+cd)};
const dComp=d=>{const it=arr(d.items||d.columns||[d.left,d.right]).filter(x=>x&&typeof x=='object').slice(0,3);if(it.length<2)return null;const n=it.length,gp=8,w=(300-gp*(n+1))/n,tt=HT(d),y0=tt?34:10;const cols=it.map((x,i)=>{const T=LN(x.t||x.title||'',w-12,11,1,2),P=arr(x.points||x.c||x.items).slice(0,8).map(q=>LN(String(typeof q=='object'?q.t:q),w-24,10,0,3));return{T,P,h:P.reduce((a,l)=>a+l.length*12+5,0)}}),hh=Math.max(...cols.map(c=>c.h))+8,hd=Math.max(...cols.map(c=>c.T.length))*13+14;let b='';cols.forEach((c,i)=>{const x=gp+i*(w+gp),col=TP[i%8];b+=`<rect x="${x}" y="${y0}" width="${w}" height="${hd+hh}" rx="12" fill="#fff" stroke="${col[0]}" stroke-opacity=".6" stroke-width="1.3"/><path d="M${x} ${y0+12}a12 12 0 0 1 12-12h${w-24}a12 12 0 0 1 12 12V${y0+hd}H${x}z" fill="${GR(col[0])}"/>`+TB(x+w/2,y0+hd/2-(c.T.length-1)*6.5+4,c.T,11,13,'#fff','middle',1);let y=y0+hd+14;c.P.forEach(l=>{b+=`<circle cx="${x+9}" cy="${y-3.5}" r="2.2" fill="${col[0]}"/>`+TB(x+16,y,l,10,12,'#2a3350');y+=l.length*12+5})});return SV(y0+hd+hh+10,(tt?TTL(tt):'')+b)};
const dStat=d=>{const it=arr(d.items||d.stats).slice(0,8).map(x=>typeof x=='object'?x:sp(x));if(it.length<2)return null;const tt=HT(d),y0=tt?34:10,w=140,rows=Math.ceil(it.length/2);let b='';const hs=[];for(let r=0;r<rows;r++)hs.push(Math.max(...[0,1].map(k=>{const x=it[r*2+k];return x?72+(x.n?14:0):0})));let y=y0;it.forEach((x,i)=>{const r=i>>1,k=i&1,X=k?156:4,Y=y0+hs.slice(0,r).reduce((a,v)=>a+v+8,0),col=TP[i%8],v=String(x.v!=null?x.v:x.t||''),fs=mw(v,1)*24/11>w-16?(mw(v,1)*18/11>w-16?13:18):24,L=LN(x.l||x.label||x.d||'',w-16,10,0,2);b+=`<rect x="${X}" y="${Y}" width="${w}" height="${hs[r]}" rx="14" fill="#fff" stroke="${col[2]}" stroke-opacity=".7" stroke-width="1.2"/>`+TX(X+w/2,Y+34,v,fs,col[0],'middle',1)+TB(X+w/2,Y+52,L,10,12,'#3b4560','middle')+(x.n?TB(X+w/2,Y+52+L.length*12+2,LN(x.n,w-16,9,0,1),9,11,'#68718A','middle'):'')});return SV(y0+hs.reduce((a,v)=>a+v+8,0)+2,(tt?TTL(tt):'')+b)};
const dVenn=d=>{const s=arr(d.sets).slice(0,2).map(x=>typeof x=='object'?x:{t:String(x),items:[]});if(s.length<2)return null;const tt=HT(d),r=80,cy=(tt?40:14)+r+14,ax=104,bx=196,H=cy+r+14;let b=`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${PAL[0]}" fill-opacity=".3" stroke="${PAL[0]}" stroke-width="1.5"/><circle cx="${bx}" cy="${cy}" r="${r}" fill="${PAL[1]}" fill-opacity=".3" stroke="${PAL[1]}" stroke-width="1.5"/>`;
const reg=(x,w,list,c)=>{const L=arr(list).slice(0,5).flatMap(q=>LN(String(q),w,9.5,0,2).slice(0,2)).slice(0,7),y=cy-(L.length-1)*6+3;return TB(x,y,L,9.5,12,c,'middle')};
b+=TX(ax-26,cy-r-4,String(s[0].t||'A').slice(0,16),11,PAL[0],'middle',1)+TX(bx+26,cy-r-4,String(s[1].t||'B').slice(0,16),11,PAL[1],'middle',1)+reg(ax-30,58,s[0].items,'#2a3350')+reg(bx+30,58,s[1].items,'#2a3350')+reg(150,52,d.both,'#2a3350');if(arr(d.both).length)b+=TX(150,cy-44,'Both',9,'#68718A','middle',1);return SV(H,(tt?TTL(tt):'')+b)};
const dPyr=d=>{const lv=arr(d.levels||d.items).slice(0,7).map(x=>typeof x=='object'?x:{t:String(x)});if(lv.length<3)return null;const tt=HT(d),y0=tt?34:10,lh=lv.length>5?40:46,Hp=lv.length*lh,hw=y=>50+y/Hp*90;let b='';lv.forEach((x,i)=>{const c=PAL[i%6],t0=i*lh,t1=t0+lh-3,y=y0+t0,y1=y0+t1,w0=hw(t0),w1=hw(t1),L=LN(x.t||x.title||'',(w0+w1)-34,11,1,2);b+=`<path d="M${150-w0} ${y}H${150+w0}L${150+w1} ${y1}H${150-w1}z" fill="${GR(c)}"/>`+TB(150,y+(lh-3)/2-(L.length-1)*6+4,L,11,12,'#fff','middle',1)});return SV(y0+Hp+8,(tt?TTL(tt):'')+b)};
const DG={flow:dFlow,cycle:dCycle,timeline:dTime,mindmap:dMind,tree:dTree,compare:dComp,stats:dStat,venn:dVenn,pyramid:dPyr};
const KINDS='flow|cycle|timeline|mindmap|tree|compare|stats|venn|pyramid|chart|svg';
const ATR=new RegExp('^@('+KINDS+')\\b\\s*(.*)$','i');
const looseJ=c=>tryJ(c)||tryJ(c.replace(/[“”]/g,'"').replace(/,\s*([}\]])/g,'$1'));
const guess=d=>{if(!d)return'';if(d.events)return'timeline';if(d.branches)return'mindmap';if(d.root!=null&&d.children)return'tree';if(d.levels)return'pyramid';if(d.sets)return'venn';if(d.labels||d.series)return'chart';if(d.steps)return d.steps.every(x=>typeof x!='object')?'cycle':'flow';if(d.items&&d.items[0])return d.items[0].points?'compare':d.items[0].v!=null?'stats':'';return''};
const draw=(k,d)=>{try{const o=k=='chart'?chartSvg(d):DG[k]&&DG[k](d);return o?[].concat(o):[]}catch{return[]}};
const clean=s=>{const t=String(s).replace(/\r\n?/g,'\n').trim();const m=/^(`{3,}|~{3,})[ \t]*([a-z]*)[ \t]*\n([\s\S]*?)\n?\1$/i.exec(t);if(m&&(/^(text|txt|markdown|md|plaintext|html)$/i.test(m[2])||/^\s*[#@]/.test(m[3])))return m[3].trim();if(t[0]=='{'&&guess(looseJ(t)))return'```json\n'+t+'\n```';return t};
const isHtml=t=>/^<(!doctype|html|body|div|section|article|main|h[1-6]|p|table|ul|ol)\b/i.test(t)&&t.endsWith('>');
const CW=292;
const BASE='.wn-root{width:292px;overflow:hidden;font:400 13px/1.5 sans-serif;color:#19264a;text-align:start;display:flow-root}.wn-root *{box-sizing:border-box;max-width:100%;overflow-wrap:break-word;animation:none!important;transition:none!important}.wn-root svg{height:auto}.wn-root table{border-collapse:collapse;width:100%}.wn-root section{margin:0!important}';
const fam=v=>/mono|courier|consol/i.test(v)?'monospace':/(^|[^-])serif|georgia|times/i.test(v.replace(/sans-serif/gi,''))?'serif':'sans-serif';
const safeCss=c=>String(c).replace(/@import[^;]*;?/gi,'').replace(/@font-face\s*\{[^}]*\}/gi,'').replace(/url\(\s*(?!['"]?(#|data:image\/))[^)]*\)/gi,'none').replace(/font-family\s*:\s*([^;}]+)/gi,(m,v)=>'font-family:'+fam(v)).replace(/position\s*:\s*(fixed|sticky)/gi,'position:absolute');
const scopeCss=c=>safeCss(c).replace(/(^|[\s,{}])(?::root|html|body)(?=[\s,{.:>])/gi,'$1.wn-root');
const BAD='script,iframe,object,embed,link,meta,base,form,input,textarea,select,video,audio,source,canvas,foreignObject,noscript,template';
const scrub=root=>{root.querySelectorAll(BAD).forEach(e=>e.remove());[root,...root.querySelectorAll('*')].forEach(e=>{[...e.attributes].forEach(a=>{const n=a.name.toLowerCase(),v=a.value.trim();if(n.startsWith('on')||!/^[a-z_][\w.:-]*$/i.test(n)||(/^(href|src|xlink:href|srcset|action|poster)$/.test(n)&&!/^(#|data:image\/)/i.test(v)))e.removeAttribute(a.name);else if(n=='style')e.setAttribute('style',safeCss(v))})})};
const htmlSrc=t=>{const m=/```html[^\n]*\n([\s\S]*?)\n```/i.exec(t);const c=(m?m[1]:t).trim();return c[0]=='<'&&/<style[\s>]|<section[\s>]|\sstyle\s*=|\sclass\s*=/i.test(c)&&!/^<svg[\s>]/i.test(c)?c:''};
const cardList=code=>{
const d=new DOMParser().parseFromString(code,'text/html');
const css=[...d.querySelectorAll('style')].map(x=>x.textContent).join('\n');
d.querySelectorAll('style,title').forEach(x=>x.remove());
scrub(d.body);
let box=d.body,wrap=[];
while(box.children.length==1&&!box.firstElementChild.matches('section,table,svg')&&box.firstElementChild.querySelector(':scope>section')){box=box.firstElementChild;wrap.push(box)}
let els=[...box.children];
if(!els.some(e=>e.tagName=='SECTION')&&els.length==1&&els[0].children.length>2&&els[0].textContent.length>700){box=els[0];wrap.push(box);els=[...box.children]}
if(!els.some(e=>e.tagName=='SECTION'))els=els.length?[box]:[];
return els.filter(e=>e.textContent.trim()||e.querySelector('svg')).map(e=>{
let h=e===d.body?e.innerHTML:e.outerHTML;
for(let i=wrap.length-1;i>=0;i--){const w=wrap[i];if(w===e)continue;const c=w.cloneNode(false);c.innerHTML=h;h=c.outerHTML}
return{css,body:h}})
};
const measure=x=>{const host=document.createElement('div');host.style.cssText='all:initial;position:fixed;left:-9999px;top:0;width:292px;visibility:hidden';document.body.append(host);const sr=host.attachShadow({mode:'open'});sr.innerHTML=`<style>${BASE}\n${scopeCss(x.css)}</style><div class="wn-root">${x.body}</div>`;const h=Math.ceil(sr.querySelector('.wn-root').getBoundingClientRect().height);host.remove();return Math.min(2400,Math.max(30,h))};
const htmlImg=async x=>{
const ls=(WN.nbs&&WN.nbs()&&WN.nbs().ls)||28,h=Math.ceil((measure(x)+4)/ls)*ls-4,d=new DOMParser().parseFromString(`<div class="wn-root"></div>`,'text/html'),r=d.body.firstChild;
r.innerHTML=x.body;const st=d.createElement('style');st.textContent=BASE+'\n'+scopeCss(x.css);r.prepend(st);
const xml=new XMLSerializer().serializeToString(r);
const sv=`<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${h}"><foreignObject x="0" y="0" width="${CW}" height="${h}">${xml}</foreignObject></svg>`;
const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv);await im.decode();
const k=Math.min(2.5,3000/h),c=document.createElement('canvas');c.width=Math.round(CW*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
return{u:c.toDataURL('image/png'),w:c.width,h:c.height}
};
const HEX=/#[0-9a-f]{6}\b/gi;
const textNodes=el=>{const w=el.ownerDocument.createTreeWalker(el,4),a=[];let n;while((n=w.nextNode()))if(n.data.trim()&&n.parentNode.tagName!='STYLE')a.push(n);return a};
const htmlForm=d=>{const b=new DOMParser().parseFromString(d.body,'text/html').body;d.txt=textNodes(b).map(n=>n.data.trim());d.col=[...new Set(((d.css+d.body).match(HEX)||[]).map(c=>c.toLowerCase()))].slice(0,12);d.was=d.col.slice();d.code=(d.css.trim()?'<style>\n'+d.css.trim()+'\n</style>\n':'')+d.body;d.code0=d.code};
const htmlApply=d=>{
if(d.code!==d.code0){const l=cardList(d.code);if(!l.length)throw new Error('empty');return{css:l.map(x=>x.css)[0],body:l.map(x=>x.body).join('')}}
const b=new DOMParser().parseFromString(d.body,'text/html').body;
textNodes(b).forEach((n,i)=>{if(d.txt[i]!=null&&d.txt[i]!==n.data.trim()){const v=d.txt[i];n.data=n.data.replace(n.data.trim(),()=>v)}});
const map=new Map(d.was.map((c,i)=>[c,d.col[i]])),sw=t=>t.replace(HEX,c=>map.get(c.toLowerCase())||c);
return{css:sw(d.css),body:sw(b.innerHTML)}
};
const parse=(src,o={})=>{LSZ=(WN.nbs&&WN.nbs()&&WN.nbs().ls)||28;
const L=String(src).replace(/\r\n?/g,'\n').split('\n'),out=[],gfx=[];
let title='',first=!!o.title,ex=0,i=0,prev='',IS=[];
const push=(h,k)=>{out.push(h);prev=k||'b';if(k!='l')IS=[]};
const blank=()=>{};
const col=()=>ex?` style="color:${BR}"`:'';
while(i<L.length){
const tr=L[i].trim();
const at=ATR.exec(tr);
if(at){
const k=at[1].toLowerCase();let body=at[2],j=i+1;
const add=(v,d)=>{const id=++GN;gfx.push({id,k:'svg',v,mw:292,src:{k,d}});push(`<div class="gmk" data-g="${id}">&nbsp;</div>`,'g')};
let ok=false;
if(k=='svg'){while(!/<\/svg>/i.test(body)&&j<L.length&&j-i<200)body+='\n'+L[j++];const m=/<svg[\s\S]*<\/svg>/i.exec(body);if(m){add(m[0],{svg:m[0]});ok=true}}
else{let d=looseJ(body);while(!d&&j<L.length&&j-i<60&&!/^[@#]/.test(L[j].trim())){body+='\n'+L[j++];d=looseJ(body)}if(d){const v=draw(k,d);v.forEach(x=>add(x,d));ok=v.length>0}}
if(ok){i=j;ex=0;continue}
push(`<div style="color:#dc2626">⚠ This ${k} could not be drawn. Ask the AI to fix this line:</div>`,'p');
push(`<div style="font-family:monospace;font-size:12px;color:#0f766e">${esc(tr)}</div>`,'c');
i++;continue}
if(/^```/.test(tr)){
const lang=tr.slice(3).trim().toLowerCase(),buf=[];i++;
while(i<L.length&&!/^```/.test(L[i].trim())){buf.push(L[i]);i++}
i++;
const code=buf.join('\n');
const dj=DG[lang]||lang=='diagram'||lang=='graphic'?tryJ(code):null,dk=dj&&(DG[lang]||DG[String(dj.type||'').toLowerCase()]),ds=dk&&(()=>{try{return dk(dj)}catch{return null}})();
const cd=!lang||lang=='chart'||lang=='json'?tryChart(code):null,cs=cd&&chartSvg(cd);
const aj=!ds&&!cs&&(!lang||lang=='json'||lang=='text')?looseJ(code):null,ak=guess(aj),av=ak?draw(ak,aj):[];
if(av.length){av.forEach(v=>{const id=++GN;gfx.push({id,k:'svg',v,mw:292,src:{k:ak,d:aj}});push(`<div class="gmk" data-g="${id}">&nbsp;</div>`,'g')});ex=0;continue}
if(ds&&(!Array.isArray(ds)||ds.length)){(Array.isArray(ds)?ds:[ds]).forEach(v=>{const id=++GN;gfx.push({id,k:'svg',v,mw:292,src:{k:DG[lang]?lang:String(dj.type||'').toLowerCase(),d:dj}});push(`<div class="gmk" data-g="${id}">&nbsp;</div>`,'g')})}
else if(cs){const id=++GN;gfx.push({id,k:'svg',v:cs,mw:292,src:{k:'chart',d:cd}});push(`<div class="gmk" data-g="${id}">&nbsp;</div>`,'g')}
else if(lang=='svg'||/^\s*<svg[\s>]/i.test(code)){const id=++GN;gfx.push({id,k:'svg',v:code,mw:292,src:{k:'svg',d:{svg:code}}});push(`<div class="gmk" data-g="${id}">&nbsp;</div>`,'g')}
else buf.forEach(l=>push(`<div style="font-family:monospace;font-size:12px;color:#0f766e">${esc(l)||'<br>'}</div>`,'c'));
ex=0;continue}
if(!tr){ex=0;blank();i++;continue}
let m;
if((m=/^(#{1,6})\s+(.+?)\s*#*$/.exec(tr))){
let n=m[1].length;
if(n==1){if(first){first=0;title=plain(m[2])}else n=2}
if(n>=2)blank();
push(`<h${n}>${inl(m[2])}</h${n}>`,'h');
ex=0;i++;continue}
if(/^(-{3,}|\*{3,}|_{3,})$/.test(tr)){ex=0;blank();i++;continue}
if((m=/^!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+"[^"]*")?\s*\)$/.exec(tr))||(m=/^()(https?:\/\/\S+\.(?:png|jpe?g|webp|gif|svg)(?:\?\S*)?)$/i.exec(tr))){
if(/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(m[2])){const id=++GN;gfx.push({id,k:'img',v:m[2]});push(`<div class="gmk" data-g="${id}">&nbsp;</div>`,'g')}
else if(/^https?:\/\//i.test(m[2])){const id=++GN;gfx.push({id,k:'url',v:m[2],alt:m[1]||'Image'});push(`<div class="gmk" data-g="${id}">&nbsp;</div>`,'g')}
else push(`<div style="color:#6b7280;font-style:italic">🖼 ${esc(m[1]||'Image')}</div>`,'p');
i++;continue}
if(tr[0]=='|'){
const rows=[];
while(i<L.length&&L[i].trim()[0]=='|'){rows.push(L[i].trim());i++}
const rr=rows.filter(r=>!/^[\s|:\-]+$/.test(r)).map(r=>r.replace(/^\||\|$/g,'').split('|').map(x=>plain(x.trim())));
if(rr.length){const ci=TN++%TP.length;tblSvgs(rr,ci).forEach(sv=>{const id=++GN;gfx.push({id,k:'svg',v:sv,mw:292,src:{k:'table',d:{rows:rr,ci}}});push(`<div class="gmk" data-g="${id}">&nbsp;</div>`,'g')})}
continue}
if((m=/^>\s?(.*)$/.exec(tr))){ex=1;push(`<div${col()}>${inl(m[1])||'<br>'}</div>`,'q');i++;continue}
if((m=/^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(L[i]))){
const n=m[1].replace(/\t/g,'    ').length;while(IS.length&&IS[IS.length-1]>n)IS.pop();if(!IS.length||IS[IS.length-1]<n)IS.push(n);
const lv=Math.min(3,IS.length-1),num=/\d/.test(m[2]),mk=num?`<b style="color:${BC[0]}">${m[2].replace(')','.')}</b>`:`<b style="color:${BC[lv]}">${BM[lv]}</b>`;
if(EX.test(m[3]))ex=1;
push(`<div style="padding-left:${1.6+lv*1.4}em;text-indent:-1.6em${ex?';color:'+BR:''}">${mk}&nbsp;${inl(m[3])}</div>`,'l');
i++;continue}
if(EX.test(tr))ex=1;
push(`<div${col()}>${inl(tr)}</div>`,'p');
i++}
return{html:out.join(''),gfx,title}
};
const h2m=html=>{
const d=new DOMParser().parseFromString(html,'text/html'),BLK=/^(p|div|h[1-6]|ul|ol|li|pre|blockquote|table|tr|hr|section|article|header|footer|main|figure|svg)$/;
const il=n=>{
if(n.nodeType==3)return n.data.replace(/\s+/g,' ');
if(n.nodeType!=1)return'';
const t=n.tagName.toLowerCase();
if(/^(script|style|button|svg|path)$/.test(t))return'';
const c=[...n.childNodes].map(il).join('');
if(t=='strong'||t=='b')return c.trim()?`**${c.trim()}**`:c;
if(t=='em'||t=='i')return c.trim()?`*${c.trim()}*`:c;
if(t=='code')return'`'+c+'`';
if(t=='br')return' ';
if(t=='img'){const s=n.getAttribute('src')||'';return`\n![${(n.alt||'image').replace(/[\]\n]/g,' ')}](${/^data:image\/(png|jpe?g|webp|gif);base64,/.test(s)||/^https?:\/\/\S+$/i.test(s)?s:'image'})\n`}
return c};
const w=(n,ind)=>{
if(n.nodeType==3)return n.data.trim()?n.data.replace(/\s+/g,' ')+'\n':'';
if(n.nodeType!=1)return'';
const t=n.tagName.toLowerCase();
if(/^(script|style|button)$/.test(t))return'';
if(t=='svg'&&+((n.getAttribute('viewBox')||'').trim().split(/[\s,]+/)[2]||300)<60)return'';
if(t=='svg')return'\n```svg\n'+n.outerHTML+'\n```\n';
if(/^h[1-6]$/.test(t))return'\n'+'#'.repeat(+t[1])+' '+il(n).trim()+'\n';
if(t=='pre')return'\n```\n'+n.textContent.replace(/\n$/,'')+'\n```\n';
if(t=='hr')return'\n---\n';
if(t=='blockquote')return'\n'+[...n.childNodes].map(c=>w(c,ind)).join('').split('\n').filter(x=>x.trim()).map(x=>'> '+x).join('\n')+'\n';
if(t=='ul'||t=='ol'){let k=0;return'\n'+[...n.children].filter(c=>c.tagName=='LI').map(li=>{k++;const sub=[...li.children].filter(c=>/^(ul|ol)$/i.test(c.tagName)),own=[...li.childNodes].filter(c=>!(c.nodeType==1&&/^(ul|ol)$/i.test(c.tagName))).map(il).join('').trim();return'  '.repeat(ind)+(t=='ol'?k+'. ':'- ')+own+'\n'+sub.map(s=>w(s,ind+1)).join('')}).join('')}
if(t=='table'){const rows=[...n.querySelectorAll('tr')].map(r=>'| '+[...r.children].map(c=>il(c).trim()).join(' | ')+' |');return rows.length?'\n'+rows[0]+'\n|'+rows[0].split('|').slice(2).map(()=>'---|').join('')+'\n'+rows.slice(1).join('\n')+'\n':''}
if(BLK.test(t)&&[...n.children].some(c=>BLK.test(c.tagName.toLowerCase())))return[...n.childNodes].map(c=>w(c,ind)).join('');
if(BLK.test(t))return il(n).trim()?il(n).trim()+'\n':'';
return[...n.childNodes].map(c=>w(c,ind)).join('')};
return[...d.body.childNodes].map(c=>w(c,0)).join('').replace(/\n{3,}/g,'\n\n')
};
const isMd=t=>new RegExp('^\\s*@('+KINDS+')\\s*[{<]','m').test(t)||/^\|.*\|[ \t]*\n\|[ \t:|-]+\|/m.test(t)||/^#{1,6}\s+\S/m.test(t)||/^```/m.test(t)||/\*\*[^*\n]{1,80}\*\*/.test(t)||/\{(?:red|green|purple|teal|pink|gray|black|navy|maroon|magenta|#[0-9a-f]{6})\}[\s\S]+?\{\/\w*\}/i.test(t)||(/^\s*[-*]\s+\S/m.test(t)&&t.length>150);
const svgUrl=code=>{
let s=String(code).replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi,'').replace(/(xlink:)?href\s*=\s*("(?!#)[^"]*"|'(?!#)[^']*')/gi,'');
if(!/<svg[^>]*xmlns=/i.test(s))s=s.replace(/<svg/i,'<svg xmlns="http://www.w3.org/2000/svg"');
const vb=/viewBox\s*=\s*["']([\d.\-\s,]+)["']/i.exec(s);
if(!/<svg[^>]*\swidth=/i.test(s)){const p=vb?vb[1].trim().split(/[\s,]+/).map(Number):[0,0,300,200];s=s.replace(/<svg/i,`<svg width="${p[2]||300}" height="${p[3]||200}"`)}
return'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)
};
const toImg=(src,jpg)=>new Promise((ok,no)=>{
const im=new Image();
im.onload=()=>{const nw=im.naturalWidth||300,nh=im.naturalHeight||200,k=Math.min(src.startsWith('data:image/svg')?Math.max(1,900/nw):1,1400/Math.max(nw,nh)),w=Math.max(1,Math.round(nw*k)),h=Math.max(1,Math.round(nh*k)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(jpg){x.fillStyle='#fff';x.fillRect(0,0,w,h)}x.drawImage(im,0,0,w,h);ok({u:c.toDataURL(jpg?'image/jpeg':'image/png',.9),w,h})};
im.onerror=()=>no(new Error('img'));
im.src=src
});
const urlImg=async u=>{
try{const P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.CapacitorHttp;if(P&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()){const r=await P.request({url:u,method:'GET',responseType:'blob',connectTimeout:15000,readTimeout:25000,headers:{Accept:'image/*,*/*'}}),h=r.headers||{},ct=String(h['Content-Type']||h['content-type']||'image/jpeg').split(';')[0].trim();if(r.status>=200&&r.status<300&&r.data&&/^image\//i.test(ct)&&r.data.length<12e6)return'data:'+ct+';base64,'+r.data}}catch{}
const c=new AbortController(),tm=setTimeout(()=>c.abort(),25000);
try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw 0;const b=await r.blob();if(!/^image\//i.test(b.type)||b.size>12e6)throw 0;return await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(b)})}finally{clearTimeout(tm)}
};
const place=async list=>{
const pre=list.map(g=>g.k=='url'?urlImg(g.v).catch(()=>null):null);
for(let n=0;n<list.length;n++){
const g=list[n],mk=document.querySelector(`.gmk[data-g="${g.id}"]`);
if(!mk)continue;
if(g.k=='url')mk.textContent='⏳ Loading image…';
try{
const src=g.k=='url'?await pre[n]:g.v;if(!src)throw 0;
const r=g.k=='html'?await htmlImg(g.v):await toImg(g.k=='svg'?svgUrl(g.v):src,/^data:image\/jpe?g/.test(src)),pg=mk.closest('.pg'),L=pg.querySelector('.lay');
let w=Math.min(g.mw||232,r.w),h=Math.round(w*r.h/r.w);
const mh=g.k=='html'?2400:g.k=='svg'?1600:360;
if(h>mh){h=mh;w=Math.round(h*r.w/r.h)}
const ls=parseFloat(getComputedStyle(mk.parentElement).getPropertyValue('--ls'))||28;
mk.removeAttribute('data-g');mk.dataset.a=g.id;mk.contentEditable='false';mk.textContent='\u00a0';mk.style.cssText=`display:block;height:${Math.ceil((h+4)/ls)*ls}px;overflow:hidden;font-size:0;line-height:0`;
L.insertAdjacentHTML('beforeend',`<img class="it im" data-a="${g.id}"${g.u?` data-u="${esc(g.u)}"`:''}${g.src?` data-src="${esc(JSON.stringify(g.src))}"`:''} alt="" src="${r.u}" style="left:${Math.round((W-w)/2)}px;top:0;width:${w}px;height:${h}px">`);
WN.reflow()
}catch{
mk.removeAttribute('data-g');
if(g.k=='html'){mk.style.cssText='color:#dc2626';mk.textContent='⚠ This card could not be drawn. Ask the AI for simpler HTML.'}
if(g.k=='url'){mk.style.cssText='color:#6b7280;font-style:italic';mk.textContent='🖼 '+(g.alt||'Image')+' (could not load)'}
}
}
WN.ahead();WN.save()
};
const paste=(cd,t)=>{
const raw=cd.getData('text/plain')||'',code=htmlSrc(raw.replace(/\r\n?/g,'\n').trim()),tx=clean(raw),hm=cd.getData('text/html')||'';
let md=null;
if(code)md=h2m(code);
else if(isHtml(tx))md=clean(h2m(tx));
else if(isMd(tx))md=tx;
else if(hm&&/<(h[1-6]|strong|b|table|ul|ol|blockquote|pre|svg|img)\b/i.test(hm)){const m=h2m(hm);if(isMd(m)||/^\s*[-*]\s|^\||^!\[/m.test(m))md=m}
if(md===null)return false;
const hasT=!!(WN.pgs()[0]&&WN.pgs()[0].querySelector('.txt h1')&&WN.pgs()[0].querySelector('.txt h1').textContent.trim()),tf=!hasT&&t.closest('.pg')===WN.pgs()[0]&&!t.textContent.trim(),r=parse(md,{title:tf});
t.focus();
const g=getSelection(),tp=document.createElement('template');
let b=null;
if(g.rangeCount){let n=g.anchorNode;while(n&&n!==t&&n.parentNode!==t)n=n.parentNode;if(n&&n!==t&&t.contains(n))b=n}
tp.innerHTML=r.html;
const fr=tp.content,last=fr.lastChild;
if(!last)return false;
if(b&&!b.textContent.replace(/\u00a0/g,'').trim()&&!(b.querySelector&&b.querySelector('img')))b.replaceWith(fr);
else if(b)b.after(fr);
else t.append(fr);
const rg=document.createRange();rg.selectNodeContents(last);rg.collapse(false);g.removeAllRanges();g.addRange(rg);
t.dispatchEvent(new Event('input',{bubbles:true}));
if(r.gfx.length)setTimeout(()=>place(r.gfx),200);
toast('Notes formatted ✓');
return true
};
const copy=async t=>{
try{await navigator.clipboard.writeText(t);return true}catch{}
const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(a);a.select();a.setSelectionRange(0,t.length);
let ok=false;try{ok=document.execCommand('copy')}catch{}
a.remove();return ok
};
$('#aipr').value=PROMPT;
const flash=b=>{const e=b.querySelector('span'),o=e&&e.textContent;b.classList.add('ok');if(e)e.textContent='Copied!';setTimeout(()=>{b.classList.remove('ok');if(e)e.textContent=o},1600)};
Object.assign(WN.A,{
ai(){go('aif');$('#aif').scrollTop=0},
async aic(_,b){if(await copy(PROMPT)){b&&flash(b);toast('Prompt copied ✓ Paste it in any AI tool')}else toast('Press and hold the prompt, then choose Copy')}
});

const RENDER=src=>{const d=src.d;let o=null;if(src.k=='table')o=tblSvgs(d.rows,d.ci)[0];else if(src.k=='chart')o=chartSvg(d);else if(src.k=='svg')o=d.svg;else if(DG[src.k]){o=DG[src.k](d);if(Array.isArray(o))o=o[0]}return o||null};
let EW=null,EE=null;
const getP=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o),setP=(o,p,v)=>{const a=p.split('.'),l=a.pop();a.reduce((x,k)=>x[k],o)[l]=v};
const emp=x=>typeof x=='string'?'':typeof x=='number'?0:Array.isArray(x)?[]:x&&typeof x=='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,emp(v)])):x;
const LBL={t:'Text',d:'Detail',h:'Headline',l:'Label',v:'Value',n:'Note',c:'Items',steps:'Steps',events:'Events',items:'Items',branches:'Branches',points:'Points',children:'Children',levels:'Levels',sets:'Sets',both:'In both',title:'Title',center:'Centre text',root:'Top',labels:'Labels',series:'Series',data:'Values',name:'Name'};
const lb=k=>LBL[k]||k.charAt(0).toUpperCase()+k.slice(1);
const inp=(p,v)=>`<input class="gin" data-gp="${p}" value="${esc(v)}"${typeof v=='number'?' inputmode="decimal"':''} autocomplete="off">`;
const xb=(a,p)=>`<button class="gx" data-ga="${a}" data-gp="${p}" aria-label="Remove">×</button>`;
const fl=(o,p,k)=>{const v=o[k],q=p+'.'+k;if(k=='ci')return'';
if(k=='type'&&typeof v=='string'&&EW.k=='chart')return`<label class="gf"><span>Type</span><select data-gp="${q}">${['bar','line','pie','doughnut'].map(t=>`<option${t==v?' selected':''}>${t}</option>`).join('')}</select></label>`;
if(typeof v=='string'||typeof v=='number')return`<label class="gf"><span>${lb(k)}</span>${inp(q,v)}</label>`;
if(Array.isArray(v))return`<div class="ga"><div class="gah"><b>${lb(k)}</b><button data-ga="add" data-gp="${q}">+ Add</button></div>${v.map((x,i)=>{const qi=q+'.'+i;return x&&typeof x=='object'?`<div class="gc">${xb('del',qi)}${Object.keys(x).map(kk=>fl(x,qi,kk)).join('')}</div>`:`<div class="gi">${inp(qi,x)}${xb('del',qi)}</div>`}).join('')}</div>`;
if(v&&typeof v=='object')return`<div class="gc"><b class="gh">${lb(k)}</b>${Object.keys(v).map(kk=>fl(v,q,kk)).join('')}</div>`;return''};
const tgrid=()=>{const R0=EW.d.rows;return`<div class="tg2"><table>${R0.map((r,i)=>`<tr>${r.map((c,j)=>`<td class="${i?'':'th'}"><input data-gp="d.rows.${i}.${j}" value="${esc(c)}" autocomplete="off"></td>`).join('')}<td class="tx">${i&&R0.length>2?`<button class="gx" data-ga="delrow" data-i="${i}" aria-label="Remove row">×</button>`:''}</td></tr>`).join('')}<tr>${R0[0].map((_,j)=>`<td class="tx">${R0[0].length>1?`<button class="gx" data-ga="delcol" data-i="${j}" aria-label="Remove column">×</button>`:''}</td>`).join('')}<td></td></tr></table></div><div class="gbar"><button data-ga="addrow">+ Row</button><button data-ga="addcol">+ Column</button></div>`};
const NAMES={html:'Design card',table:'Table',chart:'Chart',flow:'Flow',cycle:'Cycle',timeline:'Timeline',mindmap:'Mind map',tree:'Tree',compare:'Compare',stats:'Stats',venn:'Venn',pyramid:'Pyramid',svg:'Drawing'};
const htmlFields=d=>`${d.col.length?`<div class="ga"><div class="gah"><b>Colours</b></div><div style="display:flex;flex-wrap:wrap;gap:8px">${d.col.map((c,i)=>`<input type="color" data-gp="d.col.${i}" value="${esc(c)}" aria-label="Colour ${i+1}" style="width:36px;height:36px;border:0;padding:0;background:none">`).join('')}</div></div>`:''}<div class="ga"><div class="gah"><b>Text</b></div>${d.txt.map((t,i)=>`<div class="gi">${inp('d.txt.'+i,t)}</div>`).join('')}</div><details class="ga"><summary>HTML code (advanced)</summary><textarea class="gin" data-gp="d.code" spellcheck="false" style="height:200px;padding:10px;margin-top:8px;font:12px monospace">${esc(d.code)}</textarea></details>`;
const form=()=>{const k=EW.k;let b;if(k=='html')b=htmlFields(EW.d);else if(k=='table')b=tgrid();else if(k=='svg')b=`<div class="ga">${EW.d.txt.map((t,i)=>`<div class="gi">${inp('d.txt.'+i,t)}</div>`).join('')||'<p class="hint">This drawing has no text to edit.</p>'}</div>`;else b=Object.keys(EW.d).map(kk=>fl(EW.d,'d',kk)).join('');return`<div class="ui ged"><div class="uh"><h2>Edit ${NAMES[k]||'graphic'}</h2><p>Change the text, then tap Apply</p></div><div class="gbody">${b}</div><div class="geb"><button data-act="gec">Cancel</button><button class="pri" data-act="gea">Apply</button></div></div>`};
const edit=el=>{let sc;try{sc=JSON.parse(el.dataset.src)}catch{return WN.toast('This graphic cannot be edited')}if(!sc||!sc.k)return;LSZ=(WN.nbs&&WN.nbs()&&WN.nbs().ls)||28;EW={k:sc.k,d:JSON.parse(JSON.stringify(sc.d))};if(EW.k=='html')htmlForm(EW.d);if(EW.k=='svg'){const doc=new DOMParser().parseFromString(EW.d.svg,'image/svg+xml');EW.d.txt=[...doc.querySelectorAll('text')].map(t=>t.textContent)}EE=el;WN.modal(form(),'ged')};
const svgApply=()=>{const doc=new DOMParser().parseFromString(EW.d.svg,'image/svg+xml'),T=[...doc.querySelectorAll('text')];T.forEach((t,i)=>{if(EW.d.txt[i]!=null){while(t.firstChild)t.removeChild(t.firstChild);t.appendChild(doc.createTextNode(EW.d.txt[i]))}});EW.d.svg=new XMLSerializer().serializeToString(doc.documentElement)};
const apply=async()=>{const el=EE;if(!el||!el.isConnected||!EW)return WN.shut();try{if(EW.k=='svg')svgApply();let r,dd;if(EW.k=='html'){dd=htmlApply(EW.d);r=await htmlImg(dd)}else{const sv=RENDER(EW);if(!sv)return WN.toast('Please fill in the content');r=await toImg(svgUrl(sv));dd=JSON.parse(JSON.stringify(EW.d));delete dd.txt}el.src=r.u;el.dataset.src=JSON.stringify({k:EW.k,d:dd});const w=el.offsetWidth||292;el.style.width=w+'px';el.style.height=Math.round(w*r.h/r.w)+'px';WN.shut();WN.reflow();WN.ahead();WN.save()}catch{WN.toast('Could not update the graphic')}};
const mbEl=document.getElementById('mb');
mbEl.addEventListener('input',e=>{const t=e.target,p=t.dataset&&t.dataset.gp;if(!p||!EW||!t.closest('.ged'))return;const cur=getP(EW,p);setP(EW,p,typeof cur=='number'?(+String(t.value).replace(',','.')||0):t.value)});
mbEl.addEventListener('change',e=>{const t=e.target,p=t.dataset&&t.dataset.gp;if(p&&EW&&t.closest('.ged')&&t.tagName=='SELECT')setP(EW,p,t.value)});
mbEl.addEventListener('click',e=>{const b=e.target.closest('[data-ga]');if(!b||!EW||!b.closest('.ged'))return;const a=b.dataset.ga,p=b.dataset.gp,R0=EW.d.rows,i=+b.dataset.i;
if(a=='add'){const ar=getP(EW,p);ar.push(ar.length?emp(ar[ar.length-1]):'')}
else if(a=='del'){const q=p.split('.'),ix=+q.pop();getP(EW,q.join('.')).splice(ix,1)}
else if(a=='addrow')R0.push(R0[0].map(()=>''));else if(a=='addcol')R0.forEach(r=>r.push(''));else if(a=='delrow')R0.splice(i,1);else if(a=='delcol')R0.forEach(r=>r.splice(i,1));
else return;const sc=mbEl.parentElement.scrollTop;WN.modal(form(),'ged');mbEl.parentElement.scrollTop=sc});
Object.assign(WN.A,{gec(){WN.shut()},gea:apply});

window.WNAI={parse,paste,h2m,PROMPT,place,edit,setLS:v=>{LSZ=v||28}}
})();
