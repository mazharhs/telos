{
const $=(s,r=document)=>r.querySelector(s),app=$('#app'),ui=$('#ui'),pop=$('#pop'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const byI=Object.fromEntries(ISM.map((x,i)=>(x.ix=i,[x.id,x]))),byP=Object.fromEntries(PPL.map((x,i)=>(x.ix=i,[x.id,x])));
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,1.7)),fh=x=>FAM[x.f].h,ph=p=>fh(byI[p.i[0]]);
const face=(p,w)=>`<i class="fa" style="--c:${ph(p)};--x:${p.ix%10/9*100}%;--y:${(p.ix/10|0)/8*100}%${w?`;--w:${w}px`:''}"></i>`;
const near=id=>LINK.filter(l=>l[0]===id||l[1]===id).map(l=>({id:l[0]===id?l[1]:l[0],t:l[2]}));
const wiki=t=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_'));
const WK={buddha:'The Buddha',jesus:'Jesus',muhammad:'Muhammad',moses:'Moses',zarathustra:'Zoroaster',ibnsina:'Avicenna',ibnrushd:'Averroes',nanak:'Guru Nanak',rabia:'Rabia of Basra',gandhi:'Mahatma Gandhi',mill:'John Stuart Mill',ajita:'Ajita Kesakambali',augustine:'Augustine of Hippo',ambedkar:'B. R. Ambedkar',diogenes:'Diogenes',shankara:'Adi Shankara',bahaullah:'Baháʼu\'lláh'};
const st=()=>parseFloat(getComputedStyle(app).getPropertyValue('--x'))||0;
let W=390,H=844,V='field',page=null,T=0,lens=0,foc=-1;
/* the chosen ink: one theme, followed through every section. -1 is all eight */
let ink=-1;const theme=p=>byI[p.i[0]].f;
const setH=h=>app.style.setProperty('--h',h);
/* ---------- the water: sources of ripples, fifty lights, and stones dropped ---------- */
const SRC=Array.from({length:18},()=>({x:0,y:0,a:0,c:[.6,.6,.6],tx:0,ty:0,ta:0}));
const IMP=[];/* a burst of ink: place, colour, strength */const drop=(x,y,w=1,c)=>{IMP.push({x,y,t:0,w,c:c||lin(FAM[(Math.random()*8)|0].h)});if(IMP.length>4)IMP.shift()};
const ANCH={8:[[.27,.11],[.73,.15],[.26,.37],[.74,.40],[.27,.63],[.73,.65],[.28,.89],[.72,.90]],6:[[.27,.15],[.74,.19],[.26,.50],[.74,.53],[.27,.84],[.73,.87]],5:[[.29,.15],[.73,.27],[.27,.51],[.73,.63],[.34,.88]]};
const SPOT={f:[0,1,2,3,4,5,6,7]};
const L=()=>LENS[lens],grp=x=>x[L().k],anchor=g=>{const n=L().o.length;return ANCH[n][L().k==='f'?SPOT.f[g]:g]};
let cut=600;/* top of the words: the scene keeps above it */
const measure=()=>{const e=$('#fc')||$('.ask')||$('.bt');cut=e?e.offsetTop:H*.6;ui.classList.toggle('sm',cut<300&&V==='between')};
const box=()=>({t:92,b:cut-14}),all8=()=>foc<0||foc>7;
let intro=RM?0:1,bet=null;
const focus=()=>ISM.filter(x=>grp(x)===foc).sort((a,b)=>a.yr-b.yr);
const LK=['m','d','s','x'],alike=(a,b)=>{const A=byI[a],B=byI[b];return Math.min(1,LK.filter(k=>A[k]===B[k]).length/4*.75+(near(a).some(o=>o.id===b)?.25:0))};
const heroY=()=>Math.max(180,H*.232),roomY=()=>cut-60,youY=()=>60+roomY()*.50,betY=()=>62+roomY()*.48;
const SETH='#ffe2b8';let orb=.075,rate=1,wash=0;
function targets(){
 const src=[],b=box();const S0=(x,y,c,a=1)=>src.push({x,y,a,c});orb=.075;rate=1;
 if(intro){}
 else if(page&&page.k==='ism'){const nb=near(page.id),cx=W/2,cy=heroY();S0(cx,cy,lin(fh(byI[page.id])),1.5);nb.forEach((o,j)=>{const a=(j+.5)/nb.length*6.283-1.57+(nb.length===1?1.2:0);S0(cx+Math.cos(a)*W*.355,cy+Math.sin(a)*118,lin(fh(byI[o.id])),.62)})}
 else if(V==='field'){const bh=b.b-b.t;
  if(all8())L().o.forEach((o,g)=>{const[x,y]=anchor(g);let c=lin(FAM[g%8].h),a=1;if(lens){let m=MEM[g];if(ink>=0){const n=m.length;m=m.filter(x=>x.f===ink);a=m.length?.45+.9*Math.min(1,m.length/4):.05}c=m.length?lin(fh(m[(T*.9+g*.37|0)%m.length])):c}S0(x*W,b.t+y*bh,c,a)});
  else{const S=focus(),k=S.length,co=k>4?3:2,ro=Math.ceil(k/co),ch=(bh-4)/Math.max(ro,3),cw=W/co;orb=Math.min(.075,ch/W*.26);S.forEach((x,j)=>{const r=j/co|0,c=j%co,last=r===ro-1?k-r*co:co;S0(W/2+(c-(last-1)/2)*cw*.97,(b.t+b.b)/2+(r-(ro-1)/2)*ch,lin(FAM[(T*.38+j*.37)%1<.27?x.f2:x.f].h),k>12?.55:k>8?.68:.85)})}}
 else if(V==='feel'){const b=feelBox();if(fe<0)FEEL.forEach((f,k)=>{const[x,y]=feelAt(k);S0(x,y,[0,0,0],1)});else S0(b.x,b.y,[0,0,0],1)}
 else if(V==='map'){}
 else if(V==='between'&&bet){const s=alike(bet.a,bet.b),cy=betY(),r=Math.min(W*.150,roomY()*.215);[[bet.a,-1,fh(byI[bet.a])],[bet.b,1,betB()]].forEach(([id,d,h])=>S0(W/2+d*Math.max(64,r*(1.62-.50*s)),cy,lin(h),1.25))}
 SRC.forEach((q,i)=>{const t=src[i];if(!t){q.ta=0;return}if(q.a<.05){q.x=t.x;q.y=t.y}q.c=t.c;q.tx=t.x;q.ty=t.y;q.ta=t.a});
}
let MEM=[];/* who stands in each pool under this question */
const rest=()=>{MEM=L().o.map((o,g)=>ISM.filter(x=>grp(x)===g));wash=.9};
let jet=null,jt=0;
let ptr={x:0,y:0,on:false};
function sim(dt,extra,o={}){
 const em=[];if(extra)em.push(...extra);else{targets();SRC.forEach((q,i)=>{q.a+=(q.ta-q.a)*(1-Math.pow(.93,dt*60));const e=1-Math.pow(.915,dt*60);q.x+=(q.tx-q.x)*e;q.y+=(q.ty-q.y)*e;if(q.a<.04)return;const a=T*.55*(i%2?1:-1)+i*2.4,d=i%2?1:-1,ca=Math.cos(a),sa=Math.sin(a),f=3.3*(1+.6*Math.sin(T*.9+i))*Math.min(1,.4+q.a*.7);const hv=Math.min(1,Math.abs(offV)/W/3);em.push({x:q.x+ca*orb*W+(page?0:off),y:q.y+sa*orb*W,c:q.c,w:5.2*q.a*rate*(1+hv*2.4),r:.00085*Math.max(.55,orb/.075),vx:-sa*f*d+(page?0:offV*.012),vy:ca*f*d})});
  /* now and then one pool sends a stream to another that shares an idea with it */
  if(V==='field'&&all8()&&!page&&!intro){jt-=dt;if(jt<0){jt=1.7;const l=LINK.filter(l=>grp(byI[l[0]])!==grp(byI[l[1]]));const k=l[Math.random()*l.length|0],a=byI[k[0]],b=byI[k[1]],f=Math.random()<.5;jet={a:f?a:b,b:f?b:a,t:0}}if(jet&&(jet.t+=dt)<1.15){const p=SRC[grp(jet.a)],q=SRC[grp(jet.b)],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)+1,u=jet.t/1.15*.62;em.push({x:p.x+dx*u,y:p.y+dy*u,c:lin(fh(jet.a)),w:3.6,r:.0005,vx:dx/d*7,vy:dy/d*7})}}
  /* the two sides of a comparison pour into the middle */
  if(V==='between'&&!page&&SRC[1].ta)[0,1].forEach(i=>{const q=SRC[i],o=SRC[1-i],d=Math.sign(o.x-q.x);em.push({x:q.x+d*W*.075+off,y:q.y+Math.sin(T*.8+i*3)*W*.05,c:q.c,w:3,r:.0006,vx:d*5.5,vy:Math.sin(T*1.1+i*2)*1.6})})}
 for(let i=IMP.length-1;i>=0;i--){const p=IMP[i];p.t+=dt;if(p.t>.45){IMP.splice(i,1);continue}const a=p.t*26,R=6+p.t*60;for(let k=0;k<2;k++){const b=a+k*3.14;em.push({x:p.x+Math.cos(b)*R*.5,y:p.y+Math.sin(b)*R*.5,c:p.c,w:11*p.w,r:.0011*p.w,vx:Math.cos(b)*9*p.w,vy:Math.sin(b)*9*p.w})}}
 if(ptr.on&&V!=='map'&&!page&&!(g0&&g0.h)&&(ptr.dx||ptr.dy)){const m=Math.min(1,Math.hypot(ptr.dx,ptr.dy)/8);em.push({x:ptr.x,y:ptr.y,c:lin(app.style.getPropertyValue('--h').trim()||SETH),w:2.2*m,r:.0012,vx:Math.max(-14,Math.min(14,ptr.dx*1.5)),vy:Math.max(-14,Math.min(14,ptr.dy*1.5))});ptr.dx=ptr.dy=0}
 wash=Math.max(0,wash-dt);if(bye>0)bye=Math.max(0,bye-dt*1.5);const L=INKLOGOS[AIM].L;GL&&GL.ink(W,H,dt,{em,...(bye>0?{M:ST.m,L:{...L,inj:0,hold:0,wa:bye*bye}}:0),res:bye>0?560:440,shiftX:page?0:dOff*.62,fade:.34+(wash>0?1.5:0),...o})}
