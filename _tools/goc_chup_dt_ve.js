// Bo ve nhe cho ban dien thoai: tu to diem bang CPU (khong WebGL). Moi luot lay 1 diem ngau nhien tren moi den -> cong don ra bong mem.
const N_PI=Math.PI; let MS=null, XEM='ch';
function May(w,h){ this.w=w; this.h=h; const n=w*h; this.iz=new Float32Array(n); this.id=new Int32Array(n); this.a=new Float32Array(n*3); this.n=0; this.ex=1; this.im=new ImageData(w,h); this.c=document.createElement('canvas'); this.c.width=w; this.c.height=h; }
// ---- luoi da giac: moi mat 4 dinh ----
function luoi(tu,den){ const v=[],nn=[],s=[],k=[]; const mat=(a,b,c,d,n,i,kk)=>{ v.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2],d[0],d[1],d[2]); nn.push(n[0],n[1],n[2]); s.push(i); k.push(kk); };
  for(let i=tu;i<den;i++){ const q=P[i],[X,Y,Z]=q.r,h=q.h,o=q.p, pt=(x,y,z)=>[o[0]+X[0]*x+Y[0]*y+Z[0]*z,o[1]+X[1]*x+Y[1]*y+Z[1]*z,o[2]+X[2]*x+Y[2]*y+Z[2]*z], hg=(x,y,z)=>[X[0]*x+Y[0]*y+Z[0]*z,X[1]*x+Y[1]*y+Z[1]*z,X[2]*x+Y[2]*y+Z[2]*z];
    if(q.l==0){ const [a,b,c]=h; [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(([x,y,z])=>{ const g=x?[[x*a,-b,-c],[x*a,b,-c],[x*a,b,c],[x*a,-b,c]]:y?[[-a,y*b,-c],[a,y*b,-c],[a,y*b,c],[-a,y*b,c]]:[[-a,-b,z*c],[a,-b,z*c],[a,b,z*c],[-a,b,z*c]]; mat(...g.map(p=>pt(...p)),hg(x,y,z),i,0); }); }
    else if(q.l==1){ const A=14,B=8,d=(m,n)=>{ const t=m/B*N_PI,f=n/A*2*N_PI,r=Math.sin(t); return [r*Math.cos(f),Math.cos(t),r*Math.sin(f)]; }; for(let m=0;m<B;m++)for(let n=0;n<A;n++){ const g=[d(m,n),d(m,n+1),d(m+1,n+1),d(m+1,n)],c=d(m+.5,n+.5); mat(...g.map(p=>pt(p[0]*h[0],p[1]*h[1],p[2]*h[2])),cv(hg(c[0]/h[0],c[1]/h[1],c[2]/h[2])),i,1); } }
    else if(q.l==2){ const A=Math.max(h[0],h[2])<1?6:14,ra=h[0],hh=h[1],rb=h[2],d=n=>[Math.cos(n/A*2*N_PI),Math.sin(n/A*2*N_PI)],sl=(rb-ra)/(2*hh); for(let n=0;n<A;n++){ const a=d(n),b=d(n+1),c=d(n+.5); mat(pt(a[0]*ra,-hh,a[1]*ra),pt(b[0]*ra,-hh,b[1]*ra),pt(b[0]*rb,hh,b[1]*rb),pt(a[0]*rb,hh,a[1]*rb),cv(hg(c[0],-sl,c[1])),i,2); if(ra>.01)mat(pt(0,-hh,0),pt(a[0]*ra,-hh,a[1]*ra),pt(b[0]*ra,-hh,b[1]*ra),pt(0,-hh,0),hg(0,-1,0),i,0); if(rb>.01)mat(pt(0,hh,0),pt(a[0]*rb,hh,a[1]*rb),pt(b[0]*rb,hh,b[1]*rb),pt(0,hh,0),hg(0,1,0),i,0); } }
    else { const r=14,x=h[0],D=[[h[1],0],[r,0]]; for(let n=1;n<=7;n++){ const t=n/7*N_PI/2; D.push([r-r*Math.sin(t),r-r*Math.cos(t)]); } D.push([0,h[2]+S.phong]); for(let n=0;n+1<D.length;n++){ const [y0,z0]=D[n],[y1,z1]=D[n+1]; mat([-x,y0+.03,o[2]+z0],[x,y0+.03,o[2]+z0],[x,y1+.03,o[2]+z1],[-x,y1+.03,o[2]+z1],[0,0,1],i,3); } } }
  return {v:new Float32Array(v),n:new Float32Array(nn),s:new Int32Array(s),k:new Uint8Array(k),m:s.length}; }
