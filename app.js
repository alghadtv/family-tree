'use strict';{
const API='https://xirulxcccbyaavznqhuk.supabase.co/rest/v1/rpc/',KEY='sb_publishable_NxIr9XPlK5H9g41iVhneCA_sN-ihKFL';
const W=4081,H=4464,FAM='أبو نحل',$=i=>document.getElementById(i),cv=$('c'),cx=cv.getContext('2d',{alpha:false});
const mem={get:k=>{try{return localStorage.getItem('ft_'+k)||''}catch{return ''}},set:(k,v)=>{try{v?localStorage.setItem('ft_'+k,v):localStorage.removeItem('ft_'+k)}catch{}}};
const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
if(!mem.get('own'))mem.set('own',hex(20));
let nums={},after=()=>{},S=null,v={x:0,y:0,k:.1},vw=0,vh=0,dpr=1,raf=0,anim=0,used=false,cur=null,hits=[],code=mem.get('code'),tok=mem.get('tok'),adm=null,key='',prof={},chg=[],by={},kids={},base=null;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
async function rpc(f,b){try{const r=await fetch(API+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)return{ok:false,why:'srv'};return await r.json()}catch{return{ok:false,why:'net'}}}
const WHY={srv:'حدث خطأ في الخادم، وليس في الإنترنت عندك. أبلغ المسؤول.',net:'لا يوجد اتصال. تحقق من الإنترنت وحاول مرة أخرى.',code:'الكود غير صحيح.',wait:'محاولات كثيرة. انتظر ربع ساعة ثم حاول.',setup:'التطبيق لم يُفعَّل بعد.',bad:'البيانات ناقصة أو غير صحيحة.',minor:'بيانات التواصل لمن عمره 18 سنة أو أكثر فقط.',login:'انتهت جلسة الإدارة. سجّل الدخول من جديد.',used:'رابط التفعيل غير صالح أو استُخدم من قبل.',short:'كلمة الإدارة 8 أحرف على الأقل، وكود العائلة 5 على الأقل، ولا يتشابهان.',gone:'هذا الطلب عولج من قبل.',none:'لا توجد بيانات محفوظة من هذا الجهاز.'};
const why=r=>WHY[r.why]||'حدث خطأ. حاول مرة أخرى.';
// every name and note is set as text, never as markup
function el(t,p,...c){const e=document.createElement(t);for(const[k,x]of Object.entries(p||{}))if(k=='on')e.onclick=x;else if(k in e&&k!='list')e[k]=x;else e.setAttribute(k,x);for(const x of c.flat(9))if(x!=null&&x!==false)e.append(x);return e}
let tt=0;function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,3800)}
const norm=s=>(s||'').replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/عبد\s+/g,'عبد').replace(/\s+/g,' ').trim();
const digits=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const chain=p=>{const o=[];const seen=new Set;while(p&&!seen.has(p.id)){seen.add(p.id);o.push(p);p=by[p.p]}return o};
const nm=p=>p.n||'اسم مطلوب';
const full=p=>{const c=chain(p);if(c.length<2)return nm(p)+(p.id=='1'?'':' '+FAM);const t=c.slice(0,4).map(nm);return t.join(' ')+' '+FAM};
const fitK=()=>Math.min(vw/W,vh/(H+SKY)),MAX=60,SKY=150; // SKY: room for the title above the drawing
// On an upright screen the title rises to just under the search bar, a little larger, and the counter sits under the trunk.
let ti={z:1,y:0,up:0};function seat(){const t=S?.texts.find(t=>t.t=='title');if(!t)return;const k=fitK(),b=S.gl[t.f+t.s].b,h=b[3]-b[1],y0=(vh-(H-SKY)*k)/2,c=Math.max(0,t.y-h/2-(88-y0)/k);ti.up=c;ti.z=1+.25*Math.min(1,c/300);ti.y=c?(88-y0)/k+h*ti.z/2:t.y;
 $('cnt').style.setProperty('--y',Math.min(y0+H*k+16,vh-65)+'px')}
function clamp(){v.k=Math.max(fitK()*.9,Math.min(MAX,v.k));const m=60,w=W*v.k,h=H*v.k,b=$('sheet').hidden||vw>=900?0:vh*.6;
 v.x=w<=vw?(vw-w)/2:Math.min(m,Math.max(vw-w-m,v.x));const u=SKY*v.k;v.y=h+u<=vh&&!b?(vh-h+u)/2:Math.min(m+u+ti.up*v.k+b*.2,Math.max(Math.min(vh-h-m,0)-b,v.y))}
