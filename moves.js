/* How each exercise is done: two drawings (start and finish), short cues and the muscles trained.
   One jointed figure is drawn from the side and one from the front. A pose is only joint positions, so a new exercise is a few numbers.
   Side view: facing right, floor at y 372. S shoulder, H hip, K knee, A ankle, E elbow, W hand, f foot turn; K2 A2 E2 W2 are the far side. */
const MOVES=(()=>{
const C={sil:'#2b3a33',mus:'#587264',main:'#f2a900',help:'#94701f',far:'#33443c',steel:'#7f8f87',steel2:'#56655d',pad:'#0b100d',lt:'#dfe6e1'};
const f1=v=>Math.round(v*10)/10;
const smooth=(p,k=.17)=>{const n=p.length;let d=`M${f1(p[0][0])} ${f1(p[0][1])}`;for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n];d+=`C${f1(b[0]+(c[0]-a[0])*k)} ${f1(b[1]+(c[1]-a[1])*k)} ${f1(c[0]-(e[0]-b[0])*k)} ${f1(c[1]-(e[1]-b[1])*k)} ${f1(c[0])} ${f1(c[1])}`}return d+'Z'};
/* local frame of a limb from A to B: t runs along it (0 to 1), n is distance toward the front of the body */
const fr=(A,B)=>{const x=B[0]-A[0],y=B[1]-A[1],l=Math.hypot(x,y),u=[x/l,y/l];return(t,n)=>[A[0]+x*t+u[1]*n,A[1]+y*t-u[0]*n]};
const sh=(F,pts,fill,k)=>`<path d="${smooth(pts.map(([t,n])=>F(t,n)),k)}" fill="${fill}"/>`;
const body=(p,hi)=>{
 const c=m=>hi.main.includes(m)?C.main:hi.help.includes(m)?C.help:C.mus;
 const thigh=(H,K,far)=>{const F=fr(H,K);return sh(F,[[-.06,14],[.12,23],[.38,25],[.68,20],[.9,15],[1.04,13],[1.1,2],[1.04,-10],[.86,-13],[.55,-20],[.25,-24],[-.02,-24]],far?C.far:C.sil)+(far?'':
  sh(F,[[.1,-1],[.16,-18],[.35,-20.5],[.6,-16.5],[.8,-11],[.93,-8.5],[.8,-4.5],[.5,-3]],c('ha'))
  +sh(F,[[.03,9],[.15,19.5],[.38,22],[.62,18.5],[.8,13.5],[.62,11],[.35,11]],c('qu'))
  +sh(F,[[.1,3],[.32,8],[.6,8.5],[.82,10.5],[.93,9],[.94,2],[.84,-1.5],[.5,.2]],c('qu'))
  +sh(F,[[.97,8],[1.03,9],[1.06,3],[1.02,-2],[.98,1]],C.mus))};
 const shin=(K,A,far)=>{const F=fr(K,A);return sh(F,[[-.1,6],[0,13],[.12,12],[.45,10],[.8,8],[1,8],[1.03,-7],[.85,-7],[.62,-11],[.36,-18],[.14,-16],[-.02,-10]],far?C.far:C.sil)+(far?'':
  sh(F,[[.08,-5],[.13,-12],[.33,-15.5],[.52,-11],[.64,-6.5],[.45,-3.5],[.2,-1.5]],c('ca'))
  +sh(F,[[.1,4],[.15,9],[.42,7.8],[.75,5.5],[.86,3.5],[.6,1.5],[.3,0]],C.mus))};
 const foot=(A,far,f=0)=>{const[x,y]=A;return`<g transform="rotate(${f1(f)} ${f1(x)} ${f1(y)})"><path d="M${x-9} ${y-7}C${x-13} ${y+4} ${x-17} ${y+8} ${x-15} ${y+17}H${x+44}C${x+47} ${y+9} ${x+37} ${y+6} ${x+27} ${y+2}C${x+18} ${y-1} ${x+13} ${y-4} ${x+10} ${y-8}Z" fill="${far?C.far:C.mus}"/>`+(far?'':`<path d="M${x-15} ${y+13}H${x+44.5}V${y+17}H${x-15}Z" fill="#a3b2a9"/>`)+'</g>'};
 const upper=(S,E,far)=>{const F=fr(S,E);return sh(F,[[-.2,0],[-.12,13],[.1,16],[.35,14],[.65,13],[.95,9],[1.06,0],[.98,-9],[.7,-12.5],[.4,-14],[.1,-15],[-.12,-12]],far?C.far:C.sil)+(far?'':
  sh(F,[[.38,-3],[.42,-11],[.62,-10.5],[.86,-7.5],[.96,-4],[.8,-1],[.55,0]],c('tr'))
  +sh(F,[[.44,3],[.42,10],[.62,10.8],[.82,8],[.92,4],[.75,2]],c('bi'))
  +sh(F,[[-.16,0],[-.1,10],[.1,13],[.28,10.5],[.46,1],[.3,-9],[.1,-12],[-.1,-9]],c('sh'))+(hi.main.includes('re')||hi.help.includes('re')?sh(F,[[-.13,-3],[-.02,1],[.2,-1],[.42,-3],[.28,-9],[.1,-12],[-.08,-9]],c('re')):''))};
 const fore=(E,W,far)=>{const F=fr(E,W);return sh(F,[[-.08,0],[0,9],[.22,11],[.55,8.5],[.95,6],[1.02,0],[.95,-5.5],[.55,-8],[.22,-10],[0,-8]],far?C.far:C.sil)+(far?'':
  sh(F,[[.05,0],[.12,7],[.3,8],[.6,5.5],[.88,3],[.88,-3],[.6,-5],[.3,-7],[.12,-6]],c('fo')))+`<circle cx="${W[0]}" cy="${W[1]}" r="9.5" fill="${far?C.far:C.mus}"/>`};
 const T=fr(p.S,p.H),o=p.off||[7,-3],q=([x,y])=>[x+o[0],y+o[1]];
 const torso=sh(T,[[-.2,-3],[-.1,9],[0,21],[.16,29],[.32,28],[.5,22],[.72,19],[.92,20],[1.06,15],[1.1,-4],[1.04,-22],[.88,-20],[.7,-17],[.5,-21],[.28,-26],[.08,-24],[-.1,-15]],C.sil)
  +sh(T,[[-.14,-3],[-.04,-7],[.06,-13],[.04,-20],[-.08,-13]],C.mus)
  +sh(T,[[.1,-21],[.28,-23],[.48,-18.5],[.62,-13.5],[.6,-6],[.42,-2],[.2,-4],[.1,-10]],c('ba'))
  +sh(T,[[.66,-14],[.8,-14.5],[.93,-17],[.93,-10],[.8,-6.5],[.68,-8]],c('lb'))
  +sh(T,[[.4,12],[.4,21.5],[.55,18.5],[.73,16],[.93,17],[.95,10],[.75,7.5],[.55,8.5]],c('ab'))
  +sh(T,[[.45,2],[.48,6],[.7,4.5],[.88,7],[.92,-3],[.78,-3.5],[.62,-2.5]],c('ab'))
  +sh(T,[[.02,6],[.01,18],[.14,26],[.27,26],[.36,19],[.37,8],[.3,0],[.15,-1]],c('ch'),.18);
 const N=p.N,h=p.tilt||0;
 const neck=sh(fr(N,T(0,2)),[[-.1,9],[.4,9],[1,14],[1.1,0],[1,-16],[.45,-12],[-.1,-12]],C.sil);
 const head=`<g transform="translate(${N[0]} ${N[1]}) rotate(${h})"><path d="M-15 2C-23 -8 -22 -31 -7 -38C6 -44 21 -36 22 -23C22 -20 23 -18 26 -13C27 -11 23 -11 23 -9C24 -5 23 -3 22 0C21 5 15 6 9 5C4 5 2 8 0 11L-14 9Z" fill="${C.mus}"/><path d="M-1 -19c-5 -1 -6 6 -1 8" stroke="${C.sil}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
 const gb=p.G,gl=`<g transform="translate(${gb[0]} ${gb[1]}) rotate(${gb[2]})"><path d="M2 -31C14 -26 19 -10 18 4C17 17 8 27 -6 26C-20 24 -26 12 -24 -2C-22 -16 -12 -30 2 -31Z" fill="${C.sil}"/><path d="M1 -27C10 -22 15 -9 14 3C13 13 6 22 -6 22C-17 20 -22 10 -20 -2C-18 -14 -10 -26 1 -27Z" fill="${c('gl')}"/></g>`;
 const K2=p.K2||q(p.K),A2=p.A2||q(p.A),E2=p.E2||q(p.E),W2=p.W2||q(p.W);
 return{far:thigh(q(p.H),K2,1)+shin(K2,A2,1)+foot(A2,1,p.A2?p.f2:p.f),farArm:upper(q(p.S),E2,1)+fore(E2,W2,1),
  core:neck+head+torso,leg:shin(p.K,p.A)+foot(p.A,0,p.f)+thigh(p.H,p.K)+gl,arm:fore(p.E,p.W)+upper(p.S,p.E)}};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],rot=([x,y],d)=>{const r=d*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return[x*c-y*s,x*s+y*c]},deg=(x,y)=>Math.atan2(y,x)*180/Math.PI;
/* bend a two-part limb between its ends. side 1 bends toward the front (knees), -1 toward the back (elbows) */
const ik=(a,b,l,m,side)=>{const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y),u=[x/d,y/d],t=d>=l+m?d*l/(l+m):Math.max(0,(l*l-m*m+d*d)/(2*d)),h=d>=l+m?0:Math.sqrt(Math.max(0,l*l-t*t))*side;return[a[0]+u[0]*t+u[1]*h,a[1]+u[1]*t-u[0]*h]};
/* fill in the joints a pose leaves out */
const P=p=>{p={...p};p.K??=ik(p.H,p.A,100,98,1);p.E??=ik(p.S,p.W,64,62,-1);if(p.A2)p.K2??=ik(add(p.H,[7,-3]),p.A2,100,98,1);if(p.W2)p.E2??=ik(add(p.S,[7,-3]),p.W2,64,62,-1);
 const lean=deg(p.S[0]-p.H[0],p.S[1]-p.H[1])+90,th=deg(p.K[0]-p.H[0],p.K[1]-p.H[1])-90,L=lean<-180?lean+360:lean,T=th<-180?th+360:th;
 p.N??=add(p.S,rot([8,-29],L));p.tilt??=Math.abs(L)<60?L*.25:L*.9;const g=.65*T+.35*L;p.G??=[...add(p.H,rot([-8,4],g/2)),g];return p};
const ln=(d,w,c=C.steel2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,cable=(a,b)=>ln(`M${a}L${b}`,2.5,'#a3b2a9'),pulley=([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="${C.steel}"/><circle cx="${x}" cy="${y}" r="3.5" fill="#0f1512"/>`;
const floor='<path d="M-200 372H700V600H-200Z" fill="#1f2b25"/>',pad=(x,y,w,h,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w,h,17)/2}" fill="${C.pad}" stroke="${C.steel2}" stroke-width="2" transform="rotate(${r} ${x} ${y})"/>`;
const plate=([x,y],r=50)=>`<circle cx="${x+(r>40?8:3)}" cy="${y-(r>40?4:2)}" r="${r}" fill="${r>40?'#1f5fae':'#2e7d4f'}"/><circle cx="${x+(r>40?8:3)}" cy="${y-(r>40?4:2)}" r="${r*.86}" fill="none" stroke="${r>40?'#174a89':'#20603b'}" stroke-width="3"/>`;
const barEnd=([x,y])=>`<circle cx="${x}" cy="${y}" r="7.5" fill="${C.lt}"/><circle cx="${x}" cy="${y}" r="3" fill="${C.steel}"/>`;
/* a dumbbell seen from its end, or along its length turned by r */
const dbEnd=([x,y])=>`<path d="M${x-9} ${y-16}H${x+9}L${x+17} ${y-7}V${y+7}L${x+9} ${y+16}H${x-9}L${x-17} ${y+7}V${y-7}Z" fill="#a3b2a9" stroke="#0f1512" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="${C.steel2}"/>`;
const db=([x,y],r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-16 0H16" stroke="${C.lt}" stroke-width="5"/><rect x="-28" y="-12" width="13" height="24" rx="3" fill="#a3b2a9"/><rect x="15" y="-12" width="13" height="24" rx="3" fill="#a3b2a9"/></g>`;
const arrow=(a,b)=>`<path d="M${a}L${b}" fill="none" stroke="#e8ede9" stroke-width="4" stroke-linecap="round"/><path d="M-9 -8L1 0L-9 8" transform="translate(${b}) rotate(${deg(b[0]-a[0],b[1]-a[1])})" fill="none" stroke="#e8ede9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
/* one side-view picture: back (behind everything), mid (between legs and near arm), top */
const side=(p,hi,{back='',mid='',top='',behind=0}={})=>{p=P(p);const b=body(p,hi);return floor+back+b.farArm+b.far+(behind?b.arm:'')+b.core+b.leg+mid+(behind?'':b.arm)+top};

/* the front (or back) figure. Arms are joints for the right of the picture; the left mirrors them unless L is given */
const TOR='M100 46H109C109 58 112 62 124 66C136 68 145 74 147 86C146 98 141 106 137 114C135 128 131 142 128 158C127 170 131 182 134 196C138 222 136 250 131 276C129 288 130 296 131 306C134 326 131 346 125 372L124 386C127 394 131 400 129 404H110C108 396 110 388 110 380C108 356 105 336 107 312C106 300 106 290 105 280C103 256 102 232 100 212Z';
const TOP='M100 46H109C109 58 112 62 124 66C136 68 145 74 147 86C146 98 141 106 137 114C135 128 131 142 128 158C127 170 131 182 134 192C137 208 136 220 131 226C122 233 108 232 100 224Z';
const front=(F,hi,{E,W,L,view='front',cut=0,up=0,back='',top=''})=>{
 const lift=d=>up?d.replace(/([MLCQHV])([^MLCQHVZ]*)/g,(m,c,a)=>{const v=a.trim().split(/[ ,]+/).map(Number);if(c==='H')return m;const y=(x,y)=>f1(y-up*Math.max(0,Math.min(1,(x-104)/16))*Math.max(0,Math.min(1,(170-y)/60)));return c==='V'?m:c+v.map((n,i)=>i%2?y(v[i-1],n):n).join(' ')}):d;
 const c=m=>hi.main.includes(m)?C.main:hi.help.includes(m)?C.help:C.mus,mir='matrix(-1 0 0 1 200 0)';
 const parts=()=>{const h=`<path d="${lift(cut?TOP:TOR)}" fill="${C.sil}"/>`+F[view].filter(([m,d])=>!(m==='sh'||m==='bi'||m==='fo'||m==='tr'||m==='re'||(cut&&/^(qu|ha|ca)$/.test(m)))).map(([m,d])=>`<path d="${lift(d)}" fill="${c(m)}"/>`).join('');return h+`<g transform="${mir}">${h}</g>`};
 const arm=(E,W)=>{const S=[137,84-up],u=fr(S,E),f=fr(E,W),k=view==='front'?1:-1;return sh(u,[[-.18,0],[-.1,10],[.12,12],[.5,10],[.95,8],[1.08,0],[.95,-8],[.5,-10],[.12,-12],[-.1,-10]],C.sil)+sh(f,[[-.08,0],[.05,8],[.25,10],[.6,8],[1,5],[1,-5],[.6,-8],[.25,-10],[.05,-8]],C.sil)
  +sh(u,[[.48,0],[.52,6.5],[.75,6.5],[.95,3],[.95,-3],[.75,-6.5],[.52,-6.5]],c(k>0?'bi':'tr'))+sh(f,[[.06,0],[.14,6],[.3,7],[.6,5],[.9,3],[.9,-3],[.6,-5],[.3,-7],[.14,-6]],c('fo'))+sh(u,[[-.14,0],[-.07,7.5],[.12,9.5],[.32,8],[.5,0],[.32,-8],[.12,-9.5],[-.07,-7.5]],c(k>0?'sh':'re'))+`<circle cx="${W[0]}" cy="${W[1]}" r="8" fill="${C.mus}"/>`};
 const R=L||[E,W];
 return back+`<ellipse cx="100" cy="28" rx="16" ry="21" fill="${C.mus}"/>`+(view==='front'?'':`<path d="M85 24a15 19 0 0 1 30 0z" fill="${C.sil}"/>`)+parts()+arm(E,W)+`<g transform="${mir}">${arm(...R)}</g>`+top};

/* machine chest press */
const press=(p,lift,hi)=>{const V=[172,40],W=p.W;let st='';for(let i=0;i<9;i++)st+=`<rect x="14" y="${254+i*12-(i<4?lift:0)}" width="40" height="10" rx="2" fill="${i<4?C.steel:C.steel2}"/>`;
 return side(p,hi,{back:ln('M22 366V40M46 366V40',4)+st+ln(`M34 ${254-lift}V40`,2.5,'#a3b2a9')+ln('M12 367H214',10)+ln('M12 36H172',11)+ln('M78 366V40',11)+ln('M128 366V312',12)+pad(84,130,17,152),
  mid:pad(88,299,98,17)+ln(`M${V}L${W}`,8,C.steel)+pulley(V),top:barHandle(W)})};
const barHandle=W=>`<circle cx="${W[0]}" cy="${W[1]}" r="5" fill="#0b100d" stroke="${C.lt}" stroke-width="2.5"/>`;

/* shared poses */
const A0=[134,355],stand={A:A0,K:[140,257],H:[134,158],S:[141,40]};
const lie={S:[90,262],H:[208,262],A:[262,355]},bench=pad(38,288,192,16)+ln('M70 306V366M205 306V366',9)+ln('M54 368H222',8);
const sit={S:[120,150],H:[118,268],A:[206,355]},seat=pad(80,293,98,17)+ln('M128 366V312',12)+ln('M90 367H170',9),backrest=pad(76,128,17,156);
const inc={S:[93,222],H:[190,290],A:[256,355]},incB=pad(70,226,132,16,35.5)+pad(172,316,70,16)+ln('M110 280V366M205 334V366',9)+ln('M94 368H222',8);
const kick={S:[112,114],H:[116,230],K:[208,228],W:[124,234]},chair=pad(70,96,17,156)+pad(80,255,112,17)+ln('M100 366V272',12)+ln('M80 367H190',9)+ln('M150 366V272',9);
const on=(b,f)=>{const o=rot([32,17],f);return[b[0]-o[0],b[1]-o[1]]};
const dl={A:[130,355],H:[80,250],S:[189,206],W:[166,318]};
const hang={W:[120,-95],S:[122,30],H:[122,148]};
const pull=ln('M20 366V-108H132',10)+ln('M4 367H60',9);
const V0='-15 -45 336 448',SQ0='-10 60 350 350',TALL='-70 -145 411 548',WIDE='-35 130 420 280',FR='-80 -20 360 440';
/* id: view box, picture 1, picture 2. h is what the exercise trains */
/* side plank: the front figure on its side, legs and upper body turned about the hip at (190, y) */
const LEG='M100 204L133 196C138 222 136 250 131 276C129 288 130 296 131 306C134 326 131 346 125 372L124 386C127 394 131 400 129 404H110C108 396 110 388 110 380C108 356 105 336 107 312C106 300 106 290 105 280C103 256 102 232 100 212Z';
const onSide=(F,hi,y,leg,up,E,W)=>{const g=`<path d="${LEG}" fill="${C.sil}"/>`+F.front.filter(([m])=>/qu|ca/.test(m)).map(([,d])=>`<path d="${d}" fill="${C.mus}"/>`).join(''),at=a=>`<g transform="translate(190 ${y}) rotate(${a}) translate(-100 -210)">`;
 return floor+at(leg)+g+`<g transform="matrix(-1 0 0 1 200 0)">${g}</g></g>`+at(up)+front(F,hi,{cut:1,E,W,L:[[150,143],[146,200]]})+'</g>'};
const OLY='-4 -145 304 548',box=`<rect x="206" y="252" width="130" height="120" rx="6" fill="${C.steel2}"/><path d="M206 262H336" stroke="${C.steel}" stroke-width="6"/>`,step=`<rect x="166" y="286" width="130" height="86" rx="6" fill="${C.steel2}"/><path d="M166 294H296" stroke="${C.steel}" stroke-width="6"/>`;
const kb=([x,y],r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-13 26C-20 -8 20 -8 13 26" fill="none" stroke="#a3b2a9" stroke-width="7"/><circle cx="0" cy="42" r="23" fill="#a3b2a9" stroke="#0f1512" stroke-width="2"/><circle cx="0" cy="42" r="10" fill="${C.steel2}"/></g>`;
const wheel=([x,y])=>`<circle cx="${x}" cy="${y}" r="28" fill="${C.pad}" stroke="#a3b2a9" stroke-width="7"/><circle cx="${x}" cy="${y}" r="7" fill="${C.lt}"/>`;
/* legs of the front figure when they are not straight: hip, knee, ankle, for the right of the picture; the left mirrors them */
const legs=(hi,H,K,A)=>{const c=m=>hi.main.includes(m)?C.main:hi.help.includes(m)?C.help:C.mus,t=fr(H,K),s=fr(K,A),g=`<path d="M${A[0]-9} ${A[1]-6}C${A[0]-13} ${A[1]+8} ${A[0]-13} ${A[1]+18} ${A[0]-9} ${A[1]+19}H${A[0]+16}C${A[0]+18} ${A[1]+12} ${A[0]+11} ${A[1]+4} ${A[0]+9} ${A[1]-6}Z" fill="${C.mus}"/>`
 +sh(s,[[-.1,0],[-.02,12],[.25,15],[.6,11],[1,8],[1.04,0],[1,-8],[.6,-11],[.25,-14],[-.02,-12]],C.sil)+sh(s,[[.12,7],[.3,11],[.6,6],[.7,3],[.3,3]],c('ca'))+sh(s,[[.12,-7],[.3,-10],[.6,-6],[.7,-3],[.3,-3]],c('ca'))
 +sh(t,[[-.14,0],[-.05,17],[.3,20],[.7,16],[1,12],[1.12,0],[1,-12],[.7,-16],[.3,-20],[-.05,-17]],C.sil)+sh(t,[[.02,0],[.08,-13],[.4,-16],[.85,-9],[.7,-1],[.4,1]],c('qu'))+sh(t,[[.05,4],[.12,13],[.45,16],[.88,9],[.8,3],[.45,3]],c('qu'));
 return g+`<g transform="matrix(-1 0 0 1 200 0)">${g}</g>`};
/* the front figure's upper body, moved down by y and made k as tall when it leans toward you. Its head keeps its shape */
const topHalf=(F,hi,y,k,a)=>{const q=([x,b])=>[x,(b-y)/k],o={...a,cut:1,E:q(a.E),W:q(a.W)};if(a.L)o.L=a.L.map(q);const e='<ellipse cx="100" cy="28" rx="16" ry="21"';return`<g transform="translate(0 ${y}) scale(1 ${k})">${front(F,hi,o).replace(e,`<ellipse cx="100" cy="${f1(62-34/k)}" rx="16" ry="${f1(21/k)}"`)}</g>`};
const sumo=(F,h,n)=>{const by=n?214:352,b=`<path d="M-60 ${by}H260" stroke="${C.lt}" stroke-width="6"/>`+[-46,232].map(x=>`<rect x="${x}" y="${by-50}" width="14" height="100" rx="4" fill="#1f5fae"/>`).join('');
 return n?legs(h,[118,222],[150,300],[176,383])+topHalf(F,h,6,1,{E:[142,150],W:[132,212]})+b+[68,132].map(x=>`<circle cx="${x}" cy="${by}" r="8" fill="${C.mus}"/>`).join('')
 :topHalf(F,h,190,.52,{E:[136,292],W:[128,350]})+legs(h,[118,300],[180,298],[184,383])+b+[72,128].map(x=>`<circle cx="${x}" cy="${by}" r="8" fill="${C.mus}"/>`).join('')+arrow([280,300],[280,222])};
const abd=(F,h,n)=>{const K=n?[182,262]:[126,266],A=n?[190,362]:[124,364],p=x=>pad(x-7,K[1]-26,14,52);
 return pad(56,44,88,190)+pad(40,226,120,20)+ln('M100 246V384M60 386H140',10)+topHalf(F,h,6,1,{E:[156,150],W:[156,212]})+legs(h,[118,228],K,A)+[0,1].map(m=>`<path d="M124 190C134 194 141 206 139 220C137 228 130 226 127 216C124 206 122 196 124 190Z" fill="${C.main}"${m?' transform="matrix(-1 0 0 1 200 0)"':''}/>`).join('')+p(K[0]+22)+p(178-K[0])+(n?'':arrow([172,300],[220,300])+arrow([28,300],[-20,300]))};
const shrugs=(F,h,n)=>{const y=n?22:0;return front(F,h,{up:y,E:[151,143-y],W:[156,202-y],top:db([156,210-y],90)+db([44,210-y],90)+(n?'':arrow([204,130],[204,80]))})};
const twist=(F,h,m)=>{const g=topHalf(F,h,76,1,{E:[174,204],W:[180,250],L:[[80,222],[24,246]]})+legs(h,[116,292],[134,250],[128,320])+dbEnd([180,250]);return'<path d="M-200 339H500V600H-200Z" fill="#1f2b25"/>'+(m?`<g transform="matrix(-1 0 0 1 200 0)">${g}</g>`+arrow([60,56],[140,56]):g)};
const M={
squat:[V0,h=>{const p={...stand,S:[141,42],E:[118,98],W:[122,42],N:[150,14],G:[124,164,0]},B=[121,40];return side(p,h,{back:plate(B),top:barEnd(B)+arrow([232,130],[232,208])})},
 h=>{const p={A:A0,K:[183,270],H:[84,280],S:[156,185],E:[118,222],W:[138,172],N:[178,163],tilt:8,G:[80,281,-50]},B=[136,171];return side(p,h,{back:plate(B),top:barEnd(B)})}],
frontsquat:[V0,h=>{const B=[166,36];return side({...stand,E:[196,54],W:[166,34],N:[148,11]},h,{back:plate(B),top:barEnd(B)+arrow([252,130],[252,208])})},
 h=>{const B=[164,166];return side({A:A0,H:[90,280],S:[138,172],E:[193,186],W:[164,164],tilt:2},h,{back:plate(B),top:barEnd(B)})}],
...Object.fromEntries([['bulgarian',0],['bblunge',1]].map(([i,b])=>[i,[V0,...[[[124,174],[134,56]],[[104,262],[124,146]]].map(([H,S],n)=>h=>{const B=add(S,[-20,-2]),W=b?add(S,[-19,0]):add(S,[4,122]);return side({H,S,A:[172,355],A2:[14,282],f2:75,W,...(b?{E:add(S,[-23,56])}:{})},h,{back:pad(-6,300,74,16)+ln('M30 316V366',10)+(b?plate(B):''),top:(b?barEnd(B):db(W))+(n?'':arrow([262,130],[262,208]))})})]])),
lunge:[V0,h=>side({...stand,W:[144,164]},h,{top:db([144,164])+arrow([190,250],[262,250])}),h=>side({H:[132,254],S:[136,136],A:[208,355],A2:[44,331],f2:40,W:[138,260]},h,{top:db([138,260])})],
legpress:['-50 30 380 380',...[[251,149],[196,204]].map((A,n)=>h=>side({H:[110,290],S:[27,207],A,f:-135,W:[100,300],E:[44,268],tilt:-22},h,{back:ln('M120 366L330 156',9)+ln('M-10 367H330V170',9)+ln('M40 366V300',9)+pad(4,206,138,17,45)+pad(96,318,56,17,-12),
  mid:`<path d="M${A[0]-28} ${A[1]-46}L${A[0]+58} ${A[1]+40}" stroke="${C.steel}" stroke-width="11" stroke-linecap="round"/>`+ln(`M${A[0]+15} ${A[1]-3}l20 -20`,10,C.steel),top:n?'':arrow([190,120],[150,160])}))],
legext:['-20 30 380 380',...[[[198,326],8],[[304,214],-86]].map(([A,f],n)=>h=>side({...kick,A,f},h,{back:chair,top:ln(`M208 240L${add(A,rot([22,-14],f))}`,8,C.steel)+pulley([208,236])+`<circle cx="${add(A,rot([20,-16],f))[0]}" cy="${add(A,rot([20,-16],f))[1]}" r="12" fill="${C.pad}" stroke="${C.steel2}" stroke-width="2"/>`+(n?'':arrow([262,330],[300,284]))}))],
legcurl:['-20 30 380 380',...[[[302,250],-78],[[180,322],20]].map(([A,f],n)=>h=>side({...kick,A,f},h,{back:chair,top:pad(150,190,44,16,3)+ln('M172 190V150H124',7)+(()=>{const q=add(A,rot([-20,-16],f));return ln(`M208 236L${q}`,8,C.steel)+pulley([208,236])+`<circle cx="${q[0]}" cy="${q[1]}" r="12" fill="${C.pad}" stroke="${C.steel2}" stroke-width="2"/>`})()+(n?'':arrow([296,300],[258,340]))}))],
rdl:[V0,h=>{const W=[158,164];return side({...stand,W},h,{back:plate(W),top:barEnd(W)+arrow([252,150],[252,228])})},h=>{const W=[172,260];return side({A:A0,H:[92,172],S:[200,126],W,tilt:52},h,{back:plate(W),top:barEnd(W)})}],
deadlift:[V0,h=>side({...dl,tilt:34},h,{back:plate(dl.W),top:barEnd(dl.W)+arrow([272,290],[272,212])}),h=>{const W=[158,164];return side({...stand,W},h,{back:plate(W),top:barEnd(W)})}],
hipthrust:['-30 40 370 370',...[[[62,250],[146,334]],[[64,256],[182,262]]].map(([S,H],n)=>h=>{const W=add(H,[-2,-34]);return side({S,H,A:[272,355],W,tilt:n?-55:-20},h,{back:pad(6,278,84,18)+ln('M24 296V366M74 296V366',9)+plate(W,44),top:barEnd(W)+(n?'':arrow([222,190],[222,130]))})})],
seatcalf:[SQ0,...[[-22,0],[24,1]].map(([f,n])=>h=>{const A=on([238,354],f),K=add(A,[-6,-98]);return side({S:[116,150-n*0],H:[118,268],K,A,f,W:add(K,[-14,-30])},h,{back:seat+`<path d="M226 372V354H292V372Z" fill="${C.steel2}"/>`,mid:ln(`M${add(K,[-14,-34])}L300 ${K[1]-20}V366`,8,C.steel)+pad(K[0]-36,K[1]-34,52,15),top:n?'':arrow([282,320],[282,268])})})],
standcalf:[TALL,...[-20,30].map((f,n)=>h=>{const A=on([164,354],f),d=A[1]-355,q=y=>y+d;return side({A,f,K:[A[0]+6,q(257)],H:[A[0]+1,q(158)],S:[A[0]+7,q(40)],W:[A[0]+44,q(52)],E:[A[0]+26,q(92)]},h,{back:ln('M262 366V-30',11)+ln('M130 367H290',9)+`<path d="M152 372V354H232V372Z" fill="${C.steel2}"/>`,top:ln(`M${A[0]+6} ${q(14)}L262 ${q(8)}`,9,C.steel)+pad(A[0]-22,q(12),58,15)+(n?'':arrow([300,250],[300,180]))})})],
bench:[SQ0,h=>{const W=[96,138];return side({...lie,W},h,{back:bench+plate(W),top:barEnd(W)+arrow([190,130],[190,196])})},h=>{const W=[122,226];return side({...lie,W,E:[112,284]},h,{back:bench+plate(W),top:barEnd(W)})}],
incline:[SQ0,h=>{const W=[104,98+22];return side({...inc,S:[93,222],W},h,{back:incB+plate(W),top:barEnd(W)+arrow([210,120],[210,186])})},h=>{const W=[132,196];return side({...inc,W,E:[116,252]},h,{back:incB+plate(W),top:barEnd(W)})}],
dbbench:[SQ0,h=>{const W=[96,138];return side({...lie,W},h,{back:bench,top:dbEnd(W)+arrow([170,130],[170,196])})},h=>{const W=[116,224];return side({...lie,W,E:[108,286]},h,{back:bench,top:dbEnd(W)})}],
dbincline:[SQ0,h=>{const W=[104,120];return side({...inc,W},h,{back:incB,top:dbEnd(W)+arrow([190,120],[190,186])})},h=>{const W=[126,196];return side({...inc,W,E:[110,256]},h,{back:incB,top:dbEnd(W)})}],
pushup:[WIDE,h=>side({A:[6,328],f:88,S:[306,240],H:[196,274],K:[101,300],W:[310,360],tilt:62},h,{top:arrow([150,176],[150,234])}),h=>side({A:[6,334],f:88,S:[312,316],H:[196,324],K:[101,330],W:[306,360],E:[252,300],tilt:70},h)],
dip:[V0,...[[[150,26],[136,144],[160,150]],[[176,98],[128,206],[160,150]]].map(([S,H,W],n)=>h=>side({S,H,W,K:add(H,[34,92]),A:add(H,[-74,104]),f:62},h,{back:ln('M60 160H250',9,C.steel)+ln('M76 366V160M236 366V160',9)+ln('M50 367H262',8),top:n?'':arrow([290,90],[290,160])}))],
row:[V0,...[[200,240],[158,186]].map((W,n)=>h=>side({A:A0,H:[92,174],S:[196,118],W,tilt:48},h,{back:plate(W),top:barEnd(W)+(n?'':arrow([282,240],[282,170]))}))],
dbrow:['-20 60 350 350',...[[214,286],[166,200]].map((W,n)=>h=>side({A:[104,355],H:[96,190],S:[210,162],W,K2:[128,280],A2:[42,282],f2:158,W2:[240,286],tilt:58},h,{back:pad(20,296,250,16)+ln('M60 312V366M236 312V366',9),top:db(W)+(n?'':arrow([300,270],[300,206]))}))],
pulldown:[V0,...[[[118,154],[146,34]],[[100,154],[142,142]]].map(([S,W],n)=>h=>side({...sit,S,W,...(n?{E:[108,208]}:{}),tilt:n?-10:-4},h,{back:ln('M20 366V-28H146',10)+ln('M4 367H190',9)+pulley([146,-26])+cable([146,-26],W)+seat,mid:pad(172,238,46,15),top:barHandle(W)+(n?'':arrow([240,60],[240,130]))}))],
cablerow:['-10 50 360 360',...[[[104,166],[222,206]],[[86,166],[128,226]]].map(([S,W],n)=>h=>side({S,H:[92,284],A:[258,300],f:-62,W},h,{back:pad(44,309,120,16)+ln('M80 325V366M150 325V366',9)+ln('M60 367H330V210',9)+ln('M262 340L292 280',9,C.steel)+cable([330,214],W)+pulley([330,214]),top:barHandle(W)+(n?'':arrow([270,150],[210,150]))}))],
pullup:[TALL,...[{S:[120,28],H:[116,146],W:[134,-96]},{S:[118,-46],H:[106,72],W:[152,-94],E:[120,-14]}].map((p,n)=>h=>side({...p,K:add(p.H,[22,97]),A:add(p.H,[-52,154]),f:58},h,{back:pull,top:barHandle(p.W)+(n?'':arrow([230,60],[230,-10]))}))],
facepull:[V0,...[[[258,26]],[[176,10],[122,36]]].map(([W,E],n)=>h=>side({...stand,W,...(E?{E}:{})},h,{back:ln('M300 366V-30',11)+ln('M250 367H318',9)+cable([300,16],W)+pulley([300,16]),top:barHandle(W)+(n?'':arrow([246,80],[190,80]))}))],
ohp:[TALL,h=>{const W=[168,34];return side({...stand,W,E:[158,92],tilt:-6},h,{back:plate(W),top:barEnd(W)+arrow([262,40],[262,-34])})},h=>{const W=[146,-86];return side({...stand,W},h,{back:plate(W),top:barEnd(W)})}],
dbohp:[V0,h=>{const W=[144,136];return side({...sit,W,E:[134,196]},h,{back:seat+backrest+ln('M84 290V366',9),top:dbEnd(W)+arrow([230,130],[230,60])})},h=>{const W=[128,26];return side({...sit,W},h,{back:seat+backrest+ln('M84 290V366',9),top:dbEnd(W)})}],
lateral:[FR,(h,F)=>floorF+front(F,h,{E:[150,143],W:[155,202],top:db([155,210],90)+db([45,210],90)+arrow([204,190],[232,140])}),(h,F)=>floorF+front(F,h,{E:[195,90],W:[252,84],top:db([256,84],90)+db([-56,84],90)})],
reardelt:[SQ0,h=>{const W=[206,250];return side({A:A0,H:[92,178],S:[200,130],W,tilt:56},h,{top:dbEnd(W)})},(h,F)=>front(F,h,{view:'back',cut:1,E:[193,96],W:[246,92],top:db([250,92],90)+db([-50,92],90)}),'-75 -60 350 350'],
fly:['-90 -25 380 440',...[{E:[192,98],W:[246,78]},{E:[158,138],W:[110,158]}].map((a,n)=>(h,F)=>floorF+front(F,h,{...a,back:ln('M-66 384V0M266 384V0',10)+ln('M-80 386H-50M250 386H280',8)+pulley([-60,6])+pulley([260,6]),top:cable([260,6],a.W)+cable([-60,6],[200-a.W[0],a.W[1]])+barHandle(a.W)+barHandle([200-a.W[0],a.W[1]])+(n?'':arrow([226,136],[190,170]))}))],
pecdeck:['-80 -40 360 300',...[{E:[194,96],W:[248,92]},{E:[160,128],W:[113,112]}].map((a,n)=>(h,F)=>front(F,h,{...a,back:pad(62,40,76,240)+ln('M100 -60V40',12),top:ln(`M${a.W[0]} ${a.W[1]-26}V${a.W[1]+26}M${200-a.W[0]} ${a.W[1]-26}V${a.W[1]+26}`,8,'#a3b2a9')+(n?'':arrow([222,150],[178,164])+arrow([-22,150],[22,164]))}))],
...Object.fromEntries([['curl',0],['bbcurl',1],['hammer',2]].map(([i,b])=>[i,[V0,...[[150,164],[180,62]].map((W,n)=>h=>side({...stand,W,E:[136,103]},h,{back:b===1?plate(W,32):'',top:(b===1?barEnd(W):b?db(W,n?48:4):dbEnd(W))+(n?'':arrow([222,150],[222,80]))}))]])),
pushdown:[V0,...[[184,70],[162,160]].map((W,n)=>h=>side({...stand,W,E:[133,102]},h,{back:ln('M270 366V-30H196',10)+ln('M220 367H290',9)+cable([196,-22],W)+pulley([196,-22]),top:barHandle(W)+(n?'':arrow([228,80],[228,146]))}))],
skull:['-42 44 372 372',...[[[88,138],[89,199]],[[30,200],[84,200]]].map(([W,E],n)=>h=>side({...lie,W,E},h,{back:bench+plate(W,30),top:barEnd(W)+(n?'':arrow([48,116],[8,158]))}))],
plank:['-30 -145 411 548',h=>side({...hang,K:[126,246],A:[120,343],f:28},h,{back:pull,top:barHandle(hang.W)+arrow([200,300],[262,240])}),h=>side({...hang,H:[118,148],K:[216,136],A:[312,126],f:-60},h,{back:pull,top:barHandle(hang.W)})],
crunch:[V0,...[[[158,150],[188,112],[206,166],8],[[240,226],[262,264],[222,284],78]].map(([S,W,E,tilt],n)=>h=>side({S,H:[136,264],K:[150,355],A:[54,352],f:152,W,E,tilt},h,{back:ln('M300 366V-30H232',10)+ln('M262 367H318',9)+cable([232,-22],W)+pulley([232,-22]),top:barHandle(W)+(n?'':arrow([262,110],[262,180]))}))],
situp:[WIDE,...[[[52,346],-70],[[142,231],-2]].map(([S,tilt],n)=>h=>{const H=[170,346],F=fr(S,H);return side({S,H,A:[262,355],E:F(.46,34),W:F(.1,32),tilt},h,{top:n?'':arrow([66,270],[110,226])})})],
planks:[WIDE,h=>side({A:[22,346],f:80,K:[112,356],H:[196,302],S:[300,296],E:[300,358],W:[360,360],tilt:72},h),h=>side({A:[6,334],f:86,K:[102,322],H:[190,310],S:[300,296],E:[300,358],W:[360,360],tilt:72},h)],
sideplank:['-8 130 420 280',(h,F)=>onSide(F,h,337,88,60,[189,114],[218,64]),(h,F)=>onSide(F,h,299,76,76,[195,98],[209,40])],
deadhang:[TALL,h=>side({...hang,K:[126,246],A:[120,343],f:0},h,{back:pull+`<path d="M84 372V360H186V372Z" fill="${C.steel}"/>`,top:barHandle(hang.W)}),h=>side({...hang,S:[122,30],K:add(hang.H,[16,98]),A:add(hang.H,[-64,160]),f:58},h,{back:pull,top:barHandle(hang.W)})],
wallsit:[V0,h=>side({S:[72,56],H:[72,174],A:[128,355],W:[82,178]},h,{back:wall,top:arrow([222,130],[222,208])}),h=>side({S:[72,146],H:[72,264],K:[171,260],A:[172,355],W:[104,250],E:[72,206]},h,{back:wall})],
carry:[V0,h=>side({...stand,W:[146,164]},h,{top:db([146,164])+arrow([190,250],[262,250])}),h=>side({H:[136,164],S:[146,46],A:[190,351],f:-12,A2:[74,340],f2:36,W:[150,170]},h,{top:db([150,170])})],
chestpress:['0 0 300 400',...[[[104,206],[166,194],0],[[188,170],[250,174],46]].map(([E,W,l],n)=>h=>press({A:[212,355],K:[218,262],H:[126,274],S:[126,160],N:[134,130],tilt:0,G:[121,276,-60],E,W},l,h)+(n?'':arrow([196,214],[245,214])))],
/* burpee, chinup, hacksquat and preacher are in the library; the rest are shown for people's own or imported exercises, by name (HOW in index.html) */
floorcrunch:[WIDE,...[[[52,346],-70],[[62,300],-46]].map(([S,tilt],n)=>h=>{const H=[170,346],F=fr(S,H);return side({S,H,A:[262,355],E:F(.46,34),W:F(.1,32),tilt},h,{top:n?'':arrow([66,276],[92,232])})})],
barlunge:[V0,h=>{const B=[121,38];return side({...stand,E:[118,96],W:[122,40]},h,{back:plate(B),top:barEnd(B)+arrow([232,250],[292,250])})},h=>{const B=[116,134];return side({H:[132,254],S:[136,136],A:[208,355],A2:[44,331],f2:40,W:[117,136],E:[113,192]},h,{back:plate(B),top:barEnd(B)})}],
burpee:['-35 0 410 410',h=>side({A:[6,328],f:88,S:[306,240],H:[196,274],K:[101,300],W:[310,360],tilt:62},h),h=>side({A:[122,306],f:32,K:[134,210],H:[128,112],S:[136,-6],W:[156,-126],tilt:-6},h,{top:arrow([222,150],[222,70])}),'-90 -165 560 560'],
lowfly:['-90 -25 380 440',...[{E:[170,136],W:[200,186]},{E:[158,126],W:[112,92]}].map((a,n)=>(h,F)=>floorF+front(F,h,{...a,back:ln('M-66 384V0M266 384V0',10)+ln('M-80 386H-50M250 386H280',8)+pulley([-60,366])+pulley([260,366]),top:cable([260,366],a.W)+cable([-60,366],[200-a.W[0],a.W[1]])+barHandle(a.W)+barHandle([200-a.W[0],a.W[1]])+(n?'':arrow([222,160],[196,104]))}))],
cablecurl:[V0,...[[162,160],[182,64]].map((W,n)=>h=>side({...stand,W,E:[136,103]},h,{back:ln('M290 366V-20',11)+ln('M240 367H312',9)+cable([284,342],W)+pulley([284,342]),top:barHandle(W)+(n?'':arrow([222,150],[222,80]))}))],
cableoverhead:[TALL,...[[[108,-22],[163,-24]],[[204,-68],[166,-22]]].map(([W,E],n)=>h=>side({...stand,W,E,tilt:6},h,{back:ln('M-20 366V-120',11)+ln('M-44 367H30',9)+cable([-14,40],W)+pulley([-14,40]),top:barHandle(W)+(n?'':arrow([196,20],[240,-24]))}))],
straightarm:['0 -45 336 448',...[[268,4],[182,164]].map((W,n)=>h=>side({A:A0,H:[126,160],S:[157,46],W},h,{back:ln('M322 366V-32H296',10)+ln('M270 367H334',9)+cable([296,-22],W)+pulley([296,-22]),top:barHandle(W)+(n?'':arrow([262,60],[232,130]))}))],
cablerevfly:['-90 -25 380 440',(h,F)=>floorF+front(F,h,{E:[150,122],W:[88,100],L:[[150,112],[88,86]],back:ln('M-66 384V0M266 384V0',10)+ln('M-80 386H-50M250 386H280',8)+pulley([-60,60])+pulley([260,60]),top:cable([-60,60],[88,100])+cable([260,60],[112,86])+barHandle([88,100])+barHandle([112,86])}),
 (h,F)=>floorF+front(F,h,{view:'back',E:[194,92],W:[246,88],back:ln('M-66 384V0M266 384V0',10)+ln('M-80 386H-50M250 386H280',8)+pulley([-60,60])+pulley([260,60])+cable([-60,60],[246,88])+cable([260,60],[-46,88]),top:barHandle([246,88])+barHandle([-46,88])})],
chinup:[TALL,...[{S:[120,28],H:[116,146],W:[134,-96]},{S:[110,-46],H:[104,72],W:[150,-94]}].map((p,n)=>h=>side({...p,K:add(p.H,[22,97]),A:add(p.H,[-52,154]),f:58},h,{back:pull,top:barHandle(p.W)+(n?'':arrow([230,60],[230,-10]))}))],
closepull:[V0,...[[[118,154],[146,34]],[[100,154],[148,150]]].map(([S,W],n)=>h=>side({...sit,S,W,tilt:n?-10:-4},h,{back:ln('M20 366V-28H146',10)+ln('M4 367H190',9)+pulley([146,-26])+cable([146,-26],W)+seat,mid:pad(172,238,46,15),top:barHandle(W)+(n?'':arrow([240,60],[240,130]))}))],
...Object.fromEntries([['decline',1],['dbdecline',0]].map(([i,b])=>[i,['-10 30 380 380',...[[[104,140]],[[134,226],[114,290]]].map(([W,E],n)=>h=>side({S:[92,264],H:[206,232],K:[298,200],A:[312,296],f:20,W,...(E?{E}:{})},h,{back:pad(42,298,196,16,-14.5)+ln('M74 306V366M214 268V366',9)+ln('M54 368H300',8)+ln('M290 366V262',9)+(b?plate(W):''),mid:pad(288,254,24,24),top:(b?barEnd(W):dbEnd(W))+(n?'':arrow([192,130],[192,190]))}))]])),
dbfly:[FR,...[{E:[160,112],W:[118,104]},{E:[194,102],W:[244,94]}].map((a,n)=>(h,F)=>front(F,h,{...a,back:pad(62,-6,76,250),top:db(a.W,90)+db([200-a.W[0],a.W[1]],90)+(n?'':arrow([176,160],[232,146])+arrow([24,160],[-32,146]))}))],
lyingcurl:[WIDE,...[[[202,306]],[[122,262]]].map(([W],n)=>h=>side({S:[86,346],H:[204,346],A:[292,355],E:[146,318],W},h,{back:ln('M364 366V270',11)+cable([356,322],W)+pulley([356,322]),top:barHandle(W)+(n?'':arrow([190,250],[150,226]))}))],
hacksquat:['-10 -14 404 404',...[[150,182],[180,266]].map((H,n)=>h=>{const S=add(H,[-40,-111]);return side({H,S,A:[252,330],f:-18,W:add(S,[36,0]),E:add(S,[26,52]),tilt:-8},h,{back:ln('M70 -10L206 366',10)+ln('M190 367H320',9)+`<path d="M222 340L310 311V372H222Z" fill="${C.steel2}"/>`+pad(S[0]-28,S[1]-10,17,140,-20),top:pad(S[0]-6,S[1]-13,30,12,-20)+(n?'':arrow([270,120],[296,192]))})})],
preacher:[SQ0,...[[222,232],[196,134]].map((W,n)=>h=>side({...sit,S:[134,151],E:[180,192],W},h,{back:seat+ln('M196 366V226',11)+ln('M150 367H232',9)+plate(W,28),mid:pad(150,176,72,15,43),top:barEnd(W)+(n?'':arrow([262,220],[262,150]))}))],
...Object.fromEntries([['seatcurl',0],['seathammer',1]].map(([i,b])=>[i,[SQ0,...[[122,272],[162,170]].map((W,n)=>h=>side({...sit,W,E:[118,212]},h,{back:seat+backrest+ln('M84 290V366',9),top:(b?db(W,n?48:4):dbEnd(W))+(n?'':arrow([240,230],[240,160]))}))]])),
hammerpress:[SQ0,h=>{const W=[96,138];return side({...lie,W},h,{back:bench,top:db(W)+arrow([190,130],[190,196])})},h=>{const W=[122,226];return side({...lie,W,E:[122,286]},h,{back:bench,top:db(W)})}],
singlepush:[V0,...[[184,70],[162,160]].map((W,n)=>h=>side({...stand,W,E:[133,102],W2:[156,166]},h,{back:ln('M270 366V-30H196',10)+ln('M220 367H290',9)+cable([196,-22],W)+pulley([196,-22]),top:barHandle(W)+(n?'':arrow([228,80],[228,146]))}))],
machshoulder:[V0,...[[[152,134],[134,196]],[[134,28]]].map(([W,E],n)=>h=>side({...sit,W,...(E?{E}:{})},h,{back:ln('M36 366V20',12)+ln('M20 367H190',9)+seat+backrest+ln('M84 290V366',9)+ln(`M36 90L${W[0]} ${W[1]}`,8,C.steel)+pulley([36,90]),top:barHandle(W)+(n?'':arrow([230,130],[230,60]))}))],
inclinepress:[SQ0,...[[[134,196],[116,252]],[[150,112]]].map(([W,E],n)=>h=>side({...inc,W,...(E?{E}:{})},h,{back:ln('M40 366V110',12)+incB+ln(`M40 130L${W[0]} ${W[1]}`,8,C.steel)+pulley([40,130]),top:barHandle(W)+(n?'':arrow([222,190],[236,130]))}))],
/* ---- the Olympic lifts and the power moves around them. They take four to six pictures, in order: M is view box, then one drawing for each picture ---- */
/* bar in front of the body: B is the bar, p the pose */
...(()=>{const oly=(p,B,hi,x='')=>side({...p,W:p.W||B},hi,{back:plate(B),top:barEnd(B)+x}),up=arrow([276,250],[276,170]),dn=arrow([276,90],[276,160]),
 start=h=>oly({...dl,tilt:30},dl.W,h,up),
 /* snatch: hands wide, so the back starts flatter and the arms look shorter from the side */
 wideStart=h=>oly({A:[130,355],H:[82,246],S:[192,222],E:[182,272],tilt:36},dl.W,h,up),
 hangS=h=>oly({A:A0,H:[96,184],S:[186,112],E:[180,176],tilt:32},[176,236],h,up),
 onToes=(by,E)=>h=>{const A=on([164,372],38);return oly({A,f:38,K:[A[0]+12,A[1]-97],H:[A[0]+10,A[1]-196],S:[A[0]+2,A[1]-320],E:[A[0]+E[0],A[1]+E[1]],tilt:-4},[A[0]+by[0],A[1]+by[1]],h,arrow([276,190],[276,100]))},
 pull=onToes([32,-208],[4,-262]),widePull=onToes([30,-226],[-2,-268]),
 rack=(x='')=>h=>oly({...stand,E:[196,54],W:[166,34],N:[148,11]},[166,36],h,x),
 rackDip=(x='')=>h=>oly({A:A0,K:[172,262],H:[112,182],S:[136,68],E:[190,82],W:[162,62],N:[143,39],tilt:0},[162,64],h,x),
 deep=h=>oly({A:A0,H:[90,280],S:[138,172],E:[193,186],W:[164,164],tilt:2},[164,166],h,arrow([276,210],[276,130])),
 half=h=>oly({A:A0,K:[180,264],H:[96,214],S:[138,102],E:[193,116],W:[164,94],tilt:2},[164,96],h,arrow([276,190],[276,110])),
 lock=h=>oly(stand,[146,-86],h),
 lockDip=h=>oly({A:A0,K:[172,262],H:[112,182],S:[136,68]},[142,-58],h,arrow([276,120],[276,50])),
 split=h=>oly({H:[132,216],S:[136,98],A:[214,355],K:[210,258],A2:[34,334],f2:44,K2:[92,276]},[140,-28],h,arrow([276,120],[276,50])),
 ohsq=h=>oly({A:A0,H:[88,278],S:[142,174],N:[154,146],tilt:4},[132,48],h,arrow([276,210],[276,130])),
 ohhalf=h=>oly({A:A0,K:[180,264],H:[98,212],S:[138,100],N:[148,72]},[136,-26],h,arrow([276,150],[276,80])),
 V=OLY;
return{
cleanjerk:[V,start,pull,deep,rack(dn),split,lock],
powerclean:[V,start,pull,half,rack()],
hangclean:[V,hangS,pull,deep,rack()],
snatch:[V,wideStart,widePull,ohsq,lock],
powersnatch:[V,wideStart,widePull,ohhalf,lock],
pushpress:[V,rack(dn),rackDip(arrow([276,130],[276,50])),h=>{const A=on([164,372],24);return oly({A,f:24,K:[A[0]+8,A[1]-98],H:[A[0]+4,A[1]-197],S:[A[0]+8,A[1]-315],E:[A[0]+52,A[1]-332],tilt:-8},[A[0]+38,A[1]-392],h,arrow([276,60],[276,-20]))},lock],
pushjerk:[V,rack(dn),rackDip(arrow([276,130],[276,50])),lockDip,lock],
thruster:[V,rack(dn),deep,h=>rackDip(arrow([276,60],[276,-20]))(h),lock]}})(),
/* a kettlebell hanging from the hand at W, turned by r */
kbswing:['0 -45 350 448',h=>{const W=[112,262];return side({A:A0,H:[78,196],S:[176,130],E:[146,200],W,tilt:40},h,{mid:kb(W,28),top:arrow([210,236],[262,176])})},h=>{const W=[262,62];return side({...stand,W},h,{top:kb(W,-82)})}],
goblet:[V0,h=>{const W=[172,84];return side({...stand,S:[139,40],E:[158,108],W},h,{mid:kb([172,68],0),top:arrow([246,130],[246,208])})},h=>{return side({A:A0,H:[88,280],S:[140,172],E:[172,238],W:[178,210],tilt:2},h,{mid:kb([178,194],0)})}],
boxjump:['-90 -60 470 470',h=>side({A:[60,355],K:[108,268],H:[22,216],S:[100,128],E:[46,158],W:[-6,192],tilt:26},h,{back:box,top:arrow([128,150],[196,84])}),h=>side({A:[256,235],K:[306,146],H:[222,104],S:[286,6],E:[318,60],W:[356,20],tilt:14},h,{back:box})],
sumodl:['-100 -20 400 440',...[0,1].map(n=>(h,F)=>floorF+sumo(F,h,n))],
trapbar:[V0,...[[{A:[134,355],H:[86,246],S:[176,192],W:[152,316],tilt:28},[152,318]],[{...stand,W:[146,164]},[146,164]]].map(([p,W],n)=>h=>side(p,h,{back:plate(W),mid:ln(`M${W[0]-58} ${W[1]}H${W[0]+58}`,8,C.steel),top:barEnd(W)+(n?'':arrow([276,290],[276,212]))}))],
goodmorning:[V0,h=>{const B=[121,40];return side({...stand,S:[141,42],E:[118,98],W:[122,42],N:[150,14]},h,{back:plate(B),top:barEnd(B)+arrow([256,60],[256,138])})},h=>{const B=[184,128];return side({A:A0,K:[142,256],H:[84,172],S:[196,142],E:[158,176],W:[186,130],N:[226,142],tilt:62},h,{back:plate(B),top:barEnd(B)})}],
stepup:[TALL,h=>side({H:[122,170],S:[142,53],K:[210,176],A:[204,269],A2:[112,355],K2:[134,262],W:[146,174]},h,{back:step,top:db([146,174])+arrow([280,130],[280,50])}),h=>side({H:[196,72],S:[202,-46],K:[204,171],A:[200,269],K2:[214,170],A2:[186,267],f2:6,W:[206,78]},h,{back:step,top:db([206,78])})],
abduction:['-50 -10 300 420',...[0,1].map(n=>(h,F)=>abd(F,h,n))],
tbar:['-30 20 400 400',...[[204,234],[160,178]].map((W,n)=>h=>side({A:A0,H:[92,174],S:[196,118],W,tilt:48},h,{back:ln(`M-14 362L${add(W,rot([64,0],deg(W[0]+14,W[1]-362)))}`,8,C.steel)+plate(add(W,rot([46,0],deg(W[0]+14,W[1]-362))),38)+`<circle cx="-14" cy="360" r="10" fill="${C.steel2}"/>`,top:barHandle(W)+(n?'':arrow([316,250],[316,180]))}))],
shrug:[FR,...[0,1].map(n=>(h,F)=>floorF+shrugs(F,h,n))],
arnold:[V0,h=>{const W=[166,142];return side({...sit,W,E:[158,200]},h,{back:seat+backrest+ln('M84 290V366',9),top:db(W,0)+arrow([246,130],[246,60])})},h=>{const W=[128,26];return side({...sit,W},h,{back:seat+backrest+ln('M84 290V366',9),top:dbEnd(W)})}],
closebench:[SQ0,h=>{const W=[96,138];return side({...lie,W},h,{back:bench+plate(W),top:barEnd(W)+arrow([190,130],[190,196])})},h=>{const W=[134,226];return side({...lie,W,E:[146,284]},h,{back:bench+plate(W),top:barEnd(W)})}],
abwheel:['-35 90 460 320',h=>side({A:[14,352],f:86,K:[112,356],H:[104,258],S:[196,208],E:[204,272],W:[212,334],tilt:62},h,{top:wheel([212,342])+arrow([262,300],[330,300])}),h=>side({A:[14,352],f:86,K:[112,356],H:[182,288],S:[290,316],E:[338,322],W:[372,340],N:[316,326],tilt:84},h,{top:wheel([376,344])})],
twist:['-80 30 360 340',(h,F)=>twist(F,h,1),(h,F)=>twist(F,h,0)]
};
const wall=`<path d="M-60 -200H44V372H-60Z" fill="${C.steel2}" opacity=".55"/>`,floorF='<path d="M-200 402H500V600H-200Z" fill="#1f2b25"/>';
/* cues: one for each picture, split by |. A name before a colon replaces Start or Finish */
const T={};`squat=Bar on your upper back, feet about shoulder width, chest up.|Bottom: Hips about level with your knees, heels flat. Then stand up.
frontsquat=Bar across the front of your shoulders, elbows high.|Bottom: Sit straight down, elbows still up and heels flat. Then stand up.
bulgarian=Back foot on a bench, most of your weight on the front leg.|Bottom: Lower until the front thigh is about level. Push up through the front heel.
bblunge=Bar on your upper back, back foot on a bench.|Bottom: Lower until the front thigh is about level. Push up through the front heel.
lunge=Stand tall with a dumbbell in each hand.|Step: Take a long step and lower the back knee close to the floor. Then step through.
legpress=Feet flat on the plate, legs almost straight.|Bottom: Lower until your knees are well bent and your hips stay on the seat. Then push.
legext=Knees in line with the pivot, pad just above your feet.|Finish: Straighten your legs, pause, then lower slowly.
legcurl=Knees in line with the pivot, pad behind your ankles.|Finish: Pull your heels down and back, pause, then return slowly.
rdl=Stand tall, bar against your thighs, knees soft.|Bottom: Push your hips back, back straight, bar close to your legs. Then stand up.
deadlift=Bar over the middle of your feet, back straight, arms long.|Finish: Push the floor away and stand tall, bar close to your legs.
hipthrust=Upper back on the bench, bar padded across your hips.|Finish: Lift your hips until they are level with your knees and shoulders.
seatcalf=Balls of your feet on the step, heels low.|Finish: Push up onto your toes as high as you can, then lower slowly.
standcalf=Balls of your feet on the step, heels low, legs straight.|Finish: Rise onto your toes as high as you can, then lower slowly.
bench=Bar above your shoulders, arms straight, feet flat.|Bottom: Lower the bar to mid-chest with control. Then push up.
incline=Bench tilted, bar above your upper chest, arms straight.|Bottom: Lower the bar to your upper chest. Then push up.
dbbench=Dumbbells above your shoulders, arms straight.|Bottom: Lower them beside your chest, wrists over elbows. Then push up.
dbincline=Bench tilted, dumbbells above your shoulders.|Bottom: Lower them beside your upper chest. Then push up.
fly=Arms wide, elbows slightly bent, one foot forward if it helps.|Finish: Bring your hands together in front of your chest, then open slowly.
pecdeck=Back on the pad, handles at chest height, elbows slightly bent.|Finish: Bring the handles together in front of your chest, then open slowly.
pushup=Hands under your shoulders, body in one straight line.|Bottom: Lower your chest close to the floor, body still straight. Then push up.
dip=Arms straight, body slightly forward.|Bottom: Lower until your upper arms are about level with the floor. Then push up.
row=Hips back, back straight, bar hanging at arm’s length.|Finish: Pull the bar to your belly, then lower it slowly.
dbrow=One hand and knee on the bench, back flat, arm hanging.|Finish: Pull the dumbbell to your hip, elbow close to your side.
pulldown=Thighs under the pad, arms long, hands wider than shoulders.|Finish: Pull the bar to your upper chest, elbows down. Let it up slowly.
cablerow=Sit tall, arms long, knees slightly bent.|Finish: Pull the handle to your belly, shoulders back. Return slowly.
pullup=Hang with straight arms, hands a little wider than shoulders.|Finish: Pull until your chin is over the bar, then lower slowly.
facepull=Cable at face height, arms long.|Finish: Pull toward your face, hands apart and elbows out to the sides.
ohp=Bar at the front of your shoulders, stomach tight.|Finish: Press overhead until your arms are straight, bar above your shoulders.
dbohp=Dumbbells at shoulder height, back on the pad.|Finish: Press up until your arms are almost straight, then lower slowly.
lateral=Dumbbells at your sides, elbows slightly bent.|Finish: Raise your arms out to shoulder height, then lower slowly.
reardelt=Hips back, back flat, dumbbells hanging under you.|Seen from above: Raise your arms out to the sides, then lower slowly.
curl=Arms long, palms forward, elbows by your sides.|Finish: Curl up without moving your elbows, then lower slowly.
bbcurl=Arms long, palms forward, elbows by your sides.|Finish: Curl the bar up without swinging, then lower slowly.
hammer=Arms long, palms facing each other.|Finish: Curl up with your thumbs on top, then lower slowly.
pushdown=Elbows by your sides, forearms up.|Finish: Push down until your arms are straight, elbows still. Return slowly.
skull=On your back, arms straight above your shoulders.|Bottom: Bend only your elbows and lower the bar toward your forehead. Then straighten.
plank=Hang with straight arms, legs long.|Finish: Raise your legs to about hip height without swinging, then lower slowly.
crunch=Kneel facing the cable, hands beside your head.|Finish: Curl your ribs toward your hips, hips still. Return slowly.
situp=On your back, knees bent, arms across your chest.|Finish: Curl up until your chest is near your knees, then lower slowly.
planks=Get ready: Elbows under your shoulders, knees on the floor.|Hold: Lift your knees. Keep one straight line from head to heels.
sideplank=Get ready: On your side, elbow under your shoulder, hips down.|Hold: Lift your hips. Keep one straight line from head to feet.
deadhang=Get ready: Stand on a box and grip the bar, hands about shoulder width.|Hold: Take your feet off and hang with straight arms.
wallsit=Get ready: Back against the wall, feet a step forward.|Hold: Slide down until your thighs are level with the floor.
carry=Stand tall, a heavy dumbbell in each hand.|Walk: Take short, steady steps, shoulders back.
chestpress=Handles level with mid-chest, back flat on the pad, feet on the floor.|Finish: Push until your arms are almost straight, then come back slowly.
floorcrunch=On your back, knees bent, arms across your chest.|Finish: Lift your shoulder blades off the floor, lower back down. Lower slowly.
barlunge=Stand tall, bar on your upper back.|Step: Take a long step and lower the back knee close to the floor. Then push back up.
burpee=Down: Hands on the floor, then jump your feet back into a plank.|Up: Jump your feet back in, then jump up with your arms overhead.
lowfly=Cables set low, arms down and wide, elbows slightly bent.|Finish: Bring your hands up and together in front of your upper chest. Lower slowly.
cablecurl=Cable set low, arms long, elbows by your sides.|Finish: Curl up without moving your elbows, then lower slowly.
cableoverhead=Face away from the cable, elbows up, hands behind your head.|Finish: Straighten your arms up and forward, elbows still. Return slowly.
straightarm=Cable set high, lean forward a little, arms long.|Finish: Pull down to your thighs with your arms almost straight. Return slowly.
cablerevfly=Hold the opposite cable in each hand, arms crossed in front.|Seen from behind: Open your arms out to the sides, then return slowly.
chinup=Hang with straight arms, palms facing you.|Finish: Pull until your chin is over the bar, then lower slowly.
closepull=Thighs under the pad, arms long, hands close together.|Finish: Pull to your upper chest, elbows close to your sides. Let it up slowly.
decline=Bench sloping down to your head, legs hooked, arms straight.|Bottom: Lower the bar to your lower chest. Then push up.
dbdecline=Bench sloping down to your head, legs hooked, arms straight.|Bottom: Lower the dumbbells beside your lower chest. Then push up.
dbfly=Seen from above: On a bench, dumbbells together over your chest, elbows slightly bent.|Bottom: Open your arms wide until level with your chest. Then bring them back.
lyingcurl=On your back facing the low cable, arms long, elbows by your sides.|Finish: Curl the handle toward your shoulders, elbows down. Lower slowly.
hacksquat=Back flat on the pad, shoulders under the pads, feet forward.|Bottom: Lower until your knees are well bent, heels flat. Then push up.
preacher=Upper arms flat on the pad, arms almost straight.|Finish: Curl up with your arms still on the pad, then lower slowly.
seatcurl=Sit tall, arms long, palms forward.|Finish: Curl up without moving your elbows, then lower slowly.
seathammer=Sit tall, arms long, palms facing each other.|Finish: Curl up with your thumbs on top, then lower slowly.
hammerpress=On a bench, dumbbells over your chest, palms facing each other.|Bottom: Lower them beside your chest, elbows close to your body. Then push up.
singlepush=One hand on the cable, elbow by your side, forearm up.|Finish: Push down until your arm is straight, elbow still. Return slowly.
machshoulder=Handles at shoulder height, back flat on the pad.|Finish: Press up until your arms are almost straight, then lower slowly.
inclinepress=Handles beside your upper chest, back flat on the pad.|Finish: Push up until your arms are almost straight, then come back slowly.
cleanjerk=Bar over the middle of your feet, back flat, arms long.|Pull: Stand up fast and shrug, bar close to your body.|Catch: Drop under the bar and catch it on your shoulders, elbows high.|Stand: Stand up with the bar on your shoulders. Take a breath.|Jerk: Dip your knees, drive the bar up and land with your feet split, arms straight.|Finish: Bring your feet together, bar steady overhead.
powerclean=Bar over the middle of your feet, back flat, arms long.|Pull: Stand up fast and shrug, bar close to your body.|Catch: Bend your knees a little and catch the bar on your shoulders, elbows high.|Finish: Stand tall with the bar on your shoulders.
hangclean=Stand with the bar, then push your hips back until it is just above your knees.|Pull: Stand up fast and shrug, bar close to your body.|Catch: Drop under the bar and catch it on your shoulders, elbows high.|Finish: Stand tall with the bar on your shoulders.
snatch=Hands wide on the bar, back flat, arms long.|Pull: Stand up fast and shrug, bar close to your body.|Catch: Drop into a squat and catch the bar overhead, arms straight.|Finish: Stand up with the bar steady overhead.
powersnatch=Hands wide on the bar, back flat, arms long.|Pull: Stand up fast and shrug, bar close to your body.|Catch: Bend your knees a little and catch the bar overhead, arms straight.|Finish: Stand up with the bar steady overhead.
pushpress=Bar on the front of your shoulders, stomach tight.|Dip: Bend your knees a little, chest up and heels flat.|Drive: Push hard with your legs and send the bar up.|Finish: Press until your arms are straight, knees straight.
pushjerk=Bar on the front of your shoulders, stomach tight.|Dip: Bend your knees a little, chest up, then drive the bar up.|Catch: Drop under the bar with your knees bent and arms straight.|Finish: Stand tall with the bar steady overhead.
thruster=Bar on the front of your shoulders, elbows up.|Bottom: Squat down, elbows up and heels flat.|Drive: Stand up fast and use that speed to start the press.|Finish: Press until your arms are straight. Lower to your shoulders and repeat.
kbswing=Hips back, back flat, kettlebell between your legs.|Finish: Snap your hips forward and let it swing to chest height. Then let it fall back.
goblet=Hold the weight against your chest, elbows down.|Bottom: Sit down between your knees, heels flat, chest up. Then stand up.
boxjump=Stand close to the box, bend your knees and swing your arms back.|Land: Land softly with your whole foot on the box. Stand up, then step down.
sumodl=Feet wide, toes out, hands inside your knees, back straight.|Finish: Push the floor away and stand tall, bar close to your legs.
trapbar=Stand inside the bar, hips back, back straight, arms long.|Finish: Push the floor away and stand tall, shoulders back.
goodmorning=Bar on your upper back, knees soft.|Bottom: Push your hips back until you feel the back of your thighs, back straight. Then stand up.
stepup=One whole foot on the step, a dumbbell in each hand.|Finish: Push through that foot until you stand on the step. Step down slowly.
abduction=Sit tall, pads on the outside of your knees.|Finish: Push your knees apart, pause, then return slowly.
tbar=Hips back, back flat, arms long.|Finish: Pull the handle to your belly, then lower it slowly.
shrug=Stand tall, a dumbbell in each hand, arms long.|Finish: Lift your shoulders toward your ears, pause, then lower slowly.
arnold=Dumbbells in front of your shoulders, palms facing you.|Finish: Turn your palms forward as you press up. Lower the same way.
closebench=Hands about shoulder width, bar above your shoulders, arms straight.|Bottom: Lower the bar to your lower chest, elbows close to your body. Then push up.
abwheel=On your knees, hands on the wheel under your shoulders.|Finish: Roll forward as far as you can with your back flat. Then pull back.
twist=Sit and lean back a little, weight to one side.|Other side: Turn your shoulders and take the weight across. That is one rep.`.split('\n').forEach(l=>{const i=l.indexOf('=');T[l.slice(0,i)]=l.slice(i+1).split('|').map((t,n)=>{const m=/^([A-Z][a-z ]+): (.*)$/.exec(t);return m?[m[1],m[2]]:[n?'Finish':'Start',t]})});
const list=(ms,MU)=>{const s=ms.map(m=>MU[m]).join(', ');return s[0]+s.slice(1).toLowerCase()};
return{has:id=>!!M[id]&&!!T[id],ids:Object.keys(M),C,cues:id=>T[id],
 /* pics(id, [main, helping], front and back figures) gives the drawings, in order */
 pics(id,w,F){const[vb,...a]=M[id],v2=typeof a.at(-1)==='string'&&a.pop(),h={main:w[0],help:w[1]};return a.map((d,i)=>`<svg viewBox="${i&&v2||vb}" role="img" aria-label="${T[id][i][0]}. ${T[id][i][1]}">${d(h,F)}</svg>`)},list}})();
