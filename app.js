const $=id=>document.getElementById(id),fmt=n=>(n<0?'-':'')+'Rp'+Math.abs(Math.round(n)).toLocaleString('id-ID'),cls=n=>n>=0?'up':'dn',fp=(s,p)=>p.toFixed(INS[s].dg),LBL={BL:'Buy Limit',SL:'Sell Limit',BS:'Buy Stop',SS:'Sell Stop'},esc=s=>String(s).replace(/</g,'&lt;'),lot=()=>document.querySelector('.lot').value;
let tab='mkt',cat='Semua',sym='EURUSD';TE.init(PF.load());
function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.opacity=0,2800)}
function go(t){tab=t;document.querySelectorAll('section').forEach(s=>s.hidden=s.id!=t);document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));render(true)}
function pick(s){sym=s;$('tsym').value=s;CH.off=0;go('chart')}
function rTop(){const a=TE.acc();$('top').innerHTML=`<div>Equity<b>${fmt(a.eq)}</b></div><div>Floating<b class=${cls(a.fl)}>${fmt(a.fl)}</b></div><div>Margin<b>${fmt(a.mg)}</b></div><div>Level<b class=${a.lv<100?'dn':''}>${a.lv<100?'⚠ MARGIN CALL ':''}${a.lv==Infinity?'—':a.lv.toFixed(0)+'%'}</b></div>`}
function rMkt(f){const s=$('q').value.toUpperCase(),k=cat+s;if(f||k!=rMkt.k){rMkt.k=k;$('list').innerHTML=LIST.filter(i=>(cat=='Semua'||(cat=='Favorit'?FAV.has(i.sym):i.cat==cat))&&i.sym.includes(s)).map(i=>`<div class=row2 data-s=${i.sym}><span class=star data-f=1>${FAV.has(i.sym)?'★':'☆'}</span><div><b>${i.sym}</b><br><small id=s_${i.sym}></small></div><span id=b_${i.sym}></span><span id=a_${i.sym}></span><span id=c_${i.sym}></span></div>`).join('')}
LIST.forEach(i=>{const e=$('b_'+i.sym);if(!e)return;const q=MD.q(i.sym),c=i.mid-i.p0,k=MD.open(i)?cls(c):'cl';e.textContent=fp(i.sym,q.bid);$('a_'+i.sym).textContent=fp(i.sym,q.ask);$('s_'+i.sym).textContent=MD.open(i)?'spr '+Math.round(i.spr*i.sf/i.pt):'TUTUP';
const ch=$('c_'+i.sym);ch.innerHTML=`${c>=0?'+':''}${fp(i.sym,c)}<br>${(c/i.p0*100).toFixed(2)}%`;ch.className=k;e.className=$('a_'+i.sym).className=k})}
function rChart(){const q=MD.q(sym);$('ctitle').textContent=sym+(MD.open(INS[sym])?'':' (TUTUP)');$('qs').textContent='SELL '+fp(sym,q.bid);$('qb').textContent='BUY '+fp(sym,q.ask);CH.sym=sym;CH.tf=$('tf').value;CH.draw()}
function rTrade(){const i=INS[sym],q=MD.q(sym),l=+lot()||0,u=TE.usd(i.quote)*TE.idr();$('ts').textContent='SELL '+fp(sym,q.bid);$('tb').textContent='BUY '+fp(sym,q.ask);
$('info').innerHTML=`${sym} · ${i.cat}${MD.open(i)?'':' · <b class=dn>TUTUP</b>'}<br>Contract ${i.contract.toLocaleString('id-ID')} · Spread ${Math.round(i.spr*i.sf/i.pt)} pt<br>1 pip/lot ≈ ${fmt(i.pt*10*i.contract*u)}<br>Margin ${fmt(l*i.contract*TE.usd(i.base)*TE.idr()/TE.S.lev)} · Komisi ${fmt(TE.comm(sym,l,q.mid))}`;
$('rout').textContent='Lot disarankan: '+(Math.floor(+$('rk').value/100*TE.acc().eq/((+$('rs').value*i.pt*i.contract*u)||1)*100)/100)}
function rPos(f){const S=TE.S,a=TE.acc(),k=S.pos.map(p=>[p.id,p.lots,p.sl,p.tp,p.trail].join()).join('|')+'#'+S.pen.map(p=>p.id)+'#'+S.hist.length+'#'+S.tpAll+'/'+S.slAll;
if(f||k!=rPos.k){rPos.k=k;$('pos').innerHTML=`<div class=grp id=ga><button data-a=ca>CLOSE ALL</button><button data-a=tpa>TP ALL</button><button data-a=sla>SL ALL</button><button data-a=bea>BE ALL</button><button data-a=dp>DELETE ALL PENDING</button></div><div class=card>Floating total: <b id=gpl></b><br><small>TP ALL: ${S.tpAll?fmt(S.tpAll):'-'} · SL ALL: ${S.slAll?'-'+fmt(S.slAll):'-'}</small></div><h4>Posisi (${S.pos.length})</h4>`
+S.pos.map(p=>`<div class=card><b>#${p.id} ${p.dir>0?'BUY':'SELL'} ${p.sym} ${p.lots}</b> <b id=pl_${p.id}></b><br><small>Open ${fp(p.sym,p.open)} · Now <span id=cu_${p.id}></span> · SL ${p.sl?fp(p.sym,p.sl):'-'} · TP ${p.tp?fp(p.sym,p.tp):'-'}${p.trail?' · TS':''}</small><div class=grp><button data-a=c data-id=${p.id}>Close</button><button data-a=pc data-id=${p.id}>Partial</button><button data-a=m data-id=${p.id}>SL/TP/TS</button><button data-a=be data-id=${p.id}>BE</button></div></div>`).join('')
+`<h4>Pending (${S.pen.length})</h4>`+S.pen.map(o=>`<div class=card>#${o.id} ${LBL[o.type]} ${o.sym} ${o.lots} @ ${fp(o.sym,o.price)} <button data-a=dp1 data-id=${o.id}>Hapus</button></div>`).join('')
+`<h4>Riwayat</h4>`+S.hist.slice(-30).reverse().map(h=>`<div class=card><small>#${h.id} ${h.dir>0?'BUY':'SELL'} ${h.sym} ${h.lots} ${fp(h.sym,h.open)}→${fp(h.sym,h.close)} (${h.why})</small> <b class=${cls(h.profit)}>${fmt(h.profit)}</b></div>`).join('')}
$('gpl').textContent=fmt(a.fl);$('gpl').className=cls(a.fl);S.pos.forEach(p=>{const v=TE.pnl(p)+p.swap;$('pl_'+p.id).textContent=fmt(v);$('pl_'+p.id).className=cls(v);$('cu_'+p.id).textContent=fp(p.sym,TE.cur(p))})}
function rAcc(){const S=TE.S,t=PF.stats(),L=PF.level(),a=TE.acc();$('acc').innerHTML=`<div class=card><b>Akun Demo (IDR)</b> · Level trader ${L.lv}<br>Balance ${fmt(a.bal)}<br>Equity ${fmt(a.eq)}<br>Margin ${fmt(a.mg)} · Free ${fmt(a.fr)}</div>
<div class=grp><button data-a=dep>Deposit</button><button data-a=wd>Withdraw</button><button data-a=csv>Export CSV</button><button data-a=jn>+ Jurnal</button><button data-a=rh>Jam pasar: ${MD.real?'Nyata':'24/7'}</button></div>
<div class=card>Reset akun (saldo awal):<div class=row><select id=sb>${IDR_START.map(v=>`<option value=${v}${v==S.start?' selected':''}>${fmt(v)}</option>`).join('')}</select><button data-a=rst>Reset</button></div></div>
<div class=card>Trade ${t.n} · Win rate ${t.wr.toFixed(1)}%<br>Total profit <span class=up>${fmt(t.tp)}</span> · Total loss <span class=dn>${fmt(t.tl)}</span><br>Net ${fmt(t.net)}<br>Harian ${fmt(PF.period(864e5))}<br>Mingguan ${fmt(PF.period(6048e5))}<br>Bulanan ${fmt(PF.period(2592e6))}</div>
<div class=card>Achievement: ${L.ach.join(', ')||'-'}</div><div class=card><b>Jurnal</b>${S.j.slice(-8).reverse().map(j=>`<br><small>${new Date(j.t).toLocaleDateString('id-ID')} ${esc(j.x)}</small>`).join('')}</div>
<div class=card><small>Semua harga adalah SIMULASI internal, bukan harga real-time. Uang virtual. Forex tutup Sabtu-Minggu bila "Jam pasar: Nyata".</small></div>`}
function render(f){rTop();({mkt:rMkt,chart:rChart,trade:rTrade,pos:rPos})[tab]?.(f);if(tab=='acc'&&f)rAcc()}
function order(d){const v=i=>$(i).value,t=v('otype'),tr=v('tr')*INS[sym].pt,e=t=='M'?TE.open(sym,d,lot(),v('sl'),v('tp'),tr):TE.pend(sym,t,lot(),v('pp'),v('sl'),v('tp'),tr);toast(e||(t=='M'?'Order dieksekusi':'Pending dipasang'));PF.save()}
const quick=d=>{toast(TE.open(sym,d,lot(),0,0,0)||'Order dieksekusi');PF.save()};
$('ts').onclick=()=>order(-1);$('tb').onclick=()=>order(1);$('qs').onclick=()=>quick(-1);$('qb').onclick=()=>quick(1);
document.querySelectorAll('.lot').forEach(e=>e.oninput=()=>document.querySelectorAll('.lot').forEach(x=>x.value=e.value));
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.t));
$('tsym').innerHTML=LIST.map(i=>`<option>${i.sym}</option>`).join('');$('tsym').onchange=()=>{sym=$('tsym').value};
$('tf').innerHTML=Object.keys(TF).map(k=>`<option${k=='M15'?' selected':''}>${k}</option>`).join('');$('tf').onchange=()=>rChart();
$('lev').value=TE.S.lev;$('lev').onchange=()=>{TE.S.lev=Math.min(2000,Math.max(10,+$('lev').value||100));$('lev').value=TE.S.lev;PF.save()};
$('cats').innerHTML=['Semua','Favorit','Major','Minor','Exotic','Metal','Crypto Major','Altcoin','Meme Coin'].map(c=>`<button>${c}</button>`).join('');
$('cats').onclick=e=>{if(e.target.tagName=='BUTTON'){cat=e.target.textContent;rMkt(true)}};$('q').oninput=()=>rMkt();
$('list').onclick=e=>{const r=e.target.closest('[data-s]');if(!r)return;if(e.target.dataset.f){FAV.has(r.dataset.s)?FAV.delete(r.dataset.s):FAV.add(r.dataset.s);PF.save();rMkt(true)}else pick(r.dataset.s)};
$('chips').innerHTML=Object.keys(CH.on).map(k=>`<button class="chip${CH.on[k]?' on':''}" data-k=${k}>${k.toUpperCase()}</button>`).join('');
$('chips').onclick=e=>{const k=e.target.dataset.k;if(!k)return;CH.on[k]^=1;e.target.classList.toggle('on');CH.draw()};
$('zi').onclick=()=>{CH.n=Math.max(20,CH.n*.8);CH.draw()};$('zo').onclick=()=>{CH.n=Math.min(300,CH.n*1.25);CH.draw()};$('xh').onclick=()=>{CH.cx=null;CH.draw()};
CH.init($('cv'));CH.lines=()=>[...TE.S.pos.filter(p=>p.sym==sym).flatMap(p=>[{p:p.open,c:'#4aa3ff',t:`#${p.id} ${p.dir>0?'BUY':'SELL'} ${p.lots}`},...(p.sl?[{p:p.sl,c:'#ef5350',t:'SL'}]:[]),...(p.tp?[{p:p.tp,c:'#26a69a',t:'TP'}]:[])]),...TE.S.pen.filter(o=>o.sym==sym).map(o=>({p:o.price,c:'#ffd54f',t:LBL[o.type]}))];
$('pos').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,id=+b.dataset.id,S=TE.S,p=S.pos.find(x=>x.id==id);
if(a=='ca')TE.closeAll('Close All');
else if(a=='tpa'){const v=prompt('TP ALL: target total floating profit (Rp). 0 = nonaktif',S.tpAll);if(v!==null)S.tpAll=Math.max(0,+v||0)}
else if(a=='sla'){const v=prompt('SL ALL: batas total floating loss (Rp, angka positif). 0 = nonaktif',S.slAll);if(v!==null)S.slAll=Math.max(0,+v||0)}
else if(a=='bea')toast(TE.be()+' posisi di-set Break Even');
else if(a=='dp')S.pen=[];else if(a=='dp1')S.pen=S.pen.filter(o=>o.id!=id);else if(a=='c')TE.close(id);
else if(a=='pc'){const v=prompt('Lot yang ditutup (maks '+p.lots+')',(p.lots/2).toFixed(2));if(v)TE.close(id,+v,'Partial')}
else if(a=='m'){const sl=prompt('Stop Loss (0=hapus)',p.sl);if(sl!==null){const tp=prompt('Take Profit (0=hapus)',p.tp);if(tp!==null){const tr=prompt('Trailing Stop dalam point (0=off)',Math.round(p.trail/INS[p.sym].pt));if(tr!==null){const er=TE.mod(id,sl,tp,tr*INS[p.sym].pt);if(er)toast(er)}}}}
else if(a=='be')toast(TE.be(id)?'Break Even diset':'Posisi belum profit');
rPos(true);PF.save()};
$('acc').onclick=e=>{const a=e.target.dataset.a;if(!a)return;
if(a=='dep')PF.dep(prompt('Jumlah deposit (Rp)','1000000'));
else if(a=='wd'){const m=PF.wd(prompt('Jumlah withdraw (Rp)','1000000'));if(m)toast(m)}
else if(a=='rst'){if(confirm('Reset akun? Semua posisi & riwayat dihapus.')){PF.reset(+$('sb').value);$('lev').value=TE.S.lev}}
else if(a=='csv')PF.csv();else if(a=='jn'){const x=prompt('Catatan jurnal');if(x)TE.S.j.push({t:Date.now(),x})}else if(a=='rh')MD.real=!MD.real;
rAcc();PF.save()};
let last=Date.now();setInterval(()=>{const n=Date.now();MD.step();TE.tick(n-last);last=n;TE.ev.splice(0).forEach(toast);if(!document.hidden)render()},1000);setInterval(()=>PF.save(),5000);
go('mkt');