/* ---------- portrait state ---------- */
const bs={a:'',z:'',ga:0,gz:0,ca:[0,0,0],cz:[0,0,0],m:1,tl:[0,0],li:[-.5,.55],q:[0,0,1,1]};let who=PPL.findIndex(p=>p.id==='socrates'),tilt=0,lamp=null;
function show(p){if(bs.z===p.id)return;bs.a=bs.z||p.id;bs.ga=bs.gz;bs.ca=bs.cz;bs.z=p.id;bs.gz=p.g||0;bs.cz=lin(ph(p));if(!bs.a||bs.a===p.id){bs.ga=bs.gz;bs.ca=bs.cz}bs.m=0;if(GL&&!p.g)GL.load(p.id)}
/* ---------- tabs and views ---------- */
const TABS=[['field','Path','tField'],['time','Time','tTime'],['map','Map','tMap'],['feel','Feel','tFeel'],['between','Between','tBetween']];
const nav=$('nav');nav.innerHTML='<i id="dp"></i>'+TABS.map(t=>`<button type="button" role="tab" data-t="${t[0]}">${ic(t[2])}${t[1]}</button>`).join('');
$('#bs').innerHTML=ic('search');$('#ba').innerHTML=ic('user');
let dropX=0,dropV=0;
nav.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t===V&&V==='field'){out();return}go(b.dataset.t)};
/* ---------- the pager: the new page arrives as the old one leaves, and the ink is dragged along ---------- */
let off=0,offV=0,dOff=0,offP=0,gh=null;
function stage(html,dir,cls=''){const old=$('.fp:not(.gh)',ui),el=document.createElement('div');el.className='fp '+cls+(dir&&!RM?' sl':'');el.innerHTML=html;ui.querySelectorAll('.gh').forEach(e=>e.remove());gh=null;
 if(dir&&old&&!RM){old.classList.add('gh');old.inert=true;old.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));gh={el:old,d:dir,lab};off+=dir*W;offP+=dir*W}else{old&&old.remove();off=offP=offV=0}ui.append(el);place();return el}
function place(){const n=$('.fp:not(.gh)',ui);if(n){n.style.transform=`translateX(${off}px)`;n.style.setProperty('--o',off+'px');n.style.opacity=1-Math.min(.75,Math.abs(off)/W*.9)}if(gh){const x=off-gh.d*W;gh.el.style.transform=`translateX(${x}px)`;gh.el.style.setProperty('--o',x+'px');gh.el.style.opacity=Math.max(0,1-Math.abs(x)/W*1.15);if(Math.abs(off)<1.5){gh.el.remove();gh=null}}}
function glide(dt){if(!(g0&&g0.h)&&(off||offV)){const w=11.5,n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(let i=0;i<n;i++){offV+=(-w*w*off-2*w*offV)*h;off+=offV*h}if(Math.abs(off)<.4&&Math.abs(offV)<6)off=offV=0;place()}dOff=off-offP;offP=off}
/* ---------- the eight inks, always at hand ---------- */
const strip=document.createElement('div');strip.id='inks';strip.setAttribute('role','group');strip.setAttribute('aria-label','Follow one theme through every section');strip.innerHTML=FAM.map((f,k)=>`<button type="button" data-k="${k}" aria-label="${f.n}" style="--c:${f.h}"><i></i><span>${f.n}</span></button>`).join('');nav.before(strip);
function sync(){strip.classList.toggle('one',ink>=0);strip.querySelectorAll('button').forEach((b,k)=>{b.classList.toggle('on',k===ink);b.setAttribute('aria-pressed',k===ink);})}
strip.onclick=e=>{const b=e.target.closest('button');if(b)setInk(+b.dataset.k)};
function setInk(k){const o=ink;ink=k===ink?-1:k;const dir=o>=0&&ink>=0?Math.sign(ink-o):0;sync();
 if(V==='time')retell();
 else if(V==='between'&&ink>=0&&!hasInk(bet))stepBet(dir||1)}
const cast=()=>ink<0?PPL:PPL.filter(p=>theme(p)===ink),hasInk=b=>ink<0||byI[b.a].f===ink||byI[b.b].f===ink;
let from=null;/* where new drops are born */
function go(v){if(v!==V){wash=1;if(v!=='time')ink=-1}V=v;app.dataset.v=v;ui.innerHTML='';gh=null;off=offP=offV=0;lab=[];[...nav.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-selected',b.dataset.t===v));VIEW[v]();sync()}
let lab=[];/* labels that follow the ink: {el,q} */
/* home is one path: eight principles, one at a time, each with its isms */
let seen=-1;
function fieldDraw(dir=0){const g=!all8(),S=g?focus():[],F=FAM[foc];setH(g?F.h:SETH);rest();if(g)seen=Math.max(seen,foc);
 let t=$('.prg',ui);if(!t){ui.insertAdjacentHTML('afterbegin',`<div class="prg" role="group" aria-label="The eight principles">${FAM.map((f,k)=>`<button type="button" data-g="${k}" aria-label="${f.n}" style="--c:${f.h}"><i></i></button>`).join('')}</div>`);t=$('.prg',ui);t.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=+b.dataset.g;if(k!==foc)goto(k)})}
 t.classList.toggle('off',!g);t.querySelectorAll('button').forEach((b,k)=>{b.className=k===foc?'on':k<=seen?'d':'';b.setAttribute('aria-current',k===foc)});
 const el=stage(g?S.map(x=>`<button type="button" class="nn" data-i="${x.id}" style="--is:${S.length>6?31:36}px">${ic(x.id)}${x.n}</button>`).join('')+`<div class="cap fc" id="fc"><div class="ct"><b>${F.n}</b><button type="button" id="up">See all eight</button></div><h1>${F.p}</h1><p>${F.c}</p><div class="qa"><small>The question it most often answers</small><span>${F.q}</span></div><button type="button" class="br" id="nxq"><small>Next</small><span>${foc<7?FAM[foc+1].n:'Where they all began'}</span>${ic('next')}</button></div>`
 :FAM.map((f,k)=>`<button type="button" class="gn" data-g="${k}">${f.n}</button>`).join('')+(foc<0?`<div class="cap fc" id="fc"><h1>What do people live by?</h1><p>Under fifty isms lie eight principles. Take them one at a time, or tap the one that calls you.</p><button type="button" class="btn" id="nxq">${seen<0?'Begin':seen<7?`Go on with ${FAM[seen+1].n}`:'Walk it again'}</button></div>`:`<div class="cap fc" id="fc"><h1>Now see where they began.</h1><p>Each of these ideas started somewhere, with someone, and then it travelled.</p><button type="button" class="btn" id="nxq">Open the map</button></div>`),dir);
 measure();lab=[...el.querySelectorAll('.nn,.gn')].map((e,i)=>({el:e,q:i,k:dir?1:0,w:i*.045,ox:from?from.x:W/2,oy:from?from.y:(box().t+box().b)/2}));
 if(!dir&&!intro&&from)SRC.forEach(q=>{q.x=from.x;q.y=from.y;q.a=Math.max(q.a,.3)});if(dir){targets();SRC.forEach(q=>{q.x=q.tx;q.y=q.ty})}from=null;
 $('#nxq').onclick=()=>foc<0?enter(seen<7?seen+1:(seen=-1,0)):foc>7?go('map'):pageField(1);
 if(g){$('#up').onclick=out;el.querySelectorAll('.nn').forEach(b=>b.onclick=()=>{open('ism',b.dataset.i,S.map(x=>x.id),foc)})}el.querySelectorAll('.gn').forEach(b=>b.onclick=()=>enter(+b.dataset.g));sync()}
