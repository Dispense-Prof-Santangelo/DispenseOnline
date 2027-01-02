/* MATEMATICA — sfondo animato del riquadro «Matematica»: la parabola attraversa geometria, algebra e analisi.
   Un giro di 34 s: cono di vetro tagliato da un piano (0–9), parabola sul piano cartesiano con y = ax² + bx + c (11–19),
   tangente e integrale (19–28), solido di rotazione che torna cono (28–34).
   È solo decorativo. MATEMATICA_SFONDO.disegna(contesto, larghezza, altezza, secondi). Curve, radici e aree sono calcolate davvero. */
window.MATEMATICA_SFONDO=(function(){
 const T=Math.PI*2,GIRO=34,W=260,cx=130,lim=(x,a=0,b=1)=>x<a?a:x>b?b:x,lis=x=>{x=lim(x);return x*x*(3-2*x)},gra=(a,b,x)=>lis((x-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p;
 const FONTE='"STIX Two","STIX Two Text","Cambria Math","Times New Roman",serif';
 const alone=(c,X,Y,r,ps,al)=>{if(al<=.01)return;const g=c.createRadialGradient(X,Y,0,X,Y,r);ps.forEach(([p,k])=>g.addColorStop(p,k));c.save();c.globalAlpha=al;c.fillStyle=g;c.fillRect(X-r,Y-r,2*r,2*r);c.restore()};
 /* linea luminosa: più passate, dalla larga e tenue alla sottile e chiara */
 const luce=(c,P,al,pas)=>{if(al<=.01||P.length<2)return;c.save();c.globalCompositeOperation='lighter';c.lineCap=c.lineJoin='round';for(const[l,a,k,pieno]of pas){c.globalCompositeOperation=pieno?'source-over':'lighter';c.strokeStyle=`rgba(${k},${a*al})`;c.lineWidth=l;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}c.restore()};
 const ORO=[[8,.10,'255,150,40'],[4,.30,'255,170,60'],[2,.95,'255,186,66',1],[.7,.85,'255,240,190',1]],CIANO=[[5,.09,'90,190,255'],[2.4,.26,'120,205,255'],[1,.95,'214,240,255']];
 const punto=(c,X,Y,al,r=2.6)=>{alone(c,X,Y,r*4,[[0,'rgba(255,220,140,.75)'],[.4,'rgba(255,180,70,.25)'],[1,'rgba(255,180,70,0)']],al);c.save();c.globalAlpha=al;const g=c.createRadialGradient(X-r*.3,Y-r*.4,0,X,Y,r);g.addColorStop(0,'#fff');g.addColorStop(.5,'#ffdf94');g.addColorStop(1,'#d98a1e');c.fillStyle=g;c.beginPath();c.arc(X,Y,r,0,T);c.fill();c.restore()};
 const num=(x,d=1)=>Math.abs(x).toFixed(d).replace('.',',');
 /* scritta matematica: pezzi [testo, corsivo, apice] centrati in X */
 const formula=(c,pz,X,Y,al,cor=11)=>{if(al<=.01)return;c.save();c.globalAlpha=al;c.textBaseline='alphabetic';const f=p=>`${p[1]?'italic ':''}${p[2]?cor*.68:cor}px ${FONTE}`;let w=0;pz.forEach(p=>{c.font=f(p);p.w=c.measureText(p[0]).width;w+=p.w});const h=cor+5.5;c.fillStyle='rgba(6,18,54,.92)';c.strokeStyle='rgba(150,200,255,.42)';c.lineWidth=.6;c.beginPath();c.roundRect(X-w/2-7,Y-h*.73,w+14,h,3);c.fill();c.stroke();let x=X-w/2;pz.forEach(p=>{c.font=f(p);c.fillStyle=p[3]||'#eaf3ff';c.fillText(p[0],x,Y-(p[2]?cor*.36:0));x+=p.w});c.restore()};
 /* coefficienti nel tempo: (a, b, c) */
 const PASSI=[[11.5,.2,0,-1.4],[12.6,.2,0,-1.4],[13.9,.2,.8,-.6],[14.5,.2,.8,-.6],[15.9,.5,-1.5,-.3],[16.5,.5,-1.5,-.3],[17.2,.4,-.8,.2],[18.9,-.2,0,5.4]];
 const coef=t=>{if(t<=PASSI[0][0])return PASSI[0].slice(1);for(let i=1;i<PASSI.length;i++)if(t<PASSI[i][0]){const a=PASSI[i-1],b=PASSI[i],p=lis((t-a[0])/(b[0]-a[0]));return[1,2,3].map(k=>mix(a[k],b[k],p))}return PASSI[PASSI.length-1].slice(1)};
 const R5=Math.sqrt(5.4/.2),AREA=4/3*5.4*R5;
 let fondo=null,U=20;   /* U: lato di un quadretto; si riduce se il riquadro è basso */
 function sfondo(H){const m=Math.round(H*3);if(fondo&&fondo.height==m)return fondo;fondo=document.createElement('canvas');fondo.width=W*3;fondo.height=m;const c=fondo.getContext('2d');c.scale(3,3);let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#071433');g.addColorStop(.6,'#0d2660');g.addColorStop(1,'#0a1a45');c.fillStyle=g;c.fillRect(0,0,W,H);
  alone(c,cx,H*.5,150,[[0,'rgba(74,140,240,.42)'],[.5,'rgba(50,100,210,.18)'],[1,'rgba(40,80,190,0)']],1);alone(c,40,10,110,[[0,'rgba(120,190,255,.18)'],[1,'rgba(120,190,255,0)']],1);
  /* grana finissima, contro le fasce di colore */
  let s=11;const caso=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<2600;i++){c.fillStyle=`rgba(${caso()>.5?'255,255,255':'0,0,20'},${.02+.03*caso()})`;c.fillRect(caso()*W,caso()*H,.5,.5)}
  alone(c,cx,H/2,190,[[.55,'rgba(3,8,28,0)'],[1,'rgba(3,8,28,.55)']],1);return fondo}

 function disegna(c,w,h,t){
  t%=GIRO;c.save();const u=w/W,H=h/u;c.scale(u,u);c.imageSmoothingQuality='high';c.drawImage(sfondo(H),0,0,W,H);
  U=Math.min(20,(H-62)/5.4);const y0=H-42,my=H/2,tt=t<14?t+GIRO:t;
  /* pulviscolo luminoso, lento */
  for(let i=0;i<26;i++){const a=i*2.399,x=(i*47.3+t*(1.2+i%3))%W,y=(i*29.7+8*Math.sin(t*.3+a))%H;c.fillStyle=`rgba(190,220,255,${.10+.14*Math.sin(t*.8+a)**2})`;c.beginPath();c.arc(x,y,.35+(i%4)*.18,0,T);c.fill()}

  /* ============ il solido: paraboloide ↔ doppio cono ============ */
  const giu=1-lis((tt-29.7)/2.9),nasce=t>27&&t<GIRO?lis((t-28)/1.7):1,ven=(t<14?1-lis((t-9)/1.6):lis((t-28)/.5));
  const m=1-giu,S=mix((y0-20),108*Math.min(1,H/170),m),Rm=mix(R5*U,64*Math.min(1,H/170),m),k=Rm/S,due=lis((tt-31)/2.2);
  const te=mix(-Math.PI/2,.14,m),yaw=m*(.34*Math.sin((tt-34)*.45)+.08),rot=(tt-28)*.0+m*(.75+.055*(tt-34))+lis((tt-29.5)/4)*T*0,inc=.30*lis((tt-28.1)/1.8)*mix(1,.3,m),oy=mix(my-20,0,m);
  const ca=Math.cos(te),sa=Math.sin(te),cw=Math.cos(yaw),sw=Math.sin(yaw),cr=Math.cos(rot),sr=Math.sin(rot),ci=Math.cos(inc),si=Math.sin(inc);
  /* dal sistema del cono (x lungo l'asse) allo spazio: asse, e1, e2 */
  const a1=[ca*cw,sa,ca*sw],n1=[-sa*cw,ca,-sa*sw],n2=[-sw,0,cw],dir=(x,y,z)=>{const Y=y*cr-z*sr,Z=y*sr+z*cr,X0=a1[0]*x+n1[0]*Y+n2[0]*Z,Y0=a1[1]*x+n1[1]*Y+n2[1]*Z,Z0=a1[2]*x+n1[2]*Y+n2[2]*Z;return[X0,Y0*ci-Z0*si,Y0*si+Z0*ci]};
  const O=dir(0,0,0),pro=(x,y,z)=>{const v=dir(x,y,z),p=560/(560-v[2]);return[cx+v[0]*p,my-(v[1]+oy)*p,v[2]]};
  const raggio=q=>mix(Math.sqrt(q),q,m);
  if(ven>0){
   const NP=m>.98?72:64,falde=due>0?[1,-1]:[1],strisce=[],L=[-.45,.72,.53];
   for(const s of falde){const G=s<0?due:1;for(let i=0;i<NP;i++){const f0=i/NP*T*nasce,f1=(i+1)/NP*T*nasce,f=(f0+f1)/2,n=dir(-s*k*mix(.6,1,m),Math.cos(f),Math.sin(f)),l=Math.hypot(...n),z=n[2]/l,P=[],passi=m>.98?[0,1]:[0,.012,.045,.11,.21,.36,.55,.77,1];
     for(const q of passi)P.push(pro(s*S*q*G,Rm*raggio(q)*Math.cos(f0)*G,Rm*raggio(q)*Math.sin(f0)*G));for(const q of passi.slice().reverse())P.push(pro(s*S*q*G,Rm*raggio(q)*Math.cos(f1)*G,Rm*raggio(q)*Math.sin(f1)*G));
     const h2=[L[0],L[1],L[2]+1],lh=Math.hypot(...h2),sp=Math.max(0,Math.abs((n[0]*h2[0]+n[1]*h2[1]+n[2]*h2[2])/(l*lh)))**26;strisce.push({P,z,sp,s,G})}}
   strisce.sort((a,b)=>a.z-b.z);c.globalCompositeOperation='lighter';
   for(const{P,z,sp,s,G}of strisce){const fr=(1-Math.abs(z))**2.1,A=P[0],B=P[P.length/2-1],g=c.createLinearGradient(A[0],A[1],B[0],B[1]),al=ven*(z<0?.62:1),b=.10+.62*fr;
    g.addColorStop(0,`rgba(${90+120*sp|0},${165+80*sp|0},255,${al*(b*.75+.5*sp)})`);g.addColorStop(.55,`rgba(${50+190*sp|0},${120+130*sp|0},235,${al*(b*.62+.75*sp)})`);g.addColorStop(1,`rgba(${110+140*sp|0},${190+60*sp|0},255,${al*(b+.55*sp)})`);c.fillStyle=g;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()}
   c.globalCompositeOperation='source-over';
   for(const s of falde){const G=s<0?due:1,an=q=>{const P=[];for(let i=0;i<=60;i++){const f=i/60*T*nasce;P.push(pro(s*S*q*G,Rm*raggio(q)*Math.cos(f)*G,Rm*raggio(q)*Math.sin(f)*G))}return P};luce(c,an(1),ven*G,[[3.4,.12,'110,180,255'],[1.3,.7,'190,225,255'],[.5,.8,'255,255,255']]);luce(c,an(.965),ven*G*.5,[[.6,.7,'150,205,255']]);if(m<.98)for(const q of[.25,.55])luce(c,an(q),ven*(1-m)*.45,[[.5,.8,'150,205,255']])}
   if(nasce<1&&t>27){const P=[];for(let i=0;i<=40;i++){const q=(i/40)**2,f=T*nasce;P.push(pro(S*q,Rm*raggio(q)*Math.cos(f),Rm*raggio(q)*Math.sin(f)))}luce(c,P,1,ORO)}
  }
  /* ============ il piano che taglia e la parabola del taglio ============ */
  const curva3=[],N=90;
  if(t<12){
   const e=lis((t-1.2)/3),cc=mix(130,24,e),fu=1-lis((t-9)/1.3),kk=k,ri=Math.sqrt(1+kk*kk),xs=z=>(z*z+cc*cc)/(2*kk*cc),zm2=2*kk*cc*S-cc*cc,zm=zm2>0?Math.sqrt(zm2):0,
    Pl=(q,z)=>{const x=q/ri;return pro(x,kk*x-cc,z)},vis=lis((t-1)/.9)*fu;
   if(vis>0){const u1=-22,u2=S*ri+8,z1=74*Math.min(1,H/170),q=[Pl(u1,-z1),Pl(u2,-z1),Pl(u2,z1),Pl(u1,z1)];c.save();c.globalCompositeOperation='lighter';const g=c.createLinearGradient(q[0][0],q[0][1],q[2][0],q[2][1]);g.addColorStop(0,`rgba(90,190,255,${.10*vis})`);g.addColorStop(.5,`rgba(150,215,255,${.24*vis})`);g.addColorStop(1,`rgba(90,190,255,${.08*vis})`);c.fillStyle=g;c.beginPath();q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill();
    c.strokeStyle=`rgba(170,220,255,${.20*vis})`;c.lineWidth=.45;c.beginPath();for(let i=1;i<10;i++){const a=mix(u1,u2,i/10),A=Pl(a,-z1),B=Pl(a,z1);c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1])}for(let i=1;i<10;i++){const z=mix(-z1,z1,i/10),A=Pl(u1,z),B=Pl(u2,z);c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1])}c.stroke();c.restore();luce(c,[...q,q[0]],vis*.8,[[2.6,.12,'120,200,255'],[.8,.8,'200,232,255']])}
   if(zm>0)for(let i=0;i<=N;i++){const z=mix(-zm,zm,i/N),x=xs(z);curva3.push(pro(x,kk*x-cc,z))}
  }
  /* ============ piano cartesiano ============ */
  const pc=gra(9.8,11.6,t)*(1-gra(27.9,29.2,t)),X=x=>cx+x*U,Y=y=>y0-y*U;
  if(pc>0){c.save();const ap=mix(20,170,pc);c.lineWidth=.4;c.strokeStyle=`rgba(140,190,255,${.20*pc})`;c.beginPath();for(let x=-10;x<=10;x++)if(Math.abs(x*U)<ap){c.moveTo(X(x),0);c.lineTo(X(x),H)}for(let y=-4;y<=10;y++){c.moveTo(cx-ap,Y(y));c.lineTo(cx+ap,Y(y))}c.stroke();
   c.strokeStyle=`rgba(225,238,255,${.85*pc})`;c.fillStyle=`rgba(225,238,255,${.9*pc})`;c.lineWidth=.9;const ax=Math.min(ap,122);c.beginPath();c.moveTo(cx-ax,y0);c.lineTo(cx+ax,y0);c.moveTo(cx,H-6);c.lineTo(cx,mix(H-6,9,pc));for(let x=-6;x<=5;x++)if(x&&Math.abs(x*U)<ax-6){c.moveTo(X(x),y0-1.6);c.lineTo(X(x),y0+1.6)}for(let y=-1;y<=5;y++)if(y){c.moveTo(cx-1.6,Y(y));c.lineTo(cx+1.6,Y(y))}c.stroke();
   for(const[x,y,q]of[[cx+ax+3,y0,0],[cx,mix(H-6,6,pc),-Math.PI/2]]){c.save();c.translate(x,y);c.rotate(q);c.beginPath();c.moveTo(0,0);c.lineTo(-6,2.4);c.lineTo(-4.6,0);c.lineTo(-6,-2.4);c.fill();c.restore()}
   c.font=`italic 9px ${FONTE}`;c.fillText('x',cx+ax-3,y0+9);c.fillText('y',cx+5,13);c.restore()}
  const[a,b,k0]=coef(t),F=x=>a*x*x+b*x+k0;
  /* rettangoli dell'integrale: 4, 8, 16, 32, 64, poi l'area esatta */
  const tI=22.7,pa=(t-tI)/.72,sI=gra(tI-.1,tI+.4,t)*(1-gra(28,29,t));
  if(sI>0){const st=Math.min(5,Math.floor(Math.max(0,pa))),n=4*2**Math.min(4,st),fr=pa-Math.floor(pa),cre=st<5?lis(fr/.45):1,ar=c.createLinearGradient(0,Y(5.4),0,y0);ar.addColorStop(0,'rgba(120,205,255,.72)');ar.addColorStop(1,'rgba(40,110,225,.38)');c.save();c.globalAlpha=sI;
   let som=0;const dx=2*R5/n;for(let i=0;i<n;i++)som+=F(-R5+(i+.5)*dx)*dx;
   if(st<5){for(let i=0;i<n;i++){const x=-R5+i*dx,f=F(x+dx/2),pre=n>4?F(-R5+(Math.floor(i/2)+.5)*2*dx):0,y=mix(pre,f,cre);c.fillStyle=ar;c.fillRect(X(x),Y(y),dx*U,y*U);c.fillStyle='rgba(255,255,255,.16)';c.fillRect(X(x),Y(y),Math.min(1.6,dx*U*.3),y*U);c.strokeStyle=`rgba(205,235,255,${n>32?.35:.8})`;c.lineWidth=n>16?.35:.6;c.strokeRect(X(x),Y(y),dx*U,y*U)}}
   else{c.fillStyle=ar;c.beginPath();c.moveTo(X(-R5),y0);for(let i=0;i<=60;i++){const x=mix(-R5,R5,i/60);c.lineTo(X(x),Y(F(x)))}c.fill();const q=(pa-5)/1.6;if(q<1){const lx=mix(-R5*1.3,R5*1.3,q);c.save();c.clip();const s=c.createLinearGradient(X(lx)-26,0,X(lx)+26,0);s.addColorStop(0,'rgba(255,255,255,0)');s.addColorStop(.5,'rgba(255,255,255,.42)');s.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=s;c.fillRect(0,0,W,H);c.restore()}}
   c.restore();const oro='#ffd98a';
   if(st<5)formula(c,[['n',1],[' = '+n,0],['     A',1],[' ≈ ',0],[num(som,2),0,0,oro]],cx,H-11,sI);else formula(c,[['∫ ',0,0,oro],['f',1],['(',0],['x',1],[') ',0],['dx',1],[' = ',0],[num(AREA,2),0,0,oro]],cx,H-11,sI)}
  /* la parabola */
  if(t<12.2){if(curva3.length){const e=lis((t-9.1)/2.3),P=curva3.map((p,i)=>{const x=mix(-6.6,6.6,i/N);return[mix(p[0],X(x),e),mix(p[1],Y(.2*x*x-1.4),e)]});luce(c,P,gra(2,3,t),ORO);if(t>4&&t<9.4){const q=((t-4)/2.4)%1,p=P[Math.min(N,Math.floor(q*N))];punto(c,p[0],p[1],(1-gra(9,9.4,t))*Math.sin(Math.PI*q),2.1)}}}
  else if(t<28.6){const P=[];for(let i=0;i<=N;i++){const x=mix(-9,9,i/N),y=F(x);if(Y(y)>-30&&Y(y)<H+30)P.push([X(x),Y(y)])}luce(c,P,1-gra(28.1,28.6,t),ORO)}
  /* algebra: equazione, asse di simmetria, vertice, soluzioni */
  const al=gra(11.6,12.3,t)*(1-gra(17.2,17.9,t));
  if(al>0){const xv=-b/(2*a),yv=F(xv),D=b*b-4*a*k0;c.save();c.setLineDash([2.5,2.5]);c.strokeStyle=`rgba(160,210,255,${.75*al})`;c.lineWidth=.7;c.beginPath();c.moveTo(X(xv),24);c.lineTo(X(xv),H);c.stroke();c.restore();
   alone(c,X(xv),Y(yv),7,[[0,'rgba(170,225,255,.9)'],[.3,'rgba(110,190,255,.5)'],[1,'rgba(110,190,255,0)']],al);
   if(D>0){const r=Math.sqrt(D);for(const s of[-1,1]){const x=(-b+s*r)/(2*a);if(Math.abs(x)<6.4){const o=1+.35*Math.sin(t*5);c.strokeStyle=`rgba(255,214,120,${.5*al})`;c.lineWidth=.7;c.beginPath();c.arc(X(x),y0,5.2*o,0,T);c.stroke();punto(c,X(x),y0,al*lim(D*3),2.8)}}}
   const seg=v=>v<0?' − ':' + ',oro='#ffd98a',pz=[['y',1],[' = ',0],[(a<0?'−':'')+num(a),0,0,oro],['x',1],['2',0,1]];if(Math.abs(b)>.049)pz.push([seg(b),0],[num(b),0,0,oro],['x',1]);if(Math.abs(k0)>.049)pz.push([seg(k0),0],[num(k0),0,0,oro]);formula(c,pz,cx,20,al,12)}
  /* analisi: la tangente che scorre */
  const ta=gra(19,19.5,t)*(1-gra(22.2,22.7,t));
  if(ta>0){const x=mix(-4.7,4.7,lis((t-19.1)/3.4)),y=F(x),me=2*a*x+b,l=2.5/Math.sqrt(1+me*me);luce(c,[[X(x-l),Y(y-me*l)],[X(x+l),Y(y+me*l)]],ta,CIANO);c.save();c.setLineDash([2,2]);c.strokeStyle=`rgba(170,215,255,${.7*ta})`;c.lineWidth=.6;c.beginPath();c.moveTo(X(x),Y(y));c.lineTo(X(x),y0);c.stroke();c.restore();punto(c,X(x),Y(y),ta);formula(c,[['f',1],[' ′(',0],['x',1],[') = ',0],[(me<-.049?'−':'')+num(me),0,0,'#a9e0ff']],cx,H-11,ta)}
  c.restore();
 }
 /* ritmo: 30 disegni al secondo; se il dispositivo è lento si abbassa la definizione, poi i disegni al secondo, soprattutto mentre si scorre la pagina (senza mai fermarsi: richiesta del docente, 30/12/2026) */
 const RITMO=()=>{let med=0,n=0,liv=0,ult=0,sc=0,pre=0,len=0,q=0;addEventListener('scroll',()=>{sc=performance.now()},{passive:true});return{k:()=>Math.min(window.devicePixelRatio||1,[2,1.5,1.25,1][liv]),ora:o=>{const g=o-pre;pre=o;if(g<250){len=q++?len*.93+g*.07:g;if(q>30&&len>42&&liv<3){liv++;q=0}}if(o-ult<(liv&&performance.now()-sc<140?62:liv>1?48:31))return false;ult=o;return true},misura(ms){med=n++?med*.9+ms*.1:ms;if(n>12&&med>9&&liv<3){liv++;n=0}}}};
 /* accende l'animazione nei riquadri della pagina: si ferma se il riquadro non si vede; con «riduci movimento» mostra il cono tagliato, fermo */
 function avvia(radice){radice.querySelectorAll('.sfondo-matematica').forEach(tl=>{
  const fermo=matchMedia('(prefers-reduced-motion: reduce)').matches,x=tl.getContext('2d');let t=0,prima=0,vista=true;
  const R=RITMO(),fai=()=>{const k=R.k(),w=tl.clientWidth,h=tl.clientHeight;if(!w||!h)return;const m=Math.round(w*k),n=Math.round(h*k);if(tl.width!=m||tl.height!=n){tl.width=m;tl.height=n}x.setTransform(k,0,0,k,0,0);disegna(x,w,h,fermo?6:t)};
  const giro=o=>{if(!tl.isConnected)return;if(!vista||document.hidden||window.SOSTA)prima=o;else if(R.ora(o)){t+=Math.min((o-prima)/1000,.1);prima=o;const m=performance.now();fai();R.misura(performance.now()-m)}requestAnimationFrame(giro)};
  if(window.IntersectionObserver)new IntersectionObserver(v=>{vista=v[v.length-1].isIntersecting}).observe(tl);
  setTimeout(()=>{if(!tl.isConnected)return;fai();if(fermo){if(window.ResizeObserver)new ResizeObserver(fai).observe(tl)}else requestAnimationFrame(o=>{prima=o;giro(o)})},30)})}
 return{GIRO,disegna,avvia,html:'<canvas class="sfondo-matematica" aria-hidden="true"></canvas>'};
})();
