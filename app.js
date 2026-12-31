'use strict';{
const API='https://xirulxcccbyaavznqhuk.supabase.co/rest/v1/rpc/',KEY='sb_publishable_NxIr9XPlK5H9g41iVhneCA_sN-ihKFL';
let W=4081,H=4464,Z=1;const FAM='أبو نحل',$=i=>document.getElementById(i),cv=$('c'),cx=cv.getContext('2d',{alpha:false});
const mem={get:k=>{try{return localStorage.getItem('ft_'+k)||''}catch{return ''}},set:(k,v)=>{try{v?localStorage.setItem('ft_'+k,v):localStorage.removeItem('ft_'+k)}catch{}}};
const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
if(!mem.get('own'))mem.set('own',hex(20));
let after=()=>{},S=null,v={x:0,y:0,k:.1},vw=0,vh=0,dpr=1,raf=0,anim=0,used=false,cur=null,hits=[],code=mem.get('code'),tok=mem.get('tok'),adm=null,key='',prof={},chg=[],by={},kids={},base=null;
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
const fitK=()=>Math.min(vw/W,vh/H),MAX=60;
function clamp(){v.k=Math.max(fitK()*.9,Math.min(MAX,v.k));const m=60,w=W*v.k,h=H*v.k,b=$('sheet').hidden||vw>=900?0:vh*.6;
 v.x=w<=vw?(vw-w)/2:Math.min(m,Math.max(vw-w-m,v.x));v.y=h<=vh&&!b?(vh-h)/2:Math.min(m+b*.2,Math.max(Math.min(vh-h-m,0)-b,v.y))}
function size(){const c=vw?[(vw/2-v.x)/v.k,(vh/2-v.y)/v.k]:null,o=vw;vw=innerWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,3);cv.width=vw*dpr;cv.height=vh*dpr;if(!o||!used)v.k=fitK();else{v.x=vw/2-c[0]*v.k;v.y=vh/2-c[1]*v.k}clamp();draw()}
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
// beside the name when close, and never smaller than 20 screen pixels, so it shows on the whole tree
const flagAt=p=>p.limb?p.limb.flag:p.leaf.fl;
function sharp(){const k=v.k,x0=-v.x/k,y0=-v.y/k,x1=x0+vw/k,y1=y0+vh/k,see=(x,y,w,h)=>x<x1&&y<y1&&x+w>x0&&y+h>y0;
 cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle='#8fd2f7';cx.fillRect(0,0,vw,vh);
 if(vh>H*k){cx.fillStyle='#557f22';cx.fillRect(0,v.y+H*k-1,vw,vh)}
 cx.lineCap='round';cx.lineJoin='round';
 // the original sky, hills, grass and title, scaled to the size the tree has grown to
 const tx=W/2-2080*Z,ty=H-4464*Z,K=k*Z;cx.setTransform(dpr*K,0,0,dpr*K,dpr*(v.x+tx*k),dpr*(v.y+ty*k));back((x0-tx)/Z,(y0-ty)/Z,(x1-tx)/Z,(y1-ty)/Z,K);
 cx.setTransform(dpr*k,0,0,dpr*k,dpr*v.x,dpr*v.y);
 const hit=new Set(hits.map(p=>p.id));let g;
 cx.save();cx.translate(W/2,H-114*Z);cx.scale(1,.1);cx.fillStyle=rad(0,0,1100,0,0,'rgba(28,47,12,.6)','rgba(28,47,12,0)');cx.fillRect(-1100,-1100,2200,2200);cx.restore();
 cx.strokeStyle='#10240f';cx.lineWidth=4;cx.stroke(S.twigs);cx.setLineDash([7,7]);cx.stroke(S.dash);cx.setLineDash([]);
 // all the wood is one body: the outline first, then the colour, then light along the middle of every limb
 cx.strokeStyle='#1a0d07';cx.lineWidth=11;cx.stroke(S.wood);cx.fillStyle='#69432c';cx.fill(S.wood);cx.fillStyle='#7d553b';cx.fill(S.wood2);cx.fillStyle='#8d6447';cx.fill(S.wood3);
 if(k>.12){cx.strokeStyle='#4d2e1c';cx.globalAlpha=.5;cx.lineWidth=2.4;cx.stroke(S.bark);cx.strokeStyle='#b78a63';cx.globalAlpha=.35;cx.stroke(S.bark2);cx.globalAlpha=1}
 for(const l of S.limbs)if(hit.has(l.pid)&&see(...l.b)){cx.fillStyle='rgba(255,196,40,.42)';cx.fill(l.p)}
 for(const l of S.leaves){const b=l.b;if(!see(...b))continue;const h=hit.has(l.pid);g=cx.createLinearGradient(0,b[1],0,b[1]+b[3]);g.addColorStop(0,h?'#fff27a':l.ask?'#ffd9a0':l.rev?'#cfe86a':'#63e276');g.addColorStop(1,h?'#ffc928':l.ask?'#f5a94b':l.rev?'#9fc93a':'#2fc046');cx.fillStyle=g;cx.strokeStyle=h?'#7a3b00':'#0b3315';cx.lineWidth=5;cx.fill(l.p);cx.stroke(l.p)}
 for(const l of S.leaves)if(k*22>4&&see(...l.b))say(by[l.pid].n||'؟',l.m[0],l.m[1],l.a,48,21,'#07180b');
 for(const l of S.limbs)for(const t of l.t)if(t.h*k>2.2&&see(t.x-t.w/2,t.y-t.w/2,t.w,t.w)){const o=Math.min(3,t.h*.06);say(t.s,t.x+o,t.y+o*1.2,t.a,t.w,t.h,'rgba(26,13,7,.7)');say(t.s,t.x,t.y,t.a,t.w,t.h,t.y1||hit.has(l.pid)&&!t.d?'#ffe62e':'#fff')}
 for(const p of S.martyrs){const[x,y]=flagAt(p),w=Math.max(p.limb?26:22,15/k);if(see(x-w,y,w*2,w))flag(x,y,w)}
 const c=cur;if(c&&c.box&&c.id!='1'){const b=c.box,p=12;cx.strokeStyle='#e0231c';cx.lineWidth=Math.max(4,3/k);cx.beginPath();cx.ellipse(b[0]+b[2]/2,b[1]+b[3]/2,b[2]/2*1.2+p,b[3]/2*1.2+p,0,0,7);cx.stroke()}
}
const globalW=()=>W;
function back(x0,y0,x1,y1,k){const W=4081,H=4464,see=(x,y,w,h)=>x<x1&&y<y1&&x+w>x0&&y+h>y0;
 let g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fd2f7');g.addColorStop(.35,'#c3e6fb');g.addColorStop(.8,'#eef7fd');cx.fillStyle=g;const L=Math.min(0,x0),R=Math.max(W,x1);cx.fillRect(L,0,R-L,H);
 for(const q of S.bg){
  if(q[0]=='r'){if(see(q[1]-q[3],q[2]-q[4],q[3]*2,q[4]*2)){cx.save();cx.translate(q[1],q[2]);cx.scale(1,q[4]/q[3]);cx.fillStyle=rad(0,0,q[3],0,0,rgba(q[5],q[6]),rgba(q[5],0));cx.fillRect(-q[3],-q[3],q[3]*2,q[3]*2);cx.restore()}}
  else if(q[0]=='e'){cx.fillStyle=q[5];cx.beginPath();cx.ellipse(q[1],q[2],q[3],q[4],0,0,7);cx.fill()}
  else if(q[0]=='g'){const[,x,y,r,c]=q;if(see(x-r,y-r,2*r,2*r)){cx.fillStyle=rad(x,y,r,x-r*.2,y-r*.5,c[0],c[1]);cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}}
  else if(q[0]=='p'){let f=q[2];if(f=='GRASS'){f=cx.createLinearGradient(0,3900,0,H);f.addColorStop(0,'#9cc344');f.addColorStop(1,'#557f22')}cx.fillStyle=f;cx.fill(q[1]);
   const y=f===q[2]?q[3]:3925;if(x0<0)cx.fillRect(x0,y,-x0+1,H-y);if(x1>W)cx.fillRect(W-1,y,x1-W+1,H-y)}
  else if(y1>3900){cx.globalAlpha=q[4];cx.strokeStyle=q[2];cx.lineWidth=q[3];cx.stroke(q[1]);cx.globalAlpha=1}}
 const cr=Math.max(0,2100-globalW()/2/Z),put=(t,d,f,a)=>{const gl=S.gl[t.f+t.s],b=gl.b;cx.save();cx.translate(t.x+d+(t.t=='credit'?cr:0),t.y+d);cx.rotate(t.a*Math.PI/180);cx.scale(t.k,t.k);cx.translate(-(b[0]+b[2])/2,-(b[1]+b[3])/2);cx.globalAlpha=a;cx.fillStyle=f;cx.fill(gl.p);cx.restore()};
 for(const t of S.texts)if((t.t=='title'||t.t=='credit')&&see(t.x-t.r2,t.y-t.r2,2*t.r2+cr,2*t.r2)&&t.r2*k>2){put(t,t.t=='credit'?5:9,'#12222e',.55);put(t,0,'#fff',1)}}