const goto=k=>{const d=Math.sign(k-foc);foc=k;fieldDraw(d)};
const enter=k=>{from=all8()?{x:SRC[k].tx,y:SRC[k].ty}:null;foc=k;fieldDraw(0)},out=()=>{foc=-1;fieldDraw(0)};
/* the swipe on the home screen: start, eight answers, and the question back to you */
function pageField(d){const n=foc+d;if(n<-1||n>8)return;foc=n;fieldDraw(d)}
function retell(){const b=tl[Math.round(Math.max(0,Math.min(tl.length-1,Tr)))];tl=cast();let i=tl.findIndex(p=>p.b>=(b?b.b:-450));if(i<0)i=tl.length-1;Tr=Tt=i;wash=1.2;play=0;eraI=-1;eraCap()}
const VIEW={field(){fieldDraw(0)},
time(){ui.innerHTML=`<div class="gc" style="z-index:2"><button type="button" class="rb" id="tp" aria-label="Play the stream"></button><button type="button" class="rb" id="tn" aria-label="Next turning point">${ic('next')}</button><button type="button" class="rb" id="tb" aria-label="Previous turning point">${ic('prev')}</button></div><div class="tr" style="z-index:2"><button type="button" class="rb" id="al" aria-label="See everyone at once">${ic('grid')}</button></div><div class="cap" id="tm" aria-live="polite"></div>`;retell();$('#al').onclick=allFaces;const icon=()=>{$('#tp').innerHTML=ic(play?'pause':'play')},jump=d=>{play=0;const e=eraOf(Tt);let k=e;do k+=d;while(k>0&&k<18&&!tl.some(p=>p.b>=ERA[k].y&&(k===18||p.b<ERA[k+1].y)));Tt=firstOf(Math.max(0,Math.min(18,k)));icon()};$('#tn').onclick=()=>jump(1);$('#tb').onclick=()=>jump(-1);icon();$('#tp').onclick=()=>{play=play?0:1;if(play&&Tt>tl.length-1.5)Tt=Tr=0;icon()}},
map(){mapDraw(0)},feel(){feelDraw(0)},
between(){bet=bet||{d:0,...DUEL[0]};if(!hasInk(bet)){const i=DUEL.findIndex(hasInk);if(i>=0)bet={d:i,...DUEL[i]}}betDraw(0)}};
/* ---------- the people ---------- */
const eraU=y=>{const n=ERA.length;if(y<=ERA[0].y)return 0;for(let i=1;i<n;i++)if(y<=ERA[i].y)return i-1+(y-ERA[i-1].y)/(ERA[i].y-ERA[i-1].y);return n-1};
PPL.forEach(p=>p.u=eraU(p.b));
function allFaces(){sheet(`<h1>${PPL.length} lives</h1><p>In the order they were born, inside the family of thought they stand in first.</p>${FAM.map((f,i)=>`<h2 style="--c:${f.h}">${f.n}</h2><div class="ppl">${PPL.filter(p=>byI[p.i[0]].f===i).map(p=>`<button type="button" data-w="${p.ix}">${face(p)}${p.n}<small>${bd(p)}</small></button>`).join('')}</div>`).join('')}`,s=>s.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>open('ppl',PPL[+b.dataset.w].id,PPL.map(q=>q.id))))}
const bd=p=>/^(c\.|Trad|\d+th|5th)/.test(p.d)?'c. '+yr(p.b<0?-Math.round(-p.b/10)*10||-4:p.b):yr(p.b);
const yr=y=>{y=Math.floor(y);return y<0?`${-y} BCE`:y<500?`${y} CE`:''+y};
/* ---------- feel: the ink moves the way the feeling does, then four thinkers steady it, each in the colour of their principle ---------- */
let fe=-1,fs=0,fq=0;const feelBox=()=>{const b=box(),h=b.b-b.t;return{x:W/2,y:b.t+h*.5,R:Math.min(W*.37,h*.40)}},feelAt=k=>{const b=box(),h=(b.b-b.t)/5;return[W*(k%2?.735:.265)+(((k>>1)%2)*2-1)*W*.018,b.t+h*((k>>1)+.5)]};
const hs=n=>{const v=Math.sin(n*127.1+3.7)*43758.5;return v-Math.floor(v)},C=Math.cos,Z=Math.sin;
/* each returns [x,y,vx,vy,dye,size] in units of the radius */
const MOVE={burst:(t,n)=>Array.from({length:n},(_,k)=>{const q=t*1.9+k/n,u=q%1,a=hs(Math.floor(q)*7+k)*6.283;return[C(a)*u*.8,Z(a)*u*.8,C(a)*13,Z(a)*13,1.5*(1-u*.6),1]}),
jitter:(t,n)=>Array.from({length:n},(_,k)=>{const q=Math.floor(t*8+k*.3)*3+k*11,a=hs(q)*6.283,d=Math.sqrt(hs(q+1))*.8;return[C(a)*d,Z(a)*d,(hs(q+2)-.5)*20,(hs(q+3)-.5)*20,1,.35]}),
far:t=>[[-.42+C(t*.5)*.06,.22+Z(t*.5)*.06,Z(t*.4)*.8,C(t*.4)*.8,1.1,.7],[1.02,-.86+Z(t*.4)*.04,0,.4,.35,.4]],
fall:(t,n)=>Array.from({length:n},(_,k)=>{const u=(t*.24+hs(k+2))%1;return[((k+.5)/n*2-1)*.85+Z(t*.5+k)*.03,-1+u*1.5,0,3.4,1.1*(1-u*.5),.7]}),
lean:t=>{const a=t*1.1,u=(t*.55)%1,v=(t*.55+.5)%1;return[[.52+C(a)*.26,-.26+Z(a)*.26,-Z(a)*4,C(a)*4,1.5,1.3],[.52-C(a)*.26,-.26-Z(a)*.26,Z(a)*4,-C(a)*4,1.5,1.3],[-.72,.5,2,-1.4,.9,.5],[-.72+u*1,.5-u*.62,6,-3.8,.8,.35],[-.72+v*1,.5-v*.62,6,-3.8,.8,.35]]},
wander:t=>[0,1.7].map((o,i)=>{const f=q=>[Z(q*.83+o)*.55+Z(q*1.71+o*3)*.33,C(q*.61+o*2)*.5+Z(q*1.37+o)*.33],a=f(t),b=f(t+.05),d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[a[0],a[1],(b[0]-a[0])/d*6,(b[1]-a[1])/d*6,2,.7]}),
settle:(t,n)=>Array.from({length:n},(_,k)=>{const x=(k+.5)/n*2-1;return[x*.85+Z(t*.2+k)*.05,.42+Z(t*.3+k*2)*.06,x*.7,.5,.65,1.5]}),
loop:t=>[0,1,2].map(k=>{const u=(t*.16+k/3)%1,a=t*2.3+k*2.1,r=.85*(1-u*.85);return[C(a)*r,Z(a)*r,-Z(a)*6-C(a)*1.6,C(a)*6-Z(a)*1.6,1.2,.55]}),
twine:t=>[0,1,2,3].map(k=>{const y=((t*.22+(k>>1)*.5)%1),a=t*1.5+y*5+(k%2)*3.1416;return[C(a)*.42,1-y*2,-Z(a)*4,-4.5,1.4,.7]}),
rise:(t,n)=>Array.from({length:n},(_,k)=>{const x=(k+.5)/n*2-1;return[x*.28,.72,x*7+Z(t*1.3+k)*2,-13-3*Z(t*2+k*1.4),1.3,.7]})};
function feelInk(dt){targets();const o=[],f=fe<0?null:FEEL[fe],b=feelBox();feelInk.o={curl:15,drag:.35};
 const put=(x,y,R,m,c,w)=>m.forEach((e,i)=>o.push({x:x+e[0]*R+(fe<0?0:off),y:y+e[1]*R,c:c(i),w:w*e[4]*Math.min(1,R/70+.35),r:.0007*e[5]*Math.max(.35,R/130),vx:e[2]*Math.min(1,R/110+.12)+offV*.008,vy:e[3]*Math.min(1,R/110+.12)}));
 if(!f){FEEL.forEach((g,k)=>{const[x,y]=feelAt(k),m=MOVE[g.m](T+k*1.7,3).slice(0,3),R=Math.min(W*.15,(box().b-box().t)/12);put(x+off,y,R,m,i=>lin(fh(byI[g.r[(i+k)%4][1]])),3.6)});return o}
 fq+=((fs?1:0)-fq)*(1-Math.pow(.96,dt*60));const calm=fq;
 if(!fs){put(b.x,b.y,b.R,MOVE[f.m](T,7),i=>lin(fh(byI[f.r[i%4][1]])),6.5);feelInk.o={curl:f.m==='burst'||f.m==='jitter'?30:15,drag:f.m==='settle'?1.6:.35};return o}
 const c=lin(fh(byI[f.r[fs-1][1]]));put(b.x,b.y,b.R*(1-.35*calm),MOVE[f.m](T*(1-.45*calm),5),()=>c,2.6);
 for(let i=0;i<4;i++){const a=T*.5+i*1.571,R=b.R*(.62+.10*Z(T*.4+i));o.push({x:b.x+C(a)*R+off,y:b.y+Z(a)*R*.8,c,w:3.4*calm+1,r:.0016,vx:-Z(a)*3.2,vy:C(a)*2.8})}
 feelInk.o={curl:12-6*calm,drag:.6};return o}
const feelH=()=>setH(fe<0?SETH:fh(byI[FEEL[fe].r[Math.max(0,fs-1)][1]]));
function feelDraw(dir=0){const f=FEEL[fe];feelH();let el;
 if(fe<0){el=stage(FEEL.map((g,k)=>`<button type="button" class="gn fl" data-f="${k}">${g.n}</button>`).join('')+`<div class="cap fc" id="fc"><h1>How are you today?</h1><p>Every feeling moves in its own way. Touch the one that is yours, and four thinkers will answer it.</p></div>`,dir);
  el.querySelectorAll('.fl').forEach(b=>b.onclick=()=>{const k=+b.dataset.f,[x,y]=feelAt(k);drop(x,y,1.6,lin(fh(byI[FEEL[k].r[0][1]])));fe=k;fs=0;fq=0;wash=.8;feelDraw(0)})}
 else{const bar=`<div class="pr">${f.r.map((a,j)=>`<i ${j<fs?'class="d"':''} style="--c:${fh(byI[a[1]])}"></i>`).join('')}</div>`;
  if(!fs)el=stage(`<div class="cap fc" id="fc">${bar}<div class="ct"><b>This is how it moves</b><button type="button" id="up">All feelings</button></div><h1 class="xl">${f.n}</h1><p>${f.l}</p><button type="button" class="btn" id="nf">Hear ${byP[f.r[0][0]].n}</button></div>`,dir);
  else{const a=f.r[fs-1],p=byP[a[0]],x=byI[a[1]],z=fs===4;el=stage(`<div class="cap fc" id="fc">${bar}<button type="button" class="rw wh" id="wh">${face(p,64)}<span><b>${p.n}</b><small>${x.n}, ${FAM[x.f].n}</small></span>${ic('next')}</button><p class="sf say">${a[2]}</p><p class="do"><b>Try this.</b> ${a[3]}</p>${z&&f.g?`<p class="gt">${f.g}</p>`:''}<div class="row2"><button type="button" class="rb" id="pf" aria-label="Back">${ic('prev')}</button><button type="button" class="btn${z?'':' q'}" id="nf">${z?'Another feeling':'Hear '+byP[f.r[fs][0]].n}</button></div></div>`,dir);
   $('#wh').onclick=()=>open('ppl',p.id,f.r.map(q=>q[0]));$('#pf').onclick=()=>stepFeel(-1)}
  $('#nf').onclick=()=>stepFeel(1);if($('#up'))$('#up').onclick=()=>{fe=-1;feelDraw(0)}}
 measure();lab=[...el.querySelectorAll('.fl')].map((e,i)=>({el:e,q:i,k:0,w:i*.04,ox:W/2,oy:(box().t+box().b)/2}))}
