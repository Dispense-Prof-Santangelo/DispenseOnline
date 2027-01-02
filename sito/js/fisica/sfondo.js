/* FISICA — sfondo animato del riquadro «Fisica»: il pendolo di Newton che si trasforma.
   Un giro di 32 s: meccanica classica (0–10), relatività (12,5–20), fisica quantistica (22,5–29,5), poi si ricomincia.
   È solo decorativo. Disegna su una tela: FISICA_SFONDO.disegna(contesto, larghezza, altezza, secondi).
   Le sfere, i pianeti, la stella, il cielo e le nubi sono immagini calcolate punto per punto una volta sola, a piccoli pezzi mentre il pendolo oscilla, così la pagina non si blocca. */
window.FISICA_SFONDO=(function(){
 const T=Math.PI*2,GIRO=32,cx=130,lim=(x,a=0,b=1)=>x<a?a:x>b?b:x,lis=x=>{x=lim(x);return x*x*(3-2*x)},gra=(a,b,x)=>lis((x-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p,mix3=(a,b,p)=>[mix(a[0],b[0],p),mix(a[1],b[1],p),mix(a[2],b[2],p)];
 let seme=7;const caso=()=>{seme=(seme*16807)%2147483647;return seme/2147483647};
 /* rumore morbido, per superfici e nebulose */
 const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},rum=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=lis(x-i),b=lis(y-j);return mix(mix(hs(i,j),hs(i+1,j),a),mix(hs(i,j+1),hs(i+1,j+1),a),b)},fbm=(x,y,n=4)=>{let s=0,a=.5;for(let k=0;k<n;k++){s+=a*rum(x,y);x=x*2.03+17;y=y*2.03+9;a*=.5}return s/(1-a*2+1e-9)};
 const tela=function*(W,H,f){const e=document.createElement('canvas');e.width=W;e.height=H;const x=e.getContext('2d'),d=x.createImageData(W,H);for(let j=0;j<H;j++){if(j%4==3)yield;for(let i=0;i<W;i++){const v=f(i,j);if(v)d.data.set(v,4*(j*W+i))}}x.putImageData(d,0,0);return e};
 /* immagine di una sfera: f(nx,ny,nz) dà il colore della superficie */
 const palla=function*(D,f){return yield*tela(D,D,(i,j)=>{const R=D/2,x=(i+.5-R)/(R-1),y=-(j+.5-R)/(R-1),q=x*x+y*y,r=Math.sqrt(q);if(r>1.03)return 0;const m=r>1?1/r:1,z=Math.sqrt(Math.max(0,1-q)),c=f(x*m,y*m,z);return[c[0],c[1],c[2],255*lim((1-r)*(R-1)+.5)]})};
 let I=null,lavoro=null;
 function*prepara(){
  /* acciaio lucido: ogni punto riflette lo studio attorno (luce dall'alto, orizzonte scuro, piano chiaro) */
  I.acciaio=yield*palla(150,(x,y,z)=>{const rx=2*z*x,ry=2*z*y,rz=2*z*z-1;let c;
   if(ry>.02)c=mix3([92,122,130],[226,238,240],gra(.02,.75,ry));else c=mix3([20,38,44],[150,172,176],gra(-.03,-.95,ry));
   c=mix3(c,[16,32,38],(1-gra(.0,.13,Math.abs(ry-.0)))*.92);
   const f1=gra(-.74,-.66,rx)*(1-gra(-.2,-.12,rx))*gra(.4,.46,ry)*(1-gra(.86,.92,ry)),croce=1-.75*(1-gra(.0,.022,Math.abs(rx+.43)))-.0,f2=gra(.58,.63,rx)*(1-gra(.74,.8,rx))*gra(.1,.2,ry)*(1-gra(.6,.72,ry));
   c=mix3(c,[255,255,255],lim(f1*croce+f2*.75));
   const vic=gra(.8,.97,Math.abs(rx))*(1-gra(.12,.4,Math.abs(ry)))*(rz<.55?1:0);c=mix3(c,[30,48,54],vic*.6);
   const bordo=Math.pow(1-z,3);c=mix3(c,[205,226,228],bordo*.55);const om=.86+.14*gra(-1,.4,y);return[c[0]*om,c[1]*om,c[2]*om]});
  const sup=function*(f,l=.0){return yield*palla(110,(x,y,z)=>{const c=f(Math.atan2(x,z+.001)*1.4,Math.asin(lim(y,-1,1))*1.6,x,y,z),e=Math.pow(1-z,3)*l;return mix3(c,[190,235,240],e)})};
  I.pian=[
   yield*sup((u,v)=>{const n=fbm(u*1.2+4,v*9+fbm(u*2,v*3)*2.2);return mix3([28,112,122],[190,236,230],gra(.25,.8,n))},.5),
   yield*sup((u,v)=>{const n=fbm(u*2.3+9,v*2.3+3,5),nu=fbm(u*3+30,v*4+8,5);let c=n>.52?mix3([74,124,58],[172,156,96],gra(.52,.75,n)):mix3([18,66,110],[44,120,150],gra(.2,.52,n));return mix3(c,[245,250,250],gra(.54,.72,nu)*.85)},.9),
   0,
   yield*sup((u,v)=>{const n=fbm(u*3+2,v*3+7,5);return mix3([112,54,24],[226,158,100],gra(.2,.8,n))},.15),
   yield*sup((u,v)=>{const n=fbm(u*.8+1,v*7+fbm(u*2+5,v*2)*1.2);return mix3([150,122,84],[244,226,186],gra(.2,.78,n))},.2)];
  /* ombra propria dei pianeti: luce da destra, si ruota verso la stella */
  I.notte=yield*palla(110,()=>[2,10,14]);{const x=I.notte.getContext('2d'),d=x.getImageData(0,0,110,110);for(let j=0;j<110;j++)for(let i=0;i<110;i++){const a=(i-55)/54,b=(j-55)/54,z=Math.sqrt(Math.max(0,1-a*a-b*b)),l=a*.86+z*.5;d.data[4*(j*110+i)+3]*=.93*(1-gra(-.12,.72,l))}x.putImageData(d,0,0)}
  I.stella=yield*palla(170,(x,y,z)=>{const u=x/(z+.45),v=y/(z+.45),n=fbm(u*5+3,v*5+8,5),m=fbm(u*13+1,v*13,3),b=Math.pow(z,.45);let c=mix3([232,120,22],[255,206,92],gra(.25,.72,n*.7+m*.3));c=mix3(c,[255,246,206],gra(.55,.85,m*.5+n*.5)*.8);c=mix3([240,120,20],c,.25+.75*b);return mix3(c,[255,236,170],gra(.5,1,z)*.32)});
  I.cielo=yield*tela(520,340,(i,j)=>{const x=i/520,y=j/340,n=fbm(x*4+2,y*4+5,5),m=fbm(x*5+20,y*6+1,5),f=Math.exp(-(((y-.16-.22*(x-.5))/.16)**2));let c=mix3([4,14,21],[9,38,47],y);c=mix3(c,[40,112,118],gra(.42,.85,n)*f*.62);c=mix3(c,[196,128,70],gra(.52,.9,m)*f*.4);const p=(hs(i,j)-.5)*5;return[c[0]+p,c[1]+p,c[2]+p,255]});
  I.stelle=[];for(let k=0;k<150;k++)I.stelle.push([caso()*260,caso()*caso()*125,.18+.75*caso()**5,caso(),caso()]);
  /* nubi dell'elettrone: densità di probabilità dell'atomo di idrogeno sommata lungo la profondità; i due colori sono i due segni dell'onda */
  const orb=function*(dens,scala){const W=195,H=128,q=new Float32Array(W*H);let mx=0;for(let j=0;j<H;j++){if(j%2)yield;for(let i=0;i<W;i++){const X=(i+.5-W/2)*260/W/scala,Y=(j+.5-H/2)*170/H/scala;let s=0;for(let k=0;k<26;k++){const Z=(k+.5)*.85;s+=dens(X,Y,Z,Math.sqrt(X*X+Y*Y+Z*Z))}q[j*W+i]=s;if(s>mx)mx=s}}
   return{W,H,q,mx}};
  const O3=yield*orb((x,y,z,r)=>x*x*y*y*Math.exp(-2*r/3),8.4),O2=yield*orb((x,y,z,r)=>x*x*Math.exp(-r),14.5);
  const dip=function*(o,s){return yield*tela(o.W,o.H,(i,j)=>{const v=o.q[j*o.W+i]/o.mx,neg=s((i-o.W/2+.5),(j-o.H/2+.5))<0,a=neg?[34,150,140]:[206,104,22],b=neg?[196,255,232]:[255,226,158];let c=mix3(a,b,gra(.25,1,v));
   /* curve di livello sottili */
   let lin=0;for(const l of[.12,.32,.58,.82])lin=Math.max(lin,1-lim(Math.abs(v-l)/(.012+.03*v)));c=mix3(c,[255,255,255],lin*.35);return[c[0],c[1],c[2],255*lim(Math.pow(v,.72)*.92+lin*.12)]})};
  I.n3=yield*dip(O3,(x,y)=>x*y);I.n2=yield*dip(O2,x=>x);
  const est=function*(o,n,s){const r=[];let g=0;while(r.length<n){if(++g%3000==0)yield;const i=caso()*o.W,j=caso()*o.H;if(caso()*o.mx<o.q[(j|0)*o.W+(i|0)]){const x=(i-o.W/2)*260/o.W,y=(j-o.H/2)*170/o.H;r.push([x,y,s(x,y)<0?0:1])}}return r};
  I.M=9000;I.p3=yield*est(O3,I.M,(x,y)=>x*y);I.p2=yield*est(O2,I.M,x=>x);
  I.lume=[];for(const k of[[150,255,224],[255,206,132]])I.lume.push(yield*tela(24,24,(i,j)=>{const r=Math.hypot(i-11.5,j-11.5)/11.5,a=Math.exp(-r*r*7)+.0;return r<1?[mix(k[0],255,gra(.35,0,r)),mix(k[1],255,gra(.35,0,r)),mix(k[2],255,gra(.35,0,r)),255*a*(1-r)]:0}));
  /* raggio di luce sul piano, deviato verso la stella (deviazione molto ingrandita) */
  I.luce=[];{let x=-215,z=52,vx=1,vz=0;while(x<235&&I.luce.length<900){const r=Math.hypot(x,z),k=9/r**3;vx-=k*x;vz-=k*z;const v=Math.hypot(vx,vz);vx/=v;vz/=v;x+=vx;z+=vz;I.luce.push([x,z])}}
  I.pronto=true;
 }
 /* lavora per al massimo ms millisecondi; true quando è tutto pronto */
 function avanti(ms){if(I&&I.pronto)return true;if(!lavoro){I={};lavoro=prepara()}const o=performance.now();do if(lavoro.next().done)return true;while(performance.now()-o<ms);return false}
 const img=(c,e,X,Y,r,al,rot)=>{if(al<=.01||r<.2)return;c.globalAlpha=al;if(rot){c.save();c.translate(X,Y);c.rotate(rot);c.drawImage(e,-r,-r,2*r,2*r);c.restore()}else c.drawImage(e,X-r,Y-r,2*r,2*r);c.globalAlpha=1};
 const alone=(c,X,Y,r,ps,al)=>{if(al<=.01)return;const g=c.createRadialGradient(X,Y,0,X,Y,r);ps.forEach(([p,k])=>g.addColorStop(p,k));c.globalAlpha=al;c.fillStyle=g;c.fillRect(X-r,Y-r,2*r,2*r);c.globalAlpha=1};
 const vert=(c,y,Y,ps)=>{const g=c.createLinearGradient(0,y,0,Y);ps.forEach(([p,k])=>g.addColorStop(p,k));return g},oriz=(c,x,X,ps)=>{const g=c.createLinearGradient(x,0,X,0);ps.forEach(([p,k])=>g.addColorStop(p,k));return g};
 const r=12,PY=17,TUBO=[[0,'#5d7a80'],[.3,'#f4fbfb'],[.5,'#9db4b8'],[.8,'#2d464c'],[1,'#6c878c']];

 function disegna(c,w,h,t){
  t%=GIRO;if(!I||!I.pronto&&(t>9.95||!I.acciaio))avanti(1e9);c.save();const u=w/260,H=h/u,V=H-170;c.scale(u,u);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const W=260;
  /* le misure sono pensate per 260 × 170; se il riquadro è più basso o più alto il pendolo si adatta */
  const BY=132+V,L=BY-PY,rel=lis((t-10)/2.5)*(1-lis((t-20)/2)),qua=lis((t-20.2)/2.3)*(1-lis((t-29.3)/2.4)),cla=t<20?1-lis((t-10)/1.6):lis((t-30.2)/1.6);
  const buio=t<20?lis((t-10)/2):1-lis((t-29.6)/2.1);
  /* ---- studio fotografico e base ---- */
  if(buio<1){
   c.fillStyle=vert(c,0,H,[[0,'#a9c4c8'],[.55,'#dfeaea'],[.80,'#eef4f3'],[.81,'#d3dfdf'],[1,'#b4c8ca']]);c.fillRect(0,0,W,H);
   alone(c,105,H*.42,150,[[0,'rgba(255,255,255,.75)'],[1,'rgba(255,255,255,0)']],1);
   alone(c,cx,H*.5,190,[[0,'rgba(20,50,56,0)'],[.62,'rgba(20,50,56,0)'],[1,'rgba(20,50,56,.34)']],1);
  }
  const P=1.5;let A=0,f=1;if(t<1)A=.48*(1-Math.cos(Math.PI*t))/2;else if(t<10){A=.48*Math.exp(-Math.max(0,t-6)*.9)*(t>9.4?Math.max(0,10-t)/.6:1);f=Math.cos(T*(t-1)/P)}
  const Q=[0,1,2,3,4].map(k=>{const a=f>0?(k<1?A*f:0):(k>3?A*f:0),x=cx+(k-2)*2*r;return[x-Math.sin(a)*L,PY+Math.cos(a)*L,x]}),dav=x=>cx+(x-cx)*1.05,die=x=>cx+(x-cx)*.95;
  if(cla>0){
   c.globalAlpha=cla;
   /* ombra morbida, base laccata con piano, spigolo e riflessi delle sfere */
   const y1=146+V,y2=159.5+V,y3=165.5+V;
   c.save();c.translate(cx,y3+1);c.scale(1,.05);alone(c,0,0,136,[[0,'rgba(8,30,36,.7)'],[.75,'rgba(8,30,36,.45)'],[1,'rgba(8,30,36,0)']],cla);c.restore();c.globalAlpha=cla;
   c.fillStyle=vert(c,y1,y2,[[0,'#31535a'],[.5,'#173a41'],[1,'#0d2a30']]);c.beginPath();c.moveTo(32,y1);c.lineTo(228,y1);c.lineTo(243,y2);c.lineTo(17,y2);c.fill();
   c.save();c.clip();Q.forEach(([X,Y])=>{c.save();c.globalAlpha=cla*.34;c.translate(X,2*150+2*V+4-Y+4);c.scale(1,-.72);c.drawImage(I.acciaio,-r,-r,2*r,2*r);c.restore()});c.globalAlpha=cla*.5;c.fillStyle=oriz(c,20,240,[[0,'rgba(255,255,255,0)'],[.28,'rgba(255,255,255,.32)'],[.42,'rgba(255,255,255,.04)'],[1,'rgba(255,255,255,0)']]);c.fillRect(0,y1,W,20);c.restore();c.globalAlpha=cla;
   Q.forEach(([X])=>{c.save();c.translate(X,151.5+V);c.scale(1,.22);alone(c,0,0,15,[[0,'rgba(0,10,14,.75)'],[1,'rgba(0,10,14,0)']],cla);c.restore()});c.globalAlpha=cla;
   c.fillStyle=vert(c,y2,y3,[[0,'#6f9096'],[.14,'#1c4149'],[1,'#071c21']]);c.fillRect(17,y2,226,y3-y2);
   /* telaio posteriore */
   const mont=(x,ya,yb,s)=>{c.fillStyle=oriz(c,x-s,x+s,TUBO);c.fillRect(x-s,ya,2*s,yb-ya)},trav=(xa,xb,y,s)=>{c.fillStyle=vert(c,y-s,y+s,TUBO);c.beginPath();c.roundRect(xa,y-s,xb-xa,2*s,s);c.fill()};
   c.globalAlpha=cla*.85;mont(37,12.5,y1+1.5,1.3);mont(223,12.5,y1+1.5,1.3);trav(35.6,224.4,12.5,1.4);c.globalAlpha=cla;
   const filo=(x,y,X,Y,a)=>{c.strokeStyle=`rgba(22,48,54,${a})`;c.lineWidth=.62;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.strokeStyle=`rgba(255,255,255,${a*.7})`;c.lineWidth=.3;c.beginPath();c.moveTo(x+.45,y);c.lineTo(X+.45,Y);c.stroke()};
   Q.forEach(([X,Y,x])=>filo(die(x),13.4,X,Y-r-1.2,.55));
   Q.forEach(([X,Y])=>{c.fillStyle='#2b4850';c.fillRect(X-1.4,Y-r-2,2.8,3)});
   c.globalAlpha=1;Q.forEach(([X,Y])=>{if(t<10)img(c,I.acciaio,X,Y,r,cla)});c.globalAlpha=cla;
   Q.forEach(([X,Y,x])=>filo(dav(x),21,X,Y-r-1.2,.8));
   mont(22,21,y2-2.5,1.8);mont(238,21,y2-2.5,1.8);trav(20,240,21,2);
   Q.forEach(([,,x])=>{c.fillStyle='#22393f';c.fillRect(dav(x)-1,19.2,2,4)});
   for(const x of[22,238]){c.fillStyle=oriz(c,x-3.4,x+3.4,TUBO);c.fillRect(x-3.4,y2-4,6.8,2.4)}
   c.globalAlpha=1;
  }
  /* ---- cielo profondo ---- */
  if(buio>0){img0(c,I.cielo,W,H,buio);const al=buio*(1-qua);if(al>0)for(const[x,y,s,a,b]of I.stelle){const br=.35+.65*a;c.globalAlpha=al*br*(.72+.28*Math.sin(t*(1.5+3*b)+a*30));c.fillStyle=b>.8?'#ffe0b4':b<.25?'#bfeaff':'#fff';c.beginPath();c.arc(x,y,s,0,T);c.fill();if(s>.62){c.globalAlpha*=.35;c.fillRect(x-s*3.4,y-.14,s*6.8,.28);c.fillRect(x-.14,y-s*3.4,.28,s*6.8)}}c.globalAlpha=1}
  if(qua>0){c.globalAlpha=qua;const g=c.createRadialGradient(cx,H/2,5,cx,H/2,160);g.addColorStop(0,'#0d2f36');g.addColorStop(.55,'#071c22');g.addColorStop(1,'#020a0d');c.fillStyle=g;c.fillRect(0,0,W,H);c.globalAlpha=1}
  /* ---- spazio-tempo ---- */
  const cy=H*.64,prof=x=>44*rel/(1+(x/22)**2)**.8,piano=(X,Z)=>{const p=420/(420-Z);return[cx+X*p,cy+Z*.36*p+prof(Math.hypot(X,Z))]};
  const griglia=c=>{
   alone(c,cx,cy+22,120,[[0,'rgba(2,8,12,.75)'],[.35,'rgba(2,12,16,.45)'],[1,'rgba(2,12,16,0)']],rel);
   const seg=(a,b,X,Z)=>{const q=Math.hypot(X,Z),v=1/(1+(q/40)**2),l=lim((Z+290)/330)**1.25*lim((250-Math.abs(X))/70),k=mix3([70,190,190],[255,206,120],lim(v*1.25));c.strokeStyle=`rgba(${k[0]|0},${k[1]|0},${k[2]|0},${rel*l*(.42+.5*v)})`;c.lineWidth=.42+.5*l*(.6+v);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()};
   for(let z=-280;z<=160;z+=16){let a=piano(-250,z);for(let x=-240;x<=250;x+=Math.abs(x)<50?5:10){const b=piano(x,z);seg(a,b,x,z);a=b}}
   for(let x=-240;x<=240;x+=16){let a=piano(x,-280);for(let z=-270;z<=160;z+=Math.abs(z)<50?5:10){const b=piano(x,z);seg(a,b,x,z);a=b}}
   alone(c,cx,H*.40,200,[[0,'rgba(30,110,115,.10)'],[1,'rgba(30,110,115,0)']],rel);
  };
  if(rel>=1){const k=c.getTransform().a,m=Math.round(W*k),n=Math.round(H*k);if(!I.gr||I.gr.width!=m||I.gr.height!=n){I.gr=document.createElement('canvas');I.gr.width=m;I.gr.height=n;const x=I.gr.getContext('2d');x.scale(k,k);griglia(x)}c.drawImage(I.gr,0,0,W,H)}else if(rel>0)griglia(c);
  const RO=[88,46,0,66,112],orbA=k=>[2.6,.4,0,4.4,5.6][k]-T*(t-10)/(3.1*(RO[k]/46)**1.5),orb=k=>[RO[k]*Math.cos(orbA(k)),RO[k]*Math.sin(orbA(k))],stella=piano(0,0);stella[1]-=11;
  const e=lis((t-10)/2.5),corpi=t<10?1:t<20?1:1-lis((t-20)/1.4);
  const pos=[0,1,2,3,4].map(k=>{if(t<10)return[Q[k][0],Q[k][1],0];if(k==2)return[mix(Q[2][0],stella[0],e),mix(Q[2][1],stella[1],e),0];const[X,Z]=orb(k),p=piano(X,Z);return[mix(Q[k][0],p[0],e),mix(Q[k][1],p[1]-4,e),Z*e]});
  if(t>=10&&t<22){
   /* scie delle orbite */
   if(rel>0)for(const k of[0,1,3,4])for(let i=0;i<26;i++){const q=orbA(k),d=i*.045,a=piano(RO[k]*Math.cos(q+d),RO[k]*Math.sin(q+d)),b=piano(RO[k]*Math.cos(q+d+.045),RO[k]*Math.sin(q+d+.045));c.strokeStyle=`rgba(200,240,235,${rel*corpi*.42*(1-i/26)**1.5})`;c.lineWidth=.9;c.beginPath();c.moveTo(a[0],a[1]-4);c.lineTo(b[0],b[1]-4);c.stroke()}
   const satel=k=>{const[X,Y,Z]=pos[k],p=420/(420-Z),R=mix(r,[6.8,4.9,0,5.6,6.6][k]*p,e),al=corpi*e;img(c,I.acciaio,X,Y,R,corpi*(1-e));if(al<=0)return;
     const an=Math.atan2(stella[1]-Y,stella[0]-X),anello=me=>{if(k!=4)return;c.save();c.translate(X,Y);c.rotate(-.32);for(const[q,a,l]of[[2.15,.55,1.1],[1.78,.9,1.5],[1.45,.45,.8]]){c.strokeStyle=`rgba(238,214,164,${al*a})`;c.lineWidth=l*R/6.6;c.beginPath();c.ellipse(0,0,R*q,R*q*.3,0,me?0:Math.PI,me?Math.PI:T);c.stroke()}c.restore()};
     anello(0);if(k==1||k==0)alone(c,X,Y,R*1.5,[[.55,'rgba(130,220,235,.45)'],[1,'rgba(130,220,235,0)']],al*.8);img(c,I.pian[k],X,Y,R,al,-.3);img(c,I.notte,X,Y,R*1.01,al,an);anello(1)};
   [0,1,3,4].filter(k=>pos[k][2]<0).forEach(satel);
   {const[X,Y]=pos[2],al=corpi*e;img(c,I.acciaio,X,Y,r,corpi*(1-e));if(al>0){c.globalCompositeOperation='lighter';const pu=1+.03*Math.sin(t*3.1);alone(c,X,Y,72*pu,[[0,'rgba(255,190,80,.55)'],[.2,'rgba(250,150,50,.34)'],[.5,'rgba(230,120,40,.10)'],[1,'rgba(230,120,40,0)']],al);
     c.globalAlpha=al*.16;for(let i=0;i<14;i++){const a=i*T/14+Math.sin(i*5)*.2+t*.03,l=26+10*Math.sin(i*2.7+t*.7);c.fillStyle='#ffc26a';c.beginPath();c.moveTo(X+Math.cos(a-.07)*r*.9,Y+Math.sin(a-.07)*r*.9);c.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);c.lineTo(X+Math.cos(a+.07)*r*.9,Y+Math.sin(a+.07)*r*.9);c.fill()}c.globalAlpha=1;c.globalCompositeOperation='source-over';
     img(c,I.stella,X,Y,r,al,t*.12);c.globalCompositeOperation='lighter';alone(c,X,Y,r*1.25,[[.62,'rgba(255,220,130,0)'],[.8,'rgba(255,214,120,.55)'],[1,'rgba(255,170,60,0)']],al);c.globalCompositeOperation='source-over'}}
   [0,1,3,4].filter(k=>!(pos[k][2]<0)).forEach(satel);
   /* due lampi di luce, uno dopo l'altro */
   c.globalCompositeOperation='lighter';c.lineCap='round';
   for(const s of[13,16.4]){const n=I.luce.length,q=(t-s)/3.1;if(q>0&&q<1.3){const fi=Math.min(n-1,Math.floor(q*n)),da=Math.max(0,Math.floor(q*n)-210);for(const[lw,a,k]of[[6,.10,'255,190,90'],[3,.25,'255,214,120'],[1.1,1,'255,250,224']])for(let i=da;i<fi;i+=6){const A1=piano(...I.luce[i]),B1=piano(...I.luce[Math.min(fi,i+6)]);c.strokeStyle=`rgba(${k},${a*corpi*rel*((i-da)/210)**1.4})`;c.lineWidth=lw;c.beginPath();c.moveTo(A1[0],A1[1]);c.lineTo(B1[0],B1[1]);c.stroke()}if(q<1){const[X,Y]=piano(...I.luce[fi]);alone(c,X,Y,11,[[0,'rgba(255,252,232,1)'],[.18,'rgba(255,232,160,.8)'],[1,'rgba(255,180,80,0)']],rel*corpi)}}}
   c.globalCompositeOperation='source-over';c.lineCap='butt';
  }
  /* ---- atomo: ogni punto è una posizione possibile dell'elettrone, compare, svanisce e ricompare altrove ---- */
  if(t>20){
   const esce=lis((t-20)/2.2),torna=lis((t-29.5)/2),salto=lis((t-26)/.7),my=H/2,al=Math.min(1,(t-20)/.6)*(1-lis((t-31.2)/.8)),vis=lis((t-20.8)/1.8)*(1-lis((t-29.4)/1)),re=1+.012*Math.sin(t*2.2);
   if(vis>0){for(const[e2,a]of[[I.n3,1-salto],[I.n2,salto]])if(a>0){const s=re*(e2==I.n3?1+.12*salto:.86+.14*salto);c.globalAlpha=vis*a*.95;c.drawImage(e2,cx-130*s,my-85*s,260*s,170*s)}c.globalAlpha=1}
   c.imageSmoothingQuality='low';const N=440,fer=[0,1,2,3,4].map(k=>[cx+(k-2)*2*r,BY]);c.globalCompositeOperation=torna>.55?'source-over':'lighter';
   for(let i=0;i<N;i++){const v=t*.55+i*.618,n=Math.floor(v),q=v-n,k=(i*7+n*N*1.37|0)%I.M,d=(i*.37)%1,liv=lis((t-26-d*.35)/.45),a=I.p3[k],b=I.p2[k],j=i%5,da=pos[j],ro=(r-1)*Math.sqrt((i*.7548)%1),an=i*2.4,qx=Math.cos(an)*ro,qy=Math.sin(an)*ro;
     let X=mix(da[0]+qx*.6,cx+mix(a[0],b[0],liv),esce),Y=mix(da[1]+qy*.6,my+mix(a[1],b[1],liv),esce);X=mix(X,fer[j][0]+qx,torna);Y=mix(Y,fer[j][1]+qy,torna);
     const o=al*mix(mix(.9,Math.sin(Math.PI*q),esce),.9,torna);if(torna>.55){c.globalAlpha=o;c.fillStyle='#7f969c';c.beginPath();c.arc(X,Y,.95,0,T);c.fill()}else img(c,I.lume[liv>.5?b[2]:a[2]],X,Y,2.3,o)}
   c.globalAlpha=1;c.globalCompositeOperation='lighter';
   alone(c,cx,my,16,[[0,'rgba(255,246,214,1)'],[.16,'rgba(255,214,120,.9)'],[.4,'rgba(243,150,46,.35)'],[1,'rgba(243,150,46,0)']],qua);
   /* il fotone emesso quando l'elettrone scende di livello */
   const p=(t-26.1)/1.5;if(p>0&&p<1.25){const d=20+p*150,ca=Math.cos(-.62),sa=Math.sin(-.62),sv=1-lim((p-.9)/.3);c.lineJoin='round';for(const[lw,a,k]of[[6,.12,'255,150,60'],[3,.3,'255,180,90'],[1.15,1,'255,240,210']])for(let s=-26;s<26;s+=1){const Y=s=>[cx+(d+s)*ca-Math.sin(s*.8)*6.5*Math.exp(-(s*s)/150)*sa,my+(d+s)*sa+Math.sin(s*.8)*6.5*Math.exp(-(s*s)/150)*ca],A1=Y(s),B1=Y(s+1);c.strokeStyle=`rgba(${k},${a*sv*Math.exp(-(s*s)/260)})`;c.lineWidth=lw;c.beginPath();c.moveTo(...A1);c.lineTo(...B1);c.stroke()}}
   c.globalCompositeOperation='source-over';
   const pie=lis((t-30.9)/1);fer.forEach(([X,Y])=>img(c,I.acciaio,X,Y,r,pie));
  }
  c.restore();
 }
 const img0=(c,e,W,H,al)=>{c.globalAlpha=al;c.drawImage(e,0,0,W,H);c.globalAlpha=1};
 /* ritmo: 30 disegni al secondo; se il dispositivo è lento si abbassa la definizione, poi i disegni al secondo, soprattutto mentre si scorre la pagina (senza mai fermarsi: richiesta del docente, 30/12/2026) */
 const RITMO=()=>{let med=0,n=0,liv=0,ult=0,sc=0,pre=0,len=0,q=0;addEventListener('scroll',()=>{sc=performance.now()},{passive:true});return{k:()=>Math.min(window.devicePixelRatio||1,[2,1.5,1.25,1][liv]),ora:o=>{const g=o-pre;pre=o;if(g<250){len=q++?len*.93+g*.07:g;if(q>30&&len>42&&liv<3){liv++;q=0}}if(o-ult<(liv&&performance.now()-sc<140?62:liv>1?48:31))return false;ult=o;return true},misura(ms){med=n++?med*.9+ms*.1:ms;if(n>12&&med>9&&liv<3){liv++;n=0}}}};
 /* accende l'animazione nei riquadri della pagina: si ferma se il riquadro non si vede e con «riduci movimento» mostra il pendolo fermo */
 function avvia(radice){radice.querySelectorAll('.sfondo-fisica').forEach(tl=>{
  const fermo=matchMedia('(prefers-reduced-motion: reduce)').matches,x=tl.getContext('2d');let t=0,prima=0,vista=true;
  const R=RITMO(),fai=()=>{const k=R.k(),w=tl.clientWidth,h=tl.clientHeight;if(!w||!h)return;const m=Math.round(w*k),n=Math.round(h*k);if(tl.width!=m||tl.height!=n){tl.width=m;tl.height=n}x.setTransform(k,0,0,k,0,0);disegna(x,w,h,fermo?1:t)};
  const giro=o=>{if(!tl.isConnected)return;if(!vista||document.hidden||window.SOSTA)prima=o;else if(R.ora(o)){t+=Math.min((o-prima)/1000,.1);prima=o;if(t>9.9&&!I.pronto)t=9.9;const m=performance.now();fai();R.misura(performance.now()-m)}requestAnimationFrame(giro)};
  if(window.IntersectionObserver)new IntersectionObserver(v=>{vista=v[v.length-1].isIntersecting}).observe(tl);
  const prep=()=>{if(!tl.isConnected||avanti(9))return;setTimeout(prep,I.acciaio?22:4)},via=()=>{if(!tl.isConnected)return;if(!I||!I.acciaio){if(!I)prep();return setTimeout(via,20)}fai();if(fermo){if(window.ResizeObserver)new ResizeObserver(fai).observe(tl)}else requestAnimationFrame(o=>{prima=o;giro(o)})};setTimeout(()=>{prep();via()},60)})}
 return{GIRO,disegna,avvia,html:'<canvas class="sfondo-fisica" aria-hidden="true"></canvas>'};
})();
