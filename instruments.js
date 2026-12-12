// Kategori|SIMBOL harga spread(satuan harga)
const IDR_START=[1e6,5e6,1e7,5e7,1e8,5e8,1e9],INS={},LIST=[];let FAV=new Set(['EURUSD','BTCUSD']);
const HUGE={SHIB:1e6,PEPE:1e6,DOGE:1e3,ADA:1e3,XRP:1e3,TRX:1e3},VOL={Major:.8,Minor:1.2,Exotic:2,'Crypto Major':6,Altcoin:10,'Meme Coin':16,Metal:2.5};
`Major|EURUSD 1.085 .0006|GBPUSD 1.27 .0008|USDJPY 150.5 .08|USDCHF .88 .0007|USDCAD 1.36 .0008|AUDUSD .66 .0006|NZDUSD .61 .0006
Minor|EURGBP .855 .0005|EURJPY 163.2 .1|GBPJPY 191 .15|EURAUD 1.645 .001|GBPAUD 1.925 .0014|AUDJPY 99.3 .08|CADJPY 110.7 .09|CHFJPY 171 .12|EURCHF .955 .0008|AUDNZD 1.082 .0009
Exotic|USDIDR 16200 12|USDSGD 1.345 .0012|USDTRY 32.5 .05|USDZAR 18.6 .03|USDMXN 17.1 .02|USDTHB 36 .03|USDHKD 7.8 .0004
Crypto Major|BTCUSD 65000 40|ETHUSD 3400 3|BNBUSD 580 .6|SOLUSD 150 .3|XRPUSD .52 .002|LTCUSD 85 .15|BCHUSD 450 1
Altcoin|ADAUSD .45 .002|AVAXUSD 35 .1|DOTUSD 7 .02|LINKUSD 15 .04|TRXUSD .12 .0005|TONUSD 7 .02
Metal|XAUUSD 4000 .3
Meme Coin|DOGEUSD .16 .0008|SHIBUSD .000025 .0000004|PEPEUSD .000012 .0000003`.split('\n').forEach(l=>{const[c,...r]=l.split('|');r.forEach(x=>{const[s,p,sp]=x.split(' '),pr=+p,cr=/Crypto|Altcoin|Meme/.test(c),dg=pr<.001?8:pr<.1?6:pr<2?5:pr<20?4:pr<1000?3:2,b=s.slice(0,-3);
LIST.push(INS[s]={sym:s,cat:c,crypto:cr,base:b,quote:s.slice(-3),p0:pr,mid:pr,spr:+sp,vol:VOL[c],dg,pt:10**-dg,contract:cr?(HUGE[b]||1):c=='Metal'?100:1e5,drift:0,rt:0,sf:1})})});