function size(){const c=vw?[(vw/2-v.x)/v.k,(vh/2-v.y)/v.k]:null,o=vw;vw=innerWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,3);seat();cv.width=vw*dpr;cv.height=vh*dpr;if(!o||!used)v.k=fitK();else{v.x=vw/2-c[0]*v.k;v.y=vh/2-c[1]*v.k}clamp();draw()}
function draw(){last=performance.now();if(!raf)raf=requestAnimationFrame(paint)}
const rad=(x,y,r,fx,fy,a,b)=>{const g=cx.createRadialGradient(fx,fy,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
// Slow devices: while moving, slide and scale the last sharp picture; redraw sharp as soon as the hand rests.
const snap=document.createElement('canvas'),sx=snap.getContext('2d');let sv=null,cost=0,last=0,slow=false;
function paint(){raf=0;if(!S)return;const now=performance.now();
 if(sv&&now-last<130&&snap.width==cv.width&&snap.height==cv.height){const r=v.k/sv.k;cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#a9dcf8';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(snap,(v.x-sv.x*r)*dpr,(v.y-sv.y*r)*dpr,cv.width*r,cv.height*r);raf=requestAnimationFrame(paint);return}
 sharp();cost=performance.now()-now;requestAnimationFrame(()=>requestAnimationFrame(()=>{const d=performance.now()-now;if(d>70)slow=true}));if(cost>9||slow){snap.width=cv.width;snap.height=cv.height;sx.drawImage(cv,0,0);sv={...v}}else sv=null}
function say(s,x,y,a,w,h,f){cx.save();cx.translate(x,y);cx.rotate(a);cx.font='700 100px Changa,Tahoma,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.direction='rtl';const q=Math.min(w/Math.max(cx.measureText(s).width,1),h/62);cx.scale(q,q);cx.fillStyle=f;cx.fillText(s,0,0);cx.restore()}
// flag of Palestine, x is its middle and y its top edge
function flag(x,y,w){const h=w/2,l=x-w/2;cx.save();cx.shadowColor='rgba(0,0,0,.45)';cx.shadowBlur=3*dpr;cx.fillStyle='#fff';cx.fillRect(l-w*.05,y-w*.05,w*1.1,h+w*.1);cx.restore();
 ['#000','#fff','#149954'].forEach((c,i)=>{cx.fillStyle=c;cx.fillRect(l,y+h*i/3,w,h/3+(i<2?w*.004:0))});cx.fillStyle='#e4312b';cx.beginPath();cx.moveTo(l,y);cx.lineTo(l+w/3,y+h/2);cx.lineTo(l,y+h);cx.fill()}
// under the name when close, and never smaller than 20 screen pixels, so it shows on the whole tree
function spread(k){const o=S.martyrs.map(p=>{const[x,y]=flagAt(p);return[x,y,Math.max(p.br?34:24,20/k)]});for(let n=0,mv=1;mv&&n<60;n++){mv=0;for(let i=0;i<o.length;i++)for(let j=0;j<i;j++){const a=o[i],b=o[j],w=Math.max(a[2],b[2]),dx=a[0]-b[0]||.1,dy=a[1]-b[1]||.1,ox=w*1.16-Math.abs(dx),oy=w*.64-Math.abs(dy);if(ox>.5&&oy>.5){mv=1;if(ox<oy){a[0]+=ox/2*Math.sign(dx);b[0]-=ox/2*Math.sign(dx)}else{a[1]+=oy/2*Math.sign(dy);b[1]-=oy/2*Math.sign(dy)}}}}return o}
const flagAt=p=>{const t=(p.leaf||p.br)?.t,b=p.box;if(p.limb?.fl)return p.limb.fl;if(p.limb)return[p.limb.m[0],p.limb.m[1]+p.limb.h/2+1];if(p.leaf?.live)return p.leaf.fl;if(!t)return[b[0]+b[2]/2,b[1]+b[3]+2];const a=t.a*Math.PI/180;return[t.x,t.y+Math.min((Math.abs(t.w*Math.sin(a))+Math.abs(t.h*Math.cos(a)))/2,t.h/2/Math.max(Math.abs(Math.cos(a)),.01))+2]};
function sharp(){const k=v.k,x0=-v.x/k,y0=-v.y/k,x1=x0+vw/k,y1=y0+vh/k,see=(x,y,w,h)=>x<x1&&y<y1&&x+w>x0&&y+h>y0;
 cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle='#8fd2f7';cx.fillRect(0,0,vw,vh);
 if(vh>H*k){cx.fillStyle='#557f22';cx.fillRect(0,v.y+H*k-1,vw,vh)}
 const base=()=>cx.setTransform(dpr*k,0,0,dpr*k,dpr*v.x,dpr*v.y);base();
 // the drawing keeps its own edges; sky and grass carry on past them on wide screens
 let g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fd2f7');g.addColorStop(.35,'#c3e6fb');g.addColorStop(.8,'#eef7fd');cx.fillStyle=g;const L=Math.min(0,x0),R=Math.max(W,x1);cx.fillRect(L,0,R-L,H);
 cx.lineCap='round';cx.lineJoin='round';
 for(const q of S.bg){
  if(q[0]=='r'){if(see(q[1]-q[3],q[2]-q[4],q[3]*2,q[4]*2)){cx.save();cx.translate(q[1],q[2]);cx.scale(1,q[4]/q[3]);cx.fillStyle=rad(0,0,q[3],0,0,rgba(q[5],q[6]),rgba(q[5],0));cx.fillRect(-q[3],-q[3],q[3]*2,q[3]*2);cx.restore()}}
  else if(q[0]=='e'){cx.fillStyle=q[5];cx.beginPath();cx.ellipse(q[1],q[2],q[3],q[4],0,0,7);cx.fill()}
  else if(q[0]=='g'){const[,x,y,r,c]=q;if(see(x-r,y-r,2*r,2*r)){cx.fillStyle=rad(x,y,r,x-r*.2,y-r*.5,c[0],c[1]);cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}}
  else if(q[0]=='p'){let f=q[2];if(f=='GRASS'){f=cx.createLinearGradient(0,3900,0,H);f.addColorStop(0,'#9cc344');f.addColorStop(1,'#557f22')}cx.fillStyle=f;cx.fill(q[1]);
   const y=f===q[2]?q[3]:3925;if(x0<0)cx.fillRect(x0,y,-x0+1,H-y);if(x1>W)cx.fillRect(W-1,y,x1-W+1,H-y)}
  else if(y1>3900){cx.globalAlpha=q[4];cx.strokeStyle=q[2];cx.lineWidth=q[3];cx.stroke(q[1]);cx.globalAlpha=1}}
 cx.save();cx.translate(2080,4350);cx.scale(1,.1);cx.fillStyle=rad(0,0,900,0,0,'rgba(28,47,12,.6)','rgba(28,47,12,0)');cx.fillRect(-900,-900,1800,1800);cx.restore();
 cx.strokeStyle='#10240f';for(const t of S.twigs)if(see(...t[2])&&!hidden(t)){cx.lineWidth=t[1];cx.stroke(t[0])}
 cx.strokeStyle='#1a0d07';cx.lineWidth=7;for(const l of S.limbs)cx.stroke(l.p);
 cx.save();cx.clip(S.tree,'evenodd');cx.fillStyle='#80573d';cx.fillRect(0,0,W,H);
 for(const[x,y,r,c]of S.blobs)if(see(x-r,y-r,2*r,2*r)){cx.fillStyle=rad(x,y,r,x,y,rgba(c,.9),rgba(c,0));cx.fillRect(x-r,y-r,2*r,2*r)}
 if(y1>2600)for(const[d,c,w,a]of S.bark){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.stroke(d)}
 cx.strokeStyle='#1d0e06';cx.globalAlpha=.13;cx.lineWidth=34;cx.stroke(S.tree);cx.globalAlpha=.16;cx.lineWidth=20;cx.stroke(S.tree);cx.globalAlpha=1;cx.restore();
 cx.strokeStyle='#1a0d07';cx.lineWidth=5;for(const d of S.divs)cx.stroke(d);for(const l of S.labels)cx.stroke(l.d);cx.lineWidth=7;cx.stroke(S.tree);
 cx.fillStyle='#fff8ec';cx.lineWidth=6;for(const d of S.stumps){cx.fill(d);cx.stroke(d)}
 for(const l of S.limbs)if(see(...l.b)){cx.save();cx.clip(l.p);cx.fillStyle=l.c;cx.fill(l.p);cx.strokeStyle='#1d0e06';cx.globalAlpha=.16;cx.lineWidth=l.lw;cx.stroke(l.p);if(l.lw>8){cx.lineWidth=l.lw*.55;cx.stroke(l.p)}cx.restore();if(l.j){cx.fillStyle=l.c;cx.fill(l.j);cx.strokeStyle='#1a0d07';cx.lineWidth=5;cx.stroke(l.j)}}
 const hit=new Set(hits.map(p=>p.id));
 cx.strokeStyle='#10240f';for(const s of S.stems){cx.lineWidth=4*s[1];cx.stroke(s[0])}
 for(const l of S.leaves){const b=l.b;if(!see(...b))continue;const h=hit.has(l.pid);g=cx.createLinearGradient(0,b[1],0,b[1]+b[3]);g.addColorStop(0,h?'#fff27a':l.ask?'#ffd9a0':'#63e276');g.addColorStop(1,h?'#ffc928':l.ask?'#f5a94b':'#2fc046');cx.fillStyle=g;cx.strokeStyle=h?'#7a3b00':'#0b3315';cx.lineWidth=5*Math.max(l.z||1,.55);cx.fill(l.p);cx.stroke(l.p)}
 const col={w:'#fff',y:'#ffe62e',k:'#07180b'};
 const put=(t,dx,dy,f,a)=>{const gl=S.gl[t.f+t.s],b=gl.b;cx.save();cx.translate(t.x+dx,t.y+dy);cx.rotate(t.a*Math.PI/180);cx.scale(t.k,t.k);cx.translate(-(b[0]+b[2])/2,-(b[1]+b[3])/2);cx.globalAlpha=a;cx.fillStyle=f;cx.fill(gl.p);cx.restore()};
 for(const t of S.texts){const T=t.t=="title",r=t.r2*(T?ti.z:1);if(!see(t.x-r,(T?ti.y:t.y)-r,2*r,2*r)||r*k<2||S.moved.has(t.s))continue;
  if(t.t=='title'){const gl=S.gl[t.f+t.s],b=gl.b;cx.save();cx.translate(t.x,ti.y);cx.scale(ti.z,ti.z);cx.translate(-(b[0]+b[2])/2,-(b[1]+b[3])/2);cx.lineJoin='round';
   // the calligraphy in the browns of the branches, shaded along its arch, with a dark walnut rim
   const[gx,gy,r0,r1]=gl.r,g=cx.createRadialGradient(gx,gy,r1,gx,gy,r0);[[0,'#f0cfa6'],[.3,'#dcae7e'],[.6,'#c08a5c'],[1,'#94603c']].forEach(s=>g.addColorStop(...s));
   cx.strokeStyle='#24120a';cx.lineWidth=29;cx.lineJoin='miter';cx.miterLimit=2.5;cx.stroke(gl.p);cx.fillStyle=g;cx.fill(gl.p);cx.restore();continue}
  if(t.t=='title'||t.t=='trunk'||t.t=='credit'){const n=t.t=='credit'?5:9;put(t,n,n,t.t=='trunk'?'#1a0d07':'#12222e',.55)}else if(t.t!='leaf'&&!t.o?.name)put(t,2,2.5,'#1a0d07',.6);
  const f=t.o&&hit.has(t.o.pid)&&t.t=='branch'?'#ffe62e':t.t=='trunk'&&hit.has('1')?'#ffe62e':t.o&&S.whites.has(t.o.pid)?'#fff':col[t.c];if(t.o?.name)say(t.o.name,t.x,t.y,t.a*Math.PI/180,t.w,t.h,f);else put(t,0,0,f,1)}
 for(const l of S.leaves)if(l.live&&see(...l.b)&&k*30>4)say(by[l.pid].n||'؟',l.m[0],l.m[1],l.a,27*l.z,16*l.z,'#07180b')
 for(const l of S.labels)if(see(...l.b)&&l.h*k>2){const n=by[l.pid].n;say(n,l.x+2,l.y+2.5,l.a,l.w,l.h,'rgba(26,13,7,.6)');say(n,l.x,l.y,l.a,l.w,l.h,'#ffe62e');if(l.date){put(l.date,2,2.5,'#1a0d07',.6);put(l.date,0,0,'#fff',1)}}
 for(const l of S.limbs)if(see(...l.b)&&l.h*k>2){const n=by[l.pid].n||'؟';say(n,l.m[0]+.9,l.m[1]+1.1,l.a,l.w,l.h,'rgba(26,13,7,.7)');say(n,l.m[0],l.m[1],l.a,l.w,l.h,l.yl||hit.has(l.pid)?'#ffe62e':'#fff');if(l.date){const d=l.date;say(d.s,d.m[0]+1.6,d.m[1]+2,l.a,d.w,d.h,'rgba(26,13,7,.6)');say(d.s,...d.m,l.a,d.w,d.h,'#fff')}}
 {if(S.fk!=k||S.fn!=S.martyrs){S.fk=k;S.fn=S.martyrs;S.fs=spread(k)}for(const[x,y,w]of S.fs)if(see(x-w,y,w*2,w))flag(x,y,w)}
 const c=cur;if(c&&c.box&&c.id!='1'){const b=c.box,p=14;cx.strokeStyle='#e0231c';cx.lineWidth=Math.max(4,3/k);cx.beginPath();cx.ellipse(b[0]+b[2]/2,b[1]+b[3]/2,b[2]/2*1.2+p,b[3]/2*1.2+p,0,0,7);cx.stroke()}
}
function zoomAt(x,y,f){used=true;const k0=v.k;v.k=Math.max(fitK()*.9,Math.min(MAX,k0*f));const r=v.k/k0;v.x=x-(x-v.x)*r;v.y=y-(y-v.y)*r;clamp();draw()}
const stop=()=>cancelAnimationFrame(anim);
function fly(x,y,k,cy=vh/2){stop();used=true;k=Math.max(fitK()*.9,Math.min(MAX,k));const a={x:(vw/2-v.x)/v.k,y:(cy-v.y)/v.k,k:v.k},t0=performance.now(),D=calm?1:650;
 const st=n=>{const t=Math.max(0,Math.min(1,(n-t0)/D)),e=t<.5?4*t*t*t:1-(-2*t+2)**3/2;v.k=a.k*(k/a.k)**e;v.x=vw/2-(a.x+(x-a.x)*e)*v.k;v.y=cy-(a.y+(y-a.y)*e)*v.k;clamp();draw();if(t<1)anim=requestAnimationFrame(st)};anim=requestAnimationFrame(st)}
const focus=p=>{const b=p.box;if(b)fly(b[0]+b[2]/2,b[1]+b[3]/2,Math.min(vw,vh)*.2/Math.max(b[2],b[3],30),$('sheet').hidden||vw>=900?vh/2:vh*.2)};
const all=()=>{fly(W/2,(H-SKY)/2,fitK());setTimeout(()=>used=false,700)};
const p2=s=>new Path2D(s);
function leafPath(x,y,a,l,w){const c=Math.cos(a),s=Math.sin(a),h=w/2,P=[[0,0],[-l*.16,-h*.35],[-l*.1,-h*1.12],[l*.22,-h],[l*.55,-h*.92],[l*.82,-h*.34],[l,0],[l*.82,h*.34],[l*.55,h*.92],[l*.22,h],[-l*.1,h*1.12],[-l*.16,h*.35],[0,0]].map(([u,q])=>[x+u*c-q*s,y+u*s+q*c]);
 let d=`M${P[0]}`;for(let i=1;i<13;i+=3)d+=`C${P[i]} ${P[i+1]} ${P[i+2]}`;const X=P.map(q=>q[0]),Y=P.map(q=>q[1]),x0=Math.min(...X),y0=Math.min(...Y);return{p:p2(d),b:[x0-3,y0-3,Math.max(...X)-x0+6,Math.max(...Y)-y0+6]}}
const mid=b=>[b[0]+b[2]/2,b[1]+b[3]/2];
// a coarse picture of every descent line, so that a new leaf never covers one
const Q=3,iw=Math.ceil(W/Q),ih=Math.ceil(H/Q),ic=document.createElement('canvas');let ix=null,ink=null,wd=null;
const oc=document.createElement('canvas').getContext('2d');
function inkStart(){{const c=document.createElement('canvas');c.width=iw;c.height=ih;const x=c.getContext('2d',{willReadFrequently:true});x.scale(1/Q,1/Q);x.fill(S.tree,'evenodd');for(const l of S.limbs)x.fill(l.p);wd=x.getImageData(0,0,iw,ih).data}
 ic.width=iw;ic.height=ih;ix=ic.getContext('2d',{willReadFrequently:true});ix.scale(1/Q,1/Q);ix.lineCap='round';ix.strokeStyle='#000';for(const t of S.twigs)if(!hidden(t)){ix.lineWidth=t[1];ix.stroke(t[0])}ink=null}
const lines=()=>ink||(ink=ix.getImageData(0,0,iw,ih).data),lineAt=(x,y)=>lines()[((y/Q|0)*iw+(x/Q|0))*4+3]>70;
const hidden=t=>S.hide.some(h=>t[2][0]>=h[0]&&t[2][1]>=h[1]&&t[2][0]+t[2][2]<=h[2]&&t[2][1]+t[2][3]<=h[3]);
const woodAt=(x,y)=>x>0&&y>0&&x<W&&y<H&&wd[((y/Q|0)*iw+(x/Q|0))*4+3]>100;
const curve=(sx,sy,x,y)=>[(sx+x)/2+(y-sy)*.12,(sy+y)/2-(x-sx)*.12];
const centre=(x,y,a,z)=>[x+Math.cos(a)*22*z,y+Math.sin(a)*22*z];
const covers=(x,y,a,z)=>{const m=centre(x,y,a,z),R=25*z;for(let u=-R;u<=R;u+=Q)for(let w=-R;w<=R;w+=Q)if(u*u+w*w<=R*R&&lineAt(m[0]+u,m[1]+w))return true;return false};
// free patch of sky near the father: [base x, base y, angle, stem x, stem y, size]
function place(f,skip){const c=f.box?mid(f.box):[2070,2560];let best=null;const L=S.leaves.filter(l=>l!==skip&&Math.hypot(l.b[0]-c[0],l.b[1]-c[1])<720);
 for(const[z,pen]of[[1,0],[.8,40],[.62,85],[.5,130]])for(let r=f.leaf?34:28;r<520&&(!best||r+pen<best.cost);r+=9)for(let i=0;i<36;i++){const a=i/36*Math.PI*2,x=c[0]+Math.cos(a)*r,y=c[1]+Math.sin(a)*r,m=centre(x,y,a,z);if(m[1]>3545||m[1]<700||m[0]<60||m[0]>W-60)continue;
  const R=26*z;if(L.some(l=>{const b=l.b,u=Math.max(b[0]-m[0],0,m[0]-b[0]-b[2]),w=Math.max(b[1]-m[1],0,m[1]-b[1]-b[3]);return u*u+w*w<R*R}))continue;
  let bad=woodAt(...m);for(let k=0;k<8&&!bad;k++)bad=woodAt(m[0]+Math.cos(k*.785)*R*1.1,m[1]+Math.sin(k*.785)*R*1.1);if(bad||covers(x,y,a,z))continue;
  let cost=r+pen,was=true,wood=!f.leaf;const q=curve(c[0],c[1],x,y),fb=f.box,n=Math.ceil(r/3);for(let t=1;t<n&&(!best||cost<best.cost);t++){const e=t/n,X=(1-e)**2*c[0]+2*e*(1-e)*q[0]+e*e*x,Y=(1-e)**2*c[1]+2*e*(1-e)*q[1]+e*e*y;
   if(fb&&X>fb[0]-4&&X<fb[0]+fb[2]+4&&Y>fb[1]-4&&Y<fb[1]+fb[3]+4)continue;const k=lineAt(X,Y);if(k&&!was)cost+=130;was=k;const d=woodAt(X,Y);if(d&&!wood)cost+=260;wood=d;if(t%3==0){if(L.some(l=>l!==f.leaf&&X>l.b[0]&&X<l.b[0]+l.b[2]&&Y>l.b[1]&&Y<l.b[1]+l.b[3]&&oc.isPointInPath(l.p,X,Y)))cost+=90;if(d)cost+=6}}
  if(!best||cost<best.cost)best={cost,pos:[x,y,a,c[0],c[1],z].map(g=>+g.toFixed(2))}}
 return best&&best.pos}
function addLeaf(p,pos){const[x,y,a,sx,sy,z=1]=pos,g=leafPath(x,y,a,46*z,34*z),l={...g,pid:p.id,live:1,ask:!p.n,z,fl:[x+Math.cos(a)*48*z,y+Math.sin(a)*48*z-6],a:Math.cos(a)<0?a+Math.PI:a,m:[x+Math.cos(a)*18*z,y+Math.sin(a)*18*z]};S.leaves.push(l);p.leaf=l;p.box=l.b;
 const q=curve(sx,sy,x,y),d=p2(`M${sx} ${sy}Q${q[0]} ${q[1]} ${x} ${y}`);S.stems.push([d,Math.max(z,.6)]);ix.lineWidth=4;ix.stroke(d);ink=null}
// a new wooden branch: l = [root x, root y, tip x, tip y, root width, tip width]; hide = old line work it replaces
function addLimb(p,o){if(o.q)return addBough(p,o);const[x0,y0,x1,y1,w0,w1]=o.l,a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0),c=Math.cos(a),n=Math.sin(a),P=(u,w)=>`${(x0+u*c-w*n).toFixed(1)} ${(y0+u*n+w*c).toFixed(1)}`,h=w0/2,t=w1/2;
 const d=`M${P(0,-h)}C${P(L*.35,-h*.8)} ${P(L*.7,-t)} ${P(L-t*.5,-t)}Q${P(L,-t)} ${P(L,-t*.5)}L${P(L,t*.5)}Q${P(L,t)} ${P(L-t*.5,t)}C${P(L*.7,t)} ${P(L*.35,h*.8)} ${P(0,h)}Z`,k=Math.max(w0,w1)/2+3;
 const b=[Math.min(x0,x1)-k,Math.min(y0,y1)-k,Math.abs(x1-x0)+2*k,Math.abs(y1-y0)+2*k],f=o.f||.56;if(o.y)p.y=o.y;
 p.limb={p:p2(d),b,pid:p.id,a:Math.abs(a)>Math.PI/2?a+Math.PI:a,m:[x0+(x1-x0)*f,y0+(y1-y0)*f],w:L*(o.tw||.76),h:w1*.72,yl:o.yl,date:o.date&&{s:o.date,m:[x0+(x1-x0)*o.df,y0+(y1-y0)*o.df],w:L*o.dw,h:w1*.6},hide:o.hide,c:o.c||'#7f5c3a',lw:Math.max(5,w0*.3),j:o.j?p2(`M${P(1,-h)}Q${P(-w0*.22,0)} ${P(1,h)}`):null};p.box=b;S.limbs.push(p.limb)}
// the same, but bent: q = the point the limb leans towards
function addBough(p,o){const[x0,y0,x1,y1,w0,w1]=o.l,[qx,qy]=o.q,at=t=>{const u=1-t;return[u*u*x0+2*u*t*qx+t*t*x1,u*u*y0+2*u*t*qy+t*t*y1,Math.atan2(u*(qy-y0)+t*(y1-qy),u*(qx-x0)+t*(x1-qx))]},A=[],B=[],X=[],Y=[],N=16;let L=0;
 for(let i=0;i<=N;i++){const t=i/N,[x,y,a]=at(t),h=(w0+(w1-w0)*t**.8)/2,c=Math.cos(a),n=Math.sin(a);if(i)L+=Math.hypot(x-X[i-1],y-Y[i-1]);X.push(x);Y.push(y);A.push(`${(x+n*h).toFixed(1)} ${(y-c*h).toFixed(1)}`);B.unshift(`${(x-n*h).toFixed(1)} ${(y+c*h).toFixed(1)}`)}
 const k=Math.max(w0,w1)/2+3,b=[Math.min(...X)-k,Math.min(...Y)-k,Math.max(...X)-Math.min(...X)+2*k,Math.max(...Y)-Math.min(...Y)+2*k],[mx,my,a]=at(o.f||.56),[,,a0]=at(0),h=w0/2,c=Math.cos(a0),n=Math.sin(a0),P=(u,w)=>`${(x0+u*c-w*n).toFixed(1)} ${(y0+u*n+w*c).toFixed(1)}`;
 p.limb={p:p2(`M${A.join('L')}L${B.join('L')}Z`),b,pid:p.id,a:Math.abs(a)>Math.PI/2?a+Math.PI:a,m:[mx,my],w:L*(o.tw||.6),h:(w0+w1)/2*.66,c:o.c||'#7f5c3a',lw:Math.max(5,w0*.3),j:o.j?p2(`M${P(1,-h)}Q${P(-w0*.22,0)} ${P(1,h)}`):null};{const l=p.limb,e=Math.abs(Math.cos(a)),g=Math.abs(Math.sin(a)),q=l.w*e+l.h*g,z=l.w*g+l.h*e;p.box=[mx-q/2,my-z/2,q,z]}{const e=Math.sign(Math.cos(a))||1,j=L*(o.tw||.6)/2+17;p.limb.fl=[mx+Math.cos(a)*j,my+Math.sin(a)*j-6]}S.limbs.push(p.limb)}
// a name written on wood that is already drawn: t = [x, y, angle, width, height], d = dividing line, white = main name it takes over from
function addLabel(p,o){const[x,y,a,w,h]=o.t,c=Math.abs(Math.cos(a)),n=Math.abs(Math.sin(a)),W2=w*c+h*n,H2=w*n+h*c;p.box=[x-W2/2,y-H2/2,W2,H2];S.labels.push({x,y,a,w,h,d:p2(o.d),white:o.white,b:p.box,pid:p.id,date:o.date,moved:o.date&&o.date.s});if(o.y){p.y=o.y;if(by[o.white])delete by[o.white].y}}
function build(){// apply saved changes over the original tree
 S.leaves=base.leaves.slice();S.stems=[];S.limbs=[];S.labels=[];by={};kids={};for(const l of S.leaves){delete l.name;delete l.pid}for(const b of base.branches){delete b.name;delete b.pid}
 for(const o of base.people){const p={...o};by[p.id]=p;if(p.r){const t=p.r[0]=='l'?base.leaves[+p.r.slice(1)]:base.branches[+p.r.slice(1)];t.pid=p.id;p.box=t.b;if(p.r[0]=='l')p.leaf=t;else p.br=t}}
 by['1'].box=[1790,3780,570,340];
 for(const c of chg){let p=by[c.id];if(!p){if(!c.added)continue;p=by[c.id]={id:c.id,n:'',p:c.parent,pos:c.pos,neu:1}}if(c.name){if(p.n!=c.name){const t=p.leaf||p.br;if(t)t.name=c.name}p.n=c.name}if(c.parent&&by[c.parent]&&!chain(by[c.parent]).includes(p)){p.p=c.parent;delete p.g}if(c.pos)p.pos=c.pos;if(c.mark)p.m=c.mark}
 for(const p of Object.values(by)){(kids[p.p]||=[]).push(p);p.s=norm(chain(p).map(q=>q.n).join(' '))}
 const ord=(a,b)=>{const x=a.id.split('.').map(Number),y=b.id.split('.').map(Number);for(let i=0;i<9;i++)if(x[i]!==y[i])return(x[i]||1e6)-(y[i]||1e6);return 0};for(const k in kids)kids[k].sort(ord);
 for(const p of Object.values(by))if(!p.box&&by[p.p]&&p.pos?.[7]){const o=p.pos[7];if(o.l)addLimb(p,o);else if(o.t)addLabel(p,o)}
 S.whites=new Set(S.labels.map(l=>l.white));S.moved=new Set(S.labels.map(l=>l.moved).filter(Boolean));
 S.hide=S.limbs.map(l=>l.hide).filter(Boolean);inkStart();
 for(const p of Object.values(by))if(!p.box&&by[p.p]){const q=p.pos&&(p.pos[6]||!covers(p.pos[0],p.pos[1],p.pos[2],p.pos[5]||1))?p.pos:place(by[p.p]);if(q)addLeaf(p,q)}
 S.martyrs=Object.values(by).filter(p=>p.m?.state=='martyr'&&p.box);draw()}
function pick(sx,sy){const x=(sx-v.x)/v.k,y=(sy-v.y)/v.k,s=14/v.k;for(let i=S.leaves.length;i--;){const l=S.leaves[i],b=l.b;if(x>b[0]&&y>b[1]&&x<b[0]+b[2]&&y<b[1]+b[3]&&oc.isPointInPath(l.p,x,y))return by[l.pid]}
 for(const l of S.limbs)if(oc.isPointInPath(l.p,x,y))return by[l.pid];
 let best=null;for(const b of[...S.branches,...S.labels]){const q=b.b,d=Math.hypot(Math.max(q[0]-x,0,x-q[0]-q[2]),Math.max(q[1]-y,0,y-q[1]-q[3]));if(d<Math.min(s,30)&&(!best||d<best[0]))best=[d,b]}if(best)return by[best[1].pid];const r=by['1'].box;return x>r[0]&&y>r[1]&&x<r[0]+r[2]&&y<r[1]+r[3]?by['1']:null}
/* ---------- panels ---------- */
const sheet=$('sheet');function show(...c){sheet.replaceChildren(el('button',{className:'x',on:close,'aria-label':'إغلاق'},'×'),...c.flat(9).filter(Boolean));sheet.hidden=false;sheet.scrollTop=0}
function close(){sheet.hidden=true;cur=null;hits=[];clamp();draw()}
const data=p=>adm?(adm.full[p.id]||{}):(prof[p.id]||{});
const chips=a=>el('div',{className:'chips'},a.map(p=>el('button',{on:()=>open(p)},nm(p))));
function open(p,move=true){cur=p;hits=chain(p);$('res').hidden=true;const d=data(p),c=chain(p),f=by[p.p],k=kids[p.id]||[],sib=f?(kids[f.id]||[]).filter(q=>q!==p):[],m=p.m||{},dead=m.state=='dead'||m.state=='martyr';
 const tel=digits(d.phone||'').replace(/[^\d+]/g,''),wa=tel.replace(/^\+|^00/,'');
 const line=(t,x)=>x?[el('dt',{},t),el('dd',{},x)]:[];
 show(el('div',{className:'who'},d.photo&&/^data:image\/jpeg;base64,/.test(d.photo)?el('img',{src:d.photo,alt:''}):null,el('div',{},el('h2',{},!p.n&&f?'اسم مطلوب: ابن '+full(f):p.p?full(p):nm(p)),p.k?el('div',{className:'sub'},'الملقب '+p.k):null,
   m.state=='martyr'?el('span',{className:'tag'},el('span',{className:'flag',role:'img','aria-label':'علم فلسطين'}),'الشهيد، رحمه الله'):m.state=='dead'?el('span',{className:'tag'},'رحمه الله'):null,!p.p&&p.id!='1'?el('span',{className:'tag'},'نسبه قيد المراجعة'):null)),
  m.seek&&p.n?el('div',{className:'card'},el('p',{},'نبحث عن أسماء هذا الفرع. إن كنت منه أو تعرف أحدًا من أبنائه، فراسلنا ولو باسم واحد.'),$('wa').getAttribute('href')?el('a',{className:'b',target:'_blank',rel:'noopener',href:$('wa').href.split('?')[0]+'?text='+encodeURIComponent('السلام عليكم، عندي أسماء من فرع '+full(p)+': ')},'أرسل الأسماء على واتساب'):null):null,
  m.note||m.date?el('p',{className:'sub'},[m.note,m.date].filter(Boolean).join('، ')):null,
  el('dl',{},line('سنة الميلاد',d.born||p.y&&String(p.y)),line('المهنة',d.job),line('الإقامة',[d.city,d.country].filter(Boolean).join('، ')),line('البريد',d.email&&el('a',{href:'mailto:'+encodeURIComponent(d.email).replace('%40','@')},d.email)),line('التلفون',tel&&el('span',{dir:'ltr'},d.phone))),
  tel?el('div',{className:'chips'},el('a',{className:'b',href:'tel:'+tel},'اتصال'),/^(\+|00)/.test(tel)?el('a',{className:'b',href:'https://wa.me/'+wa,target:'_blank',rel:'noopener'},'واتساب'):null):null,
  c.length>1?[el('h3',{},'خط النسب'),chips(c.slice(1))]:null,k.length?[el('h3',{},`الأبناء (${k.length})`),chips(k)]:null,sib.length?[el('h3',{},`الإخوة (${sib.length})`),chips(sib)]:null,
  adm&&p.n&&p.id!='1'?el('div',{className:'acts'},el('button',{className:'p',on:()=>mine(p,true)},adm.full[p.id]?.photo?'تعديل الصورة والبيانات':'إضافة صورة وبيانات')):null,
  adm?admCard(p):null,
  el('div',{className:'acts'},p.id=='1'?null:!p.n?el('button',{className:'p',on:()=>ask(p,'missing')},'أعرف هذا الاسم'):[dead?null:el('button',{className:adm?'':'p',on:()=>mine(p)},'هذه ورقتي: أضف بياناتي'),el('button',{on:()=>ask(p,'child')},'أضف ابنًا ناقصًا'),(!dead&&!k.length)||k.some(q=>!gone(q)&&!(kids[q.id]||[]).length)?el('button',{on:()=>house(p,!!adm)},adm?'أعمار الأسرة وبلدها':'أعمار أسرتي وبلدها'):null,el('button',{on:()=>ask(p,'fix')},p.p?'صحّح هذا الاسم':'أعرف نسب هذا الشخص')],el('button',{on:()=>share(p,()=>open(p,false))},'مشاركة هذه الورقة')));
 if(move)focus(p);draw()}
const field=(t,id,p={})=>[el('label',{htmlFor:id},t),el('input',{id,...p})];
const sender=()=>{const o={name:$('s_n').value.trim(),phone:digits($('s_p').value.trim())};mem.set('me',JSON.stringify(o));return o};
const senderF=()=>{let o={};try{o=JSON.parse(mem.get('me')||'{}')}catch{}return[field('اسمك أنت','s_n',{value:o.name||'',autocomplete:'name',maxLength:80}),field('رقمك للتأكد منك (يراه المسؤول فقط)','s_p',{value:o.phone||'',type:'tel',dir:'ltr',autocomplete:'tel',maxLength:30})]};
const lock=async(b,f)=>{b.disabled=true;try{await f()}finally{b.disabled=false}};
const sent=p=>show(el('h2',{},'وصل طلبك'),el('p',{},'سيظهر في الشجرة بعد مراجعة المسؤول وموافقته.'),el('div',{className:'acts'},el('button',{className:'p',on:()=>open(p)},'تم')));
function ask(p,kind){const T={child:['إضافة ابن إلى '+nm(p),'اسم الابن'],fix:['تصحيح: '+nm(p),'الاسم الصحيح'],missing:['الاسم المطلوب','الاسم']}[kind],ex=kind=='missing'&&by[p.p]?'ابن '+full(by[p.p]):full(p);
 show(el('h2',{},T[0]),el('p',{className:'sub'},ex),field(T[1],'a_n',{maxLength:60,autocomplete:'off'}),kind=='child'?el('p',{className:'sub'},'لأكثر من ابن: أرسل طلبًا لكل اسم.'):null,el('label',{htmlFor:'a_t'},'ملاحظة (اختياري)'),el('textarea',{id:'a_t',rows:2,maxLength:400}),senderF(),
  el('div',{className:'acts'},el('button',{className:'p',on:e=>lock(e.target,async()=>{const name=$('a_n').value.trim(),note=$('a_t').value.trim();if(!name&&(kind!='fix'||!note))return toast('اكتب الاسم أولًا');if(!$('s_n').value.trim())return toast('اكتب اسمك أنت');
   const r=await rpc('ft_submit',{p_code:code,p_kind:kind,p_person:p.id,p_payload:{name,note},p_sender:sender(),p_owner:mem.get('own')});r.ok?sent(p):toast(why(r))})},'إرسال للمسؤول'),el('button',{on:()=>open(p,false)},'رجوع')))}
const FL=[['phone','التلفون مع مفتاح الدولة، مثل ‎+20',{type:'tel',dir:'ltr',autocomplete:'tel',maxLength:24}],['email','البريد الإلكتروني',{type:'email',dir:'ltr',autocomplete:'email',maxLength:120}],['city','المدينة',{maxLength:60}],['country','البلد',{maxLength:60}],['job','المهنة',{maxLength:80}],['born','سنة الميلاد',{inputMode:'numeric',dir:'ltr',maxLength:4}]];
async function shrink(f){const u=URL.createObjectURL(f),i=new Image;i.src=u;await i.decode();const s=Math.min(i.naturalWidth,i.naturalHeight),c=document.createElement('canvas');for(const[n,q]of[[240,.75],[200,.65],[160,.6]]){c.width=c.height=n;c.getContext('2d').drawImage(i,(i.naturalWidth-s)/2,(i.naturalHeight-s)*.25,s,s,0,0,n,n);const d=c.toDataURL('image/jpeg',q);if(d.length<44000){URL.revokeObjectURL(u);return d}}return''}
async function mine(p,boss=false){const old=boss?{data:adm.full[p.id]||{},vis:Object.fromEntries(Object.keys(adm.full[p.id]||{}).map(k=>[k,k in(prof[p.id]||{})?'f':'a']))}:await rpc('ft_mine',{p_code:code,p_person:p.id,p_owner:mem.get('own'),p_delete:false}),d=old.data||{},vs=old.vis||{};let photo=d.photo||'';
 const vis=(id,def)=>el('select',{id:'v_'+id,'aria-label':'من يرى'},el('option',{value:'f',selected:(vs[id]||def)=='f'},'العائلة'),el('option',{value:'a',selected:(vs[id]||def)=='a'},'المسؤول'));
 const im=el('img',{alt:'',hidden:!photo,src:photo||'data:,',style:'width:76px;height:76px;flex:none;border-radius:50%;object-fit:cover'});
 show(el('h2',{},full(p)),el('p',{className:'sub'},boss?'اختر الصورة أو اكتب ما تعرفه، ثم احفظ. يظهر فورًا لأنك المسؤول.':'كل الخانات اختيارية. اختر لكل معلومة من يراها. لا تكتب رقم الهوية أو العنوان التفصيلي.'),
  el('label',{htmlFor:'p_ph'},'صورة شخصية'),el('div',{className:'f'},el('input',{id:'p_ph',type:'file',accept:'image/*',onchange:async e=>{const f=e.target.files[0];if(f)try{photo=await shrink(f);im.src=photo;im.hidden=$('p_x').hidden=!photo}catch{toast('تعذّرت قراءة الصورة')}}}),vis('photo','f')),el('div',{className:'row'},im,el('button',{className:'d n',hidden:!photo,id:'p_x',on:()=>{photo='';im.hidden=true;$('p_x').hidden=true;$('p_ph').value=''}},'إزالة الصورة')),
  FL.map(([k,t,a])=>[el('label',{htmlFor:'p_'+k},t),el('div',{className:'f'},el('input',{id:'p_'+k,value:d[k]||'',...a}),vis(k,k=='phone'||k=='email'?'a':'f'))]),
  el('label',{className:'c'},el('input',{type:'checkbox',id:'p_ad'}),el('span',{},boss?'الشخص بالغ وموافق على نشر صورته وبياناته، أو متوفى وأهله موافقون':'أنا صاحب هذه الورقة، وعمري 18 سنة أو أكثر')),boss?null:senderF(),
  el('div',{className:'acts'},el('button',{className:'p',on:e=>lock(e.target,async()=>{if(!$('p_ad').checked)return toast(boss?'أكّد الموافقة أولًا':'أكّد أنك صاحب الورقة وعمرك 18 أو أكثر');if(!boss&&!$('s_n').value.trim())return toast('اكتب اسمك');
    const o={},w={};for(const[k,t]of FL){const x=digits($('p_'+k).value.trim());if(x){o[k]=x;w[k]=$('v_'+k).value;if(k=='phone'&&!/^[+0-9 ()-]{6,24}$/.test(x))return toast('راجع رقم التلفون');if(k=='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x))return toast('راجع البريد');if(k=='born'&&!/^(18|19|20)\d\d$/.test(x))return toast('اكتب سنة الميلاد بأربعة أرقام')}}
    if(photo){o.photo=photo;w.photo=$('v_photo').value}if(!Object.keys(o).length&&!(boss&&adm.full[p.id]))return toast('اكتب معلومة واحدة على الأقل');
    if(boss){const r=await act('prof',{person:p.id,data:o,vis:w});if(r.ok){await sync();toast('حُفظ وظهر للعائلة');open(by[p.id],false)}return}
    const r=await rpc('ft_submit',{p_code:code,p_kind:'profile',p_person:p.id,p_payload:{adult:true,data:o,vis:w},p_sender:sender(),p_owner:mem.get('own')});r.ok?sent(p):toast(why(r))})},boss?'حفظ':'إرسال للمسؤول'),
   old.ok?el('button',{className:'d',on:e=>lock(e.target,async()=>{const r=await rpc('ft_mine',{p_code:code,p_person:p.id,p_owner:mem.get('own'),p_delete:true});if(r.ok){delete prof[p.id];if(adm)delete adm.full[p.id];toast('حُذفت بياناتك');open(p)}else toast(why(r))})},'حذف بياناتي الآن'):null,el('button',{on:()=>open(p,false)},'رجوع')))}
/* ---------- admin ---------- */
const act=async(a,p)=>{const r=await rpc('ft_admin',{p_token:tok,p_action:a,p});if(!r.ok){toast(why(r));if(r.why=='login'){tok='';mem.set('tok','');adm=null;badge()}}return r};
async function sync(){const r=await act('open',{});if(r.ok){adm=r;nums=r.nums||{};if(shown)setTimeout(count);prof=r.profiles;chg=r.changes;key=r.key;if(S)build();badge()}return r}
function badge(){const n=adm?adm.reqs.length:0;$('menu').replaceChildren('☰',...(n?[el('i',{},String(n))]:[]))}
let moving=null;
function moveTo(p,sx,sy){const x=(sx-v.x)/v.k,y=(sy-v.y)/v.k,f=by[p.p],c=f.box?mid(f.box):[2070,2560],a=Math.atan2(y-c[1],x-c[0]),z=p.leaf.z,P=[x-Math.cos(a)*22*z,y-Math.sin(a)*22*z,a,c[0],c[1],z,1].map(g=>+g.toFixed(2));
 moving=null;act('set',{person:p.id,added:!!p.neu,pos:P}).then(async r=>{if(r.ok){await sync();toast('انتقلت الورقة');cur=by[p.id];draw()}})}
function admCard(p){const m=p.m||{},st=el('select',{id:'m_s'},[['','غير محدد'],['dead','رحمه الله'],['martyr','شهيد']].map(([a,t])=>el('option',{value:a,selected:(m.state||'')==a},t)));
 const go=async(a,x)=>{const r=await act(a,x);if(r.ok){await sync();toast('حُفظ');if(by[p.id])open(by[p.id],false);else close()}};
 return el('details',{className:'card'},el('summary',{},'أدوات المسؤول'),p.g&&by[p.g]?el('div',{className:'acts'},el('p',{},'الأب المقترح: '+full(by[p.g])),el('button',{className:'p',on:()=>go('set',{person:p.id,parent:p.g})},'اعتماد هذا الأب')):null,
  p.id!='1'?[field('الاسم','m_n',{value:p.n,maxLength:60}),field('اختيار أب آخر: اكتب اسمه واسم أبيه','m_f',{oninput:e=>{const q=norm(e.target.value);$('m_r').replaceChildren(...(q.length<3?[]:Object.values(by).filter(x=>x!==p&&x.n&&x.s.startsWith(q)&&!chain(x).includes(p)).slice(0,8).map(x=>el('button',{on:()=>go('set',{person:p.id,parent:x.id})},full(x)))))}}),el('div',{id:'m_r',className:'chips'})]:null,
  el('label',{htmlFor:'m_s'},'الحالة'),st,field('التاريخ','m_d',{value:m.date||'',maxLength:30}),field('ملاحظة تظهر للعائلة','m_t',{value:m.note||'',maxLength:200}),el('label',{},el('input',{type:'checkbox',id:'m_k',checked:!!m.seek,style:'width:auto;margin-inline-end:8px'}),'نبحث عن أسماء هذا الفرع'),
  el('div',{className:'acts'},el('button',{className:'p',on:()=>go('set',{person:p.id,...(p.id!='1'&&$('m_n').value.trim()!=p.n?{name:$('m_n').value.trim()}:{}),mark:{state:$('m_s').value,date:$('m_d').value.trim(),note:$('m_t').value.trim(),...($('m_k').checked?{seek:1}:{})}})},'حفظ'),adm.full[p.id]?el('button',{className:'d',on:()=>go('delprof',{person:p.id})},'حذف بيانات التواصل'):null,p.leaf?.live&&p.p?el('button',{on:()=>{moving=p;close();focus(p);toast('اضغط على المكان الجديد للورقة')}},'تغيير مكان الورقة'):null,p.neu?el('button',{className:'d',on:()=>go('undo',{person:p.id})},'حذف هذه الورقة المضافة'):null))}
function inbox(){const K={profile:'بيانات شخصية',child:'ابن ناقص',fix:'تصحيح',missing:'اسم مطلوب',house:'أعمار وبلد'};
 show(el('h2',{},`الطلبات (${adm.reqs.length})`),adm.reqs.length?adm.reqs.map(r=>{const p=by[r.person],d=r.payload;let inp=null;
  const done=async(b,a)=>lock(b,async()=>{const x={id:r.id};if(a=='ok'){if(inp){x.name=inp.value.trim();if(r.kind!='fix'&&!x.name)return toast('اكتب الاسم')}if(r.kind=='child'&&p)x.pos=place(p)}const q=await act(a,x);if(q.ok||q.why=='gone'){await sync();toast(a=='ok'?'اعتُمد وظهر في الشجرة':'رُفض');inbox()}});
  return el('div',{className:'card'},el('span',{className:'tag'},K[r.kind]),el('p',{},p?(r.kind=='child'?'الأب: ':'')+(p.n?full(p):'ابن '+full(by[p.p])):'شخص غير موجود'),
   r.kind=='house'?el('dl',{},Object.entries(d.people||{}).map(([i,v])=>[el('dt',{},by[i]?.n||'؟'),el('dd',{},[[...AGE,['alive','حي'],['dead','متوفى'],['martyr','شهيد']].find(x=>x[0]==v.a)?.[1],PL.find(x=>x[0]==v.p)?.[1]].filter(Boolean).join('، '))])):r.kind=='profile'?[d.data.photo&&/^data:image\/jpeg;base64,/.test(d.data.photo)?el('img',{src:d.data.photo,alt:'',style:'width:76px;border-radius:12px'}):null,el('dl',{},[...FL.map(f=>[f[0],f[0]=='phone'?'التلفون':f[1]])].filter(([k])=>d.data[k]).map(([k,t])=>[el('dt',{},t),el('dd',{},d.data[k]+(d.vis[k]=='f'?'':' (لك فقط)'))]))]:[inp=el('input',{value:d.name,'aria-label':'الاسم',maxLength:60}),d.note?el('p',{},'ملاحظة: '+d.note):null],
   el('p',{className:'sub'},'المرسل: '+(r.sender.name||'؟')+(r.sender.phone?' · '+r.sender.phone:'')),
   el('div',{className:'row'},p?el('button',{className:'p',on:e=>done(e.target,'ok')},'قبول'):null,el('button',{className:'d',on:e=>done(e.target,'no')},'رفض'),p?el('button',{on:()=>open(p)},'عرض'):null))}):el('p',{},'لا توجد طلبات جديدة.'),el('div',{className:'acts'},el('button',{on:menu},'رجوع')))}
function list(t,sub,a){show(el('h2',{},`${t} (${a.length})`),el('p',{className:'sub'},sub),a.map(p=>el('button',{style:'display:block;width:100%;text-align:start;margin:6px 0',on:()=>open(p)},p.n?nm(p)+(p.g&&by[p.g]&&adm?'، المقترح: ابن '+full(by[p.g]):''):'ابن '+full(by[p.p]))),el('div',{className:'acts'},el('button',{on:menu},'رجوع')))}
/* ---------- sharing: only the admin's link carries the family code, after the #, so it never reaches any server ---------- */
const link=(c,p)=>{const h=[c?'c='+encodeURIComponent(c):'',p?'p='+p.id:''].filter(Boolean).join('&');return location.origin+location.pathname+(h?'#'+h:'')};
async function copy(t){try{await navigator.clipboard.writeText(t)}catch{const a=el('textarea',{value:t,style:'position:fixed;opacity:0'});document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast('نُسخ')}
function share(p,back){const direct=!!adm;let u=link('',p),ok=false;const who=p?full(p)+'، في شجرة العائلة':'شجرة عائلة آل '+FAM;
 const text=()=>`${who}\n${u}`+(direct&&ok?'\nيفتح مباشرة دون كود. للعائلة فقط، لا ترسله لغيرها.':'\nيفتح بكود العائلة.');
 const box=el('p',{className:'link',dir:'ltr'},u),info=el('p',{className:'sub',role:'status'},'');
 const upd=()=>{u=link(ok?code:'',p);box.textContent=u;info.textContent=ok?'رابط مباشر: من يضغط عليه يدخل فورًا دون كتابة الكود. أرسله للعائلة فقط.':'رابط عادي: يطلب كود العائلة عند الفتح.'};
 const sw=el('input',{type:'checkbox',checked:direct,disabled:true,onchange:e=>{ok=e.target.checked;upd()}});
 show(el('h2',{},p?'مشاركة هذه الورقة':'مشاركة التطبيق'),el('p',{className:'sub'},who),direct?el('label',{className:'c'},sw,el('span',{},'رابط مباشر دون كتابة الكود')):null,info,box,
  el('div',{className:'acts'},navigator.share?el('button',{className:'p',on:async()=>{try{await navigator.share({title:who,text:text()})}catch{}}},'مشاركة عبر أي تطبيق'):null,
   el('button',{className:'wa',on:()=>window.open('https://wa.me/?text='+encodeURIComponent(text()),'_blank','noopener')},'واتساب'),
   el('button',{className:'ms',on:async()=>{await copy(u);if(/Android|iPhone|iPad/i.test(navigator.userAgent)){location.href='fb-messenger://share/?link='+encodeURIComponent(u);toast('إن لم يفتح ماسنجر: الرابط منسوخ، الصقه في المحادثة')}else{window.open('https://www.messenger.com/','_blank','noopener');toast('نُسخ الرابط، الصقه في المحادثة')}}},'ماسنجر'),
   el('button',{on:()=>copy(u)},'نسخ الرابط'),el('button',{on:()=>copy(text())},'نسخ الرسالة كاملة'),el('button',{on:back},'رجوع')));
 upd();if(direct)(async()=>{const r=code?await rpc('ft_open',{p_code:code}):{ok:false};sw.disabled=!r.ok;ok=r.ok;sw.checked=ok;upd();if(!r.ok&&r.why!='net')info.textContent='الكود المحفوظ على هذا الجهاز قديم. اضبطه من «تغيير كود العائلة» لتوليد رابط مباشر.'})()}
function menu(){const A=Object.values(by),un=A.filter(p=>!p.n),ex=A.filter(p=>!p.p&&p.id!='1');
 show(el('h2',{},'شجرة عائلة آل '+FAM),el('p',{className:'sub'},`${A.filter(p=>p.n).length} اسمًا في الشجرة`),el('div',{className:'acts'},
  adm?[el('button',{className:'p',on:async()=>{await sync();inbox()}},`طلبات العائلة (${adm.reqs.length})`)]:null,
  el('button',{className:adm?'':'p',on:()=>share(null,menu)},'مشاركة التطبيق'),
  el('button',{on:numbers},'العائلة في أرقام'),
  el('button',{on:()=>list('أسماء مطلوبة','اضغط على الاسم الذي تعرفه.',un)},`أسماء مطلوبة (${un.length})`),
  el('button',{on:()=>list('نسب قيد المراجعة',adm?'افتح الاسم، ثم «أدوات المسؤول» لاعتماد الأب.':'أسماء في الشجرة لم يتأكد اسم والدها. ساعدنا إن كنت تعرف.',ex)},`نسب قيد المراجعة (${ex.length})`),
  el('button',{on:help},'كيف أستخدم التطبيق؟'),
  adm?[el('button',{on:setCode},'تغيير كود العائلة'),el('button',{className:'d',on:async()=>{await act('logout',{});tok='';mem.set('tok','');adm=null;badge();close();if(!code)location.reload()}},'خروج من الإدارة')]:el('button',{on:login},'دخول المسؤول'),
  el('button',{className:'d',on:()=>{mem.set('code','');mem.set('tok','');location.replace(location.pathname)}},'قفل التطبيق على هذا الجهاز')))}
/* ---------- the family in numbers: totals only, never who is where ---------- */
const AGE=[['child','أطفال (أقل من 18)'],['young','شباب (18 إلى 35)'],['adult','كبار (36 إلى 59)'],['old','كبار السن (60 فأكثر)']],PL=[['gz','قطاع غزة'],['wb','الضفة الغربية والقدس'],['eg','مصر'],['ly','ليبيا'],['jo','الأردن'],['qa','قطر'],['bh','البحرين'],['ae','الإمارات'],['sa','السعودية'],['xx','بلد آخر']];
const bars=(a,t)=>el('div',{className:'bars'},a.map(([n,v])=>[el('span',{},n),el('b',{},String(v)),el('i',{style:`--w:${Math.round(v/Math.max(1,t)*100)}%`})]));
// the counter under the search bar: every name on the tree, counted afresh whenever a name is added
let shown=0;function count(up){const n=Object.values(by).filter(p=>p.n).length,b=$('cnt'),put=x=>b.lastElementChild.textContent=x;b.hidden=false;b.setAttribute('aria-label','عدد أسماء العائلة الآن '+n+'، افتح العائلة في أرقام');const from=up?0:shown;shown=n;if(from==n||matchMedia('(prefers-reduced-motion: reduce)').matches)return put(n);const t0=performance.now(),T=up?1100:500,f=t=>{const u=Math.min(1,(t-t0)/T);put(shown==n?Math.round(from+(n-from)*(1-(1-u)**3)):shown);if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function numbers(){const A=Object.values(by).filter(p=>p.n),is=x=>A.filter(p=>p.m?.state==x).length,m=is('martyr'),d=is('dead'),al=nums.alive||0,sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0),ag=nums.age||{},pl=nums.place||{},na=sum(ag),np=sum(pl),ab=np-(pl.gz||0)-(pl.wb||0);
 const br=(kids['1']||[]).map(b=>[b.n,A.filter(p=>p===b||chain(p).includes(b)).length]).sort((x,y)=>y[1]-x[1]),rv=A.length-1-br.reduce((a,b)=>a+b[1],0),gen=Math.max(...A.filter(p=>chain(p).at(-1).id=='1').map(p=>chain(p).length)),big=(n,t,c)=>el('div',{className:'num '+(c||'')},el('b',{},String(n)),el('span',{},t));
 show(el('h2',{},'العائلة في أرقام'),el('p',{className:'sub'},'الأسماء المسجلة في الشجرة من الذكور. الأرقام تزيد كلما اكتملت المعلومات.'),
  el('div',{className:'nums'},big(A.length,'اسمًا مسجلًا'),big(gen,'أجيال'),big(m,'شهيدًا، رحمهم الله','mr'),d?big(d,'متوفى، رحمهم الله'):null,big(al,'سجّلوا بياناتهم')),
  el('h3',{},'الفخدات'),bars([...br,...(rv>0?[['نسبهم قيد المراجعة',rv]]:[])],Math.max(...br.map(b=>b[1]))),
  el('h3',{},'الأعمار'),na?[el('p',{className:'sub'},`عرفنا أعمار ${na} حتى الآن.`),bars(AGE.map(([k,t])=>[t,ag[k]||0]),na)]:el('p',{className:'sub'},'لم تُسجّل أعمار بعد.'),
  el('h3',{},'أماكن السكن'),np?[el('p',{className:'sub'},`عرفنا أماكن ${np} حتى الآن.`),bars([['قطاع غزة',pl.gz||0],['الضفة الغربية والقدس',pl.wb||0],['دول الشتات',ab]],np),ab?el('p',{className:'sub'},'الشتات: '+PL.slice(2).filter(([k])=>pl[k]).map(([k,t])=>t+' '+pl[k]).join('، ')):null]:el('p',{className:'sub'},'لم تُسجّل أماكن بعد.'),
  el('p',{className:'card'},'ساعدنا في إكمال الأرقام: افتح ورقتك واضغط «أعمار أسرتي وبلدها». تظهر للعائلة أعدادًا فقط، ولا يرى التفاصيل إلا المسؤول.'),el('div',{className:'acts'},el('button',{on:menu},'رجوع')))}
const gone=p=>p.m?.state=='dead'||p.m?.state=='martyr';
// one form for a father and his sons: age group and country of each
function house(p,boss){const R=[p,...(kids[p.id]||[])].filter(q=>q.n&&!gone(q)&&q.id!='1'),A0=[['','العمر؟'],...AGE,['alive','حي، والعمر غير معروف'],['dead','متوفى، رحمه الله'],['martyr','شهيد، رحمه الله']],P0=[['','البلد؟'],...PL],sel=(o,v,t,q)=>el('select',{'aria-label':t,...q},o.map(([a,b])=>el('option',{value:a,selected:a==(v||'')},b))),st=boss?adm.stat||{}:{};
 const rows=R.map(q=>({q,a:sel(A0,st[q.id]?.a,'عمر '+q.n),p:sel(P0,st[q.id]?.p,'بلد '+q.n)}));
 show(el('h2',{},boss?'أعمار الأسرة وبلدها':'أعمار أسرتي وبلدها'),el('p',{className:'sub'},full(p)),el('p',{},boss?'':'تظهر للعائلة أعدادًا فقط، ولا يرى التفاصيل إلا المسؤول.'),
  rows.length>1?[el('label',{},'بلد الجميع (ثم عدّل من يختلف)'),sel(P0,'','بلد الجميع',{onchange:e=>rows.forEach(x=>x.p.value=e.target.value)})]:null,
  rows.map(x=>el('div',{className:'card'},el('b',{},x.q===p?x.q.n:x.q.n+' '+p.n),el('div',{className:'two'},x.a,x.p))),boss?null:senderF(),
  el('div',{className:'acts'},el('button',{className:'p',on:e=>lock(e.target,async()=>{const o={};for(const x of rows)if(x.a.value||x.p.value)o[x.q.id]={...(x.a.value?{a:x.a.value}:{}),...(x.p.value?{p:x.p.value}:{})};if(!Object.keys(o).length)return toast('اختر العمر أو البلد أولًا');
    if(boss){const r=await act('house',{people:o});if(r.ok){await sync();toast('حُفظ');open(by[p.id],false)}return}
    if(!$('s_n').value.trim())return toast('اكتب اسمك أنت');const r=await rpc('ft_submit',{p_code:code,p_kind:'house',p_person:p.id,p_payload:{people:o},p_sender:sender(),p_owner:mem.get('own')});r.ok?sent(p):toast(why(r))})},boss?'حفظ':'إرسال للمسؤول'),el('button',{on:()=>open(p,false)},'رجوع')))}
const help=()=>show(el('h2',{},'كيف أستخدم التطبيق؟'),['حرّك الشجرة بإصبع، وكبّرها بإصبعين.','ابحث باسمك واسم والدك، مثل: محمد خالد.','اضغط على أي ورقة أو فرع لترى النسب والإخوة والأبناء.','افتح ورقتك واضغط «هذه ورقتي» لإضافة بياناتك، واختر من يراها.','لإضافة ابن ناقص: افتح ورقة الأب واضغط «أضف ابنًا ناقصًا».','لا يظهر أي تعديل قبل موافقة المسؤول.','لحذف بياناتك في أي وقت: افتح ورقتك من نفس الجهاز، ثم «هذه ورقتي»، ثم «حذف بياناتي».'].map(t=>el('p',{},'• '+t)),el('div',{className:'acts'},el('button',{on:menu},'رجوع')));
const setCode=()=>show(el('h2',{},'تغيير كود العائلة'),el('p',{className:'sub'},'سيُطلب الكود الجديد من الجميع عند الفتح التالي.'),field('الكود الجديد (5 على الأقل)','k_c',{autocomplete:'off',maxLength:40}),el('div',{className:'acts'},el('button',{className:'p',on:e=>lock(e.target,async()=>{const c=$('k_c').value,r=await act('code',{code:c});if(r.ok){code=c;mem.set('code',c);toast('تغيّر الكود');menu()}})},'حفظ'),el('button',{on:menu},'رجوع')));
const login=()=>show(el('h2',{},'دخول المسؤول'),field('كلمة الإدارة','k_a',{type:'password',autocomplete:'current-password'}),el('div',{className:'acts'},el('button',{className:'p',on:e=>lock(e.target,async()=>{const r=await rpc('ft_login',{p_admin:$('k_a').value});if(!r.ok)return toast(why(r));tok=r.token;mem.set('tok',tok);if((await sync()).ok)menu()})},'دخول'),el('button',{on:menu},'رجوع')));
/* ---------- search and touch ---------- */
function search(){const q=norm($('q').value);$('clr').hidden=!q;if(!q||!S){$('res').hidden=true;return}const t=q.split(' ');
 const a=Object.values(by).filter(p=>p.n&&(p.s.startsWith(q)||(t.length>1&&p.s.startsWith(t[0]+' ')&&t.every(w=>(' '+p.s+' ').includes(' '+w)))));a.sort((x,y)=>y.s.startsWith(q)-x.s.startsWith(q)||x.s.length-y.s.length);
 $('res').replaceChildren(...(a.length?a.slice(0,60).map(p=>el('button',{on:()=>{$('q').blur();open(p)}},p.p||p.id=='1'?full(p):nm(p)+' (نسبه قيد المراجعة)')):[el('p',{},'لا توجد نتيجة. جرّب الاسم الأول فقط.')]),...(a.length>60?[el('p',{className:'sub'},`و${a.length-60} غيرهم. أضف اسم الأب.`)]:[]));$('res').hidden=false}
$('q').addEventListener('input',search);$('q').addEventListener('focus',search);$('q').addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();$('res').querySelector('button')?.click()}});
$('clr').onclick=()=>{$('q').value='';search()};$('cnt').onclick=()=>{$('res').hidden=true;cur=null;hits=[];numbers();draw()};$('menu').onclick=()=>{$('res').hidden=true;cur=null;hits=[];menu();draw()};
$('in').onclick=()=>{stop();zoomAt(vw/2,vh/2,1.6)};$('out').onclick=()=>{stop();zoomAt(vw/2,vh/2,1/1.6)};$('fit').onclick=()=>{close();all()};
cv.addEventListener('wheel',e=>{e.preventDefault();stop();zoomAt(e.clientX,e.clientY,Math.exp(-Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?20:1)))*(e.ctrlKey?.01:.0022)))},{passive:false});
const P=new Map;let moved=0,lastTap=0,vel=[0,0];
cv.addEventListener('pointerdown',e=>{stop();$('q').blur();$('res').hidden=true;try{cv.setPointerCapture(e.pointerId)}catch{}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==1){moved=0;vel=[0,0]}else moved=99});
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY];
 if(P.size==1){const dx=n[0]-p[0],dy=n[1]-p[1];moved+=Math.abs(dx)+Math.abs(dy);used=true;v.x+=dx;v.y+=dy;vel=[vel[0]*.6+dx*.4,vel[1]*.6+dy*.4];clamp();draw();P.set(e.pointerId,n)}
 else if(P.size==2){const o=[...P].find(z=>z[0]!=e.pointerId)[1],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(n[0]-o[0],n[1]-o[1]);v.x+=(n[0]-p[0])/2;v.y+=(n[1]-p[1])/2;P.set(e.pointerId,n);zoomAt((n[0]+o[0])/2,(n[1]+o[1])/2,d1/Math.max(d0,8))}});