function zoomAt(x,y,f){used=true;const k0=v.k;v.k=Math.max(fitK()*.9,Math.min(MAX,k0*f));const r=v.k/k0;v.x=x-(x-v.x)*r;v.y=y-(y-v.y)*r;clamp();draw()}
const stop=()=>cancelAnimationFrame(anim);
function fly(x,y,k,cy=vh/2){stop();used=true;k=Math.max(fitK()*.9,Math.min(MAX,k));const a={x:(vw/2-v.x)/v.k,y:(cy-v.y)/v.k,k:v.k},t0=performance.now(),D=calm?1:650;
 const st=n=>{const t=Math.max(0,Math.min(1,(n-t0)/D)),e=t<.5?4*t*t*t:1-(-2*t+2)**3/2;v.k=a.k*(k/a.k)**e;v.x=vw/2-(a.x+(x-a.x)*e)*v.k;v.y=cy-(a.y+(y-a.y)*e)*v.k;clamp();draw();if(t<1)anim=requestAnimationFrame(st)};anim=requestAnimationFrame(st)}
const focus=p=>{const b=p.box;if(b)fly(b[0]+b[2]/2,b[1]+b[3]/2,Math.min(vw,vh)*.2/Math.max(b[2],b[3],30),$('sheet').hidden||vw>=900?vh/2:vh*.2)};
const all=()=>{fly(W/2,H/2,fitK());setTimeout(()=>used=false,700)};
const p2=s=>new Path2D(s);
function leafPath(x,y,a,l,w){const c=Math.cos(a),s=Math.sin(a),h=w/2,P=[[0,0],[-l*.16,-h*.35],[-l*.1,-h*1.12],[l*.22,-h],[l*.55,-h*.92],[l*.82,-h*.34],[l,0],[l*.82,h*.34],[l*.55,h*.92],[l*.22,h],[-l*.1,h*1.12],[-l*.16,h*.35],[0,0]].map(([u,q])=>[x+u*c-q*s,y+u*s+q*c]);
 let d=`M${P[0]}`;for(let i=1;i<13;i+=3)d+=`C${P[i]} ${P[i+1]} ${P[i+2]}`;const X=P.map(q=>q[0]),Y=P.map(q=>q[1]),x0=Math.min(...X),y0=Math.min(...Y);return{p:p2(d),b:[x0-3,y0-3,Math.max(...X)-x0+6,Math.max(...Y)-y0+6]}}
