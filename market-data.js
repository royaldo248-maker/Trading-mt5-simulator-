// Simulator harga internal (BUKAN harga real-time)
const TF={M1:60,M5:300,M15:900,M30:1800,H1:3600,H4:14400,D1:86400,W1:604800,MN:2592000};
const MD={ser:{},real:true,
open(i){if(!MD.real||i.crypto)return true;const d=new Date(),w=d.getUTCDay(),h=d.getUTCHours();return!(w==6||(w==5&&h>=22)||(w==0&&h<22))},
g(){return(Math.random()+Math.random()+Math.random()-1.5)*2},
q(s){const i=INS[s],h=i.spr*i.sf/2;return{bid:i.mid-h,ask:i.mid+h,mid:i.mid}},
mid(s){return INS[s].mid},
step(){const n=Date.now();for(const i of LIST){if(!MD.open(i))continue;if(--i.rt<=0){i.rt=60+Math.random()*240|0;i.drift=[-.3,0,.3,0][Math.random()*4|0]}
const z=MD.g(),r=i.vol*1e-4*(z+i.drift);i.mid*=1+r;i.sf=1+Math.min(1.5,Math.abs(z)*.4);
const S=MD.ser[i.sym];if(S)for(const k in S){const a=S[k],b=Math.floor(n/1000/TF[k])*TF[k];let c=a[a.length-1];if(c.t<b){c={t:b,o:c.c,h:c.c,l:c.c,c:c.c,v:0};a.push(c);if(a.length>1000)a.shift()}c.c=i.mid;c.h=Math.max(c.h,i.mid);c.l=Math.min(c.l,i.mid);c.v+=1+Math.random()*3|0}}},
get(s,k){const S=MD.ser[s]=MD.ser[s]||{};if(S[k])return S[k];const i=INS[s],tf=TF[k],sd=i.vol*1e-4*Math.sqrt(Math.min(tf,3600))*.6,a=[],t=Math.floor(Date.now()/1000/tf)*tf;let p=i.mid;
for(let j=0;j<400;j++){const r=sd*MD.g(),o=p/(1+r);a.unshift({t:t-j*tf,o,h:Math.max(o,p)*(1+Math.abs(sd*MD.g())*.5),l:Math.min(o,p)*(1-Math.abs(sd*MD.g())*.5),c:p,v:50+Math.random()*100|0});p=o}return S[k]=a}};
