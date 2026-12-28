/* The table of pins, shared by the blog and the work page.
   A page marks its parts with data-s (which shape to show) and data-p (which colours). */
{
const $=i=>document.getElementById(i),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const {min,max,sin,cos,abs,exp,floor,PI,hypot,sqrt,round,ceil}=Math,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
document.documentElement.classList.add("js");
for(const h of document.querySelectorAll("main h1,main h2")){const s=h.textContent;let n=0;h.setAttribute("aria-label",s);h.innerHTML=s.split(" ").map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>`<span class="c" style="--i:${n++}">${c}</span>`).join("")}</span>`).join(" ");
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){h.classList.add("up");o.disconnect()}},{threshold:.3}).observe(h)}

/* ---------- colours: resting pins, raised pins, second raised colour, sides, gaps, text, accent ---------- */
const PAL=[
["#e4e7ed","#ffffff","#ff5a1f","#2233ff","#0b1160","#0d1030","#2233ff"],
["#14151d","#eef0ff","#ff7a45","#4450ff","#05060c","#f3f4fb","#a9b0ff"],
["#ffc928","#fff6d6","#f2381d","#e02a14","#7a0d05","#2b0a02","#b81c08"],
["#a5dbea","#ffffff","#ff5a1f","#0c6390","#06293d","#04202f","#0a4f75"]].map(p=>({c:p.slice(0,5).map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)),bg:p[0],ink:p[5],acc:p[6]}));

/* ---------- reliefs: draw a silhouette, turn it into a height map with rounded edges ---------- */
let typed="",ft=0; // seconds since the shape changed, slowing to a stop
const K=2; // samples per pin
const relief=(W,H,layers)=>({W,H,w:W*K,h:H*K,z:null,layers});
const build=o=>{const{w,h,layers}=o,n=w*h;o.z=new Float32Array(n);o.tag=new Float32Array(n);
const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d",{willReadFrequently:true});
for(const L of layers){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(K,0,0,K,w/2,h/2);g.fillStyle=g.strokeStyle="#000";g.lineCap=g.lineJoin="round";g.beginPath();L.d(g);
const px=g.getImageData(0,0,w,h).data,D=new Float32Array(n);
for(let i=0;i<n;i++)D[i]=px[i*4+3]>127?1e3:0;
for(let y=1;y<h;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(D[i])D[i]=min(D[i],D[i-1]+1,D[i-w]+1,D[i-w-1]+1.41,D[i-w+1]+1.41)}
for(let y=h-2;y>=0;y--)for(let x=w-2;x>0;x--){const i=y*w+x;if(D[i])D[i]=min(D[i],D[i+1]+1,D[i+w]+1,D[i+w+1]+1.41,D[i+w-1]+1.41)}
const r=(L.r||3)*K,dm=L.dome??.5;
for(let i=0;i<n;i++){const a=px[i*4+3]/255;if(a<.05)continue;const k=min(1,D[i]/r),z=L.z*a*(1-dm+dm*sqrt(1-(1-k)*(1-k)));
if(L.cut){o.z[i]=max(0,o.z[i]-z);continue}
if(z>o.z[i]){o.z[i]=z;o.tag[i]=L.tag||0}}}};
let T=0; // colour tag of the last sample
const at=(o,x,y)=>{if(!o.z)build(o);x=(x+o.W/2)*K-.5;y=(y+o.H/2)*K-.5;const i=floor(x),j=floor(y);if(i<0||j<0||i>=o.w-1||j>=o.h-1){T=0;return 0}
const p=j*o.w+i,u=x-i,v=y-j,z=o.z;const q=(u>.5?1:0)+(v>.5?o.w:0)+p;T=o.tag[q];
return(z[p]*(1-u)+z[p+1]*u)*(1-v)+(z[p+o.w]*(1-u)+z[p+o.w+1]*u)*v};
const FONT='"Host Grotesk","Arial Black",Arial,sans-serif',words=new Map;
const word=(s,W,Hm,z=9)=>{const k=s+W+Hm+z;if(words.has(k))return words.get(k);
const g=document.createElement("canvas").getContext("2d");g.font="800 100px "+FONT;const m=g.measureText(s),fs=min(W/(m.width/100),Hm/.72);
const o=relief(ceil(W)+6,ceil(fs*1.25),[{z,r:2,dome:.3,d:g=>{g.font=`800 ${fs}px ${FONT}`;g.textAlign="center";g.fillText(s,0,fs*.36)}}]);
if(words.size>40)words.clear();words.set(k,o);return o};

/* one shape per project; a few have a part that moves as they arrive */
const rot=(g,x,y,a)=>{g.translate(x,y);g.rotate(a)},rr=(g,...a)=>{g.beginPath();g.roundRect(...a);g.fill()};
const SH={
camera:relief(64,64,[{z:6,r:2,d:g=>{g.lineWidth=5;g.moveTo(14,-14);g.lineTo(25,-6);g.lineTo(25,-24);g.stroke()}},
{z:11,r:5,dome:.45,d:g=>{rot(g,8,-9,-.6);rr(g,-15,-7.5,31,15,4)}},{z:14,r:2,dome:.3,d:g=>{rot(g,8,-9,-.6);rr(g,-20,-10,32,5.5,2)}},{z:12.5,r:2,tag:1,dome:.3,d:g=>{rot(g,8,-9,-.6);rr(g,-19.500,-4,6,10,2)}}]),
pill:relief(64,64,[{z:14,r:9,dome:.75,d:g=>{rot(g,-3,3,-.7);rr(g,-22,-10,22,20,[10,1,1,10])}},{z:14,r:9,dome:.75,tag:1,d:g=>{rot(g,-3,3,-.7);rr(g,0,-10,22,20,[1,10,10,1])}}]),
shovel:relief(64,70,[{z:8,r:2.5,d:g=>{rot(g,0,0,.62);g.lineWidth=5;g.moveTo(0,-25);g.lineTo(0,8);g.stroke()}},{z:11,r:2.5,d:g=>{rot(g,0,0,.62);g.lineWidth=5.500;g.moveTo(-7,-27);g.lineTo(7,-27);g.stroke()}},
{z:12,r:5,dome:.5,tag:1,d:g=>{rot(g,0,0,.62);g.moveTo(-10,5);g.lineTo(10,5);g.lineTo(10,16);g.quadraticCurveTo(9,27,0,32);g.quadraticCurveTo(-9,27,-10,16);g.fill()}}]),
house:relief(64,64,[{z:9,r:2,dome:.2,d:g=>{g.fillRect(-16,-4,32,27)}},{z:16,r:1.5,dome:.2,d:g=>{g.fillRect(9,-25,6,14)}},{z:14,r:6,dome:.5,d:g=>{g.moveTo(-24,-2);g.lineTo(0,-25);g.lineTo(24,-2);g.fill()}},{z:12,r:1.5,dome:.2,tag:1,d:g=>{rr(g,-7,3,14,14,1)}},{z:4,r:.5,dome:0,cut:1,d:g=>{g.fillRect(-.8,3,1.600,14);g.fillRect(-7,9.200,14,1.600)}}]),
box:relief(40,40,[{z:15,r:1.5,dome:.15,d:g=>{rot(g,0,0,.35);g.fillRect(-9,-9,18,18)}},{z:3,r:.5,dome:0,cut:1,d:g=>{rot(g,0,0,.35);g.fillRect(-1.200,-9,2.400,18)}}]),
shield:relief(64,64,[{z:11,r:6,dome:.5,d:g=>{g.moveTo(0,-27);g.quadraticCurveTo(11,-20,22,-20);g.quadraticCurveTo(24,12,0,28);g.quadraticCurveTo(-24,12,-22,-20);g.quadraticCurveTo(-11,-20,0,-27);g.fill()}},{z:15,r:2,dome:.3,tag:1,d:g=>{g.lineWidth=5.500;g.moveTo(-9.500,0);g.lineTo(-2.500,8);g.lineTo(10.500,-9);g.stroke()}}]),
face:relief(64,64,[{z:7,r:1.5,d:g=>{g.lineWidth=4;for(const a of[1,-1])for(const b of[1,-1]){g.moveTo(24*a,12*b);g.lineTo(24*a,24*b);g.lineTo(12*a,24*b)}g.stroke()}},{z:13,r:9,dome:.7,d:g=>{g.ellipse(0,0,13,17,0,0,7);g.fill()}},{z:6,r:1,dome:0,cut:1,d:g=>{for(const a of[1,-1]){g.beginPath();g.ellipse(5*a,-4,1.900,2.600,0,0,7);g.fill()}g.beginPath();g.lineWidth=2.400;g.arc(0,2,6.500,.45,PI-.45);g.stroke()}}]),
patch:relief(66,66,[{z:7,r:4,dome:.5,d:g=>{rot(g,0,0,.78);rr(g,-29,-8,58,16,8)}},{z:11,r:4,dome:.45,d:g=>{rot(g,0,0,-.78);rr(g,-29,-8,58,16,8)}},{z:13.5,r:2,dome:.3,tag:1,d:g=>{rot(g,0,0,-.78);rr(g,-8,-8,16,16,2)}},{z:4,r:.5,dome:0,cut:1,d:g=>{for(const a of[.78,-.78]){g.save();g.rotate(a);for(const x of[-21,-15,15,21])for(const y of[-3,3]){g.beginPath();g.arc(x,y,1.100,0,7);g.fill()}g.restore()}}}]),
pulse:relief(68,56,[{z:10,r:2.2,dome:.4,d:g=>{g.lineWidth=4.600;g.moveTo(-30,4);g.lineTo(-15,4);g.lineTo(-9,-6);g.lineTo(-4,4);g.lineTo(2,-22);g.lineTo(9,22);g.lineTo(14,4);g.lineTo(30,4);g.stroke()}}])};
const FX={
camera(x,z){let h=at(SH.camera,x,z);if(h>.6)return h;T=0;const dx=x+8.500,dz=z-2.500,r=hypot(dx,dz);if(r<5||r>31)return 0;let a=Math.atan2(dz,dx)-(PI-.6)-(calm?0:sin(ft*3.808)*.42);a=abs(Math.atan2(sin(a),cos(a)));T=1;return 4.200*(1-ss(.2,.27,a))*(1-ss(27,31,r))},
pill(x,z){const h=at(SH.pill,x,z);if(h>.6)return h;const r=hypot(x-8,z+8),a=Math.atan2(z+8,x-8);T=0;if(r<20||r>34||calm)return 0;const s=sin(r*.75-ft*6),d=abs(a+.75);return s>0?s*s*4.500*(1-ss(.5,.75,d))*(1-ss(29,34,r)):0},
shovel(x,z){const b=calm?0:abs(sin(ft*2.200))*3;return at(SH.shovel,x-b*.5,z+b)},
house(x,z){const h=at(SH.house,x,z);return h&&T&&!calm?h+sin(ft*5+x*.6)*sin(ft*3.300+z*.5)*1.300:h},
blast(x,z){const h=at(SH.box,x,z);if(h>.6)return h;const r=hypot(x,z);T=1;if(r>33)return 0;if(calm)return r>20&&r<24?6:0;const u=(r-ft*17)%18,v=(u+18)%18;return v<6?sin(v/6*PI)*8*(1-ss(16,33,r)):0},
shield(x,z){return at(SH.shield,x,z)},
stairs(x,z){const X=x*.94+z*.34,Z=z*.94-x*.34;T=0;if(X<-24||X>=24||abs(Z)>11.500)return 0;const n=floor((X+24)/9.600);T=n==(calm?4:floor(ft*3))?1:0;return 3.500+n*4.200},
face(x,z){const h=at(SH.face,x,z);T=0;if(!calm&&abs(x)<21&&abs(z-sin(ft*1.500)*21)<1.300){T=1;return max(h,2)+3.500}return h},
patch(x,z){return at(SH.patch,x,z)},
pulse(x,z){const h=at(SH.pulse,x,z);T=0;if(!h)return 0;if(calm)return h;const d=(ft*34)%86-34-x,k=d<0?0:exp(-d/13);T=k>.62?1:0;return h*(.42+k*.85)}};


const book=relief(68,56,[{z:10,r:9,dome:.7,d:g=>{rr(g,-30,-20,29,40,2)}},{z:10,r:9,dome:.7,d:g=>{rr(g,1,-20,29,40,2)}},{z:12,r:1,dome:0,tag:1,d:g=>{for(let i=0;i<5;i++){g.fillRect(-25,-13.5+i*6,i==4?11:19,2.400);g.fillRect(6,-13.5+i*6,19,2.400)}}}]);
Object.assign(FX,{
hello:(x,z)=>at(word(typed||"HELLO",62,30,12),x,z),
book:(x,z)=>at(book,x,z),
bridge(x,z){const X=x*.89+z*.456,Z=z*.89-x*.456,ax=abs(X),az=abs(Z);T=0;const end=1-ss(31,36,ax);if(az>7.200||!end)return 0;
if(abs(ax-16)<1.900&&az>4)return 21;if(abs(ax-16)<1.200)return 16;if(az>4.600&&az<6.600)return end*(ax<16?7+13*(ax/16)**2:mix(20,6,min(1,(ax-16)/15)));
if(az>4.600)return 0;const L=Z>0?1:-1,c=((X*L-ft*14+(L>0?0:9))%19+19)%19;if(c<4.600&&abs(az-2.200)<1.500){T=1;return end*7.400}return end*5}});


/* ---------- shapes for the work page ---------- */
const star=(g,x,y,R)=>{g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?R*.45:R;g.lineTo(x+cos(a)*q,y+sin(a)*q)}g.fill()},dot=(g,x,y,q)=>{g.beginPath();g.arc(x,y,q,0,7);g.fill()},poly=(g,...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.fill()},line=(g,w,...p)=>{g.beginPath();g.lineWidth=w;for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
Object.assign(SH,{
bag:relief(64,64,[{z:9,r:1.5,d:g=>{g.lineWidth=4;g.roundRect(-9,-21,18,14,4);g.stroke()}},{z:13,r:3,dome:.35,d:g=>rr(g,-27,-13,54,37,5)},{z:4,r:.5,dome:0,cut:1,d:g=>g.fillRect(-27,3,54,2)},{z:16,r:1.5,dome:.2,tag:1,d:g=>rr(g,-4.5,-1,9,10,1.5)}]),
heart:relief(68,64,[{z:14,r:10,dome:.7,tag:1,d:g=>{g.moveTo(0,25);g.bezierCurveTo(-42,0,-24,-32,0,-12);g.bezierCurveTo(24,-32,42,0,0,25);g.fill()}},{z:18,r:1,dome:.2,d:g=>line(g,3.4,-19,-1,-9,-1,-4,-10,3,9,7,-1,19,-1)}]),
ticket:relief(68,56,[{z:10,r:2.5,dome:.3,d:g=>{rot(g,0,0,-.25);rr(g,-28,-15,56,30,3)}},{z:20,r:.5,dome:0,cut:1,d:g=>{rot(g,0,0,-.25);dot(g,13,-15,4);dot(g,13,15,4);for(const y of[-7,-2.4,2.4,7])dot(g,13,y,1)}},{z:14,r:2,dome:.3,tag:1,d:g=>{rot(g,0,0,-.25);star(g,-8,1,11)}}]),
sheet:relief(64,64,[{z:8,r:2,dome:.2,d:g=>rr(g,-23,-27,36,48,2)},{z:10.5,r:1,dome:0,tag:1,d:g=>{for(let i=0;i<6;i++)g.fillRect(-18,-21+i*6.6,i%3==2?15:26,2.6)}}]),
lens:relief(48,48,[{z:17,r:2,dome:.3,d:g=>{g.lineWidth=4.6;g.arc(-3,-3,10.5,0,7);g.stroke();line(g,6,6,6,16,16)}}]),
hook:relief(56,66,[{z:11,r:2.5,dome:.4,d:g=>{g.lineWidth=3.4;g.arc(8,-24,4.4,0,7);g.stroke();g.beginPath();g.lineWidth=5.4;g.moveTo(8,-18);g.lineTo(8,11);g.arc(-4,11,12,0,PI);g.lineTo(-16,3);g.stroke()}},{z:14,r:2,dome:.3,tag:1,d:g=>poly(g,-19,5,-16,-9,-5,7,-13,6)}]),
price:relief(66,66,[{z:11,r:3,dome:.35,d:g=>{rot(g,0,0,-.55);poly(g,-28,0,-15,-14,25,-14,25,14,-15,14)}},{z:20,r:.5,dome:0,cut:1,d:g=>{rot(g,0,0,-.55);dot(g,-17,0,3.2)}},{z:14,r:1,dome:.1,tag:1,d:g=>{rot(g,0,0,-.55);g.fillRect(-7,-7,26,4);g.fillRect(-7,2,17,4)}}]),
phone:relief(48,66,[{z:11,r:2.5,dome:.3,d:g=>rr(g,-15,-29,30,58,5)},{z:5,r:.5,dome:0,cut:1,d:g=>rr(g,-12,-23,24,46,2)},{z:11,r:1.5,dome:.2,tag:1,d:g=>{for(let i=0;i<6;i++)rr(g,i%2?1.6:-9.6,-19+(i>>1)*13.4,8,9,1.5)}}]),
shirt:relief(66,60,[{z:10,r:5,dome:.5,d:g=>{g.moveTo(-7,-23);g.quadraticCurveTo(0,-15,7,-23);for(const[x,y]of[[14,-22],[30,-8],[21,3],[15,-3],[15,25],[-15,25],[-15,-3],[-21,3],[-30,-8],[-14,-22]])g.lineTo(x,y);g.fill()}},{z:14,r:2,dome:.3,tag:1,d:g=>star(g,0,4,9.5)}]),
flame:relief(56,68,[{z:13,r:8,dome:.6,tag:1,d:g=>{g.moveTo(1,-31);g.bezierCurveTo(6,-17,21,-9,20,9);g.bezierCurveTo(18,30,-18,30,-20,9);g.bezierCurveTo(-21,-2,-12,-8,-10,-17);g.bezierCurveTo(-5,-12,-1,-18,1,-31);g.fill()}},{z:18,r:5,dome:.6,d:g=>{g.moveTo(0,-7);g.bezierCurveTo(13,5,11,21,0,21);g.bezierCurveTo(-11,21,-13,5,0,-7);g.fill()}}]),
cup:relief(60,64,[{z:8,r:1.5,d:g=>{g.lineWidth=4;for(const a of[1,-1]){g.beginPath();g.arc(15*a,-15,8,0,7);g.stroke()}}},{z:10,r:2,d:g=>g.fillRect(-3.500,0,7,16)},{z:13,r:2,dome:.3,d:g=>rr(g,-13,14,26,10,2)},{z:14,r:6,dome:.5,d:g=>{g.moveTo(-17,-27);g.lineTo(17,-27);g.bezierCurveTo(17,-6,9,3,0,4);g.bezierCurveTo(-9,3,-17,-6,-17,-27);g.fill()}},{z:18,r:2,dome:.2,tag:1,d:g=>star(g,0,-14,8.500)}]),
mic:relief(48,68,[{z:8,r:2,dome:.3,d:g=>{g.lineWidth=4.400;g.arc(0,-5,16,0,PI);g.stroke();line(g,4.400,0,12,0,24);line(g,5.400,-11,26,11,26)}},{z:15,r:8,dome:.7,tag:1,d:g=>rr(g,-9.500,-30,19,36,9.500)}]),
bubble:relief(64,60,[{z:11,r:4,dome:.4,d:g=>{rr(g,-28,-23,56,37,9);poly(g,-17,11,-19,27,0,12)}},{z:15,r:3,dome:.5,tag:1,d:g=>{for(const x of[-14,0,14])dot(g,x,-4.500,4.200)}}]),
cloud:relief(68,56,[{z:13,r:9,dome:.7,d:g=>{dot(g,-16,6,11);dot(g,-3,-6,14);dot(g,15,4,13);rr(g,-16,4,32,13,3)}},{z:18,r:1.500,dome:.2,tag:1,d:g=>{line(g,4.600,0,13,0,-6);line(g,4.600,-7,0,0,-7,7,0)}}]),
tools:relief(64,66,[{z:10,r:2.500,dome:.4,d:g=>{rot(g,2,3,.72);rr(g,-5,-12,10,42,5)}},{z:13,r:3,dome:.4,d:g=>{rot(g,2,3,.72);dot(g,0,-17,12.500)}},{z:20,r:.5,dome:0,cut:1,d:g=>{rot(g,2,3,.72);g.fillRect(-4.500,-32,9,16)}},{z:11,r:2,dome:.3,tag:1,d:g=>poly(g,...[0,1,2,3,4,5].flatMap(i=>[-16+cos(i*PI/3)*10,-12+sin(i*PI/3)*10]))},{z:20,r:.5,dome:0,cut:1,d:g=>dot(g,-16,-12,4.200)}]),
mail:relief(66,56,[{z:11,r:2.500,dome:.3,d:g=>rr(g,-29,-19,58,39,3)},{z:4,r:.5,dome:0,cut:1,d:g=>line(g,2.400,-28,-18,0,5,28,-18)},{z:15,r:3,dome:.4,tag:1,d:g=>dot(g,0,4,5.500)}])});
const still=()=>max(0,1-ft/1.6); // 1 as a shape arrives, 0 once it rests
for(const k of["bag","ticket","hook","price","shirt","cup","cloud","tools","mail"])FX[k]=(x,z)=>at(SH[k],x,z);
Object.assign(FX,{
code:(x,z)=>at(word("</>",60,34,12),x,z),
heart(x,z){const s=1+.13*max(0,sin(ft*13))*still();return at(SH.heart,x/s,z/s)},
road(x,z){const X=x*.94+z*.34,Z=z*.94-x*.34,d=(X-sin(Z/11)*10)*.8,a=abs(d),e=1-ss(30,35,abs(Z));T=0;if(a>9||!e)return 0;if(a>7.400)return 8*e;if(a<1.300&&((Z+ft*16)%10+10)%10<5.500){T=1;return 7.500*e}return 4.500*e},
gate(x,z){const a=abs(x),o=ss(.2,1.300,ft)*12;T=0;if(a>21&&a<28&&abs(z)<4.500)return 21;if(a<=21&&a>o&&abs(z)<1.800)return((x+60)%5)<2.500?14:10;if(a<4.200&&abs(z)<30&&((z+ft*20)%15+15)%15<7){T=1;return 7}return 0},
docs(x,z){const h=at(SH.sheet,x,z),t=T,o=sin(ft*3.808)*7,l=at(SH.lens,x-12-o,z-13+o*.5);if(l>h)return l;T=t;return h},
phone(x,z){const h=at(SH.phone,x,z);return h&&T?h+max(0,sin(ft*9-z*.16))*5*still():h},
coins(x,z){T=0;for(let i=0;i<3;i++){const r=hypot(x-(i-1)*20,z-6+i*6);if(r<9){T=r<5?1:0;const g=calm?1:ss(i*.22,i*.22+.7,ft);return(6+i*6.500)*g-(r>7.600?.8:0)}}return 0},
flame(x,z){return at(SH.flame,x+sin(z*.28+ft*11)*max(0,14-z)*.13*still(),z)},
mic(x,z){const h=at(SH.mic,x,z);if(h>.6||calm)return h;const r=hypot(x,z+12);T=0;return r>18&&r<32&&z<0?max(0,sin(r*.8-ft*13))*5*still():0},
bubble(x,z){const h=at(SH.bubble,x,z);return h&&T?h+max(0,sin(ft*9-x*.13))*6*still():h},
candles(x,z){const v=[[20,2,17,8,0],[14,-6,9,-2,1],[16,-3,11,1,0],[9,-16,6,-10,1],[-2,-26,-6,-22,1]];for(let i=0;i<5;i++){const a=abs(x-(i-2)*12.500),[lo,hi,b,t,up]=v[i],g=calm?1:ss(i*.16,i*.16+.5,ft);if(a<4&&z<b&&z>t){T=up;return 13*g}if(a<1.300&&z<lo&&z>hi){T=up;return 7*g}}T=0;return 0}});

/* ---------- the table ---------- */
let W,H,asp,VH,VW,C,N,Rw,PX,PZ,hh,vel,lit,nb,wv,tg,rnd,I0,I1,BW,blk,time=0;
const cv=$("cv"),gl=cv.getContext("webgl2",{antialias:(devicePixelRatio||1)<1.2,alpha:false,powerPreference:"high-performance"});
let prog,U={},sets=[],dpr=min(devicePixelRatio||1,1.5);
const VS=`#version 300 es
precision highp float;layout(location=0)in vec4 v;layout(location=1)in vec2 p;layout(location=2)in vec4 h;layout(location=3)in float g;
uniform mat4 M;uniform vec3 eye,A[5],B[5];uniform vec2 yw,fog;out vec2 L;out float y;flat out float tp,lt,hh,nb,up,f;flat out vec3 c0,top,sd,dp;
void main(){vec2 a=v.w>1.5?v.xy:vec2(v.x*yw.x+v.y*yw.y,v.y*yw.x-v.x*yw.y);vec3 w=vec3(p.x+a.x*.475,h.x-v.z*17.,p.y+a.y*.475);
y=w.y;tp=v.w;L=a;hh=h.x;lt=h.y;nb=h.z;up=smoothstep(.5,2.6,h.x);
c0=mix(A[0],B[0],h.w);top=mix(c0,mix(mix(A[1],B[1],h.w),mix(A[2],B[2],h.w),g),up);sd=mix(A[3],B[3],h.w);dp=mix(A[4],B[4],h.w);
f=smoothstep(fog.x,fog.y,distance(eye,vec3(p.x,h.x,p.y)));gl_Position=M*vec4(w,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 L;in float y;flat in float tp,lt,hh,nb,up,f;flat in vec3 c0,top,sd,dp;out vec4 o;
void main(){vec3 c;if(tp>.5){float r=length(L),e=smoothstep(.55,1.,r)*1.1;vec3 n=normalize(vec3(L.x*e,1.,L.y*e));
c=mix(mix(top,mix(sd,dp,.45),.62),top,lt)*(.62+.5*max(dot(n,vec3(-.546,.745,-.378)),0.));c+=pow(max(dot(n,vec3(-.299,.843,.12)),0.),40.)*.1*lt*up;
if(tp>1.5){float w=max(fwidth(r),.02);vec3 g=mix(c0*.76,dp,up*.8);c=mix(c,mix(g*.8,g,lt),smoothstep(1.-w,1.+w,r));}}
else{float d=max(dot(L,vec2(-.824,.566)),0.);vec3 s=mix(c0*.84,sd,up)*(.72+.5*d);float k=smoothstep(nb-1.2,nb+2.2,y);
s=mix(mix(c0*.72,dp,smoothstep(.4,3.,max(hh,nb))),s,mix(.35,1.,k));c=mix(s*.8,s,lt);c=mix(c,top,smoothstep(.22,0.,hh-y)*.35);}
o=vec4(mix(c,c0,f),1.);}`;
const mkGL=()=>{const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
for(const n of["M","eye","yw","A","B","fog"])U[n]=gl.getUniformLocation(prog,n)};
const mkGrid=()=>{C=ceil(VW*1.5)+12;Rw=ceil(VH*1.85/.866);N=C*Rw;[PX,PZ,hh,vel,lit,nb,wv,tg,rnd]=Array.from({length:9},()=>new Float32Array(N));I0=new Int16Array(Rw);I1=new Int16Array(Rw).fill(C);BW=ceil(C/8);blk=new Float32Array(BW*ceil(Rw/8));
for(let j=0;j<Rw;j++)for(let i=0;i<C;i++){const k=j*C+i;PX[k]=i+(j&1)*.5-C/2;PZ[k]=(j-Rw*.545)*.866;rnd[k]=.7+Math.random()*.6}
if(!gl)return;const v=[],ix=[],sg=7,arc=1.95,tn=20;
for(let i=0;i<=sg;i++){const a=-arc+2*arc*i/sg;v.push(sin(a),cos(a),0,0,sin(a),cos(a),1,0);if(i<sg){const k=i*2;ix.push(k,k+1,k+3,k,k+3,k+2)}}
const t0=v.length/4;for(let i=0;i<tn;i++){const a=i/tn*2*PI;v.push(sin(a),cos(a),0,1);if(i>1)ix.push(t0,t0+i,t0+i-1)}
const tile=[],tix=[];for(let i=0;i<6;i++){const a=i/6*2*PI;tile.push(sin(a)*1.25,cos(a)*1.25,0,2);if(i>1)tix.push(0,i,i-1)}
const b=(d,u,k=gl.ARRAY_BUFFER)=>{const x=gl.createBuffer();gl.bindBuffer(k,x);gl.bufferData(k,d,u);return x},F=(l,n,s,o)=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,s,o)};
for(const o of sets){gl.deleteVertexArray(o.vao);gl.deleteBuffer(o.dyn)}
sets=[[v,ix],[tile,tix]].map(([v,ix])=>{const vao=gl.createVertexArray(),buf=new Float32Array(N*7);gl.bindVertexArray(vao);b(new Uint16Array(ix),gl.STATIC_DRAW,gl.ELEMENT_ARRAY_BUFFER);b(new Float32Array(v),gl.STATIC_DRAW);F(0,4,0,0);
const dyn=b(buf,gl.DYNAMIC_DRAW);F(1,2,28,0);F(2,4,28,8);F(3,1,28,24);for(const l of[1,2,3])gl.vertexAttribDivisor(l,1);return{vao,dyn,buf,nv:ix.length,n:0}})};


let pa=+document.querySelector("[data-p]").dataset.p,pb=pa,when=-9,shape="",since=0,awake=3,last=0,slow=0,cnt=0,px=0,py=0,over=false,ptr=[1e4,1e4],rip=[],eye=[0,0,0],bas,M;
const wake=(t=3.5)=>awake=max(awake,time+t);
const fitCv=()=>{const w=round(W*dpr),h=round(H*dpr);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}gl&&gl.viewport(0,0,w,h);wake()};
const layout=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h||(w==W&&abs(h-H)<80&&PX))return;W=w;H=h;asp=W/H;VH=max(62,70/asp);VW=VH*asp;mkGrid();fitCv()};
const FOV=.5,mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let t=0;for(let k=0;k<4;k++)t+=a[k*4+j]*b[i*4+k];o[i*4+j]=t}return o};
const camera=(pitch,yaw,D,tx,tz,ty)=>{const cp=cos(pitch),sp=sin(pitch),f=[-sin(yaw)*cp,-sp,-cos(yaw)*cp],r=[cos(yaw),0,-sin(yaw)],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];
eye=[tx-f[0]*D,ty-f[1]*D,tz-f[2]*D];bas={f,r,u};const d=v=>-(v[0]*eye[0]+v[1]*eye[1]+v[2]*eye[2]);
const V=[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,d(r),d(u),-d(f),1],n=max(.05,D*.08),fa=D*3.500+60,t=1/Math.tan(FOV/2);
return mul([t/asp,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0],V)};
const hit=(nx,ny)=>{const t=Math.tan(FOV/2),d=[0,1,2].map(i=>bas.f[i]+bas.r[i]*nx*t*asp+bas.u[i]*ny*t),k=-(eye[1]-1)/d[1];return k>0?[eye[0]+d[0]*k,eye[2]+d[2]*k]:[1e4,1e4]};

const seen=M=>{for(let j=0;j<Rw;j++){const z=(j-Rw*.545)*.866,cx=M[8]*z+M[12],cy=M[9]*z+M[13],w=M[11]*z+M[15],Y=cy+M[5]*20,W2=w+M[7]*20;
if(w<=.1||cy/w>1.06||(W2>.1&&Y/W2<-1.06)){I0[j]=I1[j]=0;continue}
/* |a*x+b| < e*x+d with a margin */const a=M[0],e=M[3],g=1.04;let lo=-1e4,hi=1e4;for(const s of[1,-1]){const k=s*a-g*e,c=g*w-s*cx;if(k>0)hi=min(hi,c/k);else if(k<0)lo=max(lo,c/k)}
I0[j]=clamp(floor(lo+C/2)-4,0,C);I1[j]=clamp(ceil(hi+C/2)+4,I0[j],C)}};

const step=dt=>{const reach=hypot(VW,VH)*.62,age=(time-when)/1.3,going=age<1.1&&pa!=pb&&!calm;const f=FX[shape]||(()=>0),k=min(1,VW/72,VH/66),n=max(1,ceil(dt*90)),d=dt/n,[ux,uz]=ptr;
for(let i=rip.length;i--;)if((rip[i].t+=dt)>2.2)rip.splice(i,1);
for(let j=0;j<Rw;j++){const o=j*C,i0=o+I0[j],i1=o+I1[j];hh.fill(0,o,i0);vel.fill(0,o,i0);hh.fill(0,i1,o+C);vel.fill(0,i1,o+C);
for(let i=i0;i<i1;i++){const x=PX[i],z=PZ[i];T=0;let h=f(x/k,(z-3)/k);const t=T;
if(going){const w=ss(0,.3,age-hypot(x,z)/reach*.68);h+=sin(w*PI)*5;wv[i]=w}else wv[i]=1;
if(over){const dx=x-ux,dz=z-uz,r=dx*dx+dz*dz;if(r<110){const g=exp(-r/26);h+=h>4?-g*2.500:g*4}}
for(const R of rip){const r=hypot(x-R.x,z-R.z)-R.t*40;if(r>-9&&r<9)h+=exp(-r*r/9)*4*(1-R.t/2.2)}
if(calm)hh[i]=h;else{const K=190*rnd[i];let y=hh[i],v=vel[i];for(let q=0;q<n;q++){v+=((h-y)*K-v*17)*d;y+=v*d}hh[i]=y;vel[i]=v}
if(h>.8)tg[i]=t}}
/* sunlight: walk towards the light and see if a taller pin is in the way */
blk.fill(0);for(let j=0;j<Rw;j++){const r=(j>>3)*BW;for(let i=I0[j],k=j*C+i;i<I1[j];i++,k++)if(hh[k]>blk[r+(i>>3)])blk[r+(i>>3)]=hh[k]}
if(!sets.length)return;const S0=sets[0],S1=sets[1];let p0=0,p1=0;for(let j=Rw-1;j>=0;j--){const f=(j&1)?0:-1,u=(j?j-1:j)*C,l=(j<Rw-1?j+1:j)*C,by=j>>3;for(let i=I0[j];i<I1[j];i++){const k=j*C+i,h=hh[k],bx=i>>3;
let top=0;for(let y=max(0,by-2);y<=by;y++)for(let x=max(0,bx-2);x<=bx;x++){const v=blk[y*BW+x];if(v>top)top=v}
let o=0;for(let e=1;e<15&&top-h-e*.95>o;e++){const x=i-e,y=j-((e*.72)|0);if(x<0||y<0)break;const g=hh[y*C+x]-h-e*.95;if(g>o)o=g}
const x0=i+f<0?0:i+f,x1=i+f+1>=C?C-1:i+f+1,a0=hh[u+x0],a1=hh[u+x1],a2=hh[l+x0],a3=hh[l+x1],a4=hh[i?k-1:k],a5=hh[i<C-1?k+1:k],nn=(a0+a1+a2+a3+a4+a5)/6,n=nn-h;
/* a pin only needs its sides if a neighbour stands clearly lower */
const l2=(j<Rw-2?j+2:j)*C+i,tall=h-min(a0,a1,a2,a3,a4,a5,hh[l2],hh[i?l2-1:l2],hh[i<C-1?l2+1:l2],hh[i>1?k-2:k],hh[i<C-2?k+2:k])>.22,buf=tall?S0.buf:S1.buf,p=tall?p0:p1;if(tall)p0+=7;else p1+=7;
buf[p]=PX[k];buf[p+1]=PZ[k];buf[p+2]=h;buf[p+3]=(o>2.2?0:1-o/2.2)*(n>0?1-min(1,n/9)*.55:1);buf[p+4]=nn;buf[p+5]=wv[k];buf[p+6]=tg[k]}}
S0.n=p0/7;S1.n=p1/7;};
const frame=now=>{requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(document.hidden||!PX)return;const dt=clamp(raw,.004,.05);time+=dt;
if(time>awake)return; // settled: stop drawing until something changes
if(++cnt>30&&raw<.3){slow=slow*.95+raw*.05;if(slow>.0215&&cnt>75&&dpr>.75){dpr*=.85;cnt=31;slow=.016;fitCv()}}
ft=calm?1.65:1.65*(1-exp(-(time-since)/.8));if(!gl)return;
if(bas&&over)ptr=hit(px,py);
const D=VH/2/Math.tan(FOV/2),yw=-.12;M=camera(.95,yw,D,0,0,1.5);seen(M);step(dt);
const A=PAL[pa].c,B=PAL[pb].c,cb=(time-when<.8?A:B)[0];gl.clearColor(...cb,1);gl.enable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
gl.uniformMatrix4fv(U.M,false,M);gl.uniform3fv(U.eye,eye);gl.uniform2f(U.yw,cos(yw),sin(yw));gl.uniform3fv(U.A,A.flat());gl.uniform3fv(U.B,B.flat());gl.uniform2f(U.fog,D*1.12,D*1.62);
for(const o of sets){gl.bindVertexArray(o.vao);gl.bindBuffer(gl.ARRAY_BUFFER,o.dyn);gl.bufferSubData(gl.ARRAY_BUFFER,0,o.buf,0,o.n*7);gl.drawElementsInstanced(gl.TRIANGLES,o.nv,gl.UNSIGNED_SHORT,0,o.n)}};

/* ---------- the table shows whatever you are reading, or pointing at ---------- */
const marks=[...document.querySelectorAll("[data-s]")],split=matchMedia("(min-width:901px)");let want,tm,hov=null;
const setShape=s=>{for(const e of marks)e.classList.toggle("now",e.dataset.s==s&&e.matches("li"));if(s==shape)return;shape=s;since=time;wake(4)};
const dye=n=>{const p=PAL[n],R=document.documentElement;R.style.setProperty("--bg",p.bg);R.style.setProperty("--ink",p.ink);R.style.setProperty("--acc",p.acc);R.style.colorScheme=n==1?"dark":"light"};dye(pb);
const paint=n=>{if(n==pb)return;pa=pb;pb=n;when=time;dye(n);wake(4)};
const look=()=>{let s=marks[0].dataset.s,n=marks[0].dataset.p;const y=innerHeight*(split.matches?.45:.62);for(const e of marks)if(e.getBoundingClientRect().top<y){s=e.dataset.s;n=e.dataset.p||n}if(innerHeight+scrollY>=document.documentElement.scrollHeight-4){const e=marks.at(-1);s=e.dataset.s;n=e.closest("[data-p]").dataset.p}paint(+n);if(hov)s=hov;if(s!=want){want=s;clearTimeout(tm);tm=setTimeout(()=>setShape(want),110)}};
addEventListener("scroll",()=>{hov=null;look()},{passive:true});
const near=e=>e.target.closest?.("[data-s]")?.dataset.s||null;
$("main").addEventListener("pointerover",e=>{if(e.pointerType!="mouse")return;const s=near(e);if(s&&e.target.closest("li[data-s]")){hov=s;look()}});
$("main").addEventListener("focusin",e=>{if(e.target.matches(":focus-visible")){hov=near(e);look()}});
const pt=e=>{const r=cv.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=1-(e.clientY-r.top)/r.height*2};
cv.addEventListener("pointermove",e=>{if(e.pointerType=="mouse"){pt(e);over=true;wake(2)}});cv.addEventListener("pointerleave",()=>{over=false;wake(2)});
cv.addEventListener("pointerdown",e=>{if(!bas||calm)return;pt(e);const[x,z]=hit(px,py);rip.push({x,z,t:0});if(rip.length>3)rip.shift();wake(3)});

/* ---------- start ---------- */
try{if(gl)mkGL()}catch(e){console.error(e)}
layout();new ResizeObserver(()=>{layout();look()}).observe(cv);
document.fonts?.load('800 40px "Host Grotesk"').then(()=>{words.clear();wake()}).catch(()=>{});
requestAnimationFrame(frame);look();
/* what a page can use */
window.Table={look,spell(s){typed=s.trim().toUpperCase();rip.push({x:0,z:0,t:0});wake()}};
}