// ---- to vao bo dem sau (1/z) ----
const nA=new Float64Array(24), nB=new Float64Array(24);
function toDem(L,c,W,H,iz,id,jx,jy,lat){ const {p,f,x,y}=c,sc=H/2/c.fv,v=L.v; iz.fill(0); if(id)id.fill(-1);
  for(let m=0;m<L.m;m++){ let n=0,truoc=0; const b=m*12; if(L.k[m]!=3&&!lat){ const e=m*3; if((v[b]-p[0])*L.n[e]+(v[b+1]-p[1])*L.n[e+1]+(v[b+2]-p[2])*L.n[e+2]>0&&L.k[m]==0)continue; }
    for(let j=0;j<4;j++){ const a=v[b+j*3]-p[0],d=(lat?lat-v[b+j*3+1]:v[b+j*3+1])-p[1],e=v[b+j*3+2]-p[2]; const z=a*f[0]+d*f[1]+e*f[2]; nA[j*3]=a*x[0]+d*x[1]+e*x[2]; nA[j*3+1]=a*y[0]+d*y[1]+e*y[2]; nA[j*3+2]=z; if(z>.6)truoc++; }
    if(!truoc)continue; let G=nA; n=4; if(truoc<4){ n=0; for(let j=0;j<4;j++){ const i=j*3,q=(j+1)%4*3,z0=nA[i+2],z1=nA[q+2]; if(z0>.6){ nB[n*3]=nA[i];nB[n*3+1]=nA[i+1];nB[n*3+2]=z0;n++; } if(z0>.6!=z1>.6){ const t=(.6-z0)/(z1-z0); nB[n*3]=nA[i]+(nA[q]-nA[i])*t;nB[n*3+1]=nA[i+1]+(nA[q+1]-nA[i+1])*t;nB[n*3+2]=.6;n++; } } G=nB; }
    for(let j=0;j<n;j++){ const w=1/G[j*3+2]; G[j*3]=W/2+G[j*3]*w*sc+jx; G[j*3+1]=H/2-G[j*3+1]*w*sc+jy; G[j*3+2]=w; }
    for(let j=1;j+1<n;j++){ const x0=G[0],y0=G[1],z0=G[2],x1=G[j*3],y1=G[j*3+1],z1=G[j*3+2],x2=G[j*3+3],y2=G[j*3+4],z2=G[j*3+5],ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0); if(Math.abs(ar)<1e-6)continue;
      const gx=((z1-z0)*(y2-y0)-(z2-z0)*(y1-y0))/ar, gy=((z2-z0)*(x1-x0)-(z1-z0)*(x2-x0))/ar; const ya=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),yb=Math.min(H-1,Math.floor(Math.max(y0,y1,y2)-.5));
      for(let r=ya;r<=yb;r++){ const yc=r+.5; let l=1e9,h=-1e9; for(let e=0;e<3;e++){ const ax=e==0?x0:e==1?x1:x2,ay=e==0?y0:e==1?y1:y2,bx=e==0?x1:e==1?x2:x0,by=e==0?y1:e==1?y2:y0; if(ay<=yc!=by<=yc){ const t=ax+(yc-ay)/(by-ay)*(bx-ax); if(t<l)l=t; if(t>h)h=t; } }
        const xa=Math.max(0,Math.ceil(l-.5)),xb=Math.min(W-1,Math.floor(h-.5)); let z=z0+gx*(xa+.5-x0)+gy*(yc-y0),o=r*W+xa; for(let q=xa;q<=xb;q++,o++,z+=gx)if(z>iz[o]){ iz[o]=z; if(id)id[o]=m; } } } } }
