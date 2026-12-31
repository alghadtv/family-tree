'use strict';
// Lays the whole tree out from the lineage alone. Every father is a wooden limb, every child grows out of his own father's limb,
// and room is made for each new name by itself. Input: root node {id,n,kids:[...],limb,w}. Output: list of placed limbs and leaves.
// Each subtree is built in its own frame (base at 0,0, growing along +x), as a cloud of discs, then fitted onto its father's limb.
function grow(root,opt){
 const C=8,N=2400,O=N/2,occ=new Uint8Array(N*N),G=7,LEAF=[[27,0,18],[43,0,19],[62,0,14],[76,0,6]];
 const touched=[];
 const mark=(x,y,r)=>{r+=G;const a=Math.floor((x-r)/C)+O,b=Math.floor((x+r)/C)+O,c=Math.floor((y-r)/C)+O,d=Math.floor((y+r)/C)+O,q=(r+C*.4)**2;for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){const u=(i-O+.5)*C-x,w=(j-O+.5)*C-y;if(u*u+w*w<=q){const k=j*N+i;if(!occ[k]){occ[k]=1;touched.push(k)}}}};
 const q7=Math.SQRT1_2,at=(x,y)=>occ[((y/C+O)|0)*N+((x/C+O)|0)];
 const ring=(x,y,r)=>{const d=r*q7;return at(x+r,y)||at(x-r,y)||at(x,y+r)||at(x,y-r)||at(x+d,y+d)||at(x-d,y+d)||at(x+d,y-d)||at(x-d,y-d)};
 const hit=(x,y,r)=>at(x,y)||ring(x,y,r)||(r>30&&ring(x,y,r*.5));
 const size=p=>p.size=(p.kids.reduce((a,c)=>a+size(c),0)||0)+1;size(root);
 const thick=p=>Math.min(150,24+5.6*Math.sqrt(p.size-1)+(p.main?18:0));
 // centre line of a limb: starts along +x and bends gently back towards its father's direction
 function axis(B){const X=[0],Y=[0],A=[0],D=6;let a=0;return{D,A,at(s){const i=Math.max(0,s/D);while(X.length<i+2){const n=X.length;a=-B*(1-Math.exp(-n*D/420));X.push(X[n-1]+D*Math.cos(a));Y.push(Y[n-1]+D*Math.sin(a));A.push(a)}const j=i|0,f=i-j;return s<0?[s,0,0]:[X[j]+(X[j+1]-X[j])*f,Y[j]+(Y[j+1]-Y[j])*f,A[j]]}}}
 function sub(p){
  if(!p.limb&&!p.kids.length)return{p,leaf:1,d:LEAF,m:[]};
  const top=p===root,kids=p.kids.map(sub),w=p.wide=top?opt.trunk:thick(p),h=w/2,ax=axis(top?0:p.main?opt.mb:opt.bend),s0=top?opt.bare:Math.max(24,h+12);
  kids.forEach((k,i)=>k.i=i);kids.sort((a,b)=>(a.p.size-b.p.size)||a.i-b.i);
  const nameL=Math.max(p.textL||60,50)+18;let len=top?opt.bare:nameL,far=s0;const put=[];
  const REACH=top?5200:Math.min(5200,600+p.size*30);for(let s=0;s<REACH;s+=C){const[x,y]=ax.at(s);mark(x,y,h-G*.3)}
  const minX=top?opt.bare*.62:p.main?60:p.size>12?opt.back:-1e9;
  kids.forEach((k,ki)=>{
   const kh=k.leaf?3:thick(k.p)/2,last=ki==kids.length-1&&(kids.length>1||!k.leaf),big=k.d.length>60,st=k.leaf?8:big?26:14,es=k.leaf?[0,14,30]:big?[0,40,90,150,220,300,390,500,640,800]:[0,16,34,56,84,120,170,230,300];
   const an=top?[48,58,40,68]:k.leaf?[62,48,76]:opt.an;let best=null;
   const s1=top?Math.max(s0,...put.filter(q=>q.g==k.p.side).map(q=>q.t+k.w*.5+q.k.w*.5+34)):s0;if(!last||(kids.length>1&&!top))for(let t=s1;t<4600;t+=st){if(best&&t>=best.cost+0)break;for(const g of k.p.side?[k.p.side]:[1,-1])for(let ai=0;ai<an.length;ai++)for(const e of es){const cost=t+e*.8+ai*5;if(best&&cost>=best.cost)break;if(tryAt(t,an[ai],g,e,cost,0))break}}
   if(last){for(let i=touched.length;i--;)occ[touched[i]]=0;touched.length=0;const end=Math.max(far+(top?60:12),top?opt.bare:nameL*.8);for(let s=0;s<end;s+=C){const[x,y]=ax.at(s);mark(x,y,h-G*.3)}for(const q of put)for(const e of q.D)mark(...e);
    for(let z=0,E=end;z<(top?14:1);z++,E+=90){if(z){if(best)break;for(let q=E-90;q<E;q+=C){const[x,y]=ax.at(q);mark(x,y,h-G*.3)}}for(const a of top?[4,10,18,28]:[14,26,40])for(const g of k.p.side?[k.p.side]:[1,-1])for(const e of es)tryAt(E,a,g,e,(e*.8)+a*.6-(top?260:k.leaf?20:opt.tip),1)}}
   function tryAt(t,ad,g,e,cost,tip){if(tip)cost+=t;if(best&&cost>=best.cost)return false;const[x,y,A]=ax.at(t),a=A+g*ad*Math.PI/180,c=Math.cos(a),s=Math.sin(a),free=h/Math.sin(Math.max(ad,30)*Math.PI/180)+(k.leaf?2:kh+G+10),off=(k.leaf?h/Math.sin(ad*Math.PI/180):tip?h*.4:h/Math.sin(ad*Math.PI/180)*.85)+e;
    if(!k.leaf)for(const d of k.d)if(d[3]===undefined&&d[0]<0&&d[0]>-off-d[2]&&Math.abs(d[1])<d[2]+kh+G)return false;
    const bump=d=>{if(!k.leaf&&d[3]!==undefined&&d[3]+off<free)return false;const u=d[0]+off,v=d[1]*g,X=x+u*c-v*s,Y=y+u*s+v*c;return X-d[2]<minX||hit(X,Y,d[2])};
    const H=k.hot||(k.hot=[]);for(let i=0;i<H.length;i++)if(bump(H[i])){if(i){const q=H[i];H.splice(i,1);H.unshift(q)}return false}
    for(const d of k.d)if(bump(d)){H.unshift(d);if(H.length>24)H.pop();return false}
    if(!k.leaf)for(let q=free;q<off;q+=C)if(hit(x+q*c,y+q*s,kh))return false;
    best={k,t,x,y,a,g,e,off,cost,tip};return true}
   if(!best){best={k,t:4000,x:ax.at(4000)[0],y:0,a:0,g:1,e:0,off:0};p.lost=1}
   const{x,y,a,g,off,t}=best,c=Math.cos(a),s=Math.sin(a);best.D=[];for(const d of k.d){const u=d[0]+off,v=d[1]*g;best.D.push([x+u*c-v*s,y+u*s+v*c,d[2]])}
   if(!k.leaf)for(let q=0;q<off;q+=C*1.5)best.D.push([x+q*c,y+q*s,kh]);if(k.leaf)for(let q=h;q<off+16;q+=7)best.D.push([x+q*c,y+q*s,3]);
   for(const d of best.D)mark(...d);put.push(best);far=Math.max(far,t)
  });
  for(let i=touched.length;i--;)occ[touched[i]]=0;touched.length=0;
  len=top?far+30:Math.max(nameL,far+(kids.length?14:0));
  const d=[];for(let s=0;s<=len;s+=Math.max(8,h*.6)){const[x,y]=ax.at(s);d.push([x,y,h*(1-.35*s/len)+1,s])}
  for(const b of put)for(const e of b.D)d.push(e);
  return{p,d,put,ax,len,w}}
 const T=sub(root),out=[];
 // second pass: from the ground up, turn every local frame into real positions
 (function lay(b,x,y,a,m,neck){const p=b.p,c=Math.cos(a),s=Math.sin(a),pt=(u,v)=>[x+u*c-v*m*s,y+u*s+v*m*c];
  if(b.leaf){out.push({p,leaf:1,x,y,a,neck});return}
  const line=[];const tk=b.put.find(q=>q.tip&&!q.k.leaf),tipW=tk?Math.min(b.w/2,tk.k.w/2):Math.max(9,b.w*.34);if(neck)line.push([x-neck*c,y-neck*s,a,0]);
  for(let q=0;;q+=Math.max(8,b.len/24)){const u=Math.min(q,b.len),[X,Y,A]=b.ax.at(u),P=pt(X,Y);line.push([...P,a+m*A,u+neck]);if(u>=b.len)break}
  out.push({p,line,w0:b.w/2,w1:tipW,len:b.len+neck,neck,kids:b.put.map(q=>[q.t+neck,q.g*m])});
  for(const q of b.put){const P=pt(q.x,q.y),A=a+m*q.a;lay(q.k,P[0]+Math.cos(A)*q.off,P[1]+Math.sin(A)*q.off,A,m*q.g,q.off)}
 })(T,0,0,-Math.PI/2,1,0);
 return out}
if(typeof module!='undefined')module.exports=grow;
