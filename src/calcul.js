
const PL=@@VILLES@@;
const DEF={place:'liege',price:200000,works:100000,vat:6,wm:8,mode:'frais',rate:4.5,years:25,gtype:'mandat',gamt:60000,marg:50,add:8,cc:2990,cp:1750,ins:900,vac:5,mnt:5,nf:4600,cf:3500,hz:6,rec:75,pr:false,cmp:['liege','namur','mons','charleroi','alost'],gr:1,ri:2,units:[{n:'Rez-de-chaussée + jardin ou terrasse',ch:2,rc:500,l:850},{n:'Premier étage',ch:2,rc:500,l:800},{n:'Deuxième étage',ch:2,rc:500,l:800}]};
function calc(s){
 const p=PL[s.place],w=s.works*(1+s.vat/100),base=s.price+w,reg=s.price*p.reg/100;
 const g=s.gtype=='none'?0:s.gtype=='mandat'?2500:s.gamt*1.1*.013+2700;// acte + mainlevée ~1 200 €, estimations
 const cred=L=>L>0?L*1.1*.013+s.cf:0,fix=base+reg+s.nf+g;
 const max=(fix+s.cf)/(1-1.1*.013);let L=s.mode=='zero'?max:s.mode=='notaire'?Math.max(0,(fix+s.cf-reg-s.nf)/(1-1.1*.013)):base*(s.mode=='pct'?s.pct:100)/100;const cap=L>=max;if(cap)L=max;
 const total=fix+cred(L),n=s.years*12,i=Math.pow(1+s.rate/100,1/12)-1,m=i?L*i/(1-Math.pow(1+i,-n)):L/n;
 const rc=s.units.reduce((a,u)=>a+u.rc,0),ix=rc*2.3,pi=ix*p.b/100*(1+(s.cc+s.cp)/100),ipp=ix*1.4*s.marg/100*(1+s.add/100);
 const fixm=m+(pi+ipp+s.ins)/12,q=1-(s.vac+s.mnt)/100,need=fixm/q,rent=s.units.reduce((a,u)=>a+u.l,0);
 return{p,w,base,reg,g,cred:cred(L),L,cap,total,cash:Math.max(0,total-L),ltv:base?L/base*100:0,i,n,m,pi,ipp,fixm,q,need,rent,cf:rent*q-fixm,rc};
}
function sale(s,c){
 let cum=0;const N=s.hz;
 for(let y=0;y<N;y++){const k=Math.pow(1+s.ri/100,y),mo=Math.max(0,12-Math.max(0,s.wm-12*y));
  const pay=Math.max(0,Math.min(12,c.n-12*y))*c.m;cum+=c.rent*k*mo*c.q-pay-(c.pi+c.ipp+s.ins)*k}
 const t=Math.min(N*12,c.n),bal=c.i?c.L*Math.pow(1+c.i,t)-c.m*(Math.pow(1+c.i,t)-1)/c.i:c.L-c.m*t;
 const v=s.val*Math.pow(1+s.gr/100,N),net=v*.96,cost=s.price*1.25*(1+.05*N)+c.w;
 const tax=N<5?Math.max(0,net-cost)*.165*(1+s.add/100):0;
 return{cum,bal:Math.max(0,bal),v,fee:v*.04,tax,gain:net-tax-Math.max(0,bal)+cum-c.cash};
}