// ---- chuan bi canh: luoi + den ----
const BODO=[]; let NEN={};
CHONEN.then(()=>{ NEN={}; MS=null; K.xa.n=K.ch.n=0; });
function anhNen(){ const t=tranh(S.boi); if(NEN.t==t)return NEN.a; const c=document.createElement('canvas'); c.width=520; c.height=320; const g=c.getContext('2d'); g.drawImage(t,0,0,520,320); const d=g.getImageData(0,0,520,320).data,a=new Float32Array(520*320*3); for(let i=0,j=0;i<d.length;i+=4){ a[j++]=Math.pow(d[i]/255,2.2);a[j++]=Math.pow(d[i+1]/255,2.2);a[j++]=Math.pow(d[i+2]/255,2.2); } NEN={t,a}; return a; }
function chuanBi(){ const nf=C0.nf, het=luoi(0,P.length), nguoi=luoi(0,nf), D=C0.ds.map(d=>{ const o=LOAI[d.loai][2],A=d._s[0]*d._s[1]*4,k=d.p*14*(o.he||1)/A*(d.mau=='#ffffff'||TU(d)?1:2); return {q:d,p:d._p,x:d._x,y:d._y,n:d._n,s:d._s,tr:o.tron||0,A:A*(o.tron==2?.59:o.tron?.785:1),L:nhan(mau(d.mau),k),g:Math.max(d.gom?9:0,o.gom||0)}; });
  const roi=(p,n)=>{ const e=[0,0,0]; D.forEach(d=>{ const w=tru(d.p,p),l=dai(w),u=nhan(w,1/l),cs=cham(n,u),cl=-cham(u,d.n); if(cs>0&&cl>0){ const t=Math.min(cs*cl*d.A/(l*l)*Math.pow(cl,d.g)*(d.g+2)*.5,60); e[0]+=d.L[0]*t;e[1]+=d.L[1]*t;e[2]+=d.L[2]*t; } }); return e; };
  if(S.hat){ const t=tam(),n=cv(tru([0,S.cao*.5,0],t.p)); const e=roi(t.p,n); D.push({p:t.p,x:cv(cheo([0,1,0],n)),y:[0,1,0],n,s:[t.r/2,t.c/2],tr:0,A:t.r*t.c,L:nhan(e,.92/N_PI),g:0,hat:1}); }
  const san=S.boi=='giay'?mau(S.nen):mau(BOI[S.boi].ban||'#7a5a3e'), e0=roi([0,.2,S.cao*.4],[0,1,0]); const anh=LATRANH()?anhNen():null;
  MS={het,nguoi,D,nay:[0,1,2].map(i=>san[i]*e0[i]/N_PI),anh,Cg:mau(S.nen2||S.nen),Ch:S.cao*1.6,Eb:S.nensang/100*.6,bo:D.concat([0]).map((_,i)=>BODO[i]||(BODO[i]=new Float32Array(150*150)))}; }