const mid=b=>[b[0]+b[2]/2,b[1]+b[3]/2];
const oc=document.createElement('canvas').getContext('2d');
const rnd=n=>{let s=n*7919%2147483647||1;return()=>(s=s*48271%2147483647)/2147483647};
const R1=n=>Math.round(n*10)/10;
// where every limb and leaf stands; worked out from the lineage by grow.js and kept on the device until a name changes
function layout(){const SIDE={f3:-1,'1.5':-1,'1.6':-1,'1.2':1,f1:1,'1.3':1},node={};
 for(const p of Object.values(by))node[p.id]={id:p.id,kids:[]};for(const p of Object.values(by)){const q=node[p.p||p.g];if(q&&p.id!='1')q.kids.push(node[p.id])}
 const key=[];(function f(n,d){const p=by[n.id];n.limb=d<3||!!p.pos?.[7]?.l;n.main=d==1;if(d==1)n.side=SIDE[n.id];n.textL=(p.n||'؟').length*(d==1?21:13)+10+(p.y?(d==1?110:70):0)+(p.m?.state=='martyr'?30:0);key.push(n.id,d,n.textL);n.kids.forEach(c=>f(c,d+1))})(node['1'],0);
 let h=5381;for(const c of 'v2'+key.join())h=(h*33^c.charCodeAt(0))>>>0;h=h+'.'+key.length;
 try{const c=JSON.parse(mem.get('lay'));if(c.h==h)return c.o}catch{}
 const o=grow(node['1'],GROW).map(q=>q.leaf?[q.p.id,R1(q.x),R1(q.y),+q.a.toFixed(3),R1(q.neck)]:[q.p.id,q.line.map(l=>[R1(l[0]),R1(l[1]),+l[2].toFixed(3),R1(l[3])]),R1(q.w0),R1(q.w1),q.kids.map(e=>[R1(e[0]),e[1]]),R1(q.neck)]);
 mem.set('lay',JSON.stringify({h,o}));return o}
const GROW={trunk:420,bare:980,tip:60,bend:.2,mb:.3,back:-20,an:[70,56,44,82]};
// the outline of a limb around its middle line; f = share of the full width
function limbPath(L,w0,w1,f){const n=L.length,len=L[n-1][3],A=[],B=[];for(const[x,y,a,s]of L){const t=s/len,h=(w1+(w0-w1)*(1-t)**.85)*f,c=Math.cos(a),q=Math.sin(a);A.push([x+q*h,y-c*h]);B.push([x-q*h,y+c*h])}
 const F=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),e=L[n-1],h=w1*f,tip=[e[0]+Math.cos(e[2])*h*.9,e[1]+Math.sin(e[2])*h*.9];return`M${A.map(F).join('L')}Q${F([A[n-1][0]+Math.cos(e[2])*h*.8,A[n-1][1]+Math.sin(e[2])*h*.8])} ${F(tip)}Q${F([B[n-1][0]+Math.cos(e[2])*h*.8,B[n-1][1]+Math.sin(e[2])*h*.8])} ${F(B[n-1])}L${B.reverse().slice(1).map(F).join('L')}Z`}
