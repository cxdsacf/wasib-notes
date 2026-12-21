'use strict';
(()=>{
const{$,toast,modal,esc,S,xopen,isN}=WN,C=window.Capacitor,UA='Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
const RU=/https?:\/\/[^\s<>"'`)\]}]+/gi,IMG=/\.(png|jpe?g|webp|gif|bmp|avif)(?:[?#]|$)/i,VID=/\.(mp4|webm|mov|m4v|ogv|mkv|m3u8)(?:[?#]|$)/i,OKU=/^https?:\/\/[^\s\/]+\.[^\s\/]{2,}/i;
const tr=u=>u.replace(/[.,;:!?'"]+$/,'');
const ytId=u=>{try{const x=new URL(u),h=x.hostname.replace(/^(www|m|music)\./,'');if(h=='youtu.be')return x.pathname.slice(1).split('/')[0]||null;if(h=='youtube.com'||h=='youtube-nocookie.com'){if(x.pathname=='/watch')return x.searchParams.get('v');const m=/^\/(?:shorts|embed|live|v)\/([\w-]{6,})/.exec(x.pathname);return m?m[1]:null}}catch{}return null};
const vmId=u=>{const m=/^https?:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/|.*\/)?(\d{5,})/.exec(u);return m?m[1]:null};
const cap=()=>{try{return C&&isN()&&C.Plugins&&C.Plugins.CapacitorHttp}catch{return null}};
const req=async(u,method,type)=>{const p=cap();if(p){const r=await p.request({url:u,method,responseType:type,connectTimeout:15000,readTimeout:25000,headers:{'User-Agent':UA,Accept:type=='blob'?'image/*,*/*;q=0.8':'text/html,application/json;q=0.9,*/*;q=0.8','Accept-Language':'en'}});if(r.status<200||r.status>=300)throw new Error('http');return{d:r.data,h:r.headers||{}}}
const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{method,signal:c.signal});if(!r.ok)throw new Error('http');const h={};r.headers.forEach((v,k)=>h[k]=v);if(method=='HEAD')return{d:'',h};if(type=='blob'){const b=await r.blob();return{d:await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(String(f.result).split(',')[1]);f.onerror=no;f.readAsDataURL(b)}),h:{...h,'content-type':b.type||h['content-type']}}}return{d:await r.text(),h}}finally{clearTimeout(t)}};
const ct=r=>{const h=r.h||{},k=Object.keys(h).find(x=>x.toLowerCase()=='content-type');return k?String(h[k]).split(';')[0].trim().toLowerCase():''};
const imgData=async u=>{const r=await req(u,'GET','blob');let c=ct(r);if(!/^image\//.test(c))c=/\.png/i.test(u)?'image/png':/\.gif/i.test(u)?'image/gif':/\.webp/i.test(u)?'image/webp':'image/jpeg';if(!r.d||r.d.length>16e6)throw new Error('big');return'data:'+c+';base64,'+r.d};
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('img'));i.src=src});
const vidFrame=u=>new Promise((ok,no)=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='metadata';v.crossOrigin='anonymous';const end=()=>{clearTimeout(t);v.removeAttribute('src');v.load()},t=setTimeout(()=>{end();no(new Error('t'))},9000);v.onerror=()=>{end();no(new Error('v'))};v.onloadeddata=()=>{v.currentTime=Math.min(1,(v.duration||2)/2)};v.onseeked=()=>{try{const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);const u2=c.toDataURL('image/jpeg',.85);end();loadImg(u2).then(ok,no)}catch(e){end();no(e)}};v.src=u});
const wrap=(x,t,w,n)=>{const o=[];let l='';for(const wd of String(t).split(/\s+/)){const q=l?l+' '+wd:wd;if(!l||x.measureText(q).width<=w)l=q;else{o.push(l);l=wd}}if(l)o.push(l);if(o.length>n){o.length=n;o[n-1]=o[n-1].replace(/.{0,2}$/,'…')}return o};
const card=async({img,title,sub,play,crop})=>{const W=600,rt=img?(crop?0.75:1)*img.height/img.width:.5,IH=Math.max(200,Math.min(400,Math.round(W*rt))),TH=title||sub?100:0,c=document.createElement('canvas');c.width=W;c.height=IH+TH;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,c.height);
if(img){const sy=crop?img.height*.125:0,sh=crop?img.height*.75:img.height,k=Math.max(W/img.width,IH/sh),dw=img.width*k,dh=sh*k;x.save();x.beginPath();x.rect(0,0,W,IH);x.clip();x.drawImage(img,0,sy,img.width,sh,(W-dw)/2,(IH-dh)/2,dw,dh);x.restore()}else{const g=x.createLinearGradient(0,0,W,IH);g.addColorStop(0,'#7138E8');g.addColorStop(1,'#FF7185');x.fillStyle=g;x.fillRect(0,0,W,IH)}
if(play){x.fillStyle='rgba(0,0,0,.6)';x.beginPath();x.arc(W/2,IH/2,46,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(W/2-14,IH/2-24);x.lineTo(W/2+26,IH/2);x.lineTo(W/2-14,IH/2+24);x.closePath();x.fill()}
if(TH){x.fillStyle='#19264A';x.font='700 25px sans-serif';x.textBaseline='alphabetic';wrap(x,title||sub,W-40,title&&sub?1:2).forEach((l,i)=>x.fillText(l,20,IH+36+i*31));if(title&&sub){x.fillStyle='#68718A';x.font='500 20px sans-serif';x.fillText(String(sub).slice(0,60),20,IH+76)}}
x.strokeStyle='#DCC8FF';x.lineWidth=3;x.strokeRect(1.5,1.5,W-3,c.height-3);return c.toDataURL('image/jpeg',.9)};
const name=u=>{try{return decodeURIComponent(u.split('?')[0].split('/').pop()||'Video')}catch{return'Video'}};
const build=async url=>{
let host='';try{host=new URL(url).hostname.replace(/^www\./,'')}catch{}
if(IMG.test(url))return{d:await imgData(url),u:'',mw:292};
const y=ytId(url),v=vmId(url);
if(y){let t='',a='';try{const r=await req('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(url),'GET','text'),j=typeof r.d=='string'?JSON.parse(r.d):r.d;t=j.title||'';a=j.author_name||''}catch{}
let im=null,cr=0;try{im=await loadImg(await imgData(`https://i.ytimg.com/vi/${y}/maxresdefault.jpg`))}catch{try{im=await loadImg(await imgData(`https://i.ytimg.com/vi/${y}/hqdefault.jpg`));cr=1}catch{}}
return{d:await card({img:im,title:t||'YouTube video',sub:a||'youtube.com',play:1,crop:cr}),u:url,mw:300}}
if(v){let t='',a='',im=null;try{const r=await req('https://vimeo.com/api/oembed.json?url='+encodeURIComponent(url),'GET','text'),j=typeof r.d=='string'?JSON.parse(r.d):r.d;t=j.title||'';a=j.author_name||'';if(j.thumbnail_url)im=await loadImg(await imgData(j.thumbnail_url))}catch{}
return{d:await card({img:im,title:t||'Vimeo video',sub:a||'vimeo.com',play:1}),u:url,mw:300}}
if(VID.test(url)){const im=await vidFrame(url).catch(()=>null);return{d:await card({img:im,title:name(url),sub:host,play:1}),u:url,mw:300}}
let k='page';try{const r=await req(url,'HEAD','text'),c=ct(r);if(/^image\//.test(c))k='img';else if(/^(video|audio)\//.test(c)||/mpegurl/.test(c))k='vid'}catch{}
if(k=='img')return{d:await imgData(url),u:'',mw:292};
if(k=='vid')return{d:await card({title:name(url),sub:host,play:1}),u:url,mw:300};
const r=await req(url,'GET','text'),doc=new DOMParser().parseFromString(String(r.d).slice(0,600000),'text/html'),mt=n=>{const e=doc.querySelector(`meta[property="${n}"],meta[name="${n}"]`);return e?(e.getAttribute('content')||'').trim():''};
const title=mt('og:title')||mt('twitter:title')||(doc.title||'').trim(),ig=mt('og:image')||mt('twitter:image'),pv=/^video/i.test(mt('og:type'))||!!mt('og:video');
let im=null;if(ig)try{im=await loadImg(await imgData(new URL(ig,url).href))}catch{}
if(!title&&!im)throw new Error('empty');
return{d:await card({img:im,title:title||host,sub:host,play:pv}),u:url,mw:300}};
let seq=0;
const findUrl=(t,u)=>{const w=document.createTreeWalker(t,4);let n;while(n=w.nextNode()){const i=n.data.indexOf(u);if(i>=0)return{n,i}}return null};
const put=(t,u,d)=>{const f=findUrl(t,u);if(!f)return false;const{n,i}=f;let b=n;while(b.parentNode&&b.parentNode!==t)b=b.parentNode;const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+u.length);r.deleteContents();const id=Date.now()*100+(++seq%100),mk=document.createElement('div');mk.className='gmk';mk.dataset.g=id;mk.innerHTML='&nbsp;';const empty=!(b.textContent||'').replace(/\u00a0/g,' ').trim()&&!(b.querySelector&&b.querySelector('img'));if(empty)b.replaceWith(mk);else b.after(mk);if(!mk.nextSibling){const e=document.createElement('div');e.innerHTML='<br>';mk.after(e)}t.dispatchEvent(new Event('input',{bubbles:true}));if(window.WNAI)WNAI.place([{id,k:'img',v:d.d,u:d.u,mw:d.mw}]);return true};
const busy=new Set(),bad=new Set();
const run=async(t,us)=>{for(const u of us){if(busy.has(u)||bad.has(u))continue;busy.add(u);try{toast('Loading link…');const d=await build(u);if(!put(t,u,d))throw new Error('gone')}catch{bad.add(u);toast('Could not load this link (offline or blocked)')}finally{busy.delete(u)}}};
const scan=t=>{if(!t.isConnected)return;const g=getSelection();let cb=null;if(g.rangeCount&&g.anchorNode&&t.contains(g.anchorNode)){cb=g.anchorNode;while(cb.parentNode&&cb.parentNode!==t)cb=cb.parentNode}const w=document.createTreeWalker(t,4),out=[];let n;while(n=w.nextNode()){let b=n;while(b.parentNode&&b.parentNode!==t)b=b.parentNode;const s=n.data;RU.lastIndex=0;let m;while(m=RU.exec(s)){const u=tr(m[0]);if(u.length<12||!OKU.test(u))continue;if(b===cb&&m.index+u.length>=s.length)continue;out.push(u)}}if(out.length)run(t,[...new Set(out)])};
let tm=0;
const typed=t=>{if(!S.em||$('#editor').dataset.e!='1')return;clearTimeout(tm);tm=setTimeout(()=>scan(t),1200)};
const pasted=(h,s)=>{if(!S.em||!h.classList.contains('txt'))return;const us=[...new Set((String(s).match(RU)||[]).map(tr))].filter(u=>u.length>=12&&OKU.test(u));if(us.length)setTimeout(()=>run(h,us),60)};
const add=async raw=>{let u=String(raw||'').trim();if(!u)return;if(!/^https?:\/\//i.test(u))u='https://'+u;try{new URL(u)}catch{return toast('This link is not valid')}if(document.body.dataset.s!='editor')return toast('Open a notebook first');if($('#editor').dataset.e!='1')return toast('Turn on Edit mode first');const t=WN.pgs()[0].querySelector('.txt');bad.delete(u);const e=document.createElement('div');e.textContent=u;t.append(e);t.dispatchEvent(new Event('input',{bubbles:true}));await run(t,[u])};
const open=u=>{if(!/^https?:\/\//i.test(u))return;const y=ytId(u),v=vmId(u);let h='';if(VID.test(u))h=`<video class="vpl" src="${esc(u)}" controls autoplay playsinline></video>`;else if(y)h=`<iframe class="vpl" src="https://www.youtube-nocookie.com/embed/${esc(y)}?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;else if(v)h=`<iframe class="vpl" src="https://player.vimeo.com/video/${esc(v)}?autoplay=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;else return xopen(u);modal(h+`<button class="dlk" data-act="xo" data-v="${esc(u)}">Open in browser / app</button>`,'vid')};
$('#pages').addEventListener('click',e=>{const i=e.target.closest&&e.target.closest('.lay img[data-u]');if(!i||$('#editor').dataset.e=='1')return;open(i.dataset.u)});
window.EMB={typed,pasted,add,open,ask:async()=>{const v=await WN.ask('Add link',{text:'Paste an image, video or web link. It is shown inside the notebook and in the exported PDF.',val:'',ok:'Add',max:600});if(v)add(v)}};
})();
