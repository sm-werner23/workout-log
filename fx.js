/* Two things an epic scene gives, kept apart from the app itself: the few seconds in which the scene comes alive when it is won, and the sounds for the rest timer.
   A moving scene is the picture itself in a few pieces (art/fx-<look>-<piece>-<dark|light>.webp, cut from the 1206 by 570 picture) that slide, turn and grow on one canvas.
   It always ends exactly on the still picture. Nothing here runs at any other time. */
(()=>{const P={v5:{bg:[325,10],body:[455,66],head:[581,43,277,332],boat:[569,389],mist:[354,441]},s6:{bg:[367,5],pe:[440,336],sp:[720,193]},s5:{bg:[364,0],r:[631,165],l:[535,339],f:[451,2],u:[450,2]},z5:{bg:[0,0],b1:[343,262],b2:[933,244],e:[521,93,480,357]},e5:{bg:[14,4],br:[565,416],bg2:[358,422],r1:[782,118],b1:[905,44],r2:[663,307],b2:[923,309],c1:[412,113],c2:[981,190]},i5:{bg:[0,1,1206,569],sh:[4,335,1202,235],col:[0,245,606,199],s:[461,196,745,355],lit:[248,115,584,239],n:[325,262,611,283],c:[665,225,337,345],hero:[948,137,258,433]},g5:{bg:[172,0,1034,570],fl:[172,107,1034,319],m2:[649,132,336,326],gm:[498,45,708,437],fg:[1030,272,107,124],mf:[717,182,86,267],pm:[341,98,342,360],wk:[443,388,397,119]}},T=4.8,got={};
const url=(i,n,l)=>`art/fx-${i}-${n}-${l}.webp`,mode=()=>document.documentElement.classList.contains('lt')?'light':'dark';
const get=(i,l=mode())=>got[i+l]??=Promise.all(Object.keys(P[i]).map(n=>new Promise((y,x)=>{const m=new Image;m.onload=()=>(m.decode?.()||Promise.resolve()).catch(()=>{}).then(()=>y([n,m]));m.onerror=x;m.src=url(i,n,l)}))).then(Object.fromEntries).catch(e=>{delete got[i+l];throw e});
const cl=x=>x<0?0:x>1?1:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},bump=(t,a,up,dn)=>t<a?0:t<a+up?sm(a,a+up,t):1-sm(a+up,a+up+dn,t),rnd=s=>()=>(s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296);
/* about a point: turn, grow, move */
const at=(c,x,y,r,s,f,dx=0,dy=0)=>{c.save();c.translate(x+dx,y+dy);c.rotate(r);c.scale(s,s);c.translate(-x,-y);f();c.restore()};
const drops=(c,l,t,g,col)=>{c.strokeStyle=col;for(const w of[2,3.4,5.2]){c.lineWidth=w;c.beginPath();for(const[x,y,vx,vy,b,d,r]of l){const q=t-b;if(q<0||q>d||(r<2.4?2:r<3.6?3.4:5.2)!==w)continue;const X=x+vx*q,V=vy+g*q,Y=y+vy*q+g*q*q/2,k=.02+.016*(1-q/d);if(Y>512)continue;c.moveTo(X,Y);c.lineTo(X-vx*k,Y-V*k)}c.stroke()}};
/* the sea thrown up where the body breaks through: a ring of curved tongues of water, as tall as h */
const crown=(c,x,y,w,h,t,n,a,b)=>{for(const[o,k]of[[a,1],[b,.62]]){c.fillStyle=o;c.beginPath();for(let i=0;i<n;i++){const p=(i+.5)/n*2-1,X=x+p*w,H=h*k*(1-.45*p*p)*(.72+.28*Math.sin(i*2.4+t*11+k*3)),q=w/n*1.5,l=p*H*.55;c.moveTo(X-q,y);c.quadraticCurveTo(X+l*.25-q*.5,y-H*.6,X+l,y-H);c.quadraticCurveTo(X+l*.25+q*.7,y-H*.55,X+q,y)}c.ellipse(x,y,w*1.15,6+h*.05,0,0,7);c.fill()}};
/* ---- the World Serpent rises from the sea ---- */
const r1=rnd(7),rr=(a,b)=>a+r1()*(b-a),WET=[...Array.from({length:520},(_,i)=>{const e=i<300,b=e?.42+r1()**1.5*.75:rr(.9,2.35),z=e?r1()+r1()-1:0,x=e?790+z*265:r1()<.5?rr(535,665):rr(895,1070);return[x,508,e?z*210+rr(-50,50):rr(-110,110),-rr(120,e?520*(1-.5*Math.abs(z)):340),b,rr(.55,1.1),rr(1.4,4.8)]}),...Array.from({length:70},()=>{const a=rr(0,Math.PI),b=rr(1.3,2.7);return[775-235*Math.cos(a),330-200*Math.sin(a),rr(-8,8),rr(0,60),b,rr(.5,.9),rr(1.3,3)]})],SPIT=Array.from({length:46},()=>{const a=rr(.1,Math.PI-.1),v=rr(160,460);return[711+Math.cos(a)*24,300,Math.cos(a)*v,Math.sin(a)*v*.45-60,rr(2.8,3.25),rr(.35,.7),rr(1.3,3.4)]});
const serpent=(c,m,t,lt)=>{const p=P.v5,end=1-sm(3.9,4.65,t),u=cl((t-.35)/2.15),up=.62*(u*u*(3-2*u))+.38*(1-(1-u)**3),dy=475*(1-up)+(7*Math.sin(t*2.6)*sm(1.6,2.4,t))*end,dx=16*Math.sin(u*6)*(1-u),spd=u>0&&u<1?Math.min(1,u*7)*(1-u)**1.1:0,roar=bump(t,2.72,.22,1.2),j=3*sm(2.68,2.98,t)-.5*roar*(1+Math.sin(t*31))/2;
 c.drawImage(m.bg,0,0,m.bg.width,494,p.bg[0],p.bg[1],m.bg.width,494);for(let y=494;y<560;y+=11)c.drawImage(m.bg,0,y,m.bg.width,11,p.bg[0]+Math.sin(t*3.2+y*.12)*(3+9*spd+5*roar)*end,p.bg[1]+y,m.bg.width,11);
 if(u>0){c.save();c.beginPath();c.rect(0,-200,1206,704);c.clip();c.drawImage(m.body,p.body[0]+dx,p.body[1]+dy);
  const[hx,hy,hw,hh]=p.head,f=Math.max(0,Math.min(3,j)),n=Math.floor(f);
  at(c,711,120,(.07*Math.sin(t*2.1+.6)*sm(.9,1.6,t)*(1-roar)+.025*Math.sin(t*27)*roar)*end,1-.07*bump(t,2.3,.3,.16)+.13*roar,()=>{c.drawImage(m.head,n*hw,0,hw,hh,hx,hy,hw,hh);if(f>n){c.globalAlpha=f-n;c.drawImage(m.head,(n+1)*hw,0,hw,hh,hx,hy,hw,hh);c.globalAlpha=1}
   const g=bump(t,1.95,.6,1.6);if(g>.01){c.globalCompositeOperation='lighter';for(const x of[651,768]){const q=c.createRadialGradient(x,171,0,x,171,46);q.addColorStop(0,`rgba(255,214,90,${.75*g})`);q.addColorStop(.35,`rgba(255,170,30,${.28*g})`);q.addColorStop(1,'rgba(255,150,0,0)');c.fillStyle=q;c.fillRect(x-46,125,92,92)}c.globalCompositeOperation='source-over'}},dx*1.3,dy);c.restore()}
 c.drawImage(m.mist,...p.mist);
 if(spd>.01){const A=lt?'#9fc0cf':'#7fa3b6',B=lt?'#ffffff':'#dcebf2',e=sm(.3,.55,t)*(1-sm(.95,1.35,t));if(e>.01)crown(c,790,508,265,62*e,t,23,A,B);crown(c,598+dx,506,66,52*spd,t,8,A,B);crown(c,985+dx,506,82,56*spd,t,10,A,B)}
 drops(c,WET,t,720,lt?'#7fa3b6':'#d5e6ee');
 const w=(.012+.13*bump(t,.5,.45,2.4)+.05*roar)*end;at(c,729,535,w*Math.sin(t*4.1+.4),1,()=>c.drawImage(m.boat,...p.boat),-26*bump(t,.7,.6,2)*end,(3*Math.sin(t*3.1)-16*bump(t,.6,.4,1))*end);
 c.strokeStyle=lt?'#ffffff':'#bcd3df';c.lineWidth=3.4;c.beginPath();for(const[x,w,y]of[[570,78,548],[678,120,555],[786,102,551],[636,66,561]]){const o=Math.sin(t*3+y)*5*end;c.moveTo(x+o,y);c.lineTo(x+w+o,y)}c.stroke();
 drops(c,SPIT,t,520,lt?'#8fb2c4':'#e6f1f6')};
/* ---- the arrows at Thermopylae ---- */
const AR=[[620,167,664,166,27],[996,95,1031,99,39],[436,81,473,76,37],[410,271,445,264,40],[1098,87,1159,101,15],[578,223,614,220,39],[480,165,534,157,18],[451,250,496,243,26],[597,335,632,331,40],[912,133,948,136,39],[418,173,478,160,15],[566,290,603,289,37],[964,122,1008,129,27],[403,238,454,227,20],[454,335,513,327,16],[481,293,536,285,18],[522,80,561,77,36],[658,179,703,180,27],[635,251,679,248,27],[669,322,710,321,31],[645,265,689,264,27],[662,205,709,205,24],[403,42,439,37,39],[433,91,483,80,20],[1083,165,1141,179,17],[1098,90,1136,97,36],[783,252,842,253,16],[420,111,468,103,22],[1082,59,1124,70,27],[1046,62,1093,70,25],[1020,174,1056,180,35],[516,329,558,325,29],[816,138,866,144,21],[721,303,781,304,16],[739,216,773,218,42],[506,127,561,123,18],[805,265,841,269,40],[398,129,445,123,25],[436,222,473,216,34],[562,195,597,193,41],[676,279,722,280,25],[759,52,821,56,15],[392,294,435,284,25],[917,70,958,73,33],[505,330,569,323,14],[1022,74,1065,82,28],[538,145,574,143,41],[591,198,638,195,25],[1103,174,1140,181,33],[852,159,890,161,34],[1090,189,1152,202,15]],SH=[[956,335],[865,507],[923,491],[1034,446],[1091,368],[1000,390],[1163,437]],r2=rnd(21),r3=(a,b)=>a+r2()*(b-a),V1=Array.from({length:104},(_,i)=>{const hit=i<34,[x,y]=hit?SH[i%7]:[r3(1150,1560),r3(-10,250)],x0=r3(330,600),y0=r3(90,330),d=hit?r3(.5,.62):r3(.55,.8);return{hit,x0,y0,x:x+(hit?r3(-26,20):0),y:y+(hit?r3(-26,26):0),t:hit?r3(.15,1.3):r3(.05,1.9),d,h:r3(90,190),n:hit?r3(44,62):r3(30,52),vx:-r3(60,190),vy:-r3(120,260),sp:r3(7,15)}});
const arrow=(c,x,y,a,n,w)=>{const X=Math.cos(a),Y=Math.sin(a),L=(p,q,k,s)=>{c.strokeStyle=k;c.lineWidth=s;c.beginPath();c.moveTo(x-X*p,y-Y*p);c.lineTo(x-X*q,y-Y*q);c.stroke()};L(n,0,'#4a3026',w);L(n,n*.85,'#efe4cc',w*1.9);L(n*.1,-n*.08,'#d9d2c3',w*1.6)};
const battle=(c,m,t)=>{const p=P.s6,end=1-sm(3.8,4.5,t),th=bump(t,1.95,.14,.75)+.55*bump(t,2.75,.14,.8),hit=bump(t,.95,.12,.9);
 c.drawImage(m.bg,...p.bg);
 for(const[x0,y0,x1,y1,d]of AR){const X=x1-x0,Y=y1-y0,n=Math.hypot(X,Y),s=t<2.3?-1:1250*Math.exp(-(t-2.3)/.37-d*.004);if(s<0)continue;arrow(c,x1-X/n*s,y1-Y/n*s-(s*s)*.00012,Math.atan2(Y,X),n,Math.max(.9,19/d))}
 for(const q of V1)if(!q.hit)fly(c,q,t);
 c.drawImage(m.pe,p.pe[0]-46*(1-sm(0,1.1,t))-34*th,p.pe[1]+(4*Math.abs(Math.sin(t*8.5))*(1-sm(.9,1.9,t))+7*th)*end);
 at(c,1206,570,0,1+.08*th-.022*hit+.004*Math.sin(t*5)*end,()=>c.drawImage(m.sp,...p.sp));
 for(const[a,k]of[[2.0,1],[2.8,.6]]){const q=(t-a)/1;if(q>0&&q<1){c.fillStyle=`rgba(222,196,158,${.34*k*(1-q)})`;c.beginPath();for(let i=0;i<7;i++){const x=800+i*30-60*q,y=556-q*(26+i%3*14),r=(16+i%3*9)*(.6+q);c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.fill()}}
 for(const q of V1)if(q.hit)fly(c,q,t)};
const fly=(c,q,t)=>{const u=(t-q.t)/q.d;if(u<0)return;if(u<1){const x=q.x0+(q.x-q.x0)*u,y=q.y0+(q.y-q.y0)*u-4*q.h*u*(1-u);arrow(c,x,y,Math.atan2(q.y-q.y0-4*q.h*(1-2*u),q.x-q.x0),q.n,q.hit?1.9:1.5)}else if(q.hit){const s=t-q.t-q.d;if(s<.2){c.strokeStyle='#ffdf9c';c.lineWidth=2;c.globalAlpha=1-s/.2;c.beginPath();for(let i=0;i<7;i++){const a=2.2+Math.sin(i*2.3+q.sp)*1.7,r=8+s*(220+i*40);c.moveTo(q.x+Math.cos(a)*(r-9),q.y+Math.sin(a)*(r-9));c.lineTo(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r)}c.stroke();c.globalAlpha=1}
  if(s<.6){c.globalAlpha=1-s/.6;arrow(c,q.x+q.vx*s,q.y+q.vy*s+450*s*s,.4+q.sp*s,q.n*.8,2);c.globalAlpha=1}}};
/* ---- the phalanx comes down the pass and locks its shields ---- */
const wave=(x,y,w,h,b,n,s)=>{const r=rnd(s),q=(a,b)=>a+r()*(b-a);return Array.from({length:n},()=>{const z=q(-1,1);return[x+z*w,y,z*70+q(-45,45),-h*q(1.1,2.6)*(1-.5*Math.abs(z)),b+q(0,.35),q(.5,1.05),q(1.1,3.3)]})},SEA=[...wave(520,388,50,150,.55,110,3),...wave(497,458,20,130,.8,60,4),...wave(440,366,30,120,1.5,60,5),...wave(520,388,55,190,2.08,170,6),...wave(497,458,22,160,2.2,80,7),...wave(425,560,30,150,2.3,60,8),...wave(520,388,50,120,3.3,70,9)];
const DST=(c,l,t,a,d,k,col)=>{const q=(t-a)/d;if(q<=0||q>=1)return;c.fillStyle=`rgba(${col},${k*(1-q)})`;c.beginPath();for(const[x,y,r]of l){const R=r*(.5+.8*q),Y=y-q*r*.9;c.moveTo(x+R,Y);c.arc(x,Y,R,0,7)}c.fill()};
const DL=Array.from({length:22},(_,i)=>[548+i*31,492+i*6.5+(i%3)*9,13+(i*7)%5*4]);
const glint=(c,x,y,r,a,o)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,240,200,${.9*a})`);g.addColorStop(.25,`rgba(255,205,120,${.35*a})`);g.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);if(o)return c.restore();c.strokeStyle=`rgba(255,246,220,${a})`;c.lineWidth=1.6;c.beginPath();c.moveTo(x-r*.8,y);c.lineTo(x+r*.8,y);c.moveTo(x,y-r*.8);c.lineTo(x,y+r*.8);c.stroke();c.restore()};
const phalanx=(c,m,t,lt)=>{const p=P.s5,end=1-sm(3.9,4.6,t),go=u=>1-(1-cl(u/1.95))*(1-.35*sm(0,1,u/1.95)),
 row=(f,lag,j,dx,dy)=>{const u=t-lag,s=.84+.16*go(u),w=1-sm(1.75,2.05,u);at(c,1500,285,0,s,f,dx,dy-7*Math.abs(Math.sin(u*6.6+j))*w)};
 c.drawImage(m.bg,...p.bg);
 glint(c,741,200,150+14*Math.sin(t*2),.2*end*(lt?.6:1),1);
 drops(c,SEA,t,520,lt?'#ffffff':'#f4ead9');
 const f1=1-sm(2.0,2.13,t),f2=1-sm(2.3,2.42,t),h1=bump(t,2.13,.05,.35),h2=bump(t,2.42,.05,.35),th=bump(t,2.95,.12,.7),t2=bump(t,3.25,.12,.7);
 row(()=>c.drawImage(m.r,...p.r),.12,.5,0,2.5*Math.sin(t*2.4)*end+5*h1);
 row(()=>c.drawImage(m.l,...p.l),.04,.2,0,0);
 DST(c,DL,t,2.1,1.1,.5,lt?'236,205,172':'205,150,108');
 row(()=>c.drawImage(m.f,...p.f),0,0,-20*t2,-30*f1+5*h1+5*t2);
 row(()=>c.drawImage(m.u,...p.u),.04,.2,-32*th,-22*f2+5*h2+8*th);
 DST(c,DL.slice(4).map(([x,y,r])=>[x,y+36,r*.9]),t,2.16,1.2,.34,lt?'236,205,172':'205,150,108');
 for(const[x,y,d]of[[458,312,0],[508,301,.06],[565,300,.12],[703,303,.18],[463,388,.3],[516,384,.36]])glint(c,x-(y<350?32*th:20*t2),y+(y<350?8*th:5*t2),30,bump(t,(y<350?3:3.1)+d,.12,.5))};
/* ---- the eagle comes down on the cactus in the lake ---- */
const r5=rnd(31),r6=(a,b)=>a+r5()*(b-a),GL=Array.from({length:190},()=>{const y=222+r5()**1.5*330;return[r6(420,1206),y,r6(3,9)*(.5+(y-200)/190),r6(0,6.3),r6(2.5,5)]}).filter(([x,y])=>!(y>440&&x>490&&x<1030||y>360&&x>615&&x<865)),FE=Array.from({length:13},()=>[r6(690,850),r6(215,330),r6(-60,60),r6(10,38),r6(0,6.3),r6(2.35,3.1),r6(9,17)]),BT=[0,1,2,3,2,1];
const eagle=(c,m,t,lt)=>{const p=P.z5,end=1-sm(3.9,4.6,t),b1=-105*(1-sm(0,4.3,t)),b2=120*(1-sm(0,4.3,t));
 c.drawImage(m.bg,...p.bg);
 c.globalCompositeOperation='lighter';c.lineWidth=1.3;for(let g=0;g<4;g++){c.strokeStyle=lt?`rgba(255,240,214,${.07+.07*g})`:`rgba(255,178,104,${.10+.10*g})`;c.globalAlpha=end;c.beginPath();for(const[x,y,w,o,v]of GL){const a=Math.sin(t*v+o);if(a<.2||Math.min(3,Math.floor((a-.2)*5))!==g)continue;c.moveTo(x-w,y);c.lineTo(x+w,y)}c.stroke()}c.globalAlpha=1;
 const gg=c.createRadialGradient(790,70,0,790,70,330);gg.addColorStop(0,`rgba(255,190,110,${(lt?.10:.20)*(1-sm(.4,3.2,t))})`);gg.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=gg;c.fillRect(440,-60,766,480);c.globalCompositeOperation='source-over';
 c.globalAlpha=sm(0,.7,t);c.drawImage(m.b1,p.b1[0]+b1,p.b1[1]+1.6*Math.sin(t*2.6)*end);c.globalAlpha=1;c.drawImage(m.b2,p.b2[0]+b2,p.b2[1]+1.4*Math.sin(t*2.4+1)*end);
 /* wing beats: quick while it brakes, two slower ones once it stands */
 const u=1-(1-cl((t+.12)/2.62))**1.7,beat=t<2.5?t/.47:2.5/.47+(t-2.5)/.56,stop=3.42,n=Math.floor(beat*6),[ex,ey,ew,eh]=p.e,lift=Math.cos((beat-.18)*6.283),
  e=(k,a)=>{c.globalAlpha=a;c.drawImage(m.e,k*ew,0,ew,eh,ex,ey,ew,eh);c.globalAlpha=1},s=.70+.30*u,land=bump(t,2.48,.08,.3);
 at(c,770,390,(1-u)*.22+.03*Math.sin(t*3)*(1-u),s,()=>{if(t>stop){const z=sm(stop,stop+.16,t);if(z<1)e(1,1);e(4,z)}else e(BT[n%6],1)},250*(1-u)**1.25+30*Math.sin(u*3.14),-400*(1-u)**1.1+9*lift*(1-sm(2.3,2.6,t))+6*land);
 c.fillStyle=lt?'#5a4436':'#3a2a20';for(const[x,y,vx,vy,o,b,l]of FE){const d=t-b;if(d<0)continue;const X=x+vx*d*.6+16*Math.sin(d*3+o),Y=y+vy*d*1.3+5*Math.cos(d*6+o),a=Math.cos(d*3+o)*.9+.4;c.globalAlpha=sm(0,.12,d)*(1-sm(.9,1.5,d));c.save();c.translate(X,Y);c.rotate(a);c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-l*.3,l,0);c.quadraticCurveTo(0,l*.22,-l,0);c.fill();c.restore()}c.globalAlpha=1};
/* ---- the painted screen of Osaka opens, its clouds part and the armies meet ---- */
const r7=rnd(77),r8=(a,b)=>a+r7()*(b-a),VO=Array.from({length:120},(_,i)=>{const b=i%3>0,x0=b?r8(930,1240):r8(690,800),y0=b?r8(120,540):r8(250,500);return{x0,y0,x:b?x0-r8(190,400):x0+r8(170,330),y:y0+r8(-40,50),t:r8(.9,3.3),d:r8(.55,.85),h:r8(40,95),n:r8(20,30)}}),FK=Array.from({length:46},()=>[r8(440,1206),r8(-60,500),r8(12,34),r8(0,6.3),r8(2,4.6)]),PUF=[[706,322,1.35],[640,392,1.7],[765,246,1.55],[735,300,2.45],[610,398,2.75],[690,345,3.05]];
/* a crowd: thin upright slices that rise and fall one after the other */
const crowd=(c,m,x,y,t,a,dir)=>{const W=m.width,n=6;for(let i=0;i<W;i+=n){const w=Math.min(n,W-i);c.drawImage(m,i,0,w,m.height,x+i,y+a*Math.sin((x+i)*.085+t*9*dir)-a,w+.6,m.height)}};
const osaka=(c,m,t,lt)=>{const p=P.e5,end=1-sm(3.8,4.5,t),op=1-(1-cl(t/1.15))**3,
 all=()=>{c.drawImage(m.bg,...p.bg);const g=1-(1-cl((t-.3)/2))**2,hit=bump(t,2.25,.14,.7)+.5*bump(t,3.05,.14,.7),a=2.2*end;
  crowd(c,m.br,p.br[0]-44*(1-g),p.br[1]-30*(1-g),t,1.6*end,1);c.drawImage(m.bg2,...p.bg2);
  crowd(c,m.r1,p.r1[0]-58*(1-g)+13*hit,p.r1[1],t,a,-1);crowd(c,m.b1,p.b1[0]+120*(1-g)-15*hit,p.b1[1],t,a,1);
  crowd(c,m.r2,p.r2[0]-74*(1-g)+17*hit,p.r2[1],t+.3,a*1.25,-1);crowd(c,m.b2,p.b2[0]+150*(1-g)-20*hit,p.b2[1],t+.5,a*1.25,1);
  for(const q of VO){const u=(t-q.t)/q.d;if(u<=0||u>=1)continue;c.globalAlpha=sm(0,.12,u)*(1-sm(.9,1,u));arrow(c,q.x0+(q.x-q.x0)*u,q.y0+(q.y-q.y0)*u-4*q.h*u*(1-u),Math.atan2(q.y-q.y0-4*q.h*(1-2*u),q.x-q.x0),q.n,1)}c.globalAlpha=1;
  for(const[x,y,a0]of PUF){const d=t-a0;if(d<0)continue;if(d<.09){c.fillStyle='#ffd873';c.beginPath();c.ellipse(x+12,y-2,13,5,.1,0,7);c.fill()}DST(c,[[x+16+40*d,y-4,11],[x+30+52*d,y-8,14],[x+44+60*d,y-5,10],[x+24+44*d,y-15,9]],t,a0,1.3,.62,'250,240,214')}
  const e=sm(.35,2.5,t),s=1+.5*(1-e),fl=5*Math.sin(t*1.3)*end;
  at(c,760,300,0,s,()=>c.drawImage(m.c1,...p.c1),-150*(1-e)+fl);if(e<1){c.globalAlpha=1-sm(.75,1,e);at(c,700,300,0,1.5,()=>c.drawImage(m.c1,...p.c1),150*(1-e)+40,-120);at(c,700,300,0,1.4,()=>c.drawImage(m.c1,...p.c1),330*(1-e)+120,110);c.globalAlpha=1}at(c,1206,330,0,1+.9*(1-e),()=>c.drawImage(m.c2,...p.c2),0,fl)};
 if(op<.999){/* two leaves of the screen swing open about the fold at 750 */c.save();for(const d of[-1,1]){const x=.30+.70*op;c.save();c.beginPath();c.transform(x,d*-.20*(1-op),0,1,750*(1-x),d*.20*(1-op)*750);c.rect(d<0?-400:750,-200,d<0?1150:456,970);c.clip();all();const g=c.createLinearGradient(750,0,750+d*520,0);g.addColorStop(0,`rgba(30,14,2,${.62*(1-op)})`);g.addColorStop(1,`rgba(30,14,2,${(d<0?.12:.42)*(1-op)})`);c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(d<0?-400:750,-200,1150,970);c.restore()}c.restore()}else all();
 for(const[x,y,v,o,r]of FK){const a=Math.abs(Math.sin(t*3+o));c.globalAlpha=end*sm(.5,1.2,t)*(.35+.65*a);c.fillStyle=a>.6?'#ffeeb0':'#e5ae45';c.save();c.translate(x+14*Math.sin(t*1.4+o),y+v*t);c.rotate(o+t);c.fillRect(-r/2,-r*.5*a,r,r*a);c.restore()}c.globalAlpha=1};
/* ---- the emperor is carried past, his warriors marching beside him ---- */
const r9=rnd(91),rb=(a,b)=>a+r9()*(b-a),PET=Array.from({length:84},(_,i)=>[rb(430,1260),rb(-420,360),rb(70,130),rb(0,6.3),rb(3.4,6.4),['#d8402c','#f2b62e','#f6ead0','#c42f4c'][i%4]]);
const emperor=(c,m,t,lt)=>{const p=P.i5,ST=3.72,w=cl(t/ST),end=1-sm(3.9,4.6,t),go=1-w+.02*Math.sin(w*3.14),f=t>=ST?0:((Math.floor((t-ST)/.24)%4)+4)%4,up=t>=ST?0:Math.abs(Math.sin((t-ST)/.48*3.1416)),
 step=(i,k,dx,dy)=>{const[x,y,a,h]=p[k];const A=Math.round(a*.6),H=Math.round(h*.6);f?c.drawImage(i,0,h+6+(f-1)*(H+6),A,H,x+dx,y+dy,a,h):c.drawImage(i,0,0,a,h,x+dx,y+dy,a,h)};
 c.drawImage(m.bg,...p.bg);
 c.globalAlpha=.35+.65*sm(2.4,3.7,t);c.drawImage(m.sh,p.sh[0]+215*go,p.sh[1]);c.globalAlpha=1;c.drawImage(m.col,p.col[0]+22*go,p.col[1]-5*go-1.2*up);
 step(m.s,'s',118*go,-2.5*up);
 const dx=176*go,dy=-5*up;at(c,600,330,.0055*Math.sin((t-ST)*6.54)*(t<ST?1:0),1,()=>{c.drawImage(m.lit,...p.lit);step(m.n,'n',0,0)},dx,dy);
 step(m.c,'c',268*go,5*up);
 const hs=1-.0*go;at(c,1206,570,.008*Math.sin((t-ST)*6.54)*(1-w),hs,()=>c.drawImage(m.hero,...p.hero),330*Math.max(0,1-t/2.5)**1.15,11*Math.abs(Math.sin((t-ST)/.48*3.1416))*(1-sm(2.5,3.1,t)));
 for(const[x,y,v,o,r,k]of PET){const Y=y+v*t*1.5,a=Math.cos(t*4+o);if(Y<-20||Y>575)continue;c.globalAlpha=end;c.fillStyle=k;c.save();c.translate(x+22*Math.sin(t*1.7+o)-26*t,Y);c.rotate(o+t*1.6);c.beginPath();c.ellipse(0,0,r,r*(.18+.5*Math.abs(a)),0,0,7);c.fill();c.restore()}c.globalAlpha=1};
/* ---- the ships ram at Salamis ---- */
const SP2=[...wave(640,470,120,190,2.02,230,11),...wave(560,486,70,120,2.1,90,12),...wave(1068,470,30,70,.35,45,13),...wave(1068,470,30,80,1.0,50,14),...wave(1068,470,34,90,1.65,55,15),...wave(700,490,90,90,2.9,70,16)],ra=rnd(55),rc=(a,b)=>a+ra()*(b-a),VS=Array.from({length:64},(_,i)=>{const b=i%2,x0=b?rc(880,1060):rc(470,590),y0=b?rc(320,370):rc(350,400);return{x0,y0,x:b?rc(440,640):rc(820,1050),y:rc(330,460),t:rc(.3,3.2),d:rc(.5,.75),h:rc(30,80),n:rc(26,36)}});
const ripple=(c,m,x,y,t,a)=>{const W=m.width,n=3;for(let i=0;i<W;i+=n){const q=i/W,w=Math.min(n,W-i);c.drawImage(m,i,0,w,m.height,x+i,y+a*q*Math.sin(q*6.5-t*7),w+.5,m.height)}};
const salamis=(c,m,t,lt)=>{const p=P.g5,end=1-sm(3.8,4.55,t),ram=sm(0,2.1,t)**1.6,hit=bump(t,2.08,.16,1.3),sw=(f,o,a)=>a*Math.sin(t*f+o)*end,
 piece=(k,x,y,r,dx,dy)=>at(c,x,y,r,1,()=>c.drawImage(m[k],...p[k]),dx,dy);
 c.drawImage(m.bg,0,0,m.bg.width,470-p.bg[1],p.bg[0],p.bg[1],m.bg.width,470-p.bg[1]);for(let y=470-p.bg[1];y<m.bg.height;y+=10)c.drawImage(m.bg,0,y,m.bg.width,Math.min(10,m.bg.height-y),p.bg[0]+Math.sin(t*2.6+y*.11)*4*end,p.bg[1]+y,m.bg.width,Math.min(10,m.bg.height-y));
 piece('fl',700,390,sw(1.5,0,.004),sw(1.1,1,6)-16*(1-ram),sw(1.9,0,3));
 const mr=sw(1.7,2,.007)+.010*hit,mx=26*(1-ram)-6*hit,my=sw(2.2,1,3.5);piece('m2',640,430,mr,mx,my);
 const gx=170*(1-ram)-9*hit,gy=sw(2.1,0,4)-7*bump(t,2.08,.2,.8),gr=sw(1.8,.6,.008)+.014*hit-.01*(1-ram)*sm(0,.6,t);
 at(c,960,470,gr,1,()=>{c.drawImage(m.gm,...p.gm);ripple(c,m.fg,...p.fg,t,7*end)},gx,gy);
 piece('mf',640,430,mr,mx,my);
 piece('pm',520,470,sw(1.9,1,.010)-.050*hit,-34*(1-ram)-16*hit,sw(2.3,2,4)+5*hit);
 for(const q of VS){const u=(t-q.t)/q.d;if(u<=0||u>=1)continue;c.globalAlpha=sm(0,.1,u)*(1-sm(.92,1,u));arrow(c,q.x0+(q.x-q.x0)*u,q.y0+(q.y-q.y0)*u-4*q.h*u*(1-u),Math.atan2(q.y-q.y0-4*q.h*(1-2*u),q.x-q.x0),q.n,1.3)}c.globalAlpha=1;
 DST(c,[[600,478,22],[640,484,26],[690,482,24],[735,486,20],[565,486,18]],t,2.06,1,.5,lt?'255,255,255':'222,232,222');
 at(c,700,500,sw(2,.5,.012)+.02*hit,1,()=>c.drawImage(m.wk,...p.wk),-12*hit,sw(2.5,1,4)-10*bump(t,2.1,.15,.7));
 c.save();c.translate(gx*0,0);drops(c,SP2.map(d=>d[0]>950?[d[0]+170*(1-sm(0,2.1,d[4])**1.6),...d.slice(1)]:d),t,520,lt?'#ffffff':'#e9eee2');c.restore()};
/* how the picture is framed while it moves: [grow, about x, y, slide, shake]; every one ends at [1,,,0,0] */
const SC={v5:[serpent,t=>[1+.12*(1-sm(0,2.1,t))+.035*bump(t,2.72,.2,1.1),711,504,0,7*bump(t,2.75,.1,1)+3*bump(t,.5,.3,1.2)]],
 s6:[battle,(t,v)=>{const q=-(1206-v)*.32*(1-sm(2.35,3.9,t));return[1+.15*(1-sm(.1,1.9,t))+.03*bump(t,1.95,.14,.7),1206+q-v*.2,570,q,5*bump(t,1.95,.06,.45)+2.5*bump(t,.9,.1,.9)]}],
 s5:[phalanx,t=>[1+.10*(1-sm(.2,2.1,t))+.03*bump(t,2.13,.06,.7)+.02*bump(t,2.95,.1,.8),740,330,0,6*bump(t,2.11,.05,.45)+4*bump(t,2.4,.05,.4)+2*bump(t,2.95,.08,.4)]],
 z5:[eagle,t=>[1+.17*(1-sm(.1,2.5,t))+.025*bump(t,2.5,.1,.9),785,160,0,3*bump(t,2.5,.06,.4)]],
 e5:[osaka,t=>[1+.10*(1-sm(.2,2.3,t))+.03*bump(t,2.25,.12,.8),900,360,0,3.5*bump(t,2.25,.08,.5)+2*bump(t,3.05,.08,.4)]],
 i5:[emperor,(t,v)=>[1+.08*(1-sm(.2,3.2,t)),1000,300,-(1206-v)*.32*(1-sm(1.9,3.75,t)),1.2*(1-sm(2.4,3,t))]],
 g5:[salamis,t=>[1+.13*(1-sm(.1,2.2,t))+.03*bump(t,2.08,.1,.8),730,420,0,7*bump(t,2.07,.07,.6)+1.5*bump(t,.3,.5,1)]],
};
const AT=i=>i==='e5'?.94:.68;
const draw=(c,w,h,i,m,t,lt)=>{/* the same crop as the still picture under it: cover, AT across, bottom */const s=Math.max(w/1206,h/570),a=(w-1206*s)*AT(i),b=h-570*s,[f,v]=SC[i],[k,x,y,pan,sh]=v(t,w/s);
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.setTransform(s,0,0,s,a+pan*s,b);c.lineCap='round';at(c,x,y,0,k,()=>f(c,m,t,lt),sh*Math.sin(t*61),sh*.6*(1+Math.sin(t*47)))};
/* plays over the picture in box, then fades into it. Resolves when it is done; a tap on the picture ends it early */
const play=(box,i,m,lt)=>new Promise(done=>{const v=document.createElement('canvas'),c=v.getContext('2d'),b=box.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);v.width=b.width*d;v.height=b.height*d;v.setAttribute('aria-hidden','true');v.style.cssText='position:absolute;inset:0;width:100%;height:100%;transition:opacity .45s';box.append(v);let t0=0,off=0,n0=0;
 const stop=()=>{if(off)return;off=1;v.style.opacity=0;setTimeout(()=>{v.remove();v.width=0},500);done()},fr=n=>{if(off||!v.isConnected)return done();t0||=n;const t=(n-t0)/1e3;/* a phone that can't keep up gets fewer pixels, not fewer seconds */if(++n0===9&&t>.3&&d>1){v.width=b.width;v.height=b.height}if(t>=T)return stop();draw(c,v.width,v.height,i,m,t,lt);requestAnimationFrame(fr)};draw(c,v.width,v.height,i,m,0,lt);requestAnimationFrame(fr);box.addEventListener('click',stop,{once:true})});
window.FX={has:i=>!!P[i],at:AT,get,play,draw,T};
/* ---- sounds, made on the phone from plain tones and noise: no files ---- */
const noise=(a,l)=>{const b=a.createBuffer(1,a.sampleRate*l,a.sampleRate),d=b.getChannelData(0),r=rnd(5);for(let i=0;i<d.length;i++)d[i]=r()*2-1;const s=a.createBufferSource();s.buffer=b;return s},env=(g,t,...p)=>{g.setValueAtTime(0.0001,t);for(const[d,v]of p)g.linearRampToValueAtTime(Math.max(v,.0001),t+d)};
/* a blown note: two detuned reeds whose brightness follows the breath, with some air in it */
const blow=(a,out,t,l,f,o)=>{const g=a.createGain(),q=a.createBiquadFilter(),n=noise(a,l),nf=a.createBiquadFilter(),ng=a.createGain(),vb=a.createOscillator(),vg=a.createGain();q.type='lowpass';q.Q.value=o.q||1;env(q.frequency,t,[o.up,o.hi],[l*.7,o.hi*.8],[l,o.lo]);env(g.gain,t,[o.up,o.v],[l*.72,o.v*.9],[l,0]);vb.frequency.value=5.2;env(vg.gain,t,[l*.35,0],[l*.7,o.vib||0],[l,0]);vb.connect(vg);
 for(const[w,m,k]of o.w){const x=a.createOscillator(),y=a.createGain();x.type=w;y.gain.value=k;x.frequency.setValueAtTime(f*m*(o.scoop||1),t);x.frequency.exponentialRampToValueAtTime(f*m,t+o.up*1.3);if(o.fall)x.frequency.linearRampToValueAtTime(f*m*o.fall,t+l);vg.connect(x.detune);x.connect(y).connect(q);x.start(t);x.stop(t+l)}
 nf.type='bandpass';nf.frequency.value=f*(o.nf||3);nf.Q.value=1.2;ng.gain.value=o.air;n.connect(nf).connect(ng).connect(g);q.connect(g).connect(out);n.start(t);vb.start(t);vb.stop(t+l)};
const hit=(a,out,t,v,f)=>{const x=a.createOscillator(),y=a.createOscillator(),g=a.createGain(),h=a.createGain(),n=noise(a,.3),q=a.createBiquadFilter(),k=a.createGain();x.frequency.setValueAtTime(f*2.1,t);x.frequency.exponentialRampToValueAtTime(f,t+.09);y.type='triangle';y.frequency.setValueAtTime(f*6.4,t);y.frequency.exponentialRampToValueAtTime(f*4.9,t+.08);for(const[p,w,l]of[[g,v,.75],[h,v*.8,.4]]){p.gain.setValueAtTime(.0001,t);p.gain.exponentialRampToValueAtTime(w,t+.005);p.gain.exponentialRampToValueAtTime(.0001,t+l)}q.type='bandpass';q.frequency.value=820;q.Q.value=.8;k.gain.setValueAtTime(v*2.4,t);k.gain.exponentialRampToValueAtTime(.0001,t+.2);x.connect(g).connect(out);y.connect(h).connect(out);n.connect(q).connect(k).connect(out);x.start(t);y.start(t);n.start(t);x.stop(t+.8);y.stop(t+.4)};
const S={horn:(a,o,t)=>blow(a,o,t,1.9,146.8,{w:[['sawtooth',1,.5],['sawtooth',1.006,.4],['square',.5,.16]],up:.2,hi:1500,lo:300,v:.62,air:.10,scoop:.86,vib:9,fall:.97}),
 salpinx:(a,o,t)=>{const k={w:[['sawtooth',1,.42],['square',1.003,.22]],up:.035,hi:4200,lo:900,v:.42,air:.05,scoop:.95,vib:12};blow(a,o,t,.2,293.7,k);blow(a,o,t+.22,.2,293.7,k);blow(a,o,t+.44,1.05,440,k)},
 taiko:(a,o,t)=>{hit(a,o,t,.6,92);hit(a,o,t+.34,.5,92);hit(a,o,t+.55,.5,92);hit(a,o,t+.92,.76,84)},
 conch:(a,o,t)=>blow(a,o,t,2,311,{w:[['sine',1,.62],['triangle',1.004,.34],['sine',2,.24],['sine',3,.10]],up:.38,hi:2400,lo:500,v:.55,air:.16,nf:2.4,scoop:.80,vib:16,fall:.93})};
window.SND={play(a,k,t=a.currentTime+.02){const o=a.createGain(),c=a.createDynamicsCompressor();o.connect(c).connect(a.destination);/* two short echoes, like stone walls */for(const[d,g]of[[.13,.22],[.27,.11]]){const x=a.createDelay(1),y=a.createGain();x.delayTime.value=d;y.gain.value=g;o.connect(x).connect(y).connect(c)}S[k](a,o,t)}}
})();