const onLine=(L,s)=>{let i=1;while(i<L.length-1&&L[i][3]<s)i++;const a=L[i-1],b=L[i],f=(s-a[3])/(b[3]-a[3]||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])]};
function plant(){const o=layout();let x0=0,x1=0,y0=0;for(const q of o)for(const[x,y]of q.length==6?q[1]:[[q[1],q[2]]]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y)}
 Z=(110-y0)/3640;W=Math.max(2*Math.max(-x0,x1)+420,2700*Z);H=4464*Z;const ox=W/2,oy=H-114*Z;
 const wood=new Path2D,w2=new Path2D,w3=new Path2D,bark=new Path2D,bark2=new Path2D;S.twigs=new Path2D;S.dash=new Path2D;S.limbs=[];S.leaves=[];
 for(const q of o){const p=by[q[0]];
  if(q.length==5){const[,x,y,a,neck]=q,X=x+ox,Y=y+oy,c=Math.cos(a),s=Math.sin(a),g=leafPath(X+c*13,Y+s*13,a,68,41),l={...g,pid:p.id,fl:[X+c*74,Y+s*74-5],ask:!p.n,rev:!p.p&&p.g,a:c<0?a+Math.PI:a,m:[X+c*41,Y+s*41]};S.leaves.push(l);p.leaf=l;p.box=l.b;(l.rev?S.dash:S.twigs).addPath(p2(`M${X-c*neck} ${Y-s*neck}L${X+c*15} ${Y+s*15}`));continue}
  const L=q[1].map(l=>[l[0]+ox,l[1]+oy,l[2],l[3]]),[,,w0,w1,ks,neck]=q,len=L[L.length-1][3],root=p.id=='1';
  let d=limbPath(L,w0,w1,1);if(root){const b=w0*1.95,t=oy-760,y=oy,q=w1+(w0-w1)*(1-760/len)**.85;d+=`M${ox+q} ${t}C${ox+q*1.02} ${y-480} ${ox+w0*1.25} ${y-180} ${ox+b*.99} ${y-16}Q${ox+b} ${y+22} ${ox+b*.82} ${y+22}Q${ox+b*.45} ${y+46} ${ox} ${y+26}Q${ox-b*.45} ${y-16} ${ox-b*.8} ${y+14}Q${ox-b*.98} ${y+26} ${ox-b} ${y-14}C${ox-w0*1.25} ${y-180} ${ox-q*1.02} ${y-480} ${ox-q} ${t}Z`}
  const P=p2(d);wood.addPath(P);w2.addPath(p2(limbPath(L,w0,w1,.68)));w3.addPath(p2(limbPath(L,w0,w1,.34)));
  if(w0>17){const R=rnd(q[1].length*131+Math.round(w0*97)),n=Math.round(len*w0/(root?2600:1500));for(let i=0;i<n;i++){const s=R()*len*.92,u=(R()*2-1)*.78,l=25+R()*w0*1.1;let e='';for(let j=0;j<=4;j++){const z=Math.min(len,s+l*j/4),[x,y,a]=onLine(L,z),h=(w1+(w0-w1)*(1-z/len)**.85)*u+Math.sin(j*1.9+i)*w0*.018;e+=(j?'L':'M')+(x-Math.sin(a)*h).toFixed(1)+' '+(y+Math.cos(a)*h).toFixed(1)}(i%3?bark:bark2).addPath(p2(e))}}
  const X=L.map(l=>l[0]),Y=L.map(l=>l[1]),k=w0+4,l={p:P,pid:p.id,b:[Math.min(...X)-k,Math.min(...Y)-k,Math.max(...X)-Math.min(...X)+2*k,Math.max(...Y)-Math.min(...Y)+2*k],t:[]};S.limbs.push(l);p.limb=l;
  if(root){l.b=[ox-w0*2,l.b[1],w0*4,l.b[3]+60];l.t=[{s:'أحمد صالح',x:ox,y:oy-430,a:0,w:w0*1.8,h:130,y1:0},{s:'أبو نحل',x:ox,y:oy-230,a:0,w:w0*1.8,h:130}];p.box=[ox-w0,oy-520,w0*2,360];l.flag=[ox,oy-160];continue}
  // the name sits on the first clear stretch of the limb, after the father's wood
  const main=p.p=='1',yr=p.y?`(${p.y})م`:'',th=Math.min(w0*2*.6,main?62:44),nl=(p.n||'؟').length*th*.56+8,yl=yr?th*(main?1.95:1.7):0,fl=p.m?.state=='martyr'?32:0,all=nl+yl+fl,s0=Math.min(neck+3,len*.5),cut=ks.length?Math.min(...ks.map(e=>e[0])):len,room=Math.max(cut-w0*.4,Math.min(len-2,s0+all))-s0,at=s0+Math.max(0,(room-all)/2),sc=Math.min(1,(len-s0-2)/all);
  const c0=onLine(L,at+all*sc/2)[2],rtl=Math.cos(c0)<-.02,put=(s,from,w,h,d)=>{const m=from+w/2,a=onLine(L,Math.min(len,m)),i=onLine(L,from+w*.15),j=onLine(L,Math.min(len,from+w*.85)),g=Math.atan2(j[1]-i[1],j[0]-i[0]);return{s,x:a[0],y:a[1],a:Math.cos(g)<-.02?g+Math.PI:g,w:w-4,h,d,y1:main&&!d}};
  const parts=[['n',nl],['y',yl],['f',fl]].filter(e=>e[1]);if(!rtl)parts.reverse();let u=at;for(const[t,w]of parts){const z=w*sc;if(t=='n')l.t.push(put(p.n||'؟',u,z,th));if(t=='y')l.t.push(put(yr,u,z,th*.72,1));if(t=='f'){const m=onLine(L,Math.min(len,u+z/2));l.flag=[m[0],m[1]-7]}u+=z}
  const n=l.t.find(t=>!t.d),c=Math.abs(Math.cos(n.a)),e=Math.abs(Math.sin(n.a)),bw=n.w*c+n.h*e,bh=n.w*e+n.h*c;p.box=[n.x-bw/2,n.y-bh/2,bw,bh];l.flag||=[n.x,n.y+n.h/2]}
 S.wood=wood;S.wood2=w2;S.wood3=w3;S.bark=bark;S.bark2=bark2;S.limbs.reverse()}