function stepFeel(d){if(fe<0)return;const n=fs+d;if(n<0||n>4){fe=-1;fs=0;feelDraw(0);return}fs=n;const b=feelBox();if(n)drop(b.x,b.y,1.7,lin(fh(byI[FEEL[fe].r[n-1][1]])));feelDraw(d)}
/* ---------- map: the land shows through the ink; each ism pours out where it was born and runs along the roads it took ---------- */
const MO=[...ISM].sort((a,b)=>a.yr-b.yr),LAND=new Image();LAND.src='land.webp';const mk=document.createElement('canvas'),mx=mk.getContext('2d'),KY=1.18;
const NM={savitribai:'Savitribai',zeno:'Zeno',diogenes:'Diogenes',deloria:'Vine Deloria',thich:'Thích Nhất Hạnh',king:'M. L. King',thoreau:'Thoreau',beauvoir:'De Beauvoir',jesus:'Jesus',rabia:'Rabia',teresa:'Teresa',montaigne:'Montaigne',mill:'J. S. Mill',gandhi:'Gandhi',ambedkar:'Ambedkar',wollstonecraft:'Wollstonecraft',tagore:'Tagore',vivekananda:'Vivekananda',krishnamurti:'Krishnamurti',norinaga:'Norinaga',wittgenstein:'Wittgenstein',schopenhauer:'Schopenhauer'};let mi=-1,mt=0,mplay=0,cam={x:52,y:26,k:3},tg=null,mhit=[],mzoom=0;MO.forEach(x=>x.mu=eraU(x.yr)/(ERA.length-1));
const mTop=62,mH=()=>cut-mTop,PJ=p=>[W/2+(p[0]-cam.x)*cam.k,mTop+mH()/2-(p[1]-cam.y)*cam.k*KY];
const RT=x=>MAPI[x.id][1].map(c=>[MAPI[x.id][0],...c.split('>')].map(k=>PL[k])),AT=x=>PL[MAPI[x.id][0]],folk=x=>PPL.filter(p=>p.i.includes(x.id)).sort((a,b)=>a.i.indexOf(x.id)-b.i.indexOf(x.id)||a.b-b.b).slice(0,4);
const whole=()=>({x:50,y:18,k:Math.max(2.35,mH()/(112*KY))});
function fit(x){const o=AT(x),P=[o,...RT(x).flat(),...folk(x).map(p=>HOME[p.id]).filter(q=>Math.hypot(q[0]-o[0],q[1]-o[1])<30)];const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y),k=Math.max(1.12,Math.min(11,(W-124)/Math.max(6,b-a),(mH()-104)/KY/Math.max(5,d-c)));return{x:(a+b)/2,y:(c+d)/2-2/k,k}}
/* a road bends a little, like a hand-drawn line */
const bend=(a,b,u)=>{const dx=b[0]-a[0],dy=b[1]-a[1],q=4*u*(1-u)*.13;return[a[0]+dx*u-dy*q*(dx<0?-1:1),a[1]+dy*u+Math.abs(dx)*q]};
const along=(c,v)=>{const n=c.length-1,j=Math.min(n-1,v*n|0);return bend(c[j],c[j+1],v*n-j)};
function mapInk(dt){mt+=dt;const x=MO[mi],em=[],moved0=mapInk.c||[cam.x,cam.y,cam.k];
 if(tg){const e=RM?1:1-Math.pow(.945,dt*60);const lk=Math.log(cam.k)+(Math.log(tg.k)-Math.log(cam.k))*e;cam={x:cam.x+(tg.x-cam.x)*e,y:cam.y+(tg.y-cam.y)*e,k:Math.exp(lk)};if(Math.abs(cam.x-tg.x)*cam.k<.3&&Math.abs(cam.y-tg.y)*cam.k<.3&&Math.abs(cam.k/tg.k-1)<.002){cam=tg;tg=null}}
 const sx=(moved0[0]-cam.x)*cam.k,sy=-(moved0[1]-cam.y)*cam.k*KY,dz=Math.abs(cam.k/moved0[2]-1),mv=!!(sx||sy||dz)||!mapInk.ok;mzoom=mzoom*.9+dz;mapInk.c=[cam.x,cam.y,cam.k];
 if(mplay&&mt>6.2){if(mi<MO.length-1)mapGo(mi+1,1);else{mplay=0;mapGo(-1)}}
 const vis=p=>p[0]>-20&&p[0]<W+20&&p[1]>mTop-30&&p[1]<cut+10,s=Math.max(.45,Math.min(1.15,cam.k/7));
 if(x){const o=PJ(AT(x)),c=lin(fh(x)),w=es((mt-.5)/.8);for(let i=0;i<2;i++){const a=T*1.1*(i?1:-1)+i*3;em.push({x:o[0]+Math.cos(a)*17*s,y:o[1]+Math.sin(a)*17*s,c:i?c:lin(FAM[(T*.4)%1<.25?x.f2:x.f].h),w:7*w,r:.0007,vx:-Math.sin(a)*(i?4:-4),vy:Math.cos(a)*(i?4:-4)})}
  RT(x).forEach((ch,j)=>{const pr=Math.min(1,Math.max(0,(mt-1.3-j*.35)/(1.1+.9*(ch.length-1))));if(!pr)return;for(let i=0;i<4;i++){const u=pr<1&&!i?pr:((T*.23+i/4+j*.13)%1)*pr,a=PJ(along(ch,u)),b=PJ(along(ch,Math.min(1,u+.02))),d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;if(vis(a))em.push({x:a[0],y:a[1],c,w:pr<1&&!i?8:3.6,r:.00022,vx:(b[0]-a[0])/d*3,vy:(b[1]-a[1])/d*3})}
   ch.slice(1).forEach((p,i)=>{if(pr<(i+1)/(ch.length-1)-.001)return;const q=PJ(p),a=T*1.3+i+j;if(vis(q))em.push({x:q[0]+Math.cos(a)*7,y:q[1]+Math.sin(a)*7,c,w:2.6,r:.0004,vx:-Math.sin(a)*2.4,vy:Math.cos(a)*2.4})})})}
 /* everything born before this still glows; on the whole map, everything does */
 const old=(x?MO.slice(0,mi):MO).filter(q=>vis(PJ(AT(q)))),n=Math.max(0,36-em.length-2);for(let i=0;i<Math.min(n,old.length);i++){const q=old[(i*7+(x?0:(T*6|0)))%old.length],p=PJ(AT(q)),a=T*.9+q.ix;em.push({x:p[0]+Math.cos(a)*5*s,y:p[1]+Math.sin(a)*5*s,c:lin(fh(q)),w:x?.8:2.3,r:x?.0003:.00042,vx:-Math.sin(a)*2.4,vy:Math.cos(a)*2.4})}
 if(LAND.naturalWidth&&(mk.width!==Math.round(W)||mk.height!==Math.round(H)))mapInk.ok=0;
 if(LAND.naturalWidth&&mv){mapInk.ok=1;const w=Math.round(W),hh=Math.round(H);if(mk.width!==w||mk.height!==hh){mk.width=w;mk.height=hh}mx.clearRect(0,0,w,hh);const p=PJ([-180,83]),wd=360*cam.k,ht=143*cam.k*KY;mx.imageSmoothingQuality='high';for(let i=-1;i<2;i++)if(p[0]+i*wd<W&&p[0]+(i+1)*wd>0)mx.drawImage(LAND,p[0]+i*wd,p[1],wd,ht)}
 mapInk.o={curl:9,drag:1.1,fade:.55+Math.min(9,mzoom*60),shiftX:sx,shift:sy,cut:cut+14,...(mapInk.ok?{M:mk,Md:mv,L:{inj:0,hold:0,mo:.62,mi:1.05,mw:.62}}:0)};
 return em}
const es=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
function mapOver(){clr();const c=rx,x=MO[mi],D=(p,r,h,a=1)=>{c.globalAlpha=a;c.fillStyle=h;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();c.globalAlpha=1};mhit=[];
 const vis=p=>p[0]>-10&&p[0]<W+10&&p[1]>mTop-4&&p[1]<cut-8,tx=(t,X,Y,al,f='500 14px "DM Sans",sans-serif',col='#fff')=>{c.font=f;c.textAlign=al;c.shadowColor='#000';c.shadowBlur=7;c.fillStyle=col;c.fillText(t,X,Y);c.fillText(t,X,Y);c.shadowBlur=0},boxes=[],free=b=>!boxes.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1])&&b[0]>4&&b[2]<W-4;
 (x?MO.slice(0,mi):MO).forEach(q=>{const p=PJ(AT(q));if(!vis(p))return;D(p,x?2.6:3.6,fh(q),x?.55:1);mhit.push({x:p[0],y:p[1],i:q,r:x?16:24})});
 if(!x){c.font='500 14px "DM Sans",sans-serif';const v=[...MO].sort((a,b)=>PPL.filter(p=>p.i.includes(b.id)).length-PPL.filter(p=>p.i.includes(a.id)).length);v.forEach(q=>{const p=PJ(AT(q));if(!vis(p))return;const w=c.measureText(q.n).width;for(const[X,Y,al]of[[p[0]+9,p[1]+5,'left'],[p[0]-9,p[1]+5,'right'],[p[0],p[1]-10,'center'],[p[0],p[1]+20,'center']]){const l=al==='left'?X:al==='right'?X-w:X-w/2,b=[l-4,Y-14,l+w+4,Y+5];if(b[1]<mTop||b[3]>cut-6||!free(b))continue;boxes.push(b);tx(q.n,X,Y,al);mhit.push({x:l+w/2,y:Y-5,i:q,r:w/2+4});c.font='500 14px "DM Sans",sans-serif';break}})}
 else{const o=PJ(AT(x)),col=fh(x);c.lineCap='round';RT(x).forEach((ch,j)=>{const pr=Math.min(1,Math.max(0,(mt-1.3-j*.35)/(1.1+.9*(ch.length-1))));if(!pr)return;c.strokeStyle=col;c.globalAlpha=.75;c.lineWidth=1.3;c.setLineDash([1,5]);c.beginPath();for(let i=0;i<=40;i++){const q=PJ(along(ch,i/40*pr));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke();c.setLineDash([]);c.globalAlpha=1});
  /* the people, set around the birthplace and tied to the town each was born in */
  const F=folk(x).map((p,i,A)=>{const q=PJ(HOME[p.id]);return{p,q,x:q[0],y:q[1],ok:q[0]>-W*.4&&q[0]<W*1.4&&q[1]>-H*.2&&q[1]<H}}).filter(f=>f.ok),R=27;
  F.forEach((f,i)=>{const d=Math.hypot(f.q[0]-o[0],f.q[1]-o[1]),a=d>20?Math.atan2(f.q[1]-o[1],f.q[0]-o[0]):-1.9+i*1.75;f.x+=Math.cos(a)*44;f.y+=Math.sin(a)*44});
  for(let n=0;n<24;n++){F.forEach((f,i)=>{F.forEach((e,j)=>{if(j<=i)return;const dx=e.x-f.x,dy=e.y-f.y||.1,d=Math.hypot(dx/1.5,dy)||1,m=(66-d)/2;if(m>0){f.x-=dx/d*m;f.y-=dy/d*m;e.x+=dx/d*m;e.y+=dy/d*m}});const dx=f.x-o[0],dy=f.y-o[1],d=Math.hypot(dx,dy)||1;if(d<54){f.x=o[0]+dx/d*54;f.y=o[1]+dy/d*54}f.x=Math.max(36,Math.min(W-36,f.x));f.y=Math.max(mTop+30,Math.min(cut-46,f.y))})}
  boxes.push([o[0]-14,o[1]-14,o[0]+14,o[1]+14]);
  F.forEach((f,i)=>{const a=es((mt-1-i*.28)/.7);if(!a)return;f.X=o[0]+(f.x-o[0])*a;f.Y=o[1]+(f.y-o[1])*a;boxes.push([f.x-30,f.y-30,f.x+30,f.y+44]);c.globalAlpha=a*.7;c.strokeStyle='#fff8';c.lineWidth=1;c.beginPath();c.moveTo(f.q[0],f.q[1]);c.lineTo(f.X,f.Y);c.stroke();c.globalAlpha=1;D(f.q,2.2,'#fff',a)});
  RT(x).forEach((ch,j)=>ch.slice(1).forEach((p,i)=>{const pr=(mt-1.3-j*.35)/(1.1+.9*(ch.length-1));if(pr<(i+1)/(ch.length-1)-.001)return;const q=PJ(p);if(!vis(q))return;D(q,3.4,col);c.font='500 14px "DM Sans",sans-serif';const w=c.measureText(p[2]).width;for(const[X,Y,al]of[[q[0]+8,q[1]+5,'left'],[q[0]-8,q[1]+5,'right'],[q[0],q[1]-10,'center'],[q[0],q[1]+20,'center']]){const l=al==='left'?X:al==='right'?X-w:X-w/2,b=[l-2,Y-13,l+w+2,Y+4];if(b[1]<mTop||!free(b))continue;boxes.push(b);tx(p[2],X,Y,al,'500 14px "DM Sans",sans-serif','#f1e9e6');break}}));
  F.forEach((f,i)=>{const a=es((mt-1-i*.28)/.7);if(!a||!fsp)return;c.globalAlpha=a;const Z=70*(.6+.4*a);c.imageSmoothingQuality='high';c.drawImage(fsp,f.p.ix%10*208,(f.p.ix/10|0)*208,208,208,f.X-Z/2,f.Y-Z/2,Z,Z);tx(NM[f.p.id]||f.p.n.replace(/ \(.*/,''),Math.max(48,Math.min(W-48,f.X)),f.Y+38,'center','600 14px "DM Sans",sans-serif');c.globalAlpha=1;mhit.unshift({x:f.X,y:f.Y+6,p:f.p,r:36})});
  const pu=(T*.6)%1;c.strokeStyle='#fff';c.lineWidth=1.4;c.globalAlpha=(1-pu)*.7;c.beginPath();c.arc(o[0],o[1],6+pu*20,0,7);c.stroke();c.globalAlpha=1;D(o,5.5,'#fff');mhit.unshift({x:o[0],y:o[1],i:x,r:20})}}
function mapGo(i,k){mi=i;mt=0;if(!k)mplay=0;mapDraw(0,1)}
function mapDraw(dir,keep){const x=MO[mi];setH(x?fh(x):SETH);const ticks=`<div class="tick" id="tk" role="slider" tabindex="0" aria-label="Year" aria-valuemin="0" aria-valuemax="49" aria-valuenow="${Math.max(0,mi)}" aria-valuetext="${x?x.n:'All'}">${MO.map(q=>`<i style="left:${q.mu*100}%;--c:${fh(q)}"></i>`).join('')}<b style="left:${(x?x.mu:0)*100}%;${x?'':'opacity:0'}"></b><small>1500 BCE</small><small>Today</small></div>`;
 const pb=`<button type="button" class="rb" id="mp" aria-label="${mplay?'Pause':'Play'}">${ic(mplay?'pause':'play')}</button>`;
 stage(x?`<div class="cap fc mc" id="fc"><div class="ct"><b>${x.w.replace(/^By the/,'By the')}</b><button type="button" id="up">Whole map</button></div><h1>${x.n}</h1><p>${MAPI[x.id][2]}</p>${ticks}<div class="row2"><button type="button" class="rb" id="m0" aria-label="Previous philosophy">${ic('prev')}</button>${pb}<button type="button" class="btn" id="mr">Read more</button><button type="button" class="rb" id="m1" aria-label="Next philosophy">${ic('next')}</button></div></div>`
 :`<div class="cap fc mc" id="fc"><h1>Where it all began</h1><p>Fifty philosophies, each glowing where it was born. Drag the map and tap any light.</p>${ticks}<button type="button" class="btn" id="mp">${ic('play')}Play 3,500 years</button></div>`,0);
 measure();mapInk.ok=0;lab=[];if(!x)mt=0;tg=x?fit(x):whole();
 if(x){const o=PJ(AT(x));if(o[0]>0&&o[0]<W&&!tg)drop(o[0],o[1],1,lin(fh(x)));$('#up').onclick=()=>mapGo(-1);$('#m0').onclick=()=>mapGo(mi>0?mi-1:-1);$('#m1').onclick=()=>mapGo(mi<MO.length-1?mi+1:-1);$('#mr').onclick=()=>open('ism',x.id,MO.map(q=>q.id))}
 $('#mp').onclick=()=>{if(!x){mplay=1;mapGo(0,1);return}mplay=mplay?0:1;if(mplay)mt=Math.max(mt,3);$('#mp').innerHTML=ic(mplay?'pause':'play');$('#mp').setAttribute('aria-label',mplay?'Pause':'Play')};
 const tk=$('#tk');let bx=mi;const mvv=e=>{const R=tk.getBoundingClientRect(),v=Math.max(0,Math.min(1,(e.clientX-R.left)/R.width));let b=0;MO.forEach((q,i)=>{if(Math.abs(q.mu-v)<Math.abs(MO[b].mu-v))b=i});bx=b;const q=MO[b],B=$('b',tk);B.style.cssText=`left:${q.mu*100}%;transition:none`;$('.mc h1').textContent=q.n;const y=$('.mc .ct b');if(y)y.textContent=q.w};
 tk.onpointerdown=e=>{e.stopPropagation();tk.setPointerCapture(e.pointerId);mvv(e);tk.onpointermove=mvv;tk.onpointerup=tk.onpointercancel=()=>{tk.onpointermove=null;mapGo(bx)}};tk.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.stopPropagation();mapGo(Math.max(0,Math.min(49,mi+d)));$('#tk').focus()}}}
