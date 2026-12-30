// Procedural keycap material. Measure distance to nested, rounded profiles.
// The upper face sits off-center, leaving a deeper front wall.
const resolution=420, unit=300, molds=[], tileCache=new Map();
function buildMold(){
 let seed=85;
 const clamp=(n)=>Math.max(0,Math.min(1,n));
 const sdf=(x,y,r)=>Math.hypot(Math.max(x+r,0),Math.max(y+r,0))+Math.min(0,Math.max(x+r,y+r))-r;
 for(let i=0;i<resolution**2;i++){
  const x=((i%resolution)+.5)/unit-.7, y=(Math.floor(i/resolution)+.5)/unit-.7;
  const outer=sdf(Math.abs(x)-.5,Math.abs(y)-.5,.148);
  if(outer>.002)continue;
  const X=Math.abs(x)-.397,Y=Math.abs(y+.045)-.384;
  const face=sdf(X,Y,.103);
  const side=clamp(.5+(X-Y)*12);
  const right=side*Math.sign(x), front=(1-side)*Math.sign(y+.045);
  const t=clamp(-outer/Math.max(.0001,face-outer));
  const noise=((seed=seed*16807%2147483647)/2147483647-.5);
  let dark=0,light=0;
  if(face>0){
   dark=.178+right*.078+front*.114+.075*(1-t)**3;
   light=.04+Math.max(0,-front)*.39+Math.max(0,-right)*.065;
   dark+=.095*Math.exp(-Math.pow(outer/.012,2));
   light+=.095*Math.exp(-Math.pow((outer+.021)/.014,2));
   const bevel=clamp((.021-face)/.021);
   dark*=1-.88*bevel;
   light+=bevel*(.26-.15*front-.08*right);
  }else{
   const f=-face;
   dark=.012+.035*Math.exp(-f/.012)+.015*Math.cos(x*9)*Math.cos(y*7);
   light=.07-.085*y+.17*x*x+.12*y*y+.14*Math.exp(-f/.035)+(.19-front*.1-right*.09)*Math.exp(-f/.005);
  }
  molds.push([i*4,1-dark-light,255*light+noise*8,clamp(.5-outer*unit)*255,dark]);
 }
}
const rgb=hex=>[1,3,5].map(n=>parseInt(hex.slice(n,n+2),16));
const bright=hex=>{let [r,g,b]=rgb(hex);return r*.299+g*.587+b*.114>146};
function keyTile(ch,hex){
 const id=hex+ch;
 if(tileCache.has(id))return tileCache.get(id);
 if(!molds.length)buildMold();
 const face=document.createElement('canvas');face.width=face.height=resolution;
 const fc=face.getContext('2d'),data=fc.createImageData(resolution,resolution),p=data.data;
 const [r,g,b]=rgb(hex);
 for(const [i,k,add,a,shade] of molds){
  p[i]=r*k+add-shade*6;p[i+1]=g*k+add-shade*10;p[i+2]=b*k+add+shade*11;p[i+3]=a;
 }
 fc.putImageData(data,0,0);
 const tile=document.createElement('canvas');tile.width=tile.height=resolution;
 const c=tile.getContext('2d');
 c.save();c.translate(resolution/2,resolution/2);
 for(const [dy,blur,alpha] of [[24,27,.21],[10,10,.25],[5,4,.15]]){
  c.shadowColor='rgba(42,31,44,'+alpha+')';c.shadowOffsetY=dy;c.shadowOffsetX=dy*.17;c.shadowBlur=blur;
  c.fillStyle='#403744';c.beginPath();c.roundRect(-146,-146,292,292,44);c.fill();
 }
 c.restore();c.drawImage(face,0,0);c.translate(resolution/2,resolution/2-13);
 let light=bright(hex);
 c.fillStyle=light?'#292733':'#fffefa';
 c.shadowColor='rgba(255,255,255,.58)';c.shadowOffsetY=1.7;c.shadowBlur=1.6;
 if(ch==='♥'||ch==='❤'||ch==='❤️'){
  c.fillStyle=r-g>42&&r>165?'#fffdf8':light?'#f45570':'#ff8099';
  c.beginPath();c.moveTo(0,63);c.bezierCurveTo(-13,51,-74,12,-74,-20);c.bezierCurveTo(-74,-63,-26,-75,0,-43);c.bezierCurveTo(26,-75,74,-63,74,-20);c.bezierCurveTo(74,12,13,51,0,63);c.fill();
 }else{
  const glyph=ch.toUpperCase();
  c.font='bold 155px DM, sans-serif';
  const box=c.measureText(glyph),scale=Math.min(1,185/Math.max(1,box.width));
  c.scale(scale,scale);
  c.fillText(glyph,(box.actualBoundingBoxLeft-box.actualBoundingBoxRight)/2,/[A-Z0-9]/.test(glyph)?55:(box.actualBoundingBoxAscent-box.actualBoundingBoxDescent)/2);
 }
 if(tileCache.size>54)tileCache.delete(tileCache.keys().next().value);
 tileCache.set(id,tile);
 return tile;
}
function drawBackground(ctx,w,h,bg){
 const {colors,photo,dots}=bg;
 let paint=colors[0];
 if(colors.length>1){paint=ctx.createLinearGradient(0,0,w,h);colors.forEach((s,i)=>paint.addColorStop(i/(colors.length-1),s))}
 ctx.fillStyle=paint;ctx.fillRect(0,0,w,h);
 if(photo){
  const s=Math.max(w/photo.width,h/photo.height);
  ctx.drawImage(photo,(w-photo.width*s)/2,(h-photo.height*s)/2,photo.width*s,photo.height*s);
 }
 if(dots){
  ctx.fillStyle=bright(colors[0])?'rgba(69,61,85,.16)':'rgba(255,255,255,.19)';
  ctx.beginPath();
  for(let y=10;y<h;y+=22)for(let x=10;x<w;x+=22){ctx.moveTo(x+.9,y);ctx.arc(x,y,.9,0,2*Math.PI)}
  ctx.fill();
 }
}