let old=null;
function build(){// apply saved changes over the original tree
 by={};kids={};for(const o of base.people)by[o.id]={...o};
 for(const c of chg){let p=by[c.id];if(!p){if(!c.added)continue;p=by[c.id]={id:c.id,n:'',p:c.parent,pos:c.pos,neu:1}}if(c.name)p.n=c.name;if(c.parent&&by[c.parent]&&!chain(by[c.parent]).includes(p)){p.p=c.parent;delete p.g}if(c.pos){p.pos=c.pos;const o=c.pos[7];if(o?.y){p.y=o.y;if(by[o.white])delete by[o.white].y}}if(c.mark)p.m=c.mark}
 for(const p of Object.values(by)){(kids[p.p]||=[]).push(p);p.s=norm(chain(p).map(q=>q.n).join(' '))}
 const ord=(a,b)=>{const x=a.id.split('.').map(Number),y=b.id.split('.').map(Number);for(let i=0;i<9;i++)if(x[i]!==y[i])return(x[i]||1e6)-(y[i]||1e6);return 0};for(const k in kids)kids[k].sort(ord);
 // when the tree grows, whatever is in the middle of the screen stays there
 let an=null;if(used&&W&&old){const mx=(vw/2-v.x)/v.k,my=(vh/2-v.y)/v.k;let d=1e9;for(const p of cur&&old[cur.id]?[old[cur.id]]:Object.values(old))if(p.box&&p.id!='1'){const m=mid(p.box),e=Math.hypot(m[0]-mx,m[1]-my);if(e<d){d=e;an=[p.id,m]}}}
 plant();if(an&&by[an[0]]?.box){const m=mid(by[an[0]].box);v.x-=(m[0]-an[1][0])*v.k;v.y-=(m[1]-an[1][1])*v.k}else if(vw){v.k=fitK();clamp()}old=by;
 S.martyrs=Object.values(by).filter(p=>p.m?.state=='martyr'&&p.box);draw()}
function pick(sx,sy){const x=(sx-v.x)/v.k,y=(sy-v.y)/v.k,s=14/v.k;for(let i=S.leaves.length;i--;){const l=S.leaves[i],b=l.b;if(x>b[0]&&y>b[1]&&x<b[0]+b[2]&&y<b[1]+b[3]&&oc.isPointInPath(l.p,x,y))return by[l.pid]}
 for(const l of S.limbs)for(const t of l.t){const c=Math.cos(t.a),n=Math.sin(t.a),u=x-t.x,w=y-t.y;if(Math.abs(u*c+w*n)<t.w/2+4&&Math.abs(w*c-u*n)<t.h/2+4)return by[l.pid]}
 for(const l of S.limbs)if(oc.isPointInPath(l.p,x,y))return by[l.pid];
 return null}
