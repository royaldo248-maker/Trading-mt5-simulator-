const IND={
ema(a,p){const k=2/(p+1);let e=a[0];return a.map((x,i)=>(e=i?x*k+e*(1-k):x))},
rsi(c,p=14){const r=[];let g=0,l=0;for(let i=0;i<c.length;i++){if(!i){r.push(50);continue}const d=c[i]-c[i-1],u=Math.max(d,0),w=Math.max(-d,0);if(i<=p){g+=u/p;l+=w/p}else{g=(g*(p-1)+u)/p;l=(l*(p-1)+w)/p}r.push(i<p?50:100-100/(1+g/(l||1e-12)))}return r},
macd(c){const f=IND.ema(c,12),s=IND.ema(c,26),m=f.map((x,i)=>x-s[i]),g=IND.ema(m,9);return{m,s:g,h:m.map((x,i)=>x-g[i])}},
bb(c,p=20,k=2){const m=[],u=[],l=[];c.forEach((_,i)=>{const w=c.slice(Math.max(0,i-p+1),i+1),a=w.reduce((x,y)=>x+y)/w.length,sd=Math.sqrt(w.reduce((x,y)=>x+(y-a)**2,0)/w.length);m.push(a);u.push(a+k*sd);l.push(a-k*sd)});return{m,u,l}}};