/* two fingers zoom, one finger drags */
const mp2=new Map();const mapZoom=(f,x,y)=>{tg=null;const k=Math.max(1.6,Math.min(24,cam.k*f)),a=(x-W/2),b=(y-mTop-mH()/2);cam={x:cam.x+a/cam.k-a/k,y:Math.max(-50,Math.min(72,cam.y-b/(cam.k*KY)+b/(k*KY))),k}};
const mapPan=(dx,dy)=>{tg=null;cam={...cam,x:cam.x-dx/cam.k,y:Math.max(-50,Math.min(72,cam.y+dy/(cam.k*KY)))};if(cam.x>180)cam.x-=360;if(cam.x<-180)cam.x+=360};
/* ---------- between ---------- */
function betDraw(dir=0){const A=byI[bet.a],B=byI[bet.b];setH(fh(A));const s=alike(bet.a,bet.b),cb=betB(),c=`--c:${fh(A)};--k:${cb}`;let h;
 if(bet.q)h=`<h1>${bet.q}</h1><div class="vo"><p style="--c:${fh(A)}"><b>${A.n}</b>${bet.x}</p><p style="--c:${cb}"><b>${B.n}</b>${bet.y}</p></div><p class="r">${bet.r}</p>`;
 else{const k=near(bet.a).find(o=>o.id===bet.b);h=`<h1>${['Two separate inks','They touch at one point','They bleed into each other','Close relatives','Nearly one ink'][Math.min(4,Math.round(s*4))]}</h1><ul class="vs" style="${c}">${LENS.slice(1).map(l=>`<li><small>${l.q}</small>${A[l.k]===B[l.k]?`<span class="eq">${l.o[A[l.k]]}</span>`:`<span>${l.o[A[l.k]]}</span><span style="--c:${cb}">${l.o[B[l.k]]}</span>`}</li>`).join('')}</ul>${k?`<p class="r">${k.t}</p>`:''}`}
 const el=stage([A,B].map((x,i)=>`<button type="button" class="bl" data-s="${i}" aria-label="Change ${x.n}">${ic(x.id)}${x.n}</button>`).join('')+`<div class="bt">${h}<div class="row2"><button type="button" class="rb" id="dp1" aria-label="Previous quarrel">${ic('prev')}</button><button type="button" class="btn q" id="pk">${bet.q?'Pick any two':'Famous quarrels'}</button><button type="button" class="rb" id="dn" aria-label="Next quarrel">${ic('next')}</button></div></div>`,dir);
 measure();lab=[...el.querySelectorAll('.bl')].map((e,i)=>({el:e,q:i,k:dir?1:0,w:0,ox:W/2,oy:betY()}));if(dir){targets();SRC.forEach(q=>{q.x=q.tx;q.y=q.ty})}
 $('#dp1').onclick=()=>stepBet(-1);$('#dn').onclick=()=>stepBet(1);$('#pk').onclick=()=>bet.q?pick(0,1):stepBet(0);el.querySelectorAll('.bl').forEach(b=>b.onclick=()=>pick(+b.dataset.s))}
