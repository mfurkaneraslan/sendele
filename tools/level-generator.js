// Sendele level generator + solvability check (grass forbidden, static cops solid)
const T=40,C=9,RW=14,R=54,F=8,SPD=2.7,dt=1/60;
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mk(n,seed){
 const r=mul(n*7919+seed*104729),ri=(a,b)=>a+Math.floor(r()*(b-a+1)),t=(n-10)/89;
 const g=[];for(let y=0;y<RW;y++){g.push([]);for(let x=0;x<C;x++)g[y].push(y===0||y===RW-1||x===0||x===C-1?'#':'.')}
 const gx=ri(1,7),sx=ri(1,7);g[1][gx]='G';g[12][sx]='S';
 const near=(x,y,px,py,d)=>Math.abs(x-px)<=d&&Math.abs(y-py)<=d;
 const free=(x,y,d=2)=>g[y][x]==='.'&&!near(x,y,gx,1,d)&&!near(x,y,sx,12,d);
 // wall bars
 const nb=Math.min(2,1+Math.floor(t*1.6+r()*.8));const rows=[];
 let tries=0;while(rows.length<nb&&tries++<80){const y=ri(3,9);if(rows.every(q=>Math.abs(q-y)>=4))rows.push(y)}
 rows.sort((a,b)=>a-b);let zz=r()<.5?0:1;
 const gaps=[];
 for(const y of rows){const th=1,kind=(r()<.35+t*.6)?(zz=1-zz):ri(0,2),gw=Math.max(3,4-Math.floor(t*1.5+r()*.6));
  let open=[];
  if(kind===0){for(let x=1;x<=7-gw;x++)open.push(x);for(let x=8-gw;x<=7;x++)gaps.push([x,y])}
  else if(kind===1){for(let x=1+gw;x<=7;x++)open.push(x);for(let x=1;x<=gw;x++)gaps.push([x,y])}
  else{const w=ri(1,7-2*3);const x0=ri(1+3,7-3-w+1);for(let x=x0;x<x0+w;x++)open.push(x);gaps.push([2,y],[6,y])}
  for(const x of open)for(let k=0;k<th;k++)if(y+k<=11&&g[y+k][x]==='.')g[y+k][x]='#'}
 // small buildings
 const nbld=Math.floor(t*3*r());for(let k=0;k<nbld;k++){const x=ri(1,6),y=ri(3,9);if(free(x,y)&&free(x+1,y)&&free(x,y+1)&&free(x+1,y+1)){g[y][x]=g[y][x+1]=g[y+1][x]=g[y+1][x+1]='#'}}
 // grass
 const ng=2+Math.floor(t*10+r()*2);for(let k=0;k<ng;k++){const w=ri(1,3),h=ri(1,2),x=ri(1,8-w),y=ri(2,11-h);
  for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)if(free(xx,yy))g[yy][xx]='g'}
 // water
 const nw=Math.floor(t*6+r()*2);for(let k=0;k<nw;k++){const x=ri(1,7),y=ri(2,11);if(free(x,y,1))g[y][x]='w'}
 // pigeons at gaps
 if(n%3===0||(t>.5&&r()<.4)){let c=0;for(const [x,y] of gaps)if(c<4&&g[y][x]==='.'&&r()<.6&&free(x,y,2)){g[y][x]='p';c++}}
 // dogs on fully open rows
 if(t>.15&&r()<.55){let c=0;const nd=1+(t>.6&&r()<.5?1:0);for(let y=3;y<=10&&c<nd;y++){if(r()<.5)continue;let ok=true;for(let x=1;x<=7;x++)if(g[y][x]==='#')ok=false;if(!ok)continue;const x=r()<.5?1:7;if(free(x,y)){g[y][x]='D';c++;y+=2}}}
 // cops
 if(t>.1&&r()<.45){const x=ri(1,7),y=ri(3,10);if(free(x,y,2))g[y][x]=r()<.5?'P':'Q'}
 // ball
 let ball=false;
 if(n%9===4){const ox=ri(2,6),oy=2,by=oy+4;let ok=true;for(let y=oy;y<=by+1;y++)for(let x=ox-1;x<=ox+1;x++)if(g[y][x]!=='.'&&g[y][x]!=='G')ok=false;
  if(ok&&g[oy][ox]==='.'&&g[by][ox]==='.'){g[oy][ox]='O';g[by][ox]='B';ball=true}}
 return g.map(r=>r.join(''));
}
function solver(m){
 const cops=[];m.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='P')cops.push([x*T+20,y*T+20])}));
 const tile=(x,y)=>{const r=m[Math.floor(y/T)];return(r&&r[Math.floor(x/T)])||'#'};
 function solid(x,y,r){for(let ty=Math.floor((y-r)/T);ty<=Math.floor((y+r)/T);ty++)for(let tx=Math.floor((x-r)/T);tx<=Math.floor((x+r)/T);tx++){const row=m[ty],c=row&&row[tx];if(c&&c!=='#')continue;const nx=Math.max(tx*T,Math.min(x,tx*T+T)),ny=Math.max(ty*T,Math.min(y,ty*T+T));if(Math.hypot(x-nx,y-ny)<r)return true}return false}
 const blocked=(x,y)=>solid(x,y,F)||cops.some(([a,b])=>Math.hypot(a-x,b-y)<F+15);
 let px,py;m.forEach((row,y)=>{const x=row.indexOf('S');if(x>=0){px=x*T+20;py=y*T+20}});
 let a0=0,d0=-1;if(solid(px+R,py,F+1)){a0=Math.PI;d0=1}
 let layer=[{px,py,a:a0,d:d0}];const seen=new Set();
 for(let st=1;st<=28;st++){const nl=[];
  for(const s of layer){let a=s.a,d=s.d,cx=s.px+Math.cos(a)*R,cy=s.py+Math.sin(a)*R;
   for(let f=0;f<200;f++){const mm=tile(cx,cy)==='w'?2.1:1,na=a+d*SPD*mm*dt,nx=s.px+Math.cos(na)*R,ny=s.py+Math.sin(na)*R;
    if(blocked(nx,ny)){d=-d;continue}a=na;cx=nx;cy=ny;if(f%3)continue;const c=tile(nx,ny);
    if(c==='G')return st;if(c==='g')continue;
    const na2=Math.atan2(s.py-ny,s.px-nx),k=Math.round(nx/6)+','+Math.round(ny/6)+','+(-d)+','+Math.round(na2/(Math.PI/12));
    if(seen.has(k))continue;seen.add(k);nl.push({px:nx,py:ny,a:na2,d:-d})}}
  layer=nl;if(!layer.length)return null}
 return null}
const out=[];const [A,B]=process.argv.slice(2).map(Number);
for(let n=A;n<=B;n++){let s=0,m,b;
 for(;;s++){m=mk(n,s);b=solver(m);const t=(n-10)/89;if(b&&b>=7+Math.floor(t*6)&&b<=24)break;if(s>80)throw new Error('fail '+n)}
 const par=b+2+Math.floor(b/8)+(m.some(r=>r.includes('B'))?5:0);
 out.push({m,par,best:b,seed:s});process.stderr.write(n+':'+b+' ')}
require('fs').writeFileSync('/tmp/gen/levels_'+A+'.json',JSON.stringify(out));
