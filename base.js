// Idioma, contadores y ayudas comunes
const $=i=>document.getElementById(i),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const L=()=>document.documentElement.lang,T=(a,b)=>L()=='es'?a:b,num=(n,d=0)=>n.toLocaleString(L()=='es'?'de-DE':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const alCambiar=[];
// Colores de la hoja de estilos para los lienzos
let col={};const C=n=>col[n]??=getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim();
function idioma(l){document.documentElement.lang=l;try{localStorage.setItem('jab-l',l)}catch(e){}$('lang').textContent=l=='es'?'English':'Español';alCambiar.forEach(f=>f())}
$('lang').onclick=()=>idioma(L()=='es'?'en':'es');
$('lang').textContent=L()=='es'?'English':'Español';
// Los números suben al entrar en pantalla; el valor final ya está escrito en el HTML
if(!calmo&&'IntersectionObserver'in window){const o=new IntersectionObserver(v=>v.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);const el=e.target,fin=el.textContent,n=+el.dataset.n,t0=performance.now();
(function f(t){const k=Math.min(1,(t-t0)/1100),x=Math.round(n*(1-(1-k)**3));el.textContent=k<1?fin.replace(/[\d.,]+/,num(x)):fin;if(k<1)requestAnimationFrame(f)})(t0)}));document.querySelectorAll('[data-n]').forEach(e=>o.observe(e))}
function lienzo(c,dibujar){let w,h;const x=c.getContext('2d'),r=()=>{const d=Math.min(devicePixelRatio||1,2);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);dibujar(x,w,h,0)};new ResizeObserver(r).observe(c);let ver=true;new IntersectionObserver(e=>ver=e[0].isIntersecting).observe(c);if(!calmo)(function f(t){if(ver&&w)dibujar(x,w,h,t);requestAnimationFrame(f)})(0)}
// Atractor de Lorenz que, al bajar, se ordena en un gráfico: cada punto es una décima de año
function lorenz(c){let p=[.1,0,20],P=[];const s=10,r=28,b=8/3,h=.006,N=5200;for(let i=0;i<N+500;i++){const[x,y,z]=p;p=[x+h*s*(y-x),y+h*(x*(r-z)-y),z+h*(x*y-b*z)];if(i>500)P.push(p)}let mx=0,my=0,a=-1,k=0,z=9;const rn=()=>(z=z*16807%2147483647)/2147483647;
const V=[[18.5,['Sin hacer','nada'],['Doing','nothing']],[15.2,['Testimonios',''],['Testimonials','']],[13.9,['Apoyo para','dejarlo'],['Support','to quit']],[9.9,['Campañas',''],['Campaigns','']],[7.6,['Las tres','juntas'],['All three','together']]],Q=[];V.forEach((v,j)=>{for(let i=0;i<v[0]*10;i++)Q.push([j,i/5|0,i%5,rn()*P.length|0,rn()])});
const esc=c.closest('.esc'),her=c.parentElement,cap=$('hcap'),lim=n=>Math.max(0,Math.min(1,n)),su=n=>n*n*(3-2*n);
if(calmo)esc.style.height='auto';else{const f=()=>her.style.top=Math.min(60,innerHeight-her.offsetHeight)+'px';f();addEventListener('resize',f)}
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
lienzo(c,(x,w,H)=>{const e=esc.getBoundingClientRect(),u=calmo?1:lim((60-e.top)/(e.height-her.offsetHeight)/.82),an=w>900;cap.style.opacity=lim((u-.62)*4);cap.style.visibility=u>.62?'visible':'hidden';
x.clearRect(0,0,w,H);a+=.0016;k=(k+9)%P.length;const A=a+mx*.9,E=.12+my*.5,ca=Math.cos(A),sa=Math.sin(A),ce=Math.cos(E),se=Math.sin(E),S=Math.min(w*(an?.021:.019),H*.0195),cx=w*(an?.7:.52),cy=H*(an?.5:.25),
q=([X,Y,Z])=>{const m=X*ca-Y*sa,v=X*sa+Y*ca,n=Z-25;return[cx+m*S,cy-(n*ce-v*se)*S]};
const o=lim(1-u*2.2);if(o){x.lineWidth=1.1;for(let g=0;g<6;g++){x.strokeStyle=`rgba(255,255,255,${(.16+g*.07)*o})`;x.beginPath();const n=P.length/6|0;for(let i=g*n;i<=(g+1)*n&&i<P.length;i+=2){const[X,Y]=q(P[i]);i==g*n?x.moveTo(X,Y):x.lineTo(X,Y)}x.stroke()}
for(let m=0;m<3;m++)for(let j=0;j<60;j+=2){const n=q(P[(k+m*1700-j*3+P.length*3)%P.length]);x.globalAlpha=(1-j/60)*o;x.fillStyle=m==1?'#fff':C('hot');x.beginPath();x.arc(n[0],n[1],(60-j)/60*5.5+.6,0,7);x.fill()}}
const x0=w*(an?.53:.05),W=w*(an?.43:.9),y1=an?H*.8:Math.min(H*.37,290),y0=an?H*.27:96,t=Math.min((y1-y0)/37,W/5*.13);
for(const[j,f,d,s0,rr]of Q){const m=su(lim(u*1.75-rr*.75)),n=q(P[(k+s0)%P.length]),X=x0+(j+.5)*W/5+(d-2)*t,Y=y1-(f+.5)*t;x.globalAlpha=.55+.45*m;x.fillStyle=j==4?C('hot'):m>.5?C('lav'):'#fff';x.beginPath();x.arc(n[0]+(X-n[0])*m,n[1]+(Y-n[1])*m,1.5+(t*.42-1.5)*m,0,7);x.fill()}
const l=lim((u-.72)*5);if(l){x.textAlign='center';V.forEach((v,j)=>{const X=x0+(j+.5)*W/5,z=an?1:.72;x.globalAlpha=l;x.fillStyle=j==4?C('hot'):'#fff';x.font=`700 ${34*z}px "Hanken Grotesk",sans-serif`;x.fillText(num(v[0],1),X,y1-Math.ceil(v[0]*2)*t-12);x.font=`600 ${an?17:12.5}px "Hanken Grotesk",sans-serif`;T(v[1],v[2]).forEach((s,i)=>x.fillText(s,X,y1+(an?28:18)+i*(an?21:15)))})}x.globalAlpha=1})}