const RAI=(i,b)=>{ let f=1,r=0; while(i>0){ f/=b; r+=f*(i%b); i=Math.floor(i/b); } return r; };
function banDo(o,p,tam0){ const M=150,f=cv(tru(tam0,p)),x=cv(cheo(f,Math.abs(f[1])>.95?[0,0,1]:[0,1,0])),y=cheo(x,f),R0=C0.ban*1.15,d=dai(tru(tam0,p)),c={p,f,x,y,fv:d>R0*1.15?R0/Math.sqrt(d*d-R0*R0):1.6}; toDem(MS.nguoi,c,M,M,o,null,0,0); return c; }
// ---- 1 luot: chay tung khuc de khong khung man hinh ----
function* luot(R,c,nen,k){ const {w:W,h:H,iz,id,a}=R,M=MS,n=R.n,L=M.het,mic=S.mica,lan=n+1; toDem(L,c,W,H,iz,id,n?RAI(n,2)-.5:0,n?RAI(n,3)-.5:0); if(n)yield;
  const D=M.D.map((d,i)=>{ let u=n?RAI(n+i*3+1,2)*2-1:0,v=n?RAI(n+i*3+1,3)*2-1:0; if(d.tr){ const r=Math.sqrt((u+1)/2)*(d.tr==2?.3:1)+(d.tr==2?.7:0),t=(v+1)*N_PI; u=r*Math.cos(t);v=r*Math.sin(t); } const p=cong(d.p,cong(nhan(d.x,u*d.s[0]),nhan(d.y,v*d.s[1]))); return {...d,p,c:banDo(M.bo[i],p,[0,S.cao*.5,0]),o:M.bo[i]}; });
  let Dm=null; if(n){ const z=RAI(n,2),t=RAI(n,3)*2*N_PI,r=Math.sqrt(1-z*z),dv=[r*Math.cos(t),z*.97+.03,r*Math.sin(t)],i=M.D.length; Dm={dv,c:banDo(M.bo[i],cong([0,S.cao*.5,0],nhan(cv(dv),130)),[0,S.cao*.5,0]),o:M.bo[i]}; } if(n)yield;
  let iz2,id2; if(mic){ iz2=R.iz2||(R.iz2=new Float32Array(W*H)); id2=R.id2||(R.id2=new Int32Array(W*H)); toDem(M.nguoi,c,W,H,iz2,id2,n?RAI(n,2)-.5:0,n?RAI(n,3)-.5:0,.8); }
  const che=(q,o,x,y,z,nx,ny,nz)=>{ const M0=150,a=x+nx*.35-q.p[0],b=y+ny*.35-q.p[1],d=z+nz*.35-q.p[2],e=a*q.f[0]+b*q.f[1]+d*q.f[2]; if(e<=.5)return 1; const sc=75/q.fv/e,u=75+(a*q.x[0]+b*q.x[1]+d*q.x[2])*sc|0,v=75-(a*q.y[0]+b*q.y[1]+d*q.y[2])*sc|0; if(u<0||v<0||u>=M0||v>=M0)return 1; const s=o[v*M0+u]; return s>0&&1/s<e-.45?0:1; };
  const ra=[0,0,0], pi=1/N_PI; const mauDiem=(L2,m,x,y,z,vx,vy,vz)=>{ const q=P[L2.s[m]],kd=L2.k[m],b=q.b; let nx=L2.n[m*3],ny=L2.n[m*3+1],nz=L2.n[m*3+2],c0=q.c[0],c1=q.c[1],c2=q.c[2];
    if(kd==1){ const X=q.r[0],Y=q.r[1],Z=q.r[2],h=q.h,a=x-q.p[0],e=y-q.p[1],d=z-q.p[2],u=(a*X[0]+e*X[1]+d*X[2])/(h[0]*h[0]),v=(a*Y[0]+e*Y[1]+d*Y[2])/(h[1]*h[1]),w=(a*Z[0]+e*Z[1]+d*Z[2])/(h[2]*h[2]); nx=X[0]*u+Y[0]*v+Z[0]*w;ny=X[1]*u+Y[1]*v+Z[1]*w;nz=X[2]*u+Y[2]*v+Z[2]*w; const l=1/Math.sqrt(nx*nx+ny*ny+nz*nz); nx*=l;ny*=l;nz*=l; }
    else if(kd==2){ const Y=q.r[1],h=q.h,a=x-q.p[0],e=y-q.p[1],d=z-q.p[2],t=a*Y[0]+e*Y[1]+d*Y[2]; let u=a-Y[0]*t,v=e-Y[1]*t,w=d-Y[2]*t; const l=1/(Math.sqrt(u*u+v*v+w*w)||1),sl=(h[2]-h[0])/(2*h[1]); u=u*l-Y[0]*sl;v=v*l-Y[1]*sl;w=w*l-Y[2]*sl; const g=1/Math.sqrt(u*u+v*v+w*w); nx=u*g;ny=v*g;nz=w*g; }
    else if(kd==3){ const zz=z-q.p[2]; if(y>=14){nx=0;ny=0;nz=1;} else if(zz>=14){nx=0;ny=1;nz=0;} else { ny=14-y;nz=14-zz;const l=1/Math.sqrt(ny*ny+nz*nz);nx=0;ny*=l;nz*=l; } let t=(y-3)/(M.Ch-3); t=t<0?0:t>1?1:t; t=t*t*(3-2*t); c0+=(M.Cg[0]-c0)*t;c1+=(M.Cg[1]-c1)*t;c2+=(M.Cg[2]-c2)*t; }
    if(b>2.5&&M.anh){ const u=((x-q.p[0])/q.h[0]*.5+.5)*519,v=(.5-(y-q.p[1])/q.h[1]*.5)*319; if(!(u>=0&&v>=0&&u<=518.9&&v<=318.9)){ra[0]=ra[1]=ra[2]=0;return;} const U=u|0,V=v|0,fu=u-U,fv=v-V,i=(V*520+U)*3,w0=(1-fu)*(1-fv)*M.Eb,w1=fu*(1-fv)*M.Eb,w2=(1-fu)*fv*M.Eb,w3=fu*fv*M.Eb,T=M.anh; for(let j=0;j<3;j++)ra[j]=T[i+j]*w0+T[i+3+j]*w1+T[i+1560+j]*w2+T[i+1563+j]*w3; return; }
    if(b<-.5){ const d=C0.ds[-b-1]; if(nx*d._n[0]+ny*d._n[1]+nz*d._n[2]>.9){ const e=M.D[-b-1].L,t=1/Math.max(e[0],e[1],e[2]); ra[0]=e[0]*Math.min(1,4*t);ra[1]=e[1]*Math.min(1,4*t);ra[2]=e[2]*Math.min(1,4*t); return; } }
    if(nx*vx+ny*vy+nz*vz>0){nx=-nx;ny=-ny;nz=-nz;}
    let s0=0,s1=0,s2=0,p0=0,p1=0,p2=0; const bong=b>.05&&b<=.9, al=bong?Math.pow(.55-.39*b,4):0;
    for(let i=0;i<D.length;i++){ const d=D[i]; let a=d.p[0]-x,e=d.p[1]-y,g=d.p[2]-z; const l2=a*a+e*e+g*g,l=1/Math.sqrt(l2); a*=l;e*=l;g*=l; const cs=nx*a+ny*e+nz*g; if(cs<=0)continue; const cl=-(a*d.n[0]+e*d.n[1]+g*d.n[2]); if(cl<=0||!che(d.c,d.o,x,y,z,nx,ny,nz))continue; let t=cs*cl*d.A/l2; if(d.g)t*=Math.pow(cl,d.g)*(d.g+2)*.5; if(t>40)t=40; s0+=d.L[0]*t;s1+=d.L[1]*t;s2+=d.L[2]*t;
      if(bong){ let hx=a-vx,hy=e-vy,hz=g-vz; const m=1/Math.sqrt(hx*hx+hy*hy+hz*hz),nh=(nx*hx+ny*hy+nz*hz)*m,k=nh*nh*(al-1)+1,sp=Math.min(al/(N_PI*k*k),20)*.05*.25/Math.max(cs,.2)*t; p0+=d.L[0]*sp;p1+=d.L[1]*sp;p2+=d.L[2]*sp; } }
    let A=.8; if(Dm){ const cs=nx*Dm.dv[0]+ny*Dm.dv[1]+nz*Dm.dv[2]; A=.25+(cs>0?1.75*cs*che(Dm.c,Dm.o,x,y,z,nx,ny,nz):0); } const g=(.5-.5*ny)*.75+.12;
    ra[0]=c0*(s0*pi+nen[0]*A+M.nay[0]*g)+p0;ra[1]=c1*(s1*pi+nen[1]*A+M.nay[1]*g)+p1;ra[2]=c2*(s2*pi+nen[2]*A+M.nay[2]*g)+p2; };
  const sc=c.fv*2/H,jx=n?RAI(n,2)-.5:0,jy=n?RAI(n,3)-.5:0; if(!n)a.fill(0);
  for(let r=0,o=0;r<H;r++){ const v=(H/2-r-.5+jy)*sc; for(let q=0;q<W;q++,o++){ const m=id[o],i=o*3; if(m<0){a[i]+=nen[0];a[i+1]+=nen[1];a[i+2]+=nen[2];continue;} const u=(q+.5-jx-W/2)*sc; let vx=c.f[0]+c.x[0]*u+c.y[0]*v,vy=c.f[1]+c.x[1]*u+c.y[1]*v,vz=c.f[2]+c.x[2]*u+c.y[2]*v; const z=1/iz[o],l=1/Math.sqrt(vx*vx+vy*vy+vz*vz),x=c.p[0]+vx*z,y=c.p[1]+vy*z,zz=c.p[2]+vz*z;
      mauDiem(L,m,x,y,zz,vx*l,vy*l,vz*l); let e0=ra[0],e1=ra[1],e2=ra[2]; if(mic&&P[L.s[m]].b==1&&id2[o]>=0&&L.n[m*3+1]>.9){ const t=1/iz2[o],F=.05+.95*Math.pow(1-Math.max(0,-vy*l),5); mauDiem(M.nguoi,id2[o],c.p[0]+vx*t,.8-(c.p[1]+vy*t),c.p[2]+vz*t,vx*l,-vy*l,vz*l); e0+=ra[0]*F;e1+=ra[1]*F;e2+=ra[2]*F; } a[i]+=e0;a[i+1]+=e1;a[i+2]+=e2; } if(n&&r%24==23)yield; }
  R.n=lan; if(n==0||n==3){ const l=[]; for(let i=0;i<a.length;i+=3*23)l.push(a[i]*.3+a[i+1]*.6+a[i+2]*.1); l.sort((x,y)=>x-y); R.ex=(k!='xa'?.72:.42)/Math.max(l[Math.floor(l.length*(k!='xa'?.96:.9))]/lan,.0005); } }