/* two isms of one theme share its ink, so the second is a paler wash of it */
const betB=()=>{const a=fh(byI[bet.a]),b=fh(byI[bet.b]);return a!==b?b:'#'+[1,3,5].map(i=>Math.round(parseInt(b.slice(i,i+2),16)*.5+255*.5).toString(16).padStart(2,'0')).join('')};
const stepBet=d=>{let i=bet.d||0;for(let k=0;k<DUEL.length;k++){i=(i+(d||1)+DUEL.length)%DUEL.length;if(hasInk(DUEL[i]))break}bet={d:i,...DUEL[i]};betDraw(d)};
function pick(side,both){sheet(`<h1>${both?'Choose the first':side?'Choose the second':'Choose the first'}</h1>${ismList()}`,s=>s.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const id=b.dataset.i,o=side?bet.a:bet.b;if(!both&&id===o)return;const n={d:bet.d,a:bet.a,b:bet.b};n[side?'b':'a']=id;if(both&&n.b===id)n.b=bet.a;const du=DUEL.find(d=>(d.a===n.a&&d.b===n.b)||(d.a===n.b&&d.b===n.a));bet=!both&&du?{d:DUEL.indexOf(du),...du}:n;closeSheet();betDraw(0);if(both)pick(1)}))}
const ismList=()=>FAM.map((f,i)=>`<h2 style="--c:${f.h}">${f.n}</h2>${ISM.filter(x=>x.f===i).map(rowI).join('')}`).join('');
const rowI=x=>`<button type="button" class="rw" data-i="${x.id}"><i class="dr" style="--c:${fh(x)}">${ic(x.id)}</i><span><b>${x.n}</b><small>${x.c}</small></span></button>`,rowP=p=>`<button type="button" class="rw" data-p="${p.id}">${face(p,48)}<span><b>${p.n}</b><small>${p.d}</small></span></button>`;
/* ---------- time: one stream of ink that runs through every life in order ---------- */
const rv=$('#rv'),rx=rv.getContext('2d'),GAP=116;let Tr=9,Tt=9,play=0,eraI=-1,hits=[],fsp=null;const fim=new Image();fim.src='faces.webp';let tl=PPL;
fim.onload=()=>{fsp=fim;return;const c=document.createElement('canvas');c.width=fim.naturalWidth;c.height=fim.naturalHeight;const x=c.getContext('2d');x.drawImage(fim,0,0);x.globalCompositeOperation='destination-in';const m=document.createElement('canvas');m.width=c.width;m.height=c.height;const y=m.getContext('2d');for(let i=0;i<PPL.length;i++){const a=i%10*128+64,b=(i/10|0)*128+62,g=y.createRadialGradient(a,b,44,a,b,61);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');y.fillStyle=g;y.fillRect(a-64,b-62,128,128)}x.drawImage(m,0,0);fsp=c};
const eraOf=q=>{const p=tl[Math.max(0,Math.min(tl.length-1,Math.round(q)))];let e=0;ERA.forEach((x,i)=>{if(p.b>=x.y)e=i});return e},firstOf=e=>{const i=tl.findIndex(p=>p.b>=ERA[e].y);return i<0?tl.length-1:i},ways=x=>W/2+Math.sin(x*.92)*W*.27;
function eraCap(){const i=eraOf(Tr);if(i===eraI)return;eraI=i;const e=ERA[i],b=$('#tm');if(!b)return;setH(ph(tl[Math.round(Math.max(0,Math.min(tl.length-1,Tr)))]));b.innerHTML=`<div class="y">${i===18?'Now':yr(e.y)}</div><h2>${e.n}</h2><p>${e.w}</p><p>${e.l}</p>`}
const clr=()=>{const D=Math.min(devicePixelRatio||1,2),w=Math.round(W*D),h=Math.round(H*D);if(rv.width!==w||rv.height!==h){rv.width=w;rv.height=h}rx.setTransform(D,0,0,D,0,0);rx.globalAlpha=1;rx.clearRect(0,0,W,H)};
function river(dt){const T0=Tr;
 if(play){Tt=Math.min((tl.length-1),Tt+dt*.55);if(Tt>=(tl.length-1)){play=0;$('#tp')&&($('#tp').innerHTML=ic('play'))}}Tr+=(Tt-Tr)*(RM?1:1-Math.pow(.90,dt*60));eraCap();
 const y0=74,y1=H-334,yc=(y0+y1)/2+6,Y=x=>yc+(x-Tr)*GAP,em=[],lo=Math.floor(Tr-(yc-20)/GAP),hi=Math.ceil(Tr+(y1+50-yc)/GAP);
 for(let i=lo;i<=hi;i++){if(i<0||i>(tl.length-1))continue;const c=lin(ph(tl[i])),x=ways(i),y=Y(i);if(y<-20||y>H-288)continue;const u=(T*.42+i*.37)%1,xx=ways(i+u),yy=Y(i+u),dx=ways(i+u+.05)-xx,dy=GAP*.05,d=Math.hypot(dx,dy);em.push({x:xx,y:yy,c,w:4.6,r:.00062,vx:dx/d*4.4,vy:dy/d*4.4});const a=T*.8+i*2;em.push({x:x+Math.cos(a)*36,y:y+Math.sin(a)*32,c,w:3,r:.0006,vx:-Math.sin(a)*2.6,vy:Math.cos(a)*2.6})}
 sim(dt,em,{shift:-(Tr-T0)*GAP,cut:H-306,hd:1,fade:.5});
 clr();const c=rx;hits=[];c.lineJoin='round';
 for(let i=lo;i<=hi;i++){if(i<0||i>(tl.length-1))continue;const p=tl[i],x=ways(i),y=Y(i);if(y<30||y>H-278)continue;const al=Math.min(1,Math.max(0,(y-46)/52))*Math.min(1,Math.max(0,(H-318-y)/42)),R=44,Z=126;c.globalAlpha=al;if(fsp){c.imageSmoothingQuality='high';c.drawImage(fsp,p.ix%10*208,(p.ix/10|0)*208,208,208,x-Z/2,y-Z/2-2,Z,Z)}
  const rt=x<W/2,n=p.n.replace(/ \(.*/,''),tx=rt?x+R+9:x-R-9;c.textAlign=rt?'left':'right';c.shadowColor='#000';c.shadowBlur=8;c.fillStyle='#fff';const mw=(rt?W-tx:tx)-12;c.font='600 17px "DM Sans",sans-serif';let ls=[n];if(c.measureText(n).width>mw){const w=n.split(' '),k=Math.ceil(w.length/2);ls=[w.slice(0,k).join(' '),w.slice(k).join(' ')]}ls.forEach((t,k)=>{const yy=y-(ls.length>1?9:1)+k*19;c.fillText(t,tx,yy,mw);c.fillText(t,tx,yy,mw)});c.font='400 14px "DM Sans",sans-serif';c.fillStyle='#e6dfe6';const yy=y+(ls.length>1?29:18);c.fillText(bd(p),tx,yy,mw);c.shadowBlur=0;hits.push({p,x,y,R:44,tx,rt})}c.globalAlpha=1}
/* ---------- pages ---------- */
let order=[],pageLab=[];
let trail=-1;/* which answer we are reading through */
function open(k,id,ord,tr=-1){trail=k==='ism'?tr:-1;order=ord&&ord.length>1?ord:(k==='ism'?ISM:PPL).map(x=>x.id);closeSheet();draw(k,id,0)}
function draw(k,id,fx){page={k,id};app.classList.add('pgx');pop.innerHTML=(k==='ism'?ismPage:lifePage)(id)+`<button type="button" class="rb" id="xc" aria-label="Close">${ic('x')}</button>`;const pg=$('#pg');pg.style.setProperty('--fx',(fx||0)+'px');$('#xc').onclick=shut;ui.style.visibility='hidden';
 if(k==='ism'){setH(fh(byI[id]));wash=.9;drop(W/2,heroY(),1.1,lin(fh(byI[id])))}else{const p=byP[id];who=p.ix;show(p);setH(ph(p))}
 pageLab=k==='ism'?[$('.big',pg),...pg.querySelectorAll('.nl')].map((el,i)=>({el,q:i})):[];
 pg.onclick=e=>{const b=e.target.closest('button');if(!b||b.id==='xc')return;if(b.dataset.ink){const k=+b.dataset.ink;shut();foc=k;V='x';go('field');return}if(b.dataset.i)open('ism',b.dataset.i);else if(b.dataset.p)open('ppl',b.dataset.p);else if(b.dataset.next)turn(1)};
 swipe(pg,{l:()=>turn(1),r:()=>turn(-1),d:()=>shut(),top:()=>pg.scrollTop<=0});pg.focus({preventScroll:true});try{history.replaceState(null,'','#'+id)}catch(e){}}
const turn=d=>{const i=order.indexOf(page.id);if(trail>=0&&d>0&&i===order.length-1){shut();if(V==='field')pageField(1);return}draw(page.k,order[(i+d+order.length)%order.length],d*50)};
function shut(){page=null;pageLab=[];pop.innerHTML='';app.classList.remove('pgx');ui.style.visibility='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 if(V==='feel')feelH();else if(V==='map'){setH(MO[mi]?fh(MO[mi]):SETH);mapInk.ok=0;mplay=0;const b=$('#mp');if(b&&mi>=0)b.innerHTML=ic('play')}else if(V==='field')setH(all8()?SETH:FAM[foc].h);else if(V==='between')setH(fh(byI[bet.a]));else if(V==='time'){eraI=-1;eraCap()}}
/* a sign for a shared idea: two stains, closer the more they agree */
const meet=(a,b,s)=>{const d=15-9*s,st=h=>`radial-gradient(circle closest-side,${h}f0,${h}b0 45%,${h}40 75%,${h}00)`;return`<i class="o"><i style="left:${22-d}px;background:${st(a)}"></i><i style="left:${22+d}px;background:${st(b)}"></i></i>`};
/* lifespans, where they are known well enough to draw */
const span=p=>{if(p.sp!==undefined)return p.sp;p.sp=null;const m=p.d.match(/(\d{2,4})(?: (BCE|CE))?(?:\))?(?: to (\d{2,4})(?: (BCE|CE))?)?/);if(/centur|uncertain|Traditionally/.test(p.d)&&!/\(trad/.test(p.d)||!m||/century/.test(p.d))return null;if(/^Born/.test(p.d))return p.sp=[+m[1],2026];if(!m[3])return null;const e=m[4]==='BCE'?-m[3]:+m[3],b=m[2]==='BCE'||(m[4]==='BCE'&&!m[2])?-m[1]:+m[1];return p.sp=b<e&&e-b<110?[b,e]:null};
function beside(p){const a=span(p);if(!a)return'';const o=PPL.filter(q=>q!==p&&span(q)).map(q=>[q,Math.min(a[1],q.sp[1])-Math.max(a[0],q.sp[0])]).filter(q=>q[1]>4).sort((x,y)=>(byI[y[0].i[0]].f!==byI[p.i[0]].f)-(byI[x[0].i[0]].f!==byI[p.i[0]].f)||y[1]-x[1]).slice(0,5).map(q=>q[0]).sort((x,y)=>x.b-y.b);if(!o.length)return'';const lo=Math.min(a[0],...o.map(q=>q.sp[0])),hi=Math.max(a[1],...o.map(q=>q.sp[1])),X=v=>(v-lo)/(hi-lo)*100;
 return`<section><h2>Under the same sky</h2><p>Others who were alive in these years, whether or not they ever heard of one another.</p><div class="sky" style="--l:${X(a[0])}%;--w:${X(a[1])-X(a[0])}%">${[p,...o].map((q,i)=>`<button type="button" ${i?`data-p="${q.id}"`:'disabled'}><span>${q.n.replace(/ \(.*/,'')}</span><i style="left:${X(q.sp[0])}%;width:${X(q.sp[1])-X(q.sp[0])}%;--c:${ph(q)}"></i></button>`).join('')}<small><span>${yr(lo)}</span><span>${hi>=2026?'Now':yr(hi)}</span></small></div></section>`}
const nxt=(k)=>{const i=order.indexOf(page.id);if(trail>=0&&i===order.length-1)return`<button type="button" class="nxp" data-next="1"><span><small>Next principle</small><b>${trail<7?FAM[trail+1].n:'Where they all began'}</b></span>${ic('next')}</button>`;const x=(k==='ism'?byI:byP)[order[(i+1)%order.length]];return`<button type="button" class="nxp" data-next="1"><span><small>Next</small><b>${x.n}</b></span>${ic('next')}</button>`};
function ismPage(id){const x=byI[id],nb=near(id),pp=PPL.filter(p=>p.i.includes(id)).sort((a,b)=>a.i.indexOf(id)-b.i.indexOf(id)||a.b-b.b);
 return`<article id="pg" tabindex="-1" aria-label="${x.n}"><div class="sp">${nb.map(o=>`<button type="button" class="nl" data-n="${o.id}" data-i="${o.id}">${ic(o.id)}${byI[o.id].n}</button>`).join('')}<i class="big" data-n="${id}">${ic(id)}</i></div><div class="bd"><div class="tbs"><button type="button" class="tb" data-ink="${x.f}"><i></i>${FAM[x.f].n}</button><button type="button" class="tb s" data-ink="${x.f2}" style="--c:${FAM[x.f2].h}">also touches <i></i>${FAM[x.f2].n}</button></div><h1>${x.n}</h1><p class="d">${x.w}. ${x.pl}</p><p class="sf ln">${x.c}</p>
 <section class="hq"><h2>Why it belongs to ${FAM[x.f].n}</h2><p class="sf">${x.k}</p></section><section><h2>What life is</h2><p>${x.a}</p></section><section><h2>How to live it</h2><p>${x.l}</p></section><section><h2>The idea in depth</h2><p>${DEEP[id][0]}</p><p>${DEEP[id][1]}</p></section>
 <section class="two">${LENS.slice(1).map(l=>`<div><small>${({m:'Where meaning comes from',d:'What to do with wanting',s:'What you are',x:'What happens at death'})[l.k]}</small><b>${l.o[x[l.k]]}</b></div>`).join('')}</section>
 <section class="qs"><h2>When life asks</h2><p class="nt">What ${x.n} would tell you in ten common situations. The short answer comes first, then the reason, and then a story or an example.</p>${QS.map((q,i)=>`<h3>${q}</h3><p><b>${DEEP[id][i+2][0]}</b> ${DEEP[id][i+2][1]}</p><p class="mo">${DEEP[id][i+2][2]}</p>`).join('')}</section>
 <section class="qs"><h2>When life is unfair</h2><p class="nt">What ${x.n} would tell you about illness, accidents, birth and bad luck. For your own health, always follow your doctor.</p>${QS2.map((q,i)=>`<h3>${q}</h3><p><b>${DEEP[id][i+12][0]}</b> ${DEEP[id][i+12][1]}</p><p class="mo">${DEEP[id][i+12][2]}</p>`).join('')}</section>
 <section class="op"><h2>The hard question</h2><p>${x.q}</p></section>
 <section><h2>Worth noticing</h2><p>${x.t}</p></section>
 <section><h2>Where it overlaps</h2><ul class="ov">${nb.map(o=>`<li><button type="button" data-i="${o.id}">${meet(fh(x),fh(byI[o.id]),alike(id,o.id))}<span><b>${byI[o.id].n}</b><p>${o.t}</p></span></button></li>`).join('')}</ul></section>
 <section><h2>${pp.length>1?'The people':'The person'}</h2><div class="ppl">${pp.map(p=>`<button type="button" data-p="${p.id}">${face(p)}${p.n}<small>${bd(p)}</small></button>`).join('')}</div></section>
 <section class="op lt"><h2>Try it today</h2><p>${x.y}</p></section>
 <section><a class="lk" style="--c:${fh(x)}" href="${wiki(x.wk)}" target="_blank" rel="noopener">Wikipedia${ic('out')}</a><a class="lk" style="--c:${fh(x)}" href="https://plato.stanford.edu/search/searcher.py?query=${encodeURIComponent(x.n)}" target="_blank" rel="noopener">Stanford Encyclopedia${ic('out')}</a></section>${nxt('ism')}</div></article>`}
function lifePage(id){const p=byP[id],pl=(t,a)=>a.length?`<section><h2>${t}</h2><div class="ppl">${a.map(q=>byP[q]).map(q=>`<button type="button" data-p="${q.id}">${face(q)}${q.n}<small>${bd(q)}</small></button>`).join('')}</div></section>`:'';
 return`<article id="pg" tabindex="-1" aria-label="${p.n}"><div class="sp f"></div><div class="bd"><button type="button" class="tb" data-ink="${theme(p)}"><i></i>${FAM[theme(p)].n}</button><h1>${p.n}</h1><p class="d">${p.d}. ${p.p}</p><p class="sf ln">${p.o}</p>
 <section><div class="tags">${p.i.map(q=>`<button type="button" data-i="${q}" style="--c:${fh(byI[q])}">${ic(q)}${byI[q].n}</button>`).join('')}</div></section>
 <section><h2>Born into</h2><p>${p.w}</p></section><section class="hq"><h2>What lit the thought</h2><p class="sf">${p.s}</p></section><section><h2>The life</h2><p>${p.l}</p></section>
 <section class="op lt"><h2>The answer to life</h2><p>${p.t}</p></section>
 <section><h2>Turning points</h2><ol class="tl">${p.m.map(m=>`<li><b>${m[0]}</b><span>${m[1]}</span></li>`).join('')}</ol></section>
 <section><h2>What is left to read</h2><p>${p.k.join(', ')}.</p></section>${beside(p)}${pl('Close in spirit',p.r)}${pl('In argument with',p.x)}
 <section><a class="lk" style="--c:${ph(p)}" href="${wiki(WK[id]||p.n)}" target="_blank" rel="noopener">Wikipedia${ic('out')}</a><a class="lk" style="--c:${ph(p)}" href="https://plato.stanford.edu/search/searcher.py?query=${encodeURIComponent((WK[id]||p.n))}" target="_blank" rel="noopener">Stanford Encyclopedia${ic('out')}</a>${p.g?'<p style="margin-top:16px;font-size:15px;color:var(--mut)">Shown as light. Many who revere this person prefer that no likeness be made.</p>':''}</section>${nxt('ppl')}</div></article>`}
/* ---------- sheets ---------- */
let sh=null;
function sheet(html,bind){closeSheet();sh=document.createElement('div');sh.className='sh';sh.innerHTML=`<div role="dialog" aria-modal="true" tabindex="-1"><button type="button" class="rb x" aria-label="Close">${ic('x')}</button>${html}</div>`;app.append(sh);const d=sh.firstChild;$('.x',sh).onclick=closeSheet;sh.onclick=e=>{if(e.target===sh)closeSheet()};swipe(d,{d:closeSheet,top:()=>d.scrollTop<=0});bind&&bind(sh);d.focus({preventScroll:true})}
function closeSheet(){sh&&sh.remove();sh=null}
$('#bs').onclick=()=>{const all=[...ISM.map(x=>({s:(x.n+' '+x.c+' '+FAM[x.f].n).toLowerCase(),h:rowI(x)})),...PPL.map(p=>({s:(p.n+' '+p.p+' '+p.i.map(i=>byI[i].n).join(' ')).toLowerCase(),h:rowP(p)}))];
 sheet(`<h1>Find an ism or a life</h1><input id="q" type="search" placeholder="Stoicism, Kabir, love, Algeria" aria-label="Search" autocomplete="off"><div id="rs"></div>`,s=>{const r=$('#rs',s),f=v=>{v=v.trim().toLowerCase();const m=v?all.filter(a=>v.split(/\s+/).every(w=>a.s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(w)||a.s.includes(w))):null;r.innerHTML=m?(m.map(a=>a.h).join('')||'<p>Nothing by that name. Try a place, a school or a shorter word.</p>'):ismList()};f('');$('#q',s).oninput=e=>f(e.target.value);r.onclick=e=>{const b=e.target.closest('button');if(b)b.dataset.i?open('ism',b.dataset.i):open('ppl',b.dataset.p)}})};
const APPS=[['EyeWise','Eye health, explained calmly','eyewise'],['Itihas','Indian history as one story','itihas'],['Noor','Duas, Quran and prayer times','noor'],['Meridian','The countries of the world','meridian'],['Parsec','The whole story of science','parsec'],['Torque','Every kind of vehicle and who builds it','torque'],['Writ','The Indian Constitution for citizens','writ']];
$('#ba').onclick=()=>sheet(`<div class="me"><img src="a/aim.webp" width="300" height="282" alt="The Telos mark, eight inks meeting at one point"><p class="tgl">Find what you live for.</p><h1 style="padding:0">@majesticmaz</h1><p>Developer</p></div>
<h2>How to use Telos</h2><p><b>Path.</b> The home screen. Eight principles, one at a time, each with the isms built on it. Swipe sideways to go on. Tap any ism to read it, and at its end the next one is waiting.</p><p><b>Time.</b> One stream of ink through every life, in birth order. Drag up to travel forward, tap anyone to read, or press the grid to see everyone at once. On a portrait, drag to move the light.</p><p><b>Feel.</b> Ten feelings, and the ink moves the way each one does. Choose yours and four thinkers answer it, each with one small thing to try. Watch the ink settle as you go.</p><p><b>Map.</b> Where every philosophy began. Press play and 3,500 years of ideas pour out one after another, with the people around them and the roads they took. Drag to move, pinch to zoom, and tap any light or face.</p><p><b>Between.</b> Twelve famous quarrels, or any two isms. The more alike they are, the closer they stand and the more they mix.</p><p>Inside a page, swipe sideways for the next one and down to close.</p>
<h2>What the colours mean</h2><p>Each colour is one core principle, and it means the same thing on every screen. An ism is placed by the belief it cannot do without. Most touch a second principle as well, so a thread of that ink runs through them. In Time, tap a colour in the row above the tabs to see only the people of that principle. Tap it again for all eight.</p><ul class="key">${FAM.map(f=>`<li style="--c:${f.h}"><i></i><span><b>${f.n}</b>${f.p}</span></li>`).join('')}</ul><h2>About the summaries</h2><p>Every ism here holds centuries of disagreement, and a paragraph cannot carry it. The groupings are one reasonable map among many. Where a page says what an ism thinks about meaning, wanting, the self or death, it gives its most usual answer, and its own members would often add a but. Faiths are described as their followers understand them. The line under each name is usually a paraphrase, and the replies in Feel are written in the spirit of each thinker, not quoted. They are company, not medical advice.</p>
<h2>About the portraits</h2><p>The busts are original digital sculptures, not photographs. For ancient people no true likeness survives, so they follow convention. For recent people they suggest, rather than copy. Moses, Jesus, Muhammad ﷺ, Zarathustra, Guru Nanak and Baháʼuʼlláh are shown as light, out of respect for those who prefer no image.</p>
<h2>Sources to go further</h2><p>Written from general reference knowledge, with links on every page so you can check it. Dates for ancient lives are often approximate or traditional.</p><p><a class="lk" href="https://plato.stanford.edu/" target="_blank" rel="noopener">Stanford Encyclopedia of Philosophy${ic('out')}</a><a class="lk" href="https://iep.utm.edu/" target="_blank" rel="noopener">Internet Encyclopedia of Philosophy${ic('out')}</a><a class="lk" href="https://www.britannica.com/topic/philosophy" target="_blank" rel="noopener">Britannica${ic('out')}</a><a class="lk" href="https://ctext.org/" target="_blank" rel="noopener">Chinese Text Project${ic('out')}</a><a class="lk" href="https://suttacentral.net/" target="_blank" rel="noopener">SuttaCentral${ic('out')}</a></p>
<h2>More from @majesticmaz</h2><div class="aps">${APPS.map(a=>`<a href="https://mazharhs.github.io/${a[2]}/" target="_blank" rel="noopener"><img src="a/${a[2]}.webp" width="76" height="76" alt="" loading="lazy"><span><b>${a[0]}</b><small>${a[1]}</small></span>${ic('out')}</a>`).join('')}</div><a class="rw" href="https://mazharhs.github.io/" target="_blank" rel="noopener"><span style="flex:1"><b>mazharhs.github.io</b><small>Personal webpage</small></span>${ic('out')}</a>`);
$('#hm').onclick=()=>{foc=-1;go('field')};
/* ---------- touch ---------- */
function swipe(el,o){let x0,y0,on=0,t0;el.addEventListener('pointerdown',e=>{if(e.target.closest('input'))return;x0=e.clientX;y0=e.clientY;on=o.top?(o.top()?2:1):2;t0=1});
 const tx=e=>e.changedTouches?e.changedTouches[0]:e;let X=0,Y=0,tk=0;el.addEventListener('touchstart',e=>{X=tx(e).clientX;Y=tx(e).clientY;tk=o.top?(o.top()?2:1):2},{passive:true});
 const end=(dx,dy,k)=>{if(Math.abs(dx)>58&&Math.abs(dx)>Math.abs(dy)*1.6){dx<0?o.l&&o.l():o.r&&o.r()}else if(dy>95&&dy>Math.abs(dx)*1.6&&k===2)o.d&&o.d()};
 el.addEventListener('touchend',e=>{if(tk)end(tx(e).clientX-X,tx(e).clientY-Y,tk);tk=0});
 el.addEventListener('pointerup',e=>{if(on&&e.pointerType==='mouse')end(e.clientX-x0,e.clientY-y0,on);on=0})}
const loc=e=>{const r=app.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const gl=$('#gl');let g0=null;
let quiet=0;ui.addEventListener('click',e=>{if(quiet){e.stopPropagation();e.preventDefault()}},true);
ui.addEventListener('pointerdown',e=>{if(e.target.closest('.tick'))return;if(V==='map'){mp2.set(e.pointerId,loc(e));if(mp2.size>1){g0=null;return}}quiet=0;g0={...loc(e),b:e.target.closest('button'),id:e.pointerId,vx:0,t:performance.now()};ptr={...loc(e),on:true,dx:0,dy:0}});
const pages=()=>V==='field'||V==='feel'||V==='between';
ui.addEventListener('pointermove',e=>{if(V==='map'&&mp2.size>1&&mp2.has(e.pointerId)){const A=[...mp2.values()],d0=Math.hypot(A[0].x-A[1].x,A[0].y-A[1].y);mp2.set(e.pointerId,loc(e));const B=[...mp2.values()],d1=Math.hypot(B[0].x-B[1].x,B[0].y-B[1].y);quiet=1;mapZoom(d1/Math.max(20,d0),(B[0].x+B[1].x)/2,(B[0].y+B[1].y)/2);return}if(!g0)return;const p=loc(e),dx=p.x-g0.x,dy=p.y-g0.y;
 if(!g0.m&&Math.hypot(dx,dy)>8){g0.m=1;try{ui.setPointerCapture(g0.id)}catch(_){}if(pages()&&Math.abs(dx)>Math.abs(dy)*1.15){g0.h=1;g0.o=off-dx;offV=0}}
 const n=performance.now(),k=Math.max(1,n-g0.t);g0.vx=g0.vx*.6+(p.x-ptr.x)/k*.4;g0.t=n;
 if(g0.h){off=g0.o+dx;place()}
 if(V==='map'&&g0.m)mapPan(p.x-ptr.x,p.y-ptr.y);
 if(V==='time'&&g0.m){Tt=Math.max(0,Math.min(tl.length-1,Tt-(p.y-ptr.y)/GAP*1.25));play=0;$('#tp')&&($('#tp').innerHTML=ic('play'))}
ptr={x:p.x,y:p.y,on:true,dx:ptr.dx+p.x-ptr.x,dy:ptr.dy+p.y-ptr.y}});
function up(e){mp2.delete(e.pointerId);if(!g0)return;const G=g0,p=loc(e),dx=p.x-G.x,dy=p.y-G.y;g0=null;ptr.on=false;tilt=0;if(G.m)quiet=1;if(performance.now()-G.t>90)G.vx=0;
 if(G.h){offV=G.vx*1000;const d=(Math.abs(dx)>W*.17||Math.abs(G.vx)>.32)&&dx*G.vx>=0?-Math.sign(dx):0;if(d)V==='field'?pageField(d):V==='feel'?stepFeel(d):stepBet(d);return}
 if(V==='time'){if(!G.m&&!G.b){const h=hits.find(h=>Math.abs(h.y-p.y)<44&&(Math.abs(h.x-p.x)<46||(h.rt?p.x>h.x:p.x<h.x)));if(h)open('ppl',h.p.id,tl.map(q=>q.id))}else if(!play)Tt=Math.max(0,Math.min(tl.length-1,Math.round(Tt)));return}
 if(V==='map'){if(!G.m&&!G.b){let b=null,bd=1e9;mhit.forEach(q=>{const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<q.r&&d-(q.p?20:0)<bd){bd=d-(q.p?20:0);b=q}});if(b)b.p?open('ppl',b.p.id,folk(MO[mi]).map(q=>q.id)):b.i===MO[mi]?open('ism',b.i.id,MO.map(q=>q.id)):mapGo(MO.indexOf(b.i))}return}
 if(G.m){if(V==='field'&&dy>95&&!all8())out();if(V==='feel'&&dy>95&&fe>=0){fe=-1;feelDraw(0)}return}if(G.b)return;
 drop(p.x,p.y,.8,lin(app.style.getPropertyValue('--h').trim()||SETH));
 if(V==='field'&&all8()){let b=112,g=-1;L().o.forEach((o,i)=>{const d=Math.hypot(SRC[i].x-p.x,(SRC[i].y-p.y)*1.3);if(d<b){b=d;g=i}});if(g>=0)enter(g)}}
ui.addEventListener('pointerup',up);ui.addEventListener('pointercancel',e=>{mp2.delete(e.pointerId);g0=null;ptr.on=false;tilt=0});
ui.style.touchAction='none';ui.style.pointerEvents='auto';
app.addEventListener('wheel',e=>{if(V==='map'&&!page&&!sh){const p=loc(e);mapZoom(Math.exp(-e.deltaY/400),p.x,p.y)}if(V==='time'&&!page&&!sh){Tt=Math.max(0,Math.min(tl.length-1,Tt+e.deltaY/160));play=0}},{passive:true});
app.addEventListener('pointermove',e=>{if(page&&page.k==='ppl'){const p=loc(e);if(e.pointerType==='mouse'||page)lamp=[(p.x/W-.5)*2.2,-(p.y/(H*.6)-.45)*2]}});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(sh)closeSheet();else if(page)shut();else if(!all8()&&V==='field')out();return}if(sh||e.target.tagName==='INPUT')return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;if(page)turn(d);else if(V==='feel')stepFeel(d);else if(V==='map')mapGo(Math.max(-1,Math.min(MO.length-1,mi+d)));else if(V==='between')stepBet(d);else if(V==='time')Tt=Math.max(0,Math.min(tl.length-1,Math.round(Tt)+d));else if(V==='field')pageField(d)});
/* ---------- one loop ---------- */
let last=0,slow=0,ql=0,lt=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||.016);
 if(last&&!document.hidden){slow=slow*.95+(now-last)*.05;if(slow>27&&!intro&&now>5000&&ql<2&&now-lt>2500){ql++;lt=now;GL&&GL.quality([1,.72,.52][ql])}}last=now;if(document.hidden)return;T=RM?2:T+dt;
 const r=app.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>1){W=r.width;H=r.height;if(V==='field'&&!intro)fieldDraw(0);if(V==='map')mapDraw(0);measure()}glide(dt);
 const b=[...nav.querySelectorAll('button')].find(b=>b.dataset.t===V);if(b){const x=b.offsetLeft+b.offsetWidth/2;dropV+=(x-dropX)*.09*dt*60;dropV*=Math.pow(.70,dt*60);dropX+=dropV*Math.min(1,dt*60);if(RM)dropX=x;const s=Math.min(.9,Math.abs(dropV)/24);$('#dp').style.transform=`translateX(${dropX}px) scale(${1+s},${1-s*.42})`}
 
 gl.style.opacity='';const bust=page&&page.k==='ppl',pg=page&&$('#pg'),sc=pg?pg.scrollTop:0;
 
 if(V==='time'&&!page){frame.c=0;river(dt);return}if(!(V==='map'&&!page)&&rv.width>1&&!frame.c){clr();frame.c=1}if(V==='map'&&!page)frame.c=0;
 if(bust){const p=PPL[who];if(bs.m<1&&(bs.gz||!GL||GL.ready(bs.z)))bs.m=RM?1:Math.min(1,bs.m+dt*.95);
  const L0=lamp||[-.75+Math.sin(T*.45)*.55,.55+Math.cos(T*.33)*.2],e=1-Math.pow(.92,dt*60);bs.li[0]+=(L0[0]-bs.li[0])*e;bs.li[1]+=(L0[1]-bs.li[1])*e;if(lamp&&!ptr.on&&!page&&Math.random()<.004)lamp=null;const tt=tilt?tilt*1.3:Math.sin(T*.5)*.20;bs.tl[0]+=(tt-bs.tl[0])*e;bs.tl[1]+=(Math.cos(T*.4)*.07-bs.tl[1])*e;
  const w=Math.min(W*1.02,H*.55*.8333),hh=w*1.2,yy=page?18:Math.max(50,Math.min(78,H*.56-hh));bs.q=[(W-w)/2,yy-sc,w,hh];
  /* each school this person stands in feeds a plume behind the head */
  const cs=p.i.map(i=>lin(fh(byI[i]))),em=[];for(let i=0;i<4;i++){const c=cs[i%cs.length],sd=i%2?1:-1,a=T*(.5+i*.07)*sd+i*1.9,cx=W/2+sd*w*(i<2?.30:.20),cy=yy+hh*(i<2?.62:.30);em.push({x:cx+Math.cos(a)*w*.10,y:cy+Math.sin(a)*w*.12,c,w:i<2?4.4:3.4,r:.0009,vx:-Math.sin(a)*sd*2.4+sd*.4,vy:Math.cos(a)*sd*2.4-2.4})}
  if(page&&sc>H*1.1){sim(dt,em,{oy:-sc,cut:0,dim:0});return}sim(dt,em,{cut:page?pg.firstElementChild.offsetHeight+70-sc:H-253,oy:page?-sc:0,dim:page?Math.max(.0,1-sc/H*.9):1});GL&&GL.bust(W,H,T,bs);return}
 if(intro){opening(dt);return}
 sim(dt,V==='feel'&&!page?feelInk(dt):V==='map'&&!page?mapInk(dt):null,{cut:page||intro?0:cut+22,dim:page?Math.max(.34,1-sc/H*1.2):1,oy:page?-sc*.92:0,hd:0,...(V==='feel'&&!page&&feelInk.o),...(V==='map'&&!page&&mapInk.o)});if(V==='map'&&!page)mapOver();
 const nw=performance.now();
 (page?pageLab:lab).forEach(l=>{const q=SRC[l.q];l.h=l.h||l.el.offsetHeight;let x=q.tx,y=q.ty;if(!page&&l.k<1){l.w-=dt;if(l.w<=0)l.k=Math.min(1,l.k+dt*1.9);const e=1-Math.pow(1-l.k,4);x=l.ox+(x-l.ox)*e;y=l.oy+(y-l.oy)*e;l.el.style.opacity=Math.min(1,l.k*2.2)*1}else if(!page)l.el.style.opacity='';const px=page?0:off*(.10+.07*(l.q%3));l.el.style.transform=`translate(${(x+px).toFixed(1)}px,${(y+(page?0:Math.sin(T*.7+l.q)*1.2)-l.h/2).toFixed(1)}px)${!page&&l.k<1?` scale(${.7+.3*(1-Math.pow(1-l.k,3))})`:''}`})}