const up=e=>{if(!P.delete(e.pointerId)||P.size)return;
 if(moved<9&&e.type=='pointerup'&&S){if(moving)return moveTo(moving,e.clientX,e.clientY);const n=performance.now(),p=v.k*40>9?pick(e.clientX,e.clientY):null;if(p){open(p,v.k*Math.max(p.box[2],40)<70);return}if(n-lastTap<320){lastTap=0;zoomAt(e.clientX,e.clientY,2.6)}else{lastTap=n;if(!sheet.hidden)close()}}
 else if(!calm&&Math.hypot(...vel)>3&&moved!=99){const g=()=>{vel=vel.map(a=>a*.93);v.x+=vel[0];v.y+=vel[1];clamp();draw();if(Math.hypot(...vel)>.4)anim=requestAnimationFrame(g)};anim=requestAnimationFrame(g)}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);addEventListener('keydown',e=>{if(e.key=='Escape'&&!sheet.hidden)close()});
addEventListener('resize',size);
/* ---------- start ---------- */
async function load(){const b=new Uint8Array(await(await fetch('data.bin?v=18')).arrayBuffer()),k=await crypto.subtle.importKey('raw',Uint8Array.from(atob(key),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 const d=JSON.parse(new TextDecoder().decode(fflate.gunzipSync(new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},k,b.subarray(12))))));
 const bb=s=>{const n=s.match(/-?[\d.]+/g);let a=1e9,b=1e9,c=-1e9,e=-1e9;for(let i=0;i<n.length;i+=2){const x=+n[i],y=+n[i+1];a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);e=Math.max(e,y)}return[a-6,b-6,c-a+12,e-b+12]};
 for(const q of d.bg)if(q[0]=='p'){q[3]=+q[1].match(/L-10 (\d+)/)[1];q[1]=p2(q[1])}else if(q[0]=='s')q[1]=p2(q[1]);
 const gl={};for(const[k,[s,b,r]]of Object.entries(d.glyphs))gl[k]={p:p2(s),b,r};for(const l of d.leaves)l.p=p2(l.d);
 for(const t of d.texts){const b=gl[t.f+t.s].b;t.r2=Math.hypot(b[2]-b[0],b[3]-b[1])*t.k/2+10;t.w=(b[2]-b[0])*t.k;t.h=(b[3]-b[1])*t.k;t.o=t.t=='leaf'?d.leaves[t.r]:t.t=='branch'?d.branches[t.r]:null;if(t.o)t.o.t=t}
 base=d;S={...d,gl,stems:[],limbs:[],labels:[],whites:new Set,moved:new Set,hide:[],martyrs:[],tree:p2(d.tree),twigs:d.twigs.map(t=>[p2(t[0]),t[1],bb(t[0])]),divs:d.divs.map(p2),stumps:d.stumps.map(p2),bark:d.bark.map(b=>[p2(b[0]),...b.slice(1)])};
 build();$('gate').hidden=true;$('top').hidden=$('z').hidden=false;$('wa').hidden=!$('wa').getAttribute('href');count(true);size();badge();document.fonts?.ready.then(draw)}
