'use strict';
const $=s=>document.getElementById(s),all=q=>[...document.querySelectorAll(q)];
const paths={
 undo:'M3 10l5-5M3 10l5 5M4 10h10a6 6 0 0 1 6 6v2',
 redo:'M21 10l-5-5m5 5-5 5m4-5H10a6 6 0 0 0-6 6v2',
 trash:'M3 6h18M9 6V3h6v3M5.5 6l1 14q0 1 1.5 1h8q1.5 0 1.5-1l1-14M10 10v7m4-7v7',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M9 15.5h6',
 cap:'M7 3h10q2.5 0 3 3l2 12q0 3-3 3H5q-3 0-3-3L4 6q.5-3 3-3Zm-3 3v7q0 3 3 3h10q3 0 3-3V6M10 12l2-5 2 5m-3-1h2',
 image:'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM4 17l4-4q1-1 2 0l5 5m-3-3 4-5q1-1 2 0l3 4M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
 volume:'M3 9v6h4l5 4V5L7 9ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
 muted:'M3 9v6h4l5 4V5L7 9ZM16 10l5 5m0-5-5 5',
 motion:'M2 13h3l4-9 5 16 4-10 2 3h2',
 dice:'M4 5q0-2 2-2h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2ZM8 7.5h.1m7.9 0h.1M12 12h.1M8 16.5h.1m7.9 0h.1',
 close:'M5 5l14 14M19 5 5 19',plus:'M5 12h14M12 5v14',
 dots:'M5 5h.1M12 5h.1M19 5h.1M5 12h.1M12 12h.1M19 12h.1M5 19h.1M12 19h.1M19 19h.1',
 upload:'M12 16V3M7 8l5-5 5 5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
 tilt:'M3 8l14-5 5 14-14 5Z',play:'M6 3l14 9-14 9Z'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" '+(k==='dice'?'style="transform:rotate(14deg)"':'')+' fill="none" stroke="currentColor" stroke-width="'+(k==='dots'?3:1.85)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
all('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
let notice;
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(notice);notice=setTimeout(()=>$('toast').hidden=true,1800)}
const pressed=(el,v)=>el.setAttribute('aria-pressed',String(v));
const choose=(attr,val)=>all('[data-'+attr+']').forEach(b=>pressed(b,b.dataset[attr]===val));
function panel(name){
 choose('panel',name);all('.panel').forEach(p=>p.hidden=p.id!==name);
}
all('[data-panel]').forEach(b=>b.onclick=()=>panel(b.dataset.panel));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let sound='Clicky',fx=reduce.matches?'Still':'Bounce',vol=65,muted=false;
try{const a=JSON.parse(localStorage.getItem('kl.sound')||'null');if(a)[sound,vol,muted]=a}catch{}
// Decode the two strokes just once. A small resonator adds a switch-specific body.
let ac,master,samples,customSample=null;
const waves=['down','up'].map(n=>fetch('assets/audio/'+n+'.wav').then(r=>r.arrayBuffer()).catch(()=>null));
function prime(){
 if(!window.AudioContext||muted)return;
 if(!ac){
  ac=new AudioContext({latencyHint:'interactive'});master=ac.createGain();
  master.gain.value=vol/100;master.connect(ac.destination);
  samples=waves.map(p=>p.then(raw=>raw&&ac.decodeAudioData(raw)).catch(()=>null));
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{});
}
document.addEventListener('pointerdown',prime,{passive:true});
async function stroke(ch,release=false){
 if(muted||!vol)return;
 prime();if(!ac)return;
 const clip=customSample&&!release?customSample:await samples[+release];if(muted)return;
 const [speed,cut,freq,power,decay]={Clicky:[1.05,12800,460,.085,.042],Thock:[.69,1550,176,.34,.105],Creamy:[.82,1100,292,.16,.073],Pop:[1.24,3500,640,.235,.067],Velvet:[.56,780,140,.18,.14],Glass:[1.43,8600,1070,.135,.088]}[sound];
 const wide=/[ \n]|Backspace|Enter/.test(ch),factor=(wide?.81:1)*(1+Math.random()*.065-.0325);
 const t=ac.currentTime,s=release?.59:1;
 if(clip){
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
  filter.frequency.value=cut;filter.Q.value=.35;src.buffer=clip;
  src.playbackRate.value=speed*factor;gain.gain.value=s*(sound==='Clicky'?.96:1.18);
  src.connect(filter).connect(gain).connect(master);src.start(t,customSample&&!release?0:release?.009:.007);
 }
 const tone=ac.createOscillator(),amp=ac.createGain();
 const pitch=freq*factor*(release?1.36:1);
 tone.frequency.setValueAtTime(pitch*1.33,t);tone.frequency.exponentialRampToValueAtTime(pitch*.76,t+decay*.6);
 amp.gain.setValueAtTime(.0001,t);amp.gain.linearRampToValueAtTime(power*s,t+.002);
 amp.gain.exponentialRampToValueAtTime(.0001,t+decay);
 tone.connect(amp).connect(master);tone.start(t);tone.stop(t+decay+.005);
}
function tap(ch='o'){stroke(ch);setTimeout(()=>stroke(ch,true),105)}
function range(bar){bar.style.setProperty('--pct',(bar.value-bar.min)/(bar.max-bar.min)*100+'%')}
function audioUI(){
 choose('sound',sound);$('volume').value=muted?0:vol;range($('volume'));
 $('mute').innerHTML=icon(muted?'muted':'volume');$('mute').setAttribute('aria-label',muted?'Unmute':'Mute');
 document.querySelector('[data-panel=audio] svg').outerHTML=icon(muted?'muted':'volume');
 if(master)master.gain.setTargetAtTime(muted?0:vol/100,ac.currentTime,.006);
 try{localStorage.setItem('kl.sound',JSON.stringify([sound,vol,muted]))}catch{}
}
all('[data-sound]').forEach(b=>b.onclick=()=>{customSample=null;sound=b.dataset.sound;muted=false;vol=vol||60;audioUI();tap()});
$('volume').oninput=e=>{vol=+e.target.value;muted=!vol;audioUI()};
$('volume').onchange=()=>tap();
$('mute').onclick=()=>{muted=!muted;vol=vol||60;audioUI();tap()};
audioUI();choose('fx',fx);
const swatches=['#bea5ff','#ffda75','#8de2c2','#92c9ff','#ffafc7','#ff976e','#fffdf4','#454452'];
const rainbow='conic-gradient(from -25deg,#b59bff 0 17%,#fba4c1 17% 34%,#ff9966 34% 50%,#ffda70 50% 67%,#85deb6 67% 83%,#8ccafa 83%)';
const backgrounds=[['#faf9f6'],['#262538'],['#eae2fa'],['#fce1e5'],['#d5efe6'],['#ffe49f','#ff9a92'],['#8dd9ff','#a5f7ed']];
const segmenter=Intl.Segmenter?new Intl.Segmenter():null;
const split=s=>segmenter?[...segmenter.segment(s)].map(x=>x.segment):Array.from(s);
let seq=0;
const make=ch=>({ch,id:++seq});
let items=split('HELLO♥').map(make),cursor=items.length,anchor=cursor,selected=-1,sample=true,colors=swatches.slice(0,5).concat('#fffdf4'),mode='mix',size=116,tilt=true,bg={colors:backgrounds[0],dots:true};
const historyBack=[],historyNext=[];
function snapshot(){return {items,cursor,anchor,selected,sample,colors,mode,size,tilt,bg}}
function record(){
 historyBack.push(snapshot());if(historyBack.length>100)historyBack.shift();historyNext.length=0;
}
function recall(redo){
 const from=redo?historyNext:historyBack;if(!from.length)return;
 (redo?historyBack:historyNext).push(snapshot());
 ({items,cursor,anchor,selected,sample,colors,mode,size,tilt,bg}=from.pop());
 render();paper();tap();
}
$('undo').onclick=()=>recall(false);$('redo').onclick=()=>recall(true);
$('clear').onclick=()=>{record();items=[];anchor=cursor=0;selected=-1;sample=false;bg={colors:backgrounds[0],dots:true};render();paper();tap('Backspace')};
function tint(item,i){return item.color||colors[i%colors.length]}
const lo=()=>Math.min(cursor,anchor),hi=()=>Math.max(cursor,anchor);
const inRange=i=>i>=lo()&&i<hi();
const hasSelection=()=>selected>=0||cursor!==anchor;
function paint(color){
 if(hasSelection()){
  items=items.map((item,i)=>selected===i||inRange(i)?{...item,color:color==='mix'?swatches[i%6]:color}:item);
 }else{
  mode=color;colors=mode==='mix'?swatches.slice(0,5).concat('#fffdf4'):[color];
  items=items.map(({id,ch,art})=>({id,ch,art}));
 }
 render();
}
function palette(target,list,names,handler){
 const host=$(target);
 list.forEach((c,i)=>{
  const button=document.createElement('button');button.className='swatch';
  button.title=names[i];button.setAttribute('aria-label',names[i]);button.style.setProperty('--c',c);
  button.onclick=()=>{record();handler(i);tap()};host.append(button);
 });
 const label=document.createElement('label');label.className='custom';label.title='Custom '+(target==='palette'?'keycap':'background')+' color';
 label.innerHTML=icon('plus')+'<input type="color" value="#8361eb" aria-label="'+label.title+'">';
 let recorded=false;const input=label.querySelector('input');
 input.onclick=()=>recorded=false;
 input.oninput=()=>{if(!recorded)record();recorded=true;handler(-1,input.value)};
 input.onchange=()=>recorded=false;host.append(label);
}
palette('palette',[rainbow,...swatches],['Multicolor','Lilac','Butter','Mint','Sky','Rose','Peach','Ivory','Charcoal'],(i,c)=>paint(c||(i===0?'mix':swatches[i-1])));
palette('backgrounds',backgrounds.map(c=>c.length===1?c[0]:'linear-gradient(135deg,'+c.join(',')+')'),['Light','Dark','Lavender','Blush','Sage','Sunset','Ocean'],(i,c)=>{bg={colors:c?[c]:backgrounds[i],dots:bg.dots};paper();update()});
$('dots').onclick=()=>{record();bg={...bg,dots:!bg.dots};paper();update()};
$('upload').onclick=()=>$('photo').click();
$('photo').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value='';
 const img=new Image();img.src=URL.createObjectURL(file);
 try{await img.decode();const scale=Math.min(1,2400/Math.max(img.width,img.height)),photo=document.createElement('canvas');
 photo.width=img.width*scale;photo.height=img.height*scale;photo.getContext('2d').drawImage(img,0,0,photo.width,photo.height);
 record();bg={colors:['#faf9f6'],photo,dots:false};paper();update();
 }catch{toast('Unable to open image. Try a JPG or PNG.')}finally{URL.revokeObjectURL(img.src)}
};
function paper(){
 const el=$('paper'),w=el.clientWidth,h=el.clientHeight,d=Math.min(2,devicePixelRatio);
 el.width=w*d;el.height=h*d;const c=el.getContext('2d');c.scale(d,d);drawBackground(c,w,h,bg);
 document.body.style.setProperty('--ui',bright(bg.colors[0])?'':'#fff');
 document.body.classList.toggle('photo',!!bg.photo);document.body.classList.toggle('dark',!bright(bg.colors[0]));
}
let sizing=false;
$('size').oninput=e=>{if(!sizing)record();sizing=true;size=+e.target.value;render()};
$('size').onchange=()=>sizing=false;
$('tilt').onclick=()=>{record();tilt=!tilt;render()};
$('random').onclick=()=>{
 record();selected=-1;anchor=cursor;
 const previous=tint(items[0]||{},0);colors=swatches.slice(0,7);do{for(let i=colors.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[colors[i],colors[j]]=[colors[j],colors[i]]}}while(colors[0]===previous);
 mode='mix';items=items.map(({id,ch,art})=>({id,ch,art}));render();tap();replay();
};
function update(){
 $('undo').disabled=!historyBack.length;$('redo').disabled=!historyNext.length;
 $('clear').disabled=!items.length&&bg.colors===backgrounds[0]&&bg.dots&&!bg.photo;
 $('save').disabled=!items.some(a=>a.ch.trim());
 $('size').value=size;range($('size'));pressed($('tilt'),tilt);pressed($('dots'),bg.dots);
 const color=selected>=0?tint(items[selected],selected):cursor!==anchor?tint(items[lo()],lo()):mode;
 all('#palette button').forEach((b,i)=>pressed(b,(i?swatches[i-1]:'mix')===color));
 all('#backgrounds button').forEach((b,i)=>pressed(b,!bg.photo&&bg.colors===backgrounds[i]));
 for(const [host,c] of [['palette',color!=='mix'&&!swatches.includes(color)&&color],['backgrounds',!bg.photo&&!backgrounds.includes(bg.colors)&&bg.colors[0]]]){
  const custom=$(host).lastElementChild;custom.classList.toggle('active',!!c);custom.style.backgroundColor=c||'';
  if(c)custom.querySelector('input').value=c;
 }
 $('selection').hidden=!hasSelection();$('selection').firstElementChild.textContent=selected>=0?'Choose a color for this key':(hi()-lo())+' selected';
}
let layout,entry=$('entry'),viewport=$('viewport');
const angles=[-6,3.5,-2.5,4.5,-3.5,7,1,-5,2.5];
const heights=[.01,-.06,.025,-.045,.018,-.078,0,.055,-.033];
function arrange(width,height){
 let u=Math.min(size,width*.37);
 if(width<900)u=Math.max(28,Math.min((width-22)/4.6,(width-28)/7.85*size/116));
 if(sample)u=Math.min(u,(width-28)/7.85);
 const step=u*1.14,pitch=u*1.32,lines=[{width:0,slots:[]}];
 let line=lines[0],pos=[];
 items.forEach((it,i)=>{
  const advance=it.ch==='\n'?0:it.ch===' '?u*.52:step;
  if(line.width+advance>width-20&&line.width&&advance){lines.push(line={width:0,slots:[]})}
  line.slots.push(i);pos[i]={left:line.width,row:lines.length-1};line.width+=advance;
  if(it.ch==='\n')lines.push(line={width:0,slots:[]});
 });
 line.slots.push(items.length);pos.push({left:line.width,row:lines.length-1});
 const content=pitch*lines.length,total=Math.max(content+.6*u+(hasSelection()?64:0),height);
 const y0=(total-content)/2-((sample||!items.length)?Math.min(24,height*.038):0)-(hasSelection()?21:0);
 pos.forEach((p,i)=>{
  p.x=(width-lines[p.row].width)/2+p.left;
  p.y=y0+(p.row+.5)*pitch;
  p.cx=p.x+step/2;p.cy=p.y+(tilt?heights[i%9]*u:0);
  p.angle=tilt?angles[i%9]:0;
 });
 return {pos,u,total,lines,width};
}
function move(el,x,y,w){el.style.left=x+'px';el.style.top=y+'px';if(w)el.style.width=w+'px'}
function animateKey(el,i=0){
 if(fx==='Still'||reduce.matches||!el)return;
 if(typeof pawTap==='function')pawTap(el);
 const canvas=el.firstChild,rot=i%2?-1:1;
 const frames=fx==='Drop'?['translateY(-120%) rotate('+rot*18+'deg)','translateY(7%) scale(.96)','translateY(-9%)','none']:fx==='Burst'?['scale(.25) rotate('+rot*32+'deg)','scale(1.15)','scale(.97)','none']:['translateY(-24%) scale(.8)','translateY(5%) scale(.96)','translateY(-6%) scale(1.035)','none'];
 canvas.animate(frames.map(transform=>({transform})),{duration:fx==='Drop'?395:280,easing:'ease-out'});
 if(fx==='Burst'){
  for(let n=0;n<9;n++){
   const dot=document.createElement('i'),a=n*Math.PI*2/9;
   dot.style.cssText='position:absolute;pointer-events:none;left:47%;top:47%;width:7%;height:10%;border-radius:25%;background:'+swatches[n%6];
   el.append(dot);
   dot.animate([{transform:'none'},{offset:.75,opacity:1},{opacity:0,transform:'translate('+Math.cos(a)*1500+'%,'+Math.sin(a)*1150+'%) rotate(280deg)'}],{duration:430,easing:'ease-out'}).onfinish=()=>dot.remove();
  }
 }
}
let playback=0;
function replay(){
 const token=++playback;
 items.map(it=>$('k'+it.id)).filter(b=>b).filter(b=>b.offsetTop>=viewport.scrollTop-layout.u&&b.offsetTop<viewport.scrollTop+viewport.clientHeight).slice(0,36).forEach((b,i)=>setTimeout(()=>{if(token===playback){animateKey(b,i);tap(b.ariaLabel||'a')}},i*87));
}
$('play').onclick=replay;
all('[data-fx]').forEach(b=>b.onclick=()=>{fx=b.dataset.fx;choose('fx',fx);replay()});
function render(animate=false){
 for(const a of document.getAnimations())if(a.id==="letter")a.cancel();
 playback++;
 const w=viewport.clientWidth,h=viewport.clientHeight;
 if(!w||!h)return;
 layout=arrange(w,h);const {pos,u,total}=layout;
 $('sheet').style.height=total+'px';
 const old=new Map(all('.key').map(b=>[b.id,b]));
 items.forEach((it,i)=>{
  if(!it.ch.trim())return;
  const p=pos[i],id='k'+it.id;
  let b=old.get(id),fresh=!b;
  if(!b){
   b=document.createElement('button');b.id=id;b.className='key';b.tabIndex=-1;
   b.setAttribute('aria-label',it.ch);b.title='Color '+it.ch;
   b.onpointerdown=e=>{e.stopPropagation();if(e.pointerType==='mouse')e.preventDefault();stroke(it.ch);b.setPointerCapture(e.pointerId)};
   b.onpointerup=b.onpointercancel=()=>stroke(it.ch,true);
   b.onclick=e=>{e.stopPropagation();const index=items.findIndex(t=>t.id===it.id);
    if(index<0)return;sample=false;
    if(e.shiftKey){selected=-1;cursor=index<anchor?index:index+1}
    else {selected=selected===index?-1:index;cursor=anchor=index+1}
    panel('caps');render();if(e.pointerType!=='touch')focusEntry();
   };
   $('keys').append(b);
  }
  old.delete(id);
  let hex=tint(it,i);
  if(b.dataset.c!==hex||b.art!==it.art){
   const tile=keyTile(it.art?' ':it.ch,hex),canvas=document.createElement('canvas');
   canvas.width=canvas.height=items.length>75?240:resolution;
   canvas.getContext('2d').drawImage(tile,0,0,canvas.width,canvas.height);
   if(it.art){
    const ink=canvas.getContext('2d');ink.save();ink.scale(canvas.width/420,canvas.width/420);
    ink.beginPath();ink.roundRect(98,89,224,216,28);ink.clip();ink.drawImage(it.art,98,89,224,216);ink.restore();
   }
   b.art=it.art;b.replaceChildren(canvas);b.dataset.c=hex;
  }
  b.style.setProperty('--hue','hsl('+((i*58+255)%360)+' 100% 72%)');const x=p.cx-u/2,y=p.cy-u/2;
  const dx=parseFloat(b.style.left)-x,dy=parseFloat(b.style.top)-y;
  move(b,x,y,u);b.style.height=u+'px';b.style.setProperty('--angle',p.angle+'deg');
  b.classList.toggle('selected',selected===i||inRange(i));
  if(animate&&fresh&&Math.abs(cursor-i)<15)animateKey(b,i);
  else if(!fresh&&fx!=='Still'&&!reduce.matches&&!sizing&&(dx||dy))b.animate([{translate:dx+'px '+dy+'px'},{translate:'0 0'}],{duration:155,easing:'ease-out'});
 });
 old.forEach(b=>b.remove());
 const p=pos[cursor],first=pos[0],last=pos[items.length-1]||first;
 $('caret').hidden=sample||hasSelection();move($('caret'),p.x-1.5,p.y-u*.37);$('caret').style.height=u*.74+'px';
 $('rays').hidden=$('stars').hidden=!sample;
 for(const id of ['rays','stars'])$(id).style.display=sample?'block':'none';
 move($('rays'),first.x-u*.57,first.y-u*.76,u*.54);
 move($('stars'),last.cx+u*.48,last.y-u*.97,u*.65);
 $('hint').hidden=!(sample||!items.length)||hasSelection();
 $('hint').querySelector('span').textContent=sample?'Start typing to create your own':'Start typing';
 $('hint').style.top=Math.min(total-48,first.y+u*.74+12)+'px';
 if(p.y+u*.7+50*hasSelection()>viewport.scrollTop+h)viewport.scrollTop=p.y+.7*u+50*hasSelection()-h;
 if(p.y-u*.7<viewport.scrollTop)viewport.scrollTop=p.y-u*.7;
 update();
}
function focusEntry(){entry.focus({preventScroll:true})}
viewport.onclick=e=>{
 if(e.target.closest('.key'))return;
 if(!sample){
  const bounds=$('sheet').getBoundingClientRect(),x=e.clientX-bounds.left,y=e.clientY-bounds.top;
  const best=layout.pos.map((p,i)=>[i,Math.hypot(p.x-x,p.y-y)]).sort((a,b)=>a[1]-b[1])[0];
  cursor=best[0];if(!e.shiftKey)anchor=cursor;
 }
 selected=-1;render();focusEntry();
};
$('hint').onclick=()=>{focusEntry();if(sample){record();sample=false;items=[];anchor=cursor=0;render()}};
$('done').onclick=()=>{selected=-1;anchor=cursor;render()};
function change(str,del=''){
 if(!str&&!del)return;
 record();
 if(sample&&!del){items=[];cursor=anchor=0}
 sample=false;selected=-1;
 let a=lo(),b=hi();
 if(a===b){if(del==='Backspace')a=Math.max(0,a-1);if(del==='Delete')b++}
 let chars=split(str.slice(0,20000).replace(/\r\n?/g,'\n').replace(/\t/g,'  ')),max=300-items.length+(Math.min(b,items.length)-a);
 if(chars.length>max){chars=chars.slice(0,max);toast('Canvas limit reached · 300 characters')}
 items=[...items.slice(0,a),...chars.map(make),...items.slice(b)];
 cursor=anchor=a+chars.length;
 render(true);if(typeof secret==='function')secret();
}
const held=new Map();
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.isComposing||e.key==='Process'||e.altKey)return;
 const cmd=e.ctrlKey||e.metaKey,k=e.key;
 if(cmd){
  if(k.toLowerCase()==='z'||k.toLowerCase()==='y'){e.preventDefault();recall(e.shiftKey||k.toLowerCase()==='y')}
  if(k.toLowerCase()==='a'){e.preventDefault();sample=false;anchor=0;cursor=items.length;selected=-1;render()}
  return;
 }
 if(e.target.type==='range'&&/^(Arrow|Home|End|Page)/.test(k))return;
 if(e.target.closest('button,input')&&(k==='Enter'||k===' ')&&e.target.matches(':focus-visible'))return;
 if(k==='Escape'){selected=-1;anchor=cursor;render();focusEntry();return}
 if(k.startsWith('Arrow')||k==='Home'||k==='End'){
  e.preventDefault();sample=false;selected=-1;
  const r=layout.pos[cursor].row,slots=layout.lines[r].slots;
  if(k==='ArrowLeft')cursor=!e.shiftKey&&cursor!==anchor?lo():Math.max(0,cursor-1);
  if(k==='ArrowRight')cursor=!e.shiftKey&&cursor!==anchor?hi():Math.min(items.length,cursor+1);
  if(k==='Home')cursor=slots[0];if(k==='End')cursor=slots.at(-1);
  if(k==='ArrowUp'||k==='ArrowDown'){
   const dst=layout.lines[r+(k==='ArrowUp'?-1:1)],dist=i=>Math.abs(layout.pos[i].x-layout.pos[cursor].x);
   if(dst)cursor=dst.slots.reduce((a,b)=>dist(a)<dist(b)?a:b);
  }
  if(!e.shiftKey)anchor=cursor;render();return;
 }
 if(!['Backspace','Delete','Enter'].includes(k)&&[...k].length!==1)return;
 e.preventDefault();focusEntry();stroke(k);
 if(k==='Backspace'||k==='Delete')change('',k);else change(k==='Enter'?'\n':k);
 const id=e.code||k,cap=k.length===1?$('k'+items[cursor-1]?.id):null;
 held.get(id)?.cap?.classList.remove('down');
 if(fx!=='Still')cap?.classList.add('down');
 held.set(id,{k,cap});
});
document.addEventListener('keyup',e=>{const id=e.code||e.key;if(held.has(id)){const {k,cap}=held.get(id);stroke(k,true);cap?.classList.remove('down');held.delete(id)}});
window.addEventListener('blur',()=>{for(const {cap} of held.values())cap?.classList.remove('down');held.clear()});
// Keep a deletable sentinel for software keyboards that suppress delete on empty fields.
function resetEntry(){entry.value='\u200b';entry.setSelectionRange(1,1)}
entry.onfocus=resetEntry;
entry.onbeforeinput=e=>{
 if(e.isComposing)return;
 if(e.inputType.startsWith('delete')){e.preventDefault();change('',e.inputType.includes('Forward')?'Delete':'Backspace');tap('Backspace')}
 else if(e.inputType==='insertLineBreak'){e.preventDefault();change('\n');tap('Enter')}
};
function commitInput(){
 const str=entry.value.replace(/\u200b/g,'');
 if(str){change(str);tap(str)}
 else if(!entry.value){change('','Backspace');tap('Backspace')}
 resetEntry();
}
entry.oninput=e=>{if(!e.isComposing)commitInput()};
entry.oncompositionend=()=>setTimeout(commitInput,0);
document.addEventListener('paste',e=>{if(!document.querySelector('dialog[open]')){e.preventDefault();change(e.clipboardData.getData('text/plain'));tap()}});
for(const name of ['copy','cut'])document.addEventListener(name,e=>{
 if(document.querySelector('dialog[open]')||!hasSelection())return;
 e.preventDefault();e.clipboardData.setData('text/plain',items.filter((_,i)=>selected===i||inRange(i)).map(it=>it.ch).join(''));
 if(name==='cut'){if(selected>=0)anchor=selected;change('','Delete')}
});
$('help').onclick=()=>$('guide').showModal();$('close').onclick=()=>$('guide').close();
for(const ch of ['♥','★','✿','☺','✦','☾','☀','♫','⌘','←','↑','↓','→','↵','⇥','⇧']){
 const b=document.createElement('button');b.className='chip';b.textContent=ch;
 b.onclick=()=>{$('guide').close();change(ch);tap(ch)};$('special').append(b)
}
function exportPNG(transparent=false){
 const pngJob=currentJob; 
 const {u,pos,total,width}=layout;
 const h=Math.max(layout.lines.length*u*1.32+u*.86,Math.min(width*.56,total));
 const s=Math.min(3,8192/Math.max(width,h),Math.sqrt(15500000/(width*h)));
 const image=document.createElement('canvas');image.width=Math.round(width*s);image.height=Math.round(h*s);
 const c=image.getContext('2d');c.scale(s,s);if(!transparent)drawBackground(c,width,h,bg);
 items.forEach((it,i)=>{
  if(!it.ch.trim())return;
  const p=pos[i];c.save();c.translate(p.cx,p.cy+(h-total)/2+(sample?Math.min(24,viewport.clientHeight*.038):0)+(hasSelection()?21:0));c.rotate(p.angle*Math.PI/180);
  c.drawImage($('k'+it.id).firstChild,-u*.7,-u*.7,u*1.4,u*1.4);c.restore();
 });
 $('save').disabled=true;image.toBlob(blob=>{
  $('save').disabled=false;if(!blob)return toast('Could not create image');
  if(!$('export').open||currentJob!==pngJob)return;
  const url=URL.createObjectURL(blob);
  $('download').href=url;$('result').src=url;
  $('dimensions').textContent=image.width+' × '+image.height+' px';
  
  
 });
}
$('exitExport').onclick=()=>$('export').close();
$('save').onclick=exportPNG;
for(const d of all('dialog'))d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect();
 if(e.target!==d||!e.detail)return;
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
});
new ResizeObserver(()=>{paper();render()}).observe(viewport);
document.fonts.load('bold 155px DM').then(()=>{tileCache.clear();$('keys').replaceChildren();render()});
paper();render();