/* ---------- the opening: eight inks set out, arrive at one word, then go on to become the eight principles ---------- */
let t0=0,ST=Stage(),AIM=INKLOGOS.findIndex(l=>l.n==='The aim'),bye=0;const aimW=()=>Math.min(W*.80,H*.42),aimY=()=>H*.40;
function opening(dt){ST.draw(W,H,dt,{cy:aimY(),w:aimW(),res:560});const t=ST.t;$('#sp').dataset.s=t<2.9?0:3;if(t>5.6)endOpening()}
function endOpening(){if(!intro)return;const seen=ST.t>1;intro=0;bye=seen?1:0;const sp=$('#sp'),h=start.h,w=aimW(),B={cx:W/2,cy:aimY()+w*.37,w},P=i=>INKLOGOS[AIM].P(B,i,.45);sp.classList.add('go');setTimeout(()=>sp.remove(),900);app.classList.remove('pgx','st');targets();for(let i=0;i<8;i++){const k=LORD[i],q=SRC[k];[q.x,q.y]=P(i);q.a=1;const l=lab[k];if(l){l.k=0;l.w=.3+i*.07;[l.ox,l.oy]=P(i)}}if(byI[h])open('ism',h);else if(byP[h])open('ppl',h)}
const start=()=>{start.h=location.hash.slice(1);const r=app.getBoundingClientRect();W=r.width;H=r.height;app.classList.add('pgx','st');go('field');t0=performance.now();const sp=$('#sp'),lt=(e,b,d)=>{e.innerHTML=[...e.textContent].map((c,i)=>`<i style="transition-delay:${(b+i*d).toFixed(3)}s">${c===' '?'&nbsp;':c}</i>`).join('')};sp.setAttribute('aria-label','Telos. Find what you live for.');lt($('.tg',sp),.1,.022);ST.set(AIM);sp.onclick=endOpening;if(RM||byI[start.h]||byP[start.h]){sp.dataset.s=3;intro=intro||1;endOpening()}requestAnimationFrame(frame)};
if(!GL){gl.style.background='radial-gradient(circle at 50% 35%,#3a2230,#060507 70%)'}
window.TELOS={go:v=>go(v),open,setInk,skip:endOpening,page:d=>V==='field'?pageField(d):V==='feel'?stepFeel(d):stepBet(d),off:()=>[off,lens,foc,ink],set:o=>{if('foc'in o)foc=o.foc;if('lens'in o)lens=o.lens;if('Tt'in o)Tt=Tr=firstOf(o.Tt);if('who'in o){who=byP[o.who].ix}if('bet'in o)bet=o.bet;if('mi'in o)mi=MO.findIndex(x=>x.id===o.mi);go(V)}};
start()}
