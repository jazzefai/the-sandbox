# Builds _bt.js (blocks.js with its state exposed) and _tb.html (a copy of the site that runs 60 random bursts
# of drags, double-taps, "Show me one way" and knock-downs, then reports anything stuck, overlapping, floating or hidden).
# Run from the site folder. Used by tests/blocks.sh; both files are deleted afterwards.
s=open('js/blocks.js').read()
t=s.replace("    /* ---------- layouts ---------- */","    window.__bk={st,rects,support,overlaps,size,held:()=>held,busy:()=>busy,club:()=>club};\n    /* ---------- layouts ---------- */")
assert t!=s; open('_bt.js','w').write(t)
import re
h=re.sub(r'js/blocks\.js\?v=\d+','_bt.js',open('index.html').read())
pre='<script>window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),16);window.__e=[];addEventListener("error",e=>__e.push(e.message));addEventListener("unhandledrejection",e=>__e.push("rej "+e.reason));location.hash="#/exchange/clubhouse";</script>'
post='''<script>(async()=>{
const W=ms=>new Promise(r=>setTimeout(r,ms));await W(1500);document.querySelector(".blockhouse").scrollIntoView({behavior:"instant"});
let seed=+(new URLSearchParams(location.search).get("seed")||1);const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const q=s=>document.querySelector(s),svg=q(".bh-svg"),B=window.__bk,out={bursts:0,held:0,busy:0,overlap:0,float:0,tippy:0,hidden:0,worst:1,bad:[]};
const ev=(g,t,x,y)=>{const m=svg.getScreenCTM();g.dispatchEvent(new PointerEvent(t,{clientX:m.a*x+m.e,clientY:m.d*y+m.f,bubbles:true,button:0,pointerId:1}))};
const drag=async(i,tx,ty)=>{const g=q('.bk[data-i="'+i+'"]'),x=B.st[i].x+10,y=B.st[i].y+10;ev(g,"pointerdown",x,y);for(let k=1;k<=4;k++){ev(svg,"pointermove",x+(tx-x)*k/4,y+(ty-y)*k/4);await W(R()*60)}ev(svg,"pointerup",tx,ty)};
// how much of a block's face is really on top, where it is drawn
const seen=i=>{const g=q('.bk[data-i="'+i+'"]'),face=g.querySelector(':scope > use[fill^="url(#bk-p"]'),path=g.querySelector("defs path"),m=face.getScreenCTM(),pm=path.transform.baseVal.consolidate().matrix,[w,h]=B.size(i);let n=0,on=0;
 for(let a=1;a<8;a++)for(let b=1;b<8;b++){const l=new DOMPoint(w*a/8,h*b/8),u=l.matrixTransform(pm.inverse());if(!path.isPointInFill(new DOMPoint(u.x,u.y)))continue;const p=l.matrixTransform(m),e=document.elementFromPoint(p.x,p.y);n++;if(e&&e.closest(".bk")===g)on++}return n?on/n:1};
for(let b=0;b<60;b++){
  const r=R();if(r<.12)q("[data-bh=sample]").click();else if(r<.2)q("[data-bh=knock]").click();
  if(r<.2)await W(R()*2500);
  for(let n=0;n<5;n++){const i=Math.floor(R()*13);await drag(i,200+R()*300,80+R()*280);if(R()<.3&&!B.club()){const g=q('.bk[data-i="'+i+'"]');for(let k=0;k<2;k++){ev(g,"pointerdown",B.st[i].x+5,B.st[i].y+5);ev(svg,"pointerup",0,0)}}await W(R()*400)}
  for(let k=0;k<400&&(B.busy()||k<10);k++)await W(50);
  out.bursts++;if(B.held()>=0)out.held++;if(B.busy())out.busy++;
  for(let i=0;i<13;i++){const s=B.support(i);if(s.fall)out.float++;if(s.tip)out.tippy++;const v=seen(i);out.worst=Math.min(out.worst,v);
   if(v<.75){out.hidden++;if(out.bad.length<5)out.bad.push([b,i,+v.toFixed(2),{...B.st[i]}])}
   for(let j=0;j<i;j++)if(B.rects(i).some(a=>B.rects(j).some(c=>B.overlaps(a,c))))out.overlap++}
}
out.e=__e;const p=document.createElement("pre");p.id="R";p.textContent=JSON.stringify(out);document.body.append(p)})()</script>'''
open('_tb.html','w').write(pre+h+post)
