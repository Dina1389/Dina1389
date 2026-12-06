// Deterministic animation engine: setTime(t) puts every element in its state at second t.
// Times are written as cue anchors "seg.cueIndex+offset" (e.g. "intro.2+0.5"), resolved from timeline.js,
// so re-syncing to a real voice-over moves every animation automatically.
//
// Element attributes (inside <section class="scene" data-seg="ID" data-topic="English chip text">):
//   data-in="seg.i+o"   appear at this time        data-out="seg.i+o"  disappear at this time
//   data-fx="up|down|left|right|fade|scale|pop"     (default up)
//   data-type="seg.i+o" data-td="2"   typewriter of the element's text over td seconds
//   data-grow="seg.i+o" data-gd="4"   progress bar (.bar2>div) fills over gd seconds
//   data-gt="seg.i+o" data-h="200" data-base="250"   SVG <rect> bar grows to height h
//   data-spin="seg.i+o"               icon rotates continuously from that time
//   data-strike="seg.i+o"             strike-through appears
//   data-on="seg.i+o" [data-until="seg.i+o"]   adds class "on" in that window (nav items, chips)
//   data-blink                        caret blink
// Page-level config (define before engine.js): KW = [[from,to,text],...]  CUR = [[time, '#selector'|[x,y], click?],...]
(function(){
const Q=new URLSearchParams(location.search), SUBS=Q.get('subs')==='1';
document.querySelectorAll('i[data-i]').forEach(el=>{const s=(typeof ICONS!=="undefined"?ICONS:{})[el.dataset.i];if(!s)console.error('missing icon',el.dataset.i);el.innerHTML=s||''});
const SEG={};SEGMENTS.forEach(s=>SEG[s.id]=s);
function T(spec){if(typeof spec==='number')return spec;const m=spec.match(/^(\w+)\.(\d+)([+-][\d.]+)?$/);if(!m)throw new Error('bad time '+spec);
  const s=SEG[m[1]];if(!s||!s.cueT[+m[2]])throw new Error('unknown cue '+spec);return s.cueT[+m[2]][0]+(m[3]?parseFloat(m[3]):0)}
window.T=T;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),eo=t=>1-Math.pow(1-t,3),lerp=(a,b,p)=>a+(b-a)*p;
const back=t=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const pr=(t,a,d)=>clamp((t-a)/d);
const all=(el,sel)=>[...el.querySelectorAll(sel)];
const scenes=all(document,'.scene').map(el=>({el,s:SEG[el.dataset.seg],topic:el.dataset.topic||'',
  items:all(el,'[data-in],[data-out]').map(e=>({e,a:e.dataset.in?T(e.dataset.in):-1e9,o:e.dataset.out?T(e.dataset.out):null,fx:e.dataset.fx||'up'})),
  types:all(el,'[data-type]').map(e=>({e,a:T(e.dataset.type),d:+(e.dataset.td||1.5),txt:e.textContent})),
  grows:all(el,'[data-grow]').map(e=>({e,a:T(e.dataset.grow),d:+(e.dataset.gd||3)})),
  bars:all(el,'[data-gt]').map(e=>({e,a:T(e.dataset.gt),h:+e.dataset.h,base:+e.dataset.base})),
  spins:all(el,'[data-spin]').map(e=>({e,a:T(e.dataset.spin)})),
  strikes:all(el,'[data-strike]').map(e=>({e,a:T(e.dataset.strike)})),
  ons:all(el,'[data-on]').map(e=>({e,a:T(e.dataset.on),b:e.dataset.until?T(e.dataset.until):Infinity}))}));
scenes.forEach(sc=>{if(!sc.s)throw new Error('scene with unknown data-seg '+sc.el.dataset.seg)});
function fx(n,p){const q=eo(p);switch(n){
 case 'fade':return[p,''];case 'scale':return[q,`scale(${lerp(.86,1,q)})`];
 case 'pop':return[clamp(p*1.6),`scale(${lerp(.4,1,back(p))})`];
 case 'right':return[q,`translateX(${lerp(90,0,q)}px)`];case 'left':return[q,`translateX(${lerp(-90,0,q)}px)`];
 case 'down':return[q,`translateY(${lerp(-50,0,q)}px)`];default:return[q,`translateY(${lerp(60,0,q)}px)`];}}
const KWt=(window.KW||[]).map(([a,b,t])=>[T(a),T(b),t]);
const CURt=(window.CUR||[]).map(([t,tg,c])=>({t:T(t),tg,c:!!c}));
const clicks=CURt.filter(k=>k.c).map(k=>k.t);
const $=id=>document.getElementById(id);
function pos(tg){if(Array.isArray(tg))return tg;const e=document.querySelector(tg);if(!e)return[540,960];const r=e.getBoundingClientRect();return[r.left+r.width*.55,r.top+r.height*.55]}
function cursorAt(t){let i=CURt.findIndex(k=>k.t>t);if(i===-1)i=CURt.length;const A=CURt[i-1],B=CURt[i];if(!A)return null;
  if(!B||B.t-A.t>6){if(t-A.t<0.6&&!Array.isArray(A.tg)){const[x,y]=pos(A.tg);return{x,y,o:1-pr(t,A.t+0.3,0.3)}}return null}
  const[a1,a2]=pos(A.tg),[b1,b2]=pos(B.tg),p=eo(pr(t,A.t,B.t-A.t));
  return{x:lerp(a1,b1,p),y:lerp(a2,b2,p),o:Math.min(Array.isArray(A.tg)?pr(t,A.t,0.3):1,Array.isArray(B.tg)?1-pr(t,B.t-0.3,0.3):1)}}
const outro=SEGMENTS[SEGMENTS.length-1];
function setTime(t){
  $('progress').style.width=(clamp(t/DURATION)*1080)+'px';
  const cur=SEGMENTS.find(s=>t>=s.start&&t<s.end)||outro;
  for(const sc of scenes){
    const s=sc.s,vis=t>=s.start-0.01&&t<s.end+0.45;
    sc.el.style.display=vis?'block':'none';if(!vis)continue;
    if(s===cur)$('topicTxt').textContent=sc.topic;
    const pin=eo(pr(t,s.start,.45)),pout=pr(t,s.end-0.05,.45);
    sc.el.style.opacity=Math.min(pin,1-pout);
    sc.el.style.transform=`translateY(${lerp(30,0,pin)+lerp(0,-40,eo(pout))}px)`;
    for(const it of sc.items){let p=pr(t,it.a,.6);if(it.o!=null)p=Math.min(p,1-pr(t,it.o,.4));const[o,tr]=fx(it.fx,p);it.e.style.opacity=o;it.e.style.transform=tr;it.e.style.visibility=o<=0.001?'hidden':'visible'}
    for(const ty of sc.types)ty.e.textContent=ty.txt.slice(0,Math.floor(ty.txt.length*pr(t,ty.a,ty.d)));
    for(const g of sc.grows)g.e.style.width=(eo(pr(t,g.a,g.d))*100)+'%';
    for(const b of sc.bars){const h=b.h*eo(pr(t,b.a,.9));b.e.setAttribute('height',h);b.e.setAttribute('y',b.base-h)}
    for(const sp of sc.spins)sp.e.style.transform=`rotate(${Math.max(0,t-sp.a)*200}deg)`;
    for(const st of sc.strikes){const p=pr(t,st.a,.5);st.e.style.textDecorationColor=`rgba(217,119,87,${p})`}
    for(const o of sc.ons)o.e.classList.toggle('on',t>=o.a&&t<o.b);
  }
  const endP=pr(t,outro.start+0.2,.5);$('logo').style.opacity=1-endP;$('topic').style.opacity=cur===outro?1-endP:1;
  document.querySelectorAll('[data-blink]').forEach(c=>c.style.opacity=Math.floor(t*2)%2?0:1);
  if(window.onFrame)window.onFrame(t);
  const c=cursorAt(t),cu=$('cur'),rip=$('rip');
  if(c){cu.style.opacity=c.o;cu.style.transform=`translate(${c.x-8}px,${c.y-6}px)`}else cu.style.opacity=0;
  const lc=clicks.filter(x=>x<=t).pop(),rp=lc!=null?pr(t,lc,.5):1;
  if(c&&rp<1){rip.style.opacity=1-rp;rip.style.left=c.x+'px';rip.style.top=c.y+'px';rip.style.transform=`scale(${lerp(.3,1.3,rp)})`}else rip.style.opacity=0;
  document.querySelectorAll('.pressed').forEach(e=>e.classList.remove('pressed'));
  CURt.forEach(k=>{if(k.c&&t>=k.t&&t<k.t+0.18&&!Array.isArray(k.tg)){const e=document.querySelector(k.tg);e&&e.classList.add('pressed')}});
  const kw=$('kwPill');let k=null;for(const w of KWt){if(t>=w[0]&&t<w[1]+0.35){k=w;break}}
  if(k){kw.textContent=k[2];const p=Math.min(pr(t,k[0],.4),1-pr(t,k[1],.35));const[o,tr]=fx('pop',p);kw.parentElement.style.opacity=o;kw.style.transform=tr;kw.style.direction=/[؀-ۿ]/.test(k[2])?'rtl':'ltr'}
  else kw.parentElement.style.opacity=0;
  const sd=$('subs');if(sd){let cue=null;if(SUBS)for(const c of SUBCUES){if(t>=c.a&&t<c.b+0.2)cue=c.text}sd.style.opacity=cue?1:0;if(cue)sd.firstElementChild.textContent=cue}
}
window.setTime=setTime;window.CLICKS=clicks;window.SEGSTARTS=SEGMENTS.map(s=>s.start);window.DURATION=DURATION;
setTime(Q.has('t')?+Q.get('t'):0);
})();
