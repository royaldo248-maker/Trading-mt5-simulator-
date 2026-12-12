const TE={ev:[],
init(s){this.S=s||{bal:1e7,start:1e7,lev:100,pos:[],pen:[],hist:[],cash:[],j:[],id:1,tpAll:0,slAll:0,so:50}},
idr(){return INS.USDIDR.mid},
usd(c){if(c=='USD')return 1;if(INS[c+'USD'])return INS[c+'USD'].mid;if(INS['USD'+c])return 1/INS['USD'+c].mid;return 1},
cur(p){const q=MD.q(p.sym);return p.dir>0?q.bid:q.ask},
pnl(p){const i=INS[p.sym];return p.dir*(this.cur(p)-p.open)*p.lots*i.contract*this.usd(i.quote)*this.idr()},
mg(p){const i=INS[p.sym];return p.lots*i.contract*this.usd(i.base)*this.idr()/this.S.lev},
comm(s,l,pr){const i=INS[s];return i.crypto?l*i.contract*pr*this.usd(i.quote)*this.idr()*6e-4:l*60000},
acc(){let f=0,m=0;this.S.pos.forEach(p=>{f+=this.pnl(p)+p.swap;m+=this.mg(p)});const e=this.S.bal+f;return{bal:this.S.bal,fl:f,eq:e,mg:m,fr:e-m,lv:m?e/m*100:Infinity}},
chk(d,pr,sl,tp){sl=+sl;tp=+tp;if(sl&&d*(pr-sl)<=0)return'SL tidak valid';if(tp&&d*(tp-pr)<=0)return'TP tidak valid';return null},
open(sym,dir,lots,sl,tp,tr){const i=INS[sym];lots=+lots;if(!(lots>=.01))return'Lot minimal 0.01';if(!MD.open(i))return'Pasar tutup';
const q=MD.q(sym),pr=dir>0?q.ask:q.bid,e=this.chk(dir,pr,sl,tp);if(e)return e;
const p={id:this.S.id++,sym,dir,lots,open:pr,sl:+sl||0,tp:+tp||0,trail:+tr||0,swap:0,t:Date.now(),comm:this.comm(sym,lots,pr)};
if(this.mg(p)+p.comm>this.acc().fr){this.S.id--;return'Free margin tidak cukup'}this.S.bal-=p.comm;this.S.pos.push(p);return null},
pend(sym,type,lots,price,sl,tp,tr){const q=MD.q(sym),d=type[0]=='B'?1:-1,lim=type[1]=='L';price=+price;lots=+lots;if(!(lots>=.01)||!price)return'Input tidak valid';
const ok=d>0?(lim?price<q.ask:price>q.ask):(lim?price>q.bid:price<q.bid);if(!ok)return'Harga pending tidak valid';const e=this.chk(d,price,sl,tp);if(e)return e;
this.S.pen.push({id:this.S.id++,sym,type,dir:d,lots,price,sl:+sl||0,tp:+tp||0,trail:+tr||0});return null},
close(id,lots,why){const S=this.S,k=S.pos.findIndex(p=>p.id==id);if(k<0)return;const p=S.pos[k];lots=Math.min(+lots||p.lots,p.lots);const f=lots/p.lots,pf=this.pnl(p)*f,sw=p.swap*f,net=pf+sw-p.comm*f;
S.bal+=pf+sw;S.hist.push({id:p.id,sym:p.sym,dir:p.dir,lots,open:p.open,close:this.cur(p),profit:net,t0:p.t,t:Date.now(),why:why||'Manual'});
this.ev.push(`#${p.id} ${p.sym} ditutup (${why||'Manual'}) ${Math.round(net)}`);
if(f>=.9999)S.pos.splice(k,1);else{p.lots=+(p.lots-lots).toFixed(2);p.swap-=sw;p.comm-=p.comm*f}},
closeAll(why){[...this.S.pos].forEach(p=>this.close(p.id,0,why))},
mod(id,sl,tp,tr){const p=this.S.pos.find(x=>x.id==id);if(!p)return'Tidak ada';sl=+sl||0;tp=+tp||0;const c=this.cur(p);
if(sl&&p.dir*(c-sl)<=0)return'SL tidak valid';if(tp&&p.dir*(tp-c)<=0)return'TP tidak valid';p.sl=sl;p.tp=tp;if(tr!=null)p.trail=+tr||0;return null},
be(id){let n=0;this.S.pos.forEach(p=>{if((!id||p.id==id)&&this.pnl(p)>0){p.sl=p.open;n++}});return n},
tick(dt){const S=this.S;for(const p of[...S.pos]){const i=INS[p.sym],c=this.cur(p);
p.swap+=(i.crypto?-3e-4*p.lots*i.contract*p.open*this.usd(i.quote)*this.idr():-15000*p.lots)*dt/864e5;
if(p.trail&&p.dir*(c-p.open)>p.trail){const ns=c-p.dir*p.trail;if(!p.sl||p.dir*(ns-p.sl)>0)p.sl=ns}
if(p.sl&&p.dir*(c-p.sl)<=0)this.close(p.id,0,'SL');else if(p.tp&&p.dir*(c-p.tp)>=0)this.close(p.id,0,'TP')}
for(const o of[...S.pen]){const q=MD.q(o.sym),lim=o.type[1]=='L',pr=o.dir>0?q.ask:q.bid,hit=o.dir>0?(lim?pr<=o.price:pr>=o.price):(lim?pr>=o.price:pr<=o.price);
if(hit){S.pen=S.pen.filter(x=>x!=o);const e=this.open(o.sym,o.dir,o.lots,o.sl,o.tp,o.trail);this.ev.push(e?'Pending gagal: '+e:'Pending '+o.sym+' aktif')}}
const a=this.acc();if(S.pos.length&&S.tpAll&&a.fl>=S.tpAll){this.closeAll('TP ALL');S.tpAll=0}else if(S.pos.length&&S.slAll&&a.fl<=-S.slAll){this.closeAll('SL ALL');S.slAll=0}
while(S.pos.length&&this.acc().lv<S.so){const w=S.pos.reduce((a,b)=>this.pnl(a)<this.pnl(b)?a:b);this.close(w.id,0,'Stop Out')}}};