async function enter(){const r=tok?await sync():await rpc('ft_open',{p_code:code});if(!r.ok)return r;nums=r.nums||{};if(shown)setTimeout(count);prof=r.profiles;chg=r.changes;key=r.key;const wa=String(r.wa||'').replace(/\D/g,'');if(wa)$('wa').href='https://wa.me/'+wa+'?text='+encodeURIComponent('السلام عليكم، بخصوص شجرة عائلة آل '+FAM+': ');try{await load()}catch(e){console.error(e);return{ok:false,why:'net'}}return r}
function gate(msg){const f=el('form',{onsubmit:async e=>{e.preventDefault();const b=f.querySelector('button');b.disabled=true;er.textContent='جارٍ الفتح…';code=$('g').value;const r=await enter();b.disabled=false;if(r.ok){mem.set('code',code);after()}else er.textContent=why(r)}},el('label',{htmlFor:'g'},'كود العائلة'),el('input',{id:'g',autocomplete:'off',maxLength:40,required:true}),el('button',{className:'p'},'دخول')),er=el('p',{className:'err',role:'alert'},msg||'');f.append(er);
 $('gate').replaceChildren(el('img',{src:'icon-192.png',alt:''}),el('h1',{},'شجرة العائلة'),el('p',{},'الكود موجود في جروب العائلة'),f)}