/* ---------- panels ---------- */
const sheet=$('sheet');function show(...c){sheet.replaceChildren(el('button',{className:'x',on:close,'aria-label':'إغلاق'},'×'),...c.flat(9).filter(Boolean));sheet.hidden=false;sheet.scrollTop=0}
function close(){sheet.hidden=true;cur=null;hits=[];clamp();draw()}
const data=p=>adm?(adm.full[p.id]||{}):(prof[p.id]||{});
const chips=a=>el('div',{className:'chips'},a.map(p=>el('button',{on:()=>open(p)},nm(p))));
function open(p,move=true){cur=p;hits=chain(p);$('res').hidden=true;const d=data(p),c=chain(p),f=by[p.p],k=kids[p.id]||[],sib=f?(kids[f.id]||[]).filter(q=>q!==p):[],m=p.m||{},dead=m.state=='dead'||m.state=='martyr';
 const tel=digits(d.phone||'').replace(/[^\d+]/g,''),wa=tel.replace(/^\+|^00/,'');
 const line=(t,x)=>x?[el('dt',{},t),el('dd',{},x)]:[];
 show(el('div',{className:'who'},d.photo&&/^data:image\/jpeg;base64,/.test(d.photo)?el('img',{src:d.photo,alt:''}):null,el('div',{},el('h2',{},!p.n&&f?'اسم مطلوب: ابن '+full(f):p.p?full(p):nm(p)),p.k?el('div',{className:'sub'},'الملقب '+p.k):null,
   m.state=='martyr'?el('span',{className:'tag'},el('span',{className:'flag',role:'img','aria-label':'علم فلسطين'}),'الشهيد، رحمه الله'):m.state=='dead'?el('span',{className:'tag'},'رحمه الله'):null,!p.p&&p.id!='1'?el('span',{className:'tag'},'نسبه قيد المراجعة'):null,!p.p&&by[p.g]?el('div',{className:'sub'},'موضعه المقترح على الشجرة: ابن '+full(by[p.g])):null)),
  m.note||m.date?el('p',{className:'sub'},[m.note,m.date].filter(Boolean).join('، ')):null,
  el('dl',{},line('سنة الميلاد',d.born||p.y&&String(p.y)),line('المهنة',d.job),line('الإقامة',[d.city,d.country].filter(Boolean).join('، ')),line('البريد',d.email&&el('a',{href:'mailto:'+encodeURIComponent(d.email).replace('%40','@')},d.email)),line('التلفون',tel&&el('span',{dir:'ltr'},d.phone))),
  tel?el('div',{className:'chips'},el('a',{className:'b',href:'tel:'+tel},'اتصال'),/^(\+|00)/.test(tel)?el('a',{className:'b',href:'https://wa.me/'+wa,target:'_blank',rel:'noopener'},'واتساب'):null):null,
  c.length>1?[el('h3',{},'خط النسب'),chips(c.slice(1))]:null,k.length?[el('h3',{},`الأبناء (${k.length})`),chips(k)]:null,sib.length?[el('h3',{},`الإخوة (${sib.length})`),chips(sib)]:null,
  adm&&p.n&&p.id!='1'?el('div',{className:'acts'},el('button',{className:'p',on:()=>mine(p,true)},adm.full[p.id]?.photo?'تعديل الصورة والبيانات':'إضافة صورة وبيانات')):null,
  adm?admCard(p):null,
  el('div',{className:'acts'},p.id=='1'?null:!p.n?el('button',{className:'p',on:()=>ask(p,'missing')},'أعرف هذا الاسم'):[dead?null:el('button',{className:adm?'':'p',on:()=>mine(p)},'هذه ورقتي: أضف بياناتي'),el('button',{on:()=>ask(p,'child')},'أضف ابنًا ناقصًا'),el('button',{on:()=>ask(p,'fix')},p.p?'صحّح هذا الاسم':'أعرف نسب هذا الشخص')],el('button',{on:()=>share(p,()=>open(p,false))},'مشاركة هذه الورقة')));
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
async function sync(){const r=await act('open',{});if(r.ok){adm=r;prof=r.profiles;chg=r.changes;key=r.key;if(S)build();badge()}return r}
function badge(){const n=adm?adm.reqs.length:0;$('menu').replaceChildren('☰',...(n?[el('i',{},String(n))]:[]))}
function admCard(p){const m=p.m||{},st=el('select',{id:'m_s'},[['','على قيد الحياة / غير محدد'],['dead','رحمه الله'],['martyr','شهيد']].map(([a,t])=>el('option',{value:a,selected:(m.state||'')==a},t)));
 const go=async(a,x)=>{const r=await act(a,x);if(r.ok){await sync();toast('حُفظ');if(by[p.id])open(by[p.id],false);else close()}};
 return el('details',{className:'card'},el('summary',{},'أدوات المسؤول'),p.g&&by[p.g]?el('div',{className:'acts'},el('p',{},'الأب المقترح: '+full(by[p.g])),el('button',{className:'p',on:()=>go('set',{person:p.id,parent:p.g})},'اعتماد هذا الأب')):null,
  p.id!='1'?[field('الاسم','m_n',{value:p.n,maxLength:60}),field('اختيار أب آخر: اكتب اسمه واسم أبيه','m_f',{oninput:e=>{const q=norm(e.target.value);$('m_r').replaceChildren(...(q.length<3?[]:Object.values(by).filter(x=>x!==p&&x.n&&x.s.startsWith(q)&&!chain(x).includes(p)).slice(0,8).map(x=>el('button',{on:()=>go('set',{person:p.id,parent:x.id})},full(x)))))}}),el('div',{id:'m_r',className:'chips'})]:null,
  el('label',{htmlFor:'m_s'},'الحالة'),st,field('التاريخ','m_d',{value:m.date||'',maxLength:30}),field('ملاحظة تظهر للعائلة','m_t',{value:m.note||'',maxLength:200}),
  el('div',{className:'acts'},el('button',{className:'p',on:()=>go('set',{person:p.id,...(p.id!='1'&&$('m_n').value.trim()!=p.n?{name:$('m_n').value.trim()}:{}),mark:{state:$('m_s').value,date:$('m_d').value.trim(),note:$('m_t').value.trim()}})},'حفظ'),adm.full[p.id]?el('button',{className:'d',on:()=>go('delprof',{person:p.id})},'حذف بيانات التواصل'):null,p.neu?el('button',{className:'d',on:()=>go('undo',{person:p.id})},'حذف هذه الورقة المضافة'):null))}
function inbox(){const K={profile:'بيانات شخصية',child:'ابن ناقص',fix:'تصحيح',missing:'اسم مطلوب'};
 show(el('h2',{},`الطلبات (${adm.reqs.length})`),adm.reqs.length?adm.reqs.map(r=>{const p=by[r.person],d=r.payload;let inp=null;
  const done=async(b,a)=>lock(b,async()=>{const x={id:r.id};if(a=='ok'){if(inp){x.name=inp.value.trim();if(r.kind!='fix'&&!x.name)return toast('اكتب الاسم')}}const q=await act(a,x);if(q.ok||q.why=='gone'){await sync();toast(a=='ok'?'اعتُمد وظهر في الشجرة':'رُفض');inbox()}});
  return el('div',{className:'card'},el('span',{className:'tag'},K[r.kind]),el('p',{},p?(r.kind=='child'?'الأب: ':'')+(p.n?full(p):'ابن '+full(by[p.p])):'شخص غير موجود'),
   r.kind=='profile'?[d.data.photo&&/^data:image\/jpeg;base64,/.test(d.data.photo)?el('img',{src:d.data.photo,alt:'',style:'width:76px;border-radius:12px'}):null,el('dl',{},[...FL.map(f=>[f[0],f[0]=='phone'?'التلفون':f[1]])].filter(([k])=>d.data[k]).map(([k,t])=>[el('dt',{},t),el('dd',{},d.data[k]+(d.vis[k]=='f'?'':' (لك فقط)'))]))]:[inp=el('input',{value:d.name,'aria-label':'الاسم',maxLength:60}),d.note?el('p',{},'ملاحظة: '+d.note):null],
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
  el('button',{on:()=>list('أسماء مطلوبة','اضغط على الاسم الذي تعرفه.',un)},`أسماء مطلوبة (${un.length})`),
  el('button',{on:()=>list('نسب قيد المراجعة',adm?'افتح الاسم، ثم «أدوات المسؤول» لاعتماد الأب.':'أسماء في الشجرة لم يتأكد اسم والدها. ساعدنا إن كنت تعرف.',ex)},`نسب قيد المراجعة (${ex.length})`),
  el('button',{on:help},'كيف أستخدم التطبيق؟'),
  adm?[el('button',{on:setCode},'تغيير كود العائلة'),el('button',{className:'d',on:async()=>{await act('logout',{});tok='';mem.set('tok','');adm=null;badge();close();if(!code)location.reload()}},'خروج من الإدارة')]:el('button',{on:login},'دخول المسؤول'),
  el('button',{className:'d',on:()=>{mem.set('code','');mem.set('tok','');location.replace(location.pathname)}},'قفل التطبيق على هذا الجهاز')))}
const help=()=>show(el('h2',{},'كيف أستخدم التطبيق؟'),['حرّك الشجرة بإصبع، وكبّرها بإصبعين.','ابحث باسمك واسم والدك، مثل: محمد خالد.','اضغط على أي ورقة أو فرع لترى النسب والإخوة والأبناء.','افتح ورقتك واضغط «هذه ورقتي» لإضافة بياناتك، واختر من يراها.','لإضافة ابن ناقص: افتح ورقة الأب واضغط «أضف ابنًا ناقصًا».','كل غصن أب، وكل ورقة ابن على غصن أبيه. الورقة الصفراء ذات الخط المتقطع نسبها قيد المراجعة، والبرتقالية اسمها مطلوب.','لا يظهر أي تعديل قبل موافقة المسؤول.','لحذف بياناتك في أي وقت: افتح ورقتك من نفس الجهاز، ثم «هذه ورقتي»، ثم «حذف بياناتي».'].map(t=>el('p',{},'• '+t)),el('div',{className:'acts'},el('button',{on:menu},'رجوع')));
const setCode=()=>show(el('h2',{},'تغيير كود العائلة'),el('p',{className:'sub'},'سيُطلب الكود الجديد من الجميع عند الفتح التالي.'),field('الكود الجديد (5 على الأقل)','k_c',{autocomplete:'off',maxLength:40}),el('div',{className:'acts'},el('button',{className:'p',on:e=>lock(e.target,async()=>{const c=$('k_c').value,r=await act('code',{code:c});if(r.ok){code=c;mem.set('code',c);toast('تغيّر الكود');menu()}})},'حفظ'),el('button',{on:menu},'رجوع')));
const login=()=>show(el('h2',{},'دخول المسؤول'),field('كلمة الإدارة','k_a',{type:'password',autocomplete:'current-password'}),el('div',{className:'acts'},el('button',{className:'p',on:e=>lock(e.target,async()=>{const r=await rpc('ft_login',{p_admin:$('k_a').value});if(!r.ok)return toast(why(r));tok=r.token;mem.set('tok',tok);if((await sync()).ok)menu()})},'دخول'),el('button',{on:menu},'رجوع')));
/* ---------- search and touch ---------- */
function search(){const q=norm($('q').value);$('clr').hidden=!q;if(!q||!S){$('res').hidden=true;return}const t=q.split(' ');
 const a=Object.values(by).filter(p=>p.n&&(p.s.startsWith(q)||(t.length>1&&p.s.startsWith(t[0]+' ')&&t.every(w=>(' '+p.s+' ').includes(' '+w)))));a.sort((x,y)=>y.s.startsWith(q)-x.s.startsWith(q)||x.s.length-y.s.length);
 $('res').replaceChildren(...(a.length?a.slice(0,60).map(p=>el('button',{on:()=>{$('q').blur();open(p)}},p.p||p.id=='1'?full(p):nm(p)+' (نسبه قيد المراجعة)')):[el('p',{},'لا توجد نتيجة. جرّب الاسم الأول فقط.')]),...(a.length>60?[el('p',{className:'sub'},`و${a.length-60} غيرهم. أضف اسم الأب.`)]:[]));$('res').hidden=false}
$('q').addEventListener('input',search);$('q').addEventListener('focus',search);$('q').addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();$('res').querySelector('button')?.click()}});
$('clr').onclick=()=>{$('q').value='';search()};$('menu').onclick=()=>{$('res').hidden=true;cur=null;hits=[];menu();draw()};
$('in').onclick=()=>{stop();zoomAt(vw/2,vh/2,1.6)};$('out').onclick=()=>{stop();zoomAt(vw/2,vh/2,1/1.6)};$('fit').onclick=()=>{close();all()};
cv.addEventListener('wheel',e=>{e.preventDefault();stop();zoomAt(e.clientX,e.clientY,Math.exp(-Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?20:1)))*(e.ctrlKey?.01:.0022)))},{passive:false});
const P=new Map;let moved=0,lastTap=0,vel=[0,0];
cv.addEventListener('pointerdown',e=>{stop();$('q').blur();$('res').hidden=true;try{cv.setPointerCapture(e.pointerId)}catch{}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==1){moved=0;vel=[0,0]}else moved=99});
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY];
 if(P.size==1){const dx=n[0]-p[0],dy=n[1]-p[1];moved+=Math.abs(dx)+Math.abs(dy);used=true;v.x+=dx;v.y+=dy;vel=[vel[0]*.6+dx*.4,vel[1]*.6+dy*.4];clamp();draw();P.set(e.pointerId,n)}
 else if(P.size==2){const o=[...P].find(z=>z[0]!=e.pointerId)[1],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(n[0]-o[0],n[1]-o[1]);v.x+=(n[0]-p[0])/2;v.y+=(n[1]-p[1])/2;P.set(e.pointerId,n);zoomAt((n[0]+o[0])/2,(n[1]+o[1])/2,d1/Math.max(d0,8))}});