const LUT=new Uint8ClampedArray(4097); for(let i=0;i<=4096;i++){ const x=i/512,y=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); LUT[i]=Math.round(255*Math.pow(Math.min(1,Math.max(0,y)),1/2.2)); }
function xuat(R,k,g,w,h){ const s=R.ex*(k=='ch'?Math.pow(2,S.ev):1)/R.n*512,a=R.a,d=R.im.data; for(let i=0,j=0;j<a.length;i+=4,j+=3){ d[i]=LUT[Math.min(4096,a[j]*s|0)];d[i+1]=LUT[Math.min(4096,a[j+1]*s|0)];d[i+2]=LUT[Math.min(4096,a[j+2]*s|0)];d[i+3]=255; } R.c.getContext('2d').putImageData(R.im,0,0); g.imageSmoothingQuality='high'; g.drawImage(R.c,0,0,w,h); }
// ---- noi vao trang ----
const MAY={}, LUOT=NHE?6:20; let CHAY=null, YEN=0;
const camK=k=>k=='xa'?camXa():camCh(), nenK=k=>nhan(k=='xa'?cong([.045,.048,.055],nhan(mau(BOI[S.boi].am||'#fff7ee'),S.phongsang/100*.1)):nhan(mau(BOI[S.boi].am||'#fff7ee'),S.phongsang/100*.2),1);
napCanh=function(){ C0=dungCanh(); MS=null; }; khoiTao=doSang=function(){}; lam=function(){ K.xa.n=K.ch.n=0; };
hien=function(k){ const R=MAY[k+K[k].w]; if(R&&R.n)xuat(R,k,K[k].el.getContext('2d'),K[k].w,K[k].h); };
co=function(k,w,h){ const o=K[k]; if(o.w==w&&o.h==h)return; o.w=w;o.h=h;o.el.width=w;o.el.height=h;o.n=0; for(const q in MAY)if(q.startsWith(k))delete MAY[q]; };
function may(k,nhe){ const o=K[k],w=nhe?o.w>>1:o.w,h=nhe?o.h>>1:o.h,t=k+w; return MAY[t]||(MAY[t]=new May(w,h)); }
const chayHet=(R,k)=>{ if(!MS)chuanBi(); for(const _ of luot(R,camK(k),nenK(k),k)); };
// n=0: phai ve lai. Luot dau ve nua co cho nhanh, dung tay roi moi ve net dan
ve=function(m){ const k=XEM,o=K[k]; if(!S||!o.w)return; if(o.n==0){ CHAY=null; const R=may(k,true); R.n=0; chayHet(R,k); xuat(R,k,o.el.getContext('2d'),o.w,o.h); o.n=1; YEN=performance.now(); if(!(m>1))return; }
  if(o.n>=LUOT||(!(m>1)&&(keo||performance.now()-YEN<180)))return; const R=may(k); if(o.n==1&&!CHAY)R.n=0;
  const t0=performance.now(); do{ if(!CHAY)CHAY=luot(R,camK(k),nenK(k),k); if(!MS)chuanBi(); if(CHAY.next().done){ CHAY=null; o.n=R.n+1; xuat(R,k,o.el.getContext('2d'),o.w,o.h); } }while(o.n<LUOT&&performance.now()-t0<(m>1?m*200:11)); };