function setup(t){const er=el('p',{className:'err',role:'alert'}),f=el('form',{onsubmit:async e=>{e.preventDefault();const a=$('g1').value,c=$('g3').value;if(a!==$('g2').value)return er.textContent='كلمتا الإدارة غير متطابقتين';const b=f.querySelector('button');b.disabled=true;er.textContent='جارٍ الحفظ…';let r=await rpc('ft_setup',{p_setup:t,p_admin:a,p_code:c});if(r.ok){history.replaceState(null,'',location.pathname);mem.set('code',code=c);r=await rpc('ft_login',{p_admin:a});if(r.ok){tok=r.token;mem.set('tok',tok);r=await enter();if(r.ok)menu()}}b.disabled=false;if(!r.ok)er.textContent=why(r)}},
  el('p',{},el('b',{},'تفعيل التطبيق (مرة واحدة)')),el('label',{htmlFor:'g1'},'كلمة الإدارة: لك وحدك'),el('input',{id:'g1',type:'password',autocomplete:'new-password',required:true,minLength:8}),el('label',{htmlFor:'g2'},'أعد كتابة كلمة الإدارة'),el('input',{id:'g2',type:'password',autocomplete:'new-password',required:true}),el('label',{htmlFor:'g3'},'كود العائلة: ترسله في الجروب'),el('input',{id:'g3',autocomplete:'off',required:true,minLength:5,maxLength:40}),el('button',{className:'p'},'تفعيل'),er);
 $('gate').replaceChildren(el('h1',{},'شجرة العائلة'),f)}
