'use strict';
const publicSite='https://jewelscoode.github.io/Keycaps_Letter/';
const project='https://github.com/JewelsCoode/Keycaps_Letter';
const packs=['Clicky','Thock','Creamy','Pop','Velvet','Glass'];
const sets={
 'Berry milk':['#f499b8','#ffcad2','#ffedd4','#c9b6f9','#ba94d3'],
 'Sea glass':['#6bc8ce','#82e7c1','#fffacf','#a0d5fc','#b0b7fa'],
 'Matcha':['#9fc89f','#e7e3aa','#f7eacc','#89ac93','#f9b493'],
 'After dark':['#363553','#65499a','#ce71e7','#8791f3','#383352']
};
let paws=false,lit=false;
function accents(p,g){
 paws=p;lit=g;document.body.classList.toggle('glow',g);
 pressed($('paws'),p);pressed($('glow'),g);
}
function pawTap(el){
 if(!paws||reduce.matches)return;
 const stamp=document.createElement('span');stamp.className='paw';
 stamp.innerHTML='<svg viewBox="0 0 100 110" fill="#fff9f2" stroke="#382f47" stroke-width="4"><path d="M22 0L13 64C5 118 95 118 87 64L78 0" /><path d="M36 98l1-17M63 98l-1-17"/><path d="M20 41l19 7-20 7m64-14-20 7 20 7" fill="#bea5ff" stroke="none"/></svg>';
 el.append(stamp);
 stamp.animate([{opacity:0,transform:'translateY(-70%) rotate(12deg)'},{offset:.38,opacity:1,transform:'translateY(14%)'},{offset:.55,opacity:1,transform:'translateY(9%)'},{opacity:0,transform:'translateY(-65%) rotate(-8deg)'}],{duration:460}).onfinish=()=>stamp.remove();
}
function secret(){
 const word=items.slice(Math.max(cursor-7,0),cursor).map(x=>x.ch).join('').toLowerCase();
 if(word.endsWith('meow')){accents(true,lit);replay();toast('Poppy found your keyboard!')}
 if(word.endsWith('rainbow')){accents(paws,true);replay();toast('RGB glow unlocked')}
}
function studioTab(name){
 choose('page',name);for(const id of ['design','gallery','practice'])$(id).hidden=id!==name;
 $('feedback').textContent='';
 if(name==='gallery')community();
}
for(const b of all('[data-page]'))b.onclick=()=>studioTab(b.dataset.page);
for(const b of all('[data-dismiss]'))b.onclick=()=>b.closest('dialog').close();
$('studioBtn').onclick=()=>{
 $('artHelp').textContent=hasSelection()?'Replace the selected legends with artwork.':'Add artwork to every current key, or close Studio and select one key first.';
 choose('pack',customSample?'custom':sound);studioTab('design');$('studio').showModal();
};
$('paws').onclick=()=>{accents(!paws,lit);$('studio').close();replay()};
$('glow').onclick=()=>{accents(paws,!lit);$('studio').close();replay()};
accents(false,false);
function tile(host,label,shades,fn){
 const b=document.createElement('button'),strip=document.createElement('span');strip.className='strip';
 for(const shade of shades.slice(0,10)){const i=document.createElement('i');i.style.backgroundColor=shade;strip.append(i)}
 b.append(strip,document.createTextNode(label));b.onclick=fn;$(host).append(b);
}
for(const [label,shades] of Object.entries(sets))tile('sets',label,shades,()=>{
 record();mode='mix';colors=shades;items=items.map(({id,ch,art})=>({id,ch,art}));$('studio').close();render();replay();
});
function artChange(art){
 if(!items.some(a=>a.ch.trim())){$('feedback').textContent='Type a letter first.';return}
 record();items=items.map((x,i)=>!hasSelection()||inRange(i)||selected===i?{...x,art}:x);
 sample=false;$('studio').close();render();tap();
}
$('paintArt').onclick=()=>$('artFile').click();
$('noArt').onclick=()=>artChange(null);
$('artFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 const img=new Image(),url=URL.createObjectURL(file);
 try{
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>10000000)throw Error();
  img.src=url;await img.decode();const c=document.createElement('canvas');c.width=c.height=360;
  const s=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,360,360);artChange(c);
 }catch{$('feedback').textContent='Choose a PNG, JPEG or WebP under 10 MB.'}finally{URL.revokeObjectURL(url)}
};
for(const name of packs){
 const b=document.createElement('button');b.textContent=name;b.dataset.pack=name;b.className='chip';
 b.onclick=()=>{customSample=null;sound=name;muted=false;vol=vol||60;audioUI();choose('pack',name);tap();$('soundStatus').textContent='Playing '+name};
 $('packs').append(b);
}
$('localSound').onclick=()=>{if(muted){muted=false;vol=vol||60;audioUI()}prime();$('soundFile').click()};
$('soundFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 try{
  if(file.size>2000000)throw Error();
  const buf=await ac.decodeAudioData(await file.arrayBuffer());if(buf.duration>2)throw Error();
  customSample=buf;choose('pack','custom');choose('sound','custom');$('soundStatus').textContent='Custom press sound loaded';tap();
 }catch{$('soundStatus').textContent='Use a sound under 2 seconds and 2 MB.'}
};
// Only validated display settings and text cross the URL boundary.
function encodeLetter(){
 const data={t:items.map(a=>a.ch).join(''),c:items.map(tint),b:bg.colors,d:bg.dots,s:sound,z:size,r:tilt,f:fx,p:paws,g:lit};
 if(!data.t.trim())return '';
 const payload=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(data)))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
 return payload.length<=7500?publicSite+'#letter='+payload:'';
}
function readLetter(str){
 if(!str||str.length>7500||!/^[\w-]+$/.test(str))throw Error();
 const raw=atob(str.replaceAll('-','+').replaceAll('_','/'));
 const d=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0))));
 const valid=a=>Array.isArray(a)&&a.every(x=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x));
 if(!d||typeof d.t!=='string'||d.t.length>1500||!d.t.trim()||!valid(d.c)||!valid(d.b)||d.b.length<1||d.b.length>2||d.c.length>300||!d.c.length||split(d.t).length!==d.c.length||!packs.includes(d.s)||!['Bounce','Drop','Still','Burst'].includes(d.f)||!Number.isInteger(d.z)||d.z<52||d.z>166)throw Error();
 return d;
}
function installLetter(d){
 record();items=split(d.t).map((ch,i)=>({...make(ch),color:d.c[i]}));sample=false;cursor=anchor=items.length;selected=-1;
 colors=d.c;mode='mix';bg={colors:d.b,dots:!!d.d};size=d.z;tilt=!!d.r;fx=reduce.matches?'Still':d.f;
 sound=d.s;customSample=null;accents(!!d.p,!!d.g);choose('fx',fx);audioUI();render();paper();
}
function playLetter(d,silent){
 installLetter(d);if(silent||reduce.matches)return;
 const token=++playback;viewport.scrollTop=0;
 const nodes=items.map(a=>$('k'+a.id));
 const delay=Math.max(43,Math.min(164,9000/items.length));
 nodes.forEach((el,i)=>{
  if(!el)return;
  el.animate([{opacity:0},{opacity:0}],{duration:i*delay,fill:'none'}).id='letter';
  setTimeout(()=>{if(token!==playback||!el.isConnected)return;
   if(el.offsetTop+el.offsetHeight>viewport.scrollTop+viewport.clientHeight)viewport.scrollTop=el.offsetTop-20;
   animateKey(el,i);tap(items[i].ch);
  },i*delay);
 });
}
function openLetter(){
 if(!location.hash.startsWith('#letter='))return;
 try{
  const d=readLetter(location.hash.slice(8));
  const go=silent=>{$('receive').close();playLetter(d,silent);try{history.replaceState(null,'',location.pathname+location.search)}catch{}};
  $('reveal').onclick=()=>go(false);$('quiet').onclick=()=>go(true);
  for(const dialog of all('dialog[open]'))if(dialog!==$('receive'))dialog.close();
  $('receive').showModal();
 }catch{toast('This letter link is incomplete or invalid.')}
}
window.addEventListener('hashchange',openLetter);
document.fonts.ready.then(openLetter);
$('shareBtn').onclick=()=>{
 const link=encodeLetter();if(!link)return toast('Type a message of up to 300 keys first.');
 $('letterLink').value=link;$('nativeShare').hidden=!navigator.share;$('copied').textContent='';$('sharing').showModal();
};
$('copyLink').onclick=async()=>{
 try{await navigator.clipboard.writeText($('letterLink').value);$('copied').textContent='Copied! Send the link to a friend.'}
 catch{$('letterLink').select();$('copied').textContent='Select Copy to copy this link.'}
};
$('nativeShare').onclick=async()=>{try{await navigator.share({title:'A keycap letter for you',url:$('letterLink').value})}catch{}};
for(const [i,t] of ['Aloha ♥','Dream','Meow','Night sky'].entries()){
 const c=Object.values(sets)[i];tile('examples',t,c,()=>{
  const d={t,c:split(t).map((_,j)=>c[j%c.length]),b:backgrounds[[0,2,4,1][i]],s:packs[i],f:i===3?'Burst':'Bounce',z:100,r:true,p:i===2,g:i===3,d:true};
  $('studio').close();playLetter(d,false);
 });
}
$('submitDesign').onclick=()=>{
 const link=encodeLetter();
 if(!link||link.length>1660){$('feedback').textContent='Use a short message of up to 100 keys for gallery submissions.';return}
 const body='I would like this letter featured in the community gallery.\n\n'+link;
 window.open(project+'/issues/new?title=Gallery%20submission&body='+encodeURIComponent(body),'_blank','noopener,noreferrer');
};
let galleryLoaded=false;
async function community(){
 if(galleryLoaded)return;
 const status=$('galleryStatus');status.textContent='Four starter designs by JewelsCoode.';
 if(location.protocol==='file:')return;
 try{
  const r=await fetch('https://api.github.com/repos/JewelsCoode/Keycaps_Letter/issues?labels=gallery-approved&state=all&per_page=12',{credentials:'omit',referrerPolicy:'no-referrer'});
  if(!r.ok)throw Error();const entries=await r.json();if(galleryLoaded)return;galleryLoaded=true;
  for(const issue of entries){
   // Only display entries closed as completed and locked by a maintainer.
   if(issue.pull_request||issue.state_reason!=='completed'||!issue.locked)continue;
   try{
    const d=readLetter(issue.body.split(publicSite+'#letter=')[1].split(/\s/)[0]);
    tile('community','@'+issue.user.login+' · '+d.t.slice(0,14),d.c,()=>{$('studio').close();playLetter(d,false)});
   }catch{}
  }
  if(!$('community').children.length)status.textContent+=' Be the first to submit a letter.';
 }catch{status.textContent+=' Community designs are temporarily unavailable.'}
}
// Compare the typed prefix with the target. Deleting a typo does not erase its cost.
const prompts=['a tiny cat taps the space bar','clouds drift above the blue sea','make a wish and press return','every click can tell a story','soft keys on a quiet morning','the moon glows over the bay','a little letter just for you','pink skies and a cup of tea','type your name in mint green','warm sun through a window','a sleepy kitten dreams in code'];
const now=new Date(),day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
let goal='',started=0,mistakes=0,attempts=0,prior='',isDaily=false;
const testBox=$('testText');
function setTest(t,daily){
 goal=t;isDaily=daily;started=mistakes=attempts=0;prior='';testBox.value='';testBox.readOnly=false;
 $('practiceTitle').textContent=daily?'Daily challenge':'Practice';
 $('prompt').textContent=t;$('stats').textContent='0 WPM · 100% accuracy';
 if($('studio').open)testBox.focus();
}
$('daily').onclick=()=>setTest(prompts[day%prompts.length],true);
$('nextTest').onclick=()=>setTest(prompts[(prompts.indexOf(goal)+1)%prompts.length],false);
$('retry').onclick=()=>setTest(goal,isDaily);
$('daily').onclick();
testBox.onpaste=e=>e.preventDefault();testBox.ondrop=e=>e.preventDefault();
testBox.oninput=e=>{
 if(e.isComposing)return;
 const value=testBox.value;
 if(!started&&value)started=performance.now();
 const end=testBox.selectionStart;
 if(e.data){for(let i=end-e.data.length;i<end;i++){attempts++;if(value[i]!==goal[i])mistakes++}}
 else if(value.length>prior.length){attempts++;if(!goal.startsWith(value))mistakes++}
 prior=value;tap(value.at(-1));$('prompt').replaceChildren();let count=0;
 Array.from(goal).forEach((ch,i)=>{const span=document.createElement('span');span.textContent=ch;
 if(i<value.length){span.className=value[i]===ch?'yes':'no';if(value[i]===ch)count++}
 $('prompt').append(span)});
 const speed=Math.round(count*12000/Math.max(performance.now()-started,1000));
 const accuracy=attempts?Math.round(100*(attempts-mistakes)/attempts):100;
 $('stats').textContent=speed+' WPM · '+accuracy+'% accuracy';
 if(value===goal){
  testBox.readOnly=true;$('stats').textContent='Complete! '+$('stats').textContent;
  if(isDaily)try{const best=Math.max(speed,Number(localStorage.getItem('kl.best.'+day)||0));localStorage.setItem('kl.best.'+day,best);$('stats').textContent+=' · Daily best '+best+' WPM'}catch{}
 }
};