veTam=function(){ if(!NENOK)return; if(HT.length>16)HT.splice(0,HT.length,...HT.filter(z=>z.c.isConnected)); if(CHAY||K[XEM].n<4)return; let q; while(HT.length){ const i=HT.findIndex(z=>z.c.offsetParent&&z.c.getBoundingClientRect().top<innerHeight*1.6); if(i<0){ HT.splice(0,HT.length,...HT.filter(z=>z.c.isConnected)); return; } q=HT.splice(i,1)[0]; if(AN[q.k]){ q.c.getContext('2d').drawImage(AN[q.k],0,0); q=null; continue; } break; } if(!q)return;
  const cu=S; S=taoS(q.t,{cao:18,...q.o}); neKhung(); napCanh(); const R=MAY.tam||(MAY.tam=new May(150,200)); R.n=0; for(let i=0;i<4;i++)chayHet(R,'ch'); const a=document.createElement('canvas'); a.width=165; a.height=220; xuat(R,'ch',a.getContext('2d'),165,220); AN[q.k]=a; q.c.getContext('2d').drawImage(a,0,0); S=cu; napCanh(); };
khung=function(){ requestAnimationFrame(khung); if(document.hidden||!S)return; ve(1); if(!keo)veTam(); };
let GON=false; try{ GON=localStorage.getItem('goc_gon')=='1'; }catch(e){}
coLai=function(){ const to=$('kch').classList.contains('toan'), W=document.querySelector('.hai').clientWidth; if(!W)return; const H=Math.round(Math.min(W*1.02,innerHeight*(GON?.2:.39))), cw=to?Math.min(innerWidth*.98,innerHeight*.92*.75):H*.75, sx=Math.min(1.5,DPR); $('kch').firstElementChild.style.width=Math.round(cw)+'px'; $('ch').style.aspectRatio=3/4; co('ch',Math.round(cw*sx/2)*2,Math.round(cw*sx*4/6)*2); if(!to){ $('xa').style.aspectRatio=W/H; co('xa',Math.round(W*sx/2)*2,Math.round(H*sx/2)*2); } if(S){ if(XEM=='xa')veNhan(); soDo(); } };
{ const cu=soDo; soDo=function(){ if($('sd').offsetParent)cu(); }; }
{ const cu=veNhan; veNhan=function(){ if(XEM=='xa')cu(); }; }
function doiXem(k){ XEM=k; CHAY=null; document.querySelector('.hai').dataset.x=k; [...$('xem').children].forEach(b=>b.classList.toggle('on',b.dataset.k==k)); K[k].n=0; if(k=='xa')veNhan(); ve(1); }
// ngon tay nhich nhieu lan trong 1 khung hinh thi chi tinh 1 lan, may cham thi tinh thua hon
{ const cu=xe.onpointermove, tha=xe.onpointerup, an=xe.onpointerdown; let cho=new Map(), hen=0, ton=0, cuoi=0;
  const chay=()=>{ hen=0; if(performance.now()-cuoi<Math.min(200,ton*1.5)){ hen=requestAnimationFrame(chay); return; } const t=performance.now(); for(const e of cho.values())cu.call(xe,e); cho.clear(); if(XEM=='xa')ve(1); cuoi=performance.now(); ton=cuoi-t; };
  xe.onpointermove=e=>{ if(!tay.has(e.pointerId))return; cho.set(e.pointerId,e); if(!hen)hen=requestAnimationFrame(chay); };
  xe.onpointerdown=e=>{ ghiNK('chạm hình'); an.call(xe,e); if(keo&&(keo.i>=0||keo.h))ghiNK('kéo đèn'); };
  xe.onpointerup=xe.onpointercancel=e=>{ const c=cho.get(e.pointerId); if(c){ cu.call(xe,c); cho.delete(e.pointerId); } tha.call(xe,e); ghiNK('thả tay'); }; }
if(NK.truoc&&NK.truoc.length){ const e=document.createElement('div'); e.id='nk'; e.style.cssText='background:#3a2a12;color:#ffd58a;border-radius:10px;padding:10px 12px;margin:0 0 8px;font-size:13px;line-height:1.45'; e.textContent='Lần trước trang bị dừng đột ngột, giờ đang chạy bản nhẹ hơn. Chụp màn hình dòng này gửi Claude: '+NK.truoc.join(' > ')+' | '+innerWidth+'x'+innerHeight+' x'+devicePixelRatio+' | '+((navigator.userAgent.match(/Chrome\/[\d.]+/)||['?'])[0]); document.querySelector('.dau').after(e); }
ghiNK('mở trang');