const up=e=>{if(!P.delete(e.pointerId)||P.size)return;
 if(moved<9&&e.type=='pointerup'&&S){const n=performance.now(),p=v.k*40>9?pick(e.clientX,e.clientY):null;if(p){open(p,v.k*Math.max(p.box[2],40)<70);return}if(n-lastTap<320){lastTap=0;zoomAt(e.clientX,e.clientY,2.6)}else{lastTap=n;if(!sheet.hidden)close()}}
 else if(!calm&&Math.hypot(...vel)>3&&moved!=99){const g=()=>{vel=vel.map(a=>a*.93);v.x+=vel[0];v.y+=vel[1];clamp();draw();if(Math.hypot(...vel)>.4)anim=requestAnimationFrame(g)};anim=requestAnimationFrame(g)}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);addEventListener('keydown',e=>{if(e.key=='Escape'&&!sheet.hidden)close()});
addEventListener('resize',size);
/* ---------- start ---------- */
async function load(){const b=new Uint8Array(await(await fetch('data.bin')).arrayBuffer()),k=await crypto.subtle.importKey('raw',Uint8Array.from(atob(key),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 const d=JSON.parse(new TextDecoder().decode(fflate.gunzipSync(new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},k,b.subarray(12))))));
 for(const q of d.bg)if(q[0]=='p'){q[3]=+q[1].match(/L-10 (\d+)/)[1];q[1]=p2(q[1])}else if(q[0]=='s')q[1]=p2(q[1]);
 const gl={};d.texts=d.texts.filter(t=>t.t=='title'||t.t=='credit');for(const t of d.texts){const[s,b]=d.glyphs[t.f+t.s];gl[t.f+t.s]={p:p2(s),b}}
 for(const t of d.texts){const b=gl[t.f+t.s].b;t.r2=Math.hypot(b[2]-b[0],b[3]-b[1])*t.k/2+10;}
 base=d;S={bg:d.bg,texts:d.texts,gl,leaves:[],limbs:[],martyrs:[]};
 build();$('gate').hidden=true;$('top').hidden=$('z').hidden=false;size();badge();document.fonts?.ready.then(draw)}
async function enter(){const r=tok?await sync():await rpc('ft_open',{p_code:code});if(!r.ok)return r;prof=r.profiles;chg=r.changes;key=r.key;try{await load()}catch(e){console.error(e);return{ok:false,why:'net'}}return r}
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
