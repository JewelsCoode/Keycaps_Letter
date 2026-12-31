'use strict';
// GIF89a with a shared palette sampled from the completed drawing.
function makeGif(canvas){
 const w=canvas.width,h=canvas.height,c=canvas.getContext('2d',{willReadFrequently:true});
 const chunks=[],u16=n=>[n&255,n>>8],ascii=s=>Array.from(s,ch=>ch.charCodeAt(0));
 const colors=new Map(),pixels=c.getImageData(0,0,w,h).data;
 for(let i=0;i<pixels.length;i+=4){
  const key=(pixels[i]>>3)*1024+(pixels[i+1]>>3)*32+(pixels[i+2]>>3);
  if(!colors.has(key))colors.set(key,[pixels[i],pixels[i+1],pixels[i+2],0]);colors.get(key)[3]++;
 }
 let bins=[[...colors.values()]];
 for(let n=0;n<8;n++){
  bins=bins.flatMap(bin=>{
   if(bin.length<2)return [bin];
   const spans=[0,1,2].map(j=>{let lo=255,hi=0;for(const v of bin){lo=Math.min(lo,v[j]);hi=Math.max(hi,v[j])}return hi-lo});
   const axis=spans.indexOf(Math.max(...spans));bin.sort((a,b)=>a[axis]-b[axis]);
   const half=bin.reduce((s,a)=>s+Math.sqrt(a[3]),0)/2;let sum=0,k=0;
   while(k<bin.length-1&&sum<half)sum+=Math.sqrt(bin[k++][3]);return [bin.slice(0,k),bin.slice(k)];
  });
 }
 const palette=bins.map(bin=>[0,1,2].map(j=>Math.round(bin.reduce((s,v)=>s+v[j]*v[3],0)/bin.reduce((s,v)=>s+v[3],0))));
 const lookup=new Int16Array(32768).fill(-1);
 const header=new Uint8Array(3*256);header.set(palette.flat());
 chunks.push(Uint8Array.from([...ascii('GIF89a'),...u16(w),...u16(h),247,0,0]),header,Uint8Array.from([33,255,11,...ascii('NETSCAPE2.0'),3,1,0,0,0]));
 function add(delay){
  const data=c.getImageData(0,0,w,h).data,output=[];let bits=0,used=0,b=9,next=258,prev=-1;
  const dict=new Map();
  const put=code=>{bits|=code<<used;used+=b;while(used>=8){output.push(bits&255);bits>>>=8;used-=8}};
  put(256);
  for(let i=0;i<data.length;i+=4){
   const r=data[i],g=data[i+1],blue=data[i+2],key=(r>>3)*1024+(g>>3)*32+(blue>>3);
   let cur=lookup[key];
   if(cur<0){
    let min=Infinity;
    for(let j=0;j<palette.length;j++){const a=palette[j],d=(r-a[0])**2+(g-a[1])**2+(blue-a[2])**2;if(d<min){min=d;cur=j}}
    lookup[key]=cur;
   }
   if(prev<0){prev=cur;continue}
   const both=prev*256+cur,code=dict.get(both);
   if(code!==undefined){prev=code;continue}
   put(prev);if(next===1<<b&&b<12)b++;
   if(next>=4096){put(256);dict.clear();b=9;next=258}else dict.set(both,next++);
   prev=cur;
  }
  put(prev);if(next===1<<b&&b<12)b++;put(257);if(used)output.push(bits&255);
  const block=[33,249,4,4,...u16(delay),0,0,44,0,0,0,0,...u16(w),...u16(h),0,8];
  for(let i=0;i<output.length;i+=255)block.push(Math.min(output.length-i,255),...output.slice(i,i+255));
  block.push(0);chunks.push(Uint8Array.from(block));
 }
 return {add,finish:()=>new Blob([...chunks,Uint8Array.of(59)],{type:'image/gif'})};
}
let currentJob=0;
function resetExport(){
 currentJob++;$('job').hidden=true;
 const href=$('download').getAttribute('href');if(href)URL.revokeObjectURL(href);
 $('download').removeAttribute('href');$('download').hidden=false;
 $('result').removeAttribute('src');$('result').hidden=false;
 $('movieView').pause();$('movieView').hidden=true;$('movieView').removeAttribute('src');
 $('dimensions').textContent='';
}
function begin(mode){
 resetExport();if(!$('export').open)$('export').showModal();
 for(const b of all('#export .chips button'))pressed(b,b.id===mode);
 $('result').classList.toggle('transparent',mode==='clearPng');
 const ext=mode==='gif'?'gif':mode==='movie'?'webm':'png';
 $('download').textContent='Download '+ext.toUpperCase();$('download').download='keycaps-letter.'+ext;
 if(ext==='png'){exportPNG(mode==='clearPng');return}
 $('download').hidden=true;$('result').hidden=true;$('job').hidden=false;
 const job=currentJob;encodeMotion(job,ext).catch(()=>{if(job===currentJob)$('job').textContent='Recording is unavailable here. Try GIF, PNG or a browser with video recording.'});
}
$('save').onclick=()=>begin('png');
$('export').onclose=resetExport;
for(const b of all('#export .chips button'))b.onclick=()=>begin(b.id);
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function encodeMotion(job,ext){
 const gif=ext==='gif',out=document.createElement('canvas'),{u,pos,width,total}=layout;
 const h=Math.max(layout.lines.length*u*1.32+u*.86,Math.min(width*.56,total));
 const factor=Math.min((gif?640:1280)/width,(gif?800:1440)/h);
 out.width=Math.max(2,2*Math.floor(width*factor/2));out.height=Math.max(2,2*Math.floor(h*factor/2));
 const c=out.getContext('2d',{willReadFrequently:gif});c.scale(out.width/width,out.height/h);
 const keys=items.map((a,i)=>({p:pos[i],ch:a.ch,tile:$('k'+a.id)?.firstChild})).filter(t=>t.tile);
 const yShift=(h-total)/2+(sample?Math.min(24,viewport.clientHeight*.038):0)+(hasSelection()?21:0);
 function draw(count){
  drawBackground(c,width,h,bg);
  for(let i=0;i<count;i++){
   const {p,tile}=keys[i];c.save();c.translate(p.cx,p.cy+yShift);c.rotate(p.angle*Math.PI/180);
   if(lit){c.shadowColor='hsl('+((i*58+255)%360)+' 100% 72%)';c.shadowBlur=22}
   c.drawImage(tile,-u*.7,-u*.7,u*1.4,u*1.4);c.restore();
  }
 }
 const frames=Math.min(keys.length,42);
 $('job').textContent=gif?'Rendering GIF…':'Recording… Keep this tab open.';
 let blob;
 if(gif){
  draw(keys.length);const encoder=makeGif(out);draw(0);encoder.add(25);
  for(let n=1;n<=frames;n++){
   if(job!==currentJob)return;
   draw(Math.ceil(n*keys.length/frames));encoder.add(n===frames?160:16);
   $('job').textContent='Rendering GIF · '+Math.round(n/frames*100)+'%';await pause(0);
  }
  blob=encoder.finish();
 }else{
  if(!window.MediaRecorder||!out.captureStream)throw Error();
  const stream=out.captureStream(24),chunks=[];let sink,rec;
  try{
   prime();
   if(ac&&!muted){sink=ac.createMediaStreamDestination();master.connect(sink);stream.addTrack(sink.stream.getAudioTracks()[0])}
   const mimeType=['video/webm','video/mp4'].find(type=>MediaRecorder.isTypeSupported(type));if(!mimeType)throw Error();
   rec=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:3200000});rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   const ended=new Promise((resolve,reject)=>{rec.onstop=resolve;rec.onerror=reject});
   rec.start();draw(0);await pause(250);
   for(let n=1;n<=frames;n++){
    if(job!==currentJob)break;
    const count=Math.ceil(n*keys.length/frames);draw(count);tap(keys[count-1].ch);await pause(167);
   }
   if(job===currentJob){await pause(800);draw(keys.length);await pause(90)}
   rec.stop();await ended;
   blob=new Blob(chunks,{type:mimeType});ext=mimeType.split('/')[1];
  }finally{
   if(rec?.state==='recording')rec.stop();stream.getTracks().forEach(track=>track.stop());if(sink)master.disconnect(sink);
  }
 }
 if(job!==currentJob)return;if(!blob.size)throw Error();
 $('job').hidden=true;
 const url=URL.createObjectURL(blob),view=$(gif?'result':'movieView');
 view.src=url;view.hidden=false;
 $('download').href=url;$('download').hidden=false;$('download').download='keycaps-letter.'+ext;
 $('download').textContent='Download '+ext.toUpperCase();$('dimensions').textContent=out.width+' × '+out.height+' px';
}
