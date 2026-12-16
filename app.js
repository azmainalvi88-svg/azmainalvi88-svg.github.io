const $=q=>document.querySelector(q), el=(tag,p={})=>Object.assign(document.createElement(tag),p)
const projects=[
['The Last Words','Film','hero','Anime teaser · 01:06','PrIOec4FZI0'],
['Unseen Battle','Film','U','Mental health awareness · 02:45','PaHi5ddj_4M'],
['Red Umbrella','Photography',12,'Portrait',[12]],
['Travel Diary','Film','city','Vertical travel film · 00:31','V.mp4'],
['Michael Jackson: The King of Pop','Interactive','mj0','Adobe Animate · ActionScript 3.0',['mj0','mj1','mj2','mj3']],
['Avocado Rockstar','Photography',27,'Miniature photography',[27,26,35,36,37,38]],
['Pohela Boishakh','Design',13,'Festival identity & event map',[13,14,43]],
['Speak, Heal, Rise','Film','mind','Mental health campaign · 00:31','M.mp4'],
['Temple Study','Art',34,'Pencil & photography',[34,33]],
['RIOT','Design',0,'Team identity & apparel',[0,5]],
['Brew Your Journey','Art',24,'Illustrated concept',[24,23]],
['JBL','Design',40,'Editorial design',[40,41]],
['Campus Geometry','Photography',30,'Architecture & sketch',[30,32]],
['Under the Overpass','Photography',29,'Perspective study',[29,31]],
['Yamaha','Design',45,'Guitar campaign concept',[45]],
['Butterfly','Art',20,'Mixed media',[20,22,39,19]],
['Pop Peacock','Design',42,'Infographic',[42]],
['Nasi Lemak','Art',25,'Food illustration',[25,21]],
['RoboCop','Design',6,'Poster & merchandise study',[6,7,8,18]],
['Type Studies','Design',9,'Bodoni, Baskerville, Century Gothic & Gill Sans',[9,44,10,16]],
['Illustrated Alphabet','Art',15,'Lettering & observational drawing',[15,28]]
]
const btn=(parent,label,fn)=>{let b=el('button',{textContent:label,onclick:fn});$(parent).append(b);return b}
function select(parent,index){[...$(parent).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===index))}
const featured=[['KL at Dusk','Illustration','dusk','',['dusk']],...projects.slice(0,4)]
let slide=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,clock=0,mouse=0,drift=0
const dial=$('dialog'),media=$('#media'),cap=$('#caption')
function go(i){
slide=(i+5)%5;clock=0;let [name,,src]=featured[slide]
let bg=el('div',{className:'scene'+(slide===0?' dusk':slide===1?' first':'')})
if(slide>1)bg.style.setProperty('--pic','url('+src+'.jpg)')
if(slide===3)bg.style.backgroundPosition='center 32%'
if(slide===4){
let v=el('video',{muted:true,loop:true,playsInline:true,src:'V.mp4',poster:'city.jpg'});v.defaultMuted=true;v.muted=true;v.currentTime=11;bg.append(v);if(!paused)v.play().catch(()=>{})
}
$('#home').classList.toggle('still',paused)
$('.stage').replaceChildren(bg)
$('#feature').textContent=name+' ↗';$('#count').textContent='0'+(1+slide);$('.track i').style.width=20*(slide+1)+'%';select('#thumbs',slide)
}
featured.forEach(([name,,src],i)=>{let b=btn('#thumbs','',()=>go(i));b.append(el('img',{src:src+(i?'.jpg':'.svg'),alt:name}));if(src===12)b.firstChild.style.objectPosition='50% 28%'})
go(0);$('#prev').onclick=()=>go(slide-1);$('#next').onclick=()=>go(slide+1);$('#feature').onclick=()=>openItem(featured[slide])
function pause(){ $('#home').classList.toggle('still',paused);let v=$('.stage video');if(v){if(paused)v.pause();else v.play().catch(()=>{})} $('#pause').textContent=paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-label',paused?'Resume motion':'Pause motion')}
pause();$('#pause').onclick=()=>{paused=!paused;pause()}
let cv=$('canvas'),ctx=cv.getContext('2d'),dots=Array.from({length:95},()=>[Math.random(),Math.random(),Math.random()*2+.3,Math.random()*6])
function resize(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight}resize();addEventListener('resize',resize);$('#home').onpointermove=e=>mouse=e.clientX/innerWidth-.5
let last=0
function draw(t){requestAnimationFrame(draw);let dt=Math.min(48,t-last);last=t;if(paused||dial.open||document.hidden||scrollY>cv.height)return
clock+=dt;if(clock>12500){if(!$('#home button:focus-visible'))go(slide+1);else clock=12500}
drift+=(mouse-drift)*.04;if(slide!==0)$('.scene').style.transform='scale('+(1.015+.025*clock/12500)+') translateX('+drift*12+'px)'
ctx.clearRect(0,0,cv.width,cv.height)
atmosphere(ctx,slide,clock,drift,1.015+.025*clock/12500);if(slide!==1)return
ctx.shadowColor='#ff4b10';ctx.shadowBlur=8
for(let d of dots){d[1]-=dt*.000035*d[2];if(d[1]<0)d[1]=1;let x=d[0]*cv.width+Math.cos(t*.001+d[3])*12,y=d[1]*cv.height;ctx.fillStyle='rgba(255,108,43,'+(0.38+.33*Math.sin(d[3]+t*.002))+')';ctx.beginPath();ctx.ellipse(x,y,d[2]*1.6,d[2]*.56,-.7,0,Math.PI*2);ctx.fill()}}
requestAnimationFrame(draw)
let startX,startY
$('#home').addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true})
$('#home').addEventListener('touchend',e=>{let d=startX-e.changedTouches[0].clientX;if(Math.abs(d)>60&&Math.abs(d)>1.6*Math.abs(startY-e.changedTouches[0].clientY))go(slide+Math.sign(d))},{passive:true})
let category='All',all=false
function render(){let g=$('#grid');g.replaceChildren();let list=projects.filter(p=>category==='All'||category===p[1]);$('#more').hidden=list.length<=6;$('#more').textContent=all?'Show less −':'View all projects +'
list.slice(0,all?100:6).forEach(p=>{let [n,c,s,d]=p,b=btn('#grid','',()=>openItem(p));b.className='tile';let img=el('img',{src:s+'.jpg',loading:'lazy',alt:n});if([12,13].includes(s))img.style.objectPosition='50% 32%';let box=el('div');if(s==='mj0')box.className='staticCover';box.append(img);
if(typeof p[4]==='string'&&p[4].endsWith('.mp4')&&matchMedia('(hover:hover)').matches){
let preview;b.onmouseenter=()=>{if(!paused){preview=el('video',{src:p[4],muted:true,playsInline:true,loop:true});box.append(preview);preview.play().catch(()=>{})}}
b.onmouseleave=()=>{if(preview){preview.pause();preview.remove();preview=null}}
}
b.append(box,el('strong',{textContent:n}),el('small',{textContent:c+' / '+d}))})}
;['All','Film','Interactive','Photography','Design','Art'].forEach((n,i)=>btn('#filters',n,()=>{category=n;all=false;select('#filters',i);render()}))
select('#filters',0);render();$('#more').onclick=()=>{all=!all;render();if(!all)$('#work').scrollIntoView()}
let turn=null
function openItem([name,cat,src,desc,data],k=0){
media.className='';media.replaceChildren();cap.replaceChildren(el('strong',{textContent:name}));turn=null
if(src==='mj0'){
cap.append(el('a',{href:'https://azmainalvi.itch.io/michael-jackson-the-king-of-pop',textContent:'Launch on itch.io ↗',target:'_blank',rel:'noopener'}))
cap.append(el('small',{textContent:'Seven screens · Adobe Animate · ActionScript 3.0',className:'tools'}))
}
if(Array.isArray(data)){let img=el('img',{src:data[k]+(data[k]==='dusk'?'.svg':'.jpg'),alt:name+' '+(k+1),onclick:()=>media.classList.toggle('zoom')});img.title='Click to zoom';media.append(img);btn('#caption','Zoom',img.onclick)
if(data.length>1){turn=dir=>openItem([name,cat,src,desc,data],(k+dir+data.length)%data.length);btn('#caption','←',()=>turn(-1));cap.append((k+1)+' / '+data.length);btn('#caption','→',()=>turn(1))}}
else if(data.endsWith('.mp4')){let v=el('video',{controls:true,autoplay:true,playsInline:true,src:data,poster:src+(src==='dusk'?'.svg':'.jpg')});media.append(v);v.play().catch(()=>{})}
else{let f=el('iframe',{src:'https://www.youtube-nocookie.com/embed/'+data+'?autoplay=1',title:name,allow:'autoplay; fullscreen; picture-in-picture',allowFullscreen:true});media.append(f);cap.append(el('a',{href:'https://youtu.be/'+data,textContent:'Watch on YouTube ↗',target:'_blank',rel:'noopener'}))}
if(!dial.open)dial.showModal();document.body.style.overflow='hidden'}
$('#close').onclick=()=>dial.close();dial.onclose=()=>{media.replaceChildren();document.body.style.overflow='';turn=null};dial.onclick=e=>{if(e.target===dial)dial.close()}
addEventListener('keydown',e=>{let dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!dir||e.target.tagName==='INPUT')return;if(dial.open)turn?.(dir);else if(scrollY<innerHeight*.6)go(slide+dir)})
let range=$('input');range.oninput=()=>$('.compare').style.setProperty('--x',range.value+'%')
;[['Buddhist temple',33,34],['Campus architecture',30,32],['Under the overpass',29,31]].forEach(([n,a,b],i)=>btn('#pairs','0'+(i+1)+'   /   '+n,()=>{$('#photo').src=a+'.jpg';$('#sketch').src=b+'.jpg';range.value=50;range.oninput();select('#pairs',i)}))
$('#pairs button').click()
let ids=[26,35,36,38,27]
;['I sketched two lives for an avocado. The rock star won.','I built a miniature stage with speakers, a guitar and a red floor.','I arranged the props and adjusted the light around the figure.','A small light turned the tabletop into a concert venue.','The final shot brings the crowd, stage lights and tiny guitarist together.'].forEach((n,i)=>btn('#steps','0'+(i+1),()=>{$('#desc').textContent=n;$('#processImage img').src=ids[i]+'.jpg';select('#steps',i);$('#processImage').onclick=()=>openItem(['Avocado Rockstar','','','',ids],i)}))
$('#steps button').click()
