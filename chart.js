const CH={n:90,off:0,sym:'EURUSD',tf:'M15',cx:null,on:{ema8:0,ema21:1,ema50:1,ema100:0,ema200:0,bb:0,rsi:0,macd:0,vol:1,sr:1},lines:()=>[],
init(cv){this.cv=cv;const P={},cl=(v,a,b)=>Math.max(a,Math.min(b,v));
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);P[e.pointerId]=e;this.cx={x:e.offsetX,y:e.offsetY};this.draw()};
cv.onpointermove=e=>{const o=P[e.pointerId];if(!o)return;const ks=Object.keys(P),bw=(cv.clientWidth-58)/this.n;
if(ks.length>1){const o2=P[ks.find(k=>k!=e.pointerId)],d0=Math.hypot(o.clientX-o2.clientX,o.clientY-o2.clientY);P[e.pointerId]=e;const d1=Math.hypot(e.clientX-o2.clientX,e.clientY-o2.clientY);if(d1>10)this.n=cl(this.n*d0/d1,20,300)}
else{this.cx={x:e.offsetX,y:e.offsetY};const dx=e.clientX-o.clientX;if(Math.abs(dx)>=bw){this.off=Math.max(0,this.off+Math.round(dx/bw));P[e.pointerId]=e}}this.draw()};
cv.onpointerup=cv.onpointercancel=e=>delete P[e.pointerId];
cv.onwheel=e=>{e.preventDefault();this.n=cl(this.n*(e.deltaY>0?1.1:.9),20,300);this.draw()}},
draw(){const cv=this.cv,r=cv.getBoundingClientRect(),D=devicePixelRatio||1;if(!r.width)return;cv.width=r.width*D;cv.height=r.height*D;const x=cv.getContext('2d');x.scale(D,D);
const W=r.width,H=r.height,AX=58,on=this.on,A=MD.get(this.sym,this.tf),I=INS[this.sym];this.off=Math.min(this.off,Math.max(0,A.length-20));
const en=A.length-this.off,n=Math.min(this.n|0,en),st=en-n,V=A.slice(st,en),C=A.map(c=>c.c),sl=a=>a.slice(st,en),subs=(on.rsi?1:0)+(on.macd?1:0),sh=H*.17,mh=H-subs*sh,bw=(W-AX)/n,X=i=>(i+.5)*bw;
const em={};[8,21,50,100,200].forEach(p=>{if(on['ema'+p])em[p]=sl(IND.ema(C,p))});const bb=on.bb?IND.bb(C):null;
let hi=Math.max(...V.map(c=>c.h)),lo=Math.min(...V.map(c=>c.l));if(bb){hi=Math.max(hi,...sl(bb.u));lo=Math.min(lo,...sl(bb.l))}
const pd=(hi-lo)*.06||I.pt*10;hi+=pd;lo-=pd;const Y=p=>mh*.92*(hi-p)/(hi-lo)+mh*.02;
x.fillStyle='#0b0f17';x.fillRect(0,0,W,H);x.font='10px sans-serif';x.textBaseline='middle';x.strokeStyle='#1c2433';x.fillStyle='#8a94a6';
for(let g=0;g<=5;g++){const p=lo+(hi-lo)*g/5,y=Y(p);x.beginPath();x.moveTo(0,y);x.lineTo(W-AX,y);x.stroke();x.fillText(p.toFixed(I.dg),W-AX+4,y)}
if(on.vol){const m=Math.max(...V.map(c=>c.v))||1;x.fillStyle='#4a5a7a55';V.forEach((c,i)=>{const h=c.v/m*mh*.15;x.fillRect(X(i)-bw*.35,mh-h,bw*.7,h)})}
V.forEach((c,i)=>{x.strokeStyle=x.fillStyle=c.c>=c.o?'#26a69a':'#ef5350';x.beginPath();x.moveTo(X(i),Y(c.h));x.lineTo(X(i),Y(c.l));x.stroke();x.fillRect(X(i)-bw*.35,Y(Math.max(c.o,c.c)),bw*.7,Math.max(1,Math.abs(Y(c.o)-Y(c.c))))});
const ln=(a,col)=>{x.strokeStyle=col;x.beginPath();a.forEach((v,i)=>i?x.lineTo(X(i),Y(v)):x.moveTo(X(i),Y(v)));x.stroke()},EC={8:'#ffd54f',21:'#4fc3f7',50:'#ba68c8',100:'#ff8a65',200:'#e0e0e0'};
for(const p in em)ln(em[p],EC[p]);if(bb){ln(sl(bb.u),'#6b7bd6');ln(sl(bb.m),'#6b7bd688');ln(sl(bb.l),'#6b7bd6')}
const hl=(p,col,t,d)=>{if(p<lo||p>hi)return;const y=Y(p);x.strokeStyle=x.fillStyle=col;x.setLineDash(d||[]);x.beginPath();x.moveTo(0,y);x.lineTo(W-AX,y);x.stroke();x.setLineDash([]);x.fillText(t,4,y-6)};
if(on.sr){const w=A.slice(-120);hl(Math.max(...w.map(c=>c.h)),'#b0b0b0','Resistance',[4,4]);hl(Math.min(...w.map(c=>c.l)),'#b0b0b0','Support',[4,4])}
this.lines().forEach(l=>hl(l.p,l.c,l.t,[6,3]));const lp=I.mid;hl(lp,'#f5a623','',[2,2]);if(lp>=lo&&lp<=hi){x.fillStyle='#f5a623';x.fillRect(W-AX,Y(lp)-8,AX,16);x.fillStyle='#000';x.fillText(lp.toFixed(I.dg),W-AX+3,Y(lp))}
let y0=mh;const sub=f=>{x.strokeStyle='#2a3447';x.strokeRect(0,y0,W-AX,sh);f(y0);y0+=sh};
if(on.rsi)sub(y=>{const r=sl(IND.rsi(C)),Z=v=>y+sh-v/100*sh;x.setLineDash([3,3]);[30,70].forEach(v=>{x.beginPath();x.moveTo(0,Z(v));x.lineTo(W-AX,Z(v));x.stroke()});x.setLineDash([]);ln2(r,Z,'#ffb74d');x.fillStyle='#8a94a6';x.fillText('RSI '+r[r.length-1].toFixed(1),4,y+8)});
const ln2=(a,Z,c)=>{x.strokeStyle=c;x.beginPath();a.forEach((v,i)=>i?x.lineTo(X(i),Z(v)):x.moveTo(X(i),Z(v)));x.stroke()};
if(on.macd)sub(y=>{const m=IND.macd(C),h=sl(m.h),a=sl(m.m),b=sl(m.s),mx=Math.max(...[...h,...a,...b].map(Math.abs))||1,Z=v=>y+sh/2-v/mx*sh*.45;h.forEach((v,i)=>{x.fillStyle=v>=0?'#26a69a99':'#ef535099';x.fillRect(X(i)-bw*.35,Math.min(Z(0),Z(v)),bw*.7,Math.abs(Z(v)-Z(0)))});ln2(a,Z,'#4fc3f7');ln2(b,Z,'#ffb74d');x.fillStyle='#8a94a6';x.fillText('MACD',4,y+8)});
if(this.cx&&this.cx.x<W-AX){const{x:cx,y:cy}=this.cx,i=Math.min(n-1,Math.max(0,Math.floor(cx/bw))),c=V[i];x.strokeStyle='#8a94a6';x.setLineDash([3,3]);x.beginPath();x.moveTo(X(i),0);x.lineTo(X(i),H);x.moveTo(0,cy);x.lineTo(W-AX,cy);x.stroke();x.setLineDash([]);
if(cy<mh){const p=hi-(cy-mh*.02)/(mh*.92)*(hi-lo);x.fillStyle='#2a3447';x.fillRect(W-AX,cy-8,AX,16);x.fillStyle='#fff';x.fillText(p.toFixed(I.dg),W-AX+3,cy)}
x.fillStyle='#cfd6e4';x.fillText(`${new Date(c.t*1000).toLocaleString('id-ID',{dateStyle:'short',timeStyle:'short'})} O${c.o.toFixed(I.dg)} H${c.h.toFixed(I.dg)} L${c.l.toFixed(I.dg)} C${c.c.toFixed(I.dg)}`,4,10)}}};