// a phone may keep an old copy for minutes: ask the site for the current version once, and move to it
const mine8=+(document.currentScript?.src.match(/v=(\d+)/)||[])[1]||0,hash0=location.hash;
if(!/^#setup=/.test(hash0))fetch('index.html?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{const n=+(t.match(/app\.js\?v=(\d+)/)||[])[1]||0;
 if(n>mine8&&new URLSearchParams(location.search).get('v')!=n&&sheet.hidden&&!$('g')?.value)location.replace(location.pathname+'?v='+n+hash0)}).catch(()=>{});
(async()=>{size();const m=location.hash.match(/^#setup=(\w+)$/);if(m)return setup(m[1]);const h=new URLSearchParams(location.hash.slice(1)),lc=h.get('c'),lp=h.get('p');if(lc||lp)history.replaceState(null,'',location.pathname);if(lc)code=lc.slice(0,40);const go=()=>{if(lp&&by[lp])open(by[lp])};after=go;if(!code&&!tok)return gate();$('gate').replaceChildren(el('h1',{},'شجرة العائلة'),el('p',{role:'status'},'جارٍ فتح الشجرة…'));let r=await enter();if(!r.ok&&r.why=='login'&&code)r=await enter();if(r.ok){if(lc)mem.set('code',code);go()}else gate(lc&&r.why=='code'?'هذا الرابط قديم. اطلب رابطًا جديدًا أو اكتب الكود.':why(r))})();
addEventListener('hashchange',()=>{if(/[#&](c|p|setup)=/.test(location.hash))location.reload()});
}
