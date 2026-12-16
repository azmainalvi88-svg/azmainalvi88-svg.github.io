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
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,clock=0
const dial=$('dialog'),media=$('#media'),cap=$('#caption')
const cv=$('canvas'),ctx=cv.getContext('2d')
function paint(){
 ctx.clearRect(0,0,cv.width,cv.height)
 atmosphere(ctx,clock)
}
function resize(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;paint()}
resize();addEventListener('resize',resize)
let last=0
function draw(t){
 const dt=last?Math.min(70,t-last):0
 last=t
 if(!paused&&!dial.open&&!document.hidden&&scrollY<cv.height){clock+=dt;paint()}
 requestAnimationFrame(draw)
}
requestAnimationFrame(draw)
function pause(){
 $('#home').classList.toggle('still',paused)
 $('#pause').textContent=paused?'▶':'Ⅱ'
 $('#pause').setAttribute('aria-label',paused?'Resume motion':'Pause motion')
}
pause();$('#pause').onclick=()=>{paused=!paused;pause()}

const revealObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting){
  item.target.classList.add('visible')
  revealObserver.unobserve(item.target)
 }
},{rootMargin:'0px 0px -4% 0px',threshold:0}):null
function reveal(node,delay=0){
 if(!revealObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 node.style.setProperty('--delay',delay+'ms')
 node.classList.add('enter')
 revealObserver.observe(node)
}
document.querySelectorAll('section:not(#home) > .eyebrow, section h2, #filters, .split > *, footer > *').forEach(node=>reveal(node,node.matches('h2, .split > :nth-child(2)')?90:0))
let category='All',all=false
function render(){let g=$('#grid');for(const tile of g.children)revealObserver?.unobserve(tile);g.replaceChildren();let list=projects.filter(p=>category==='All'||category===p[1]);$('#more').hidden=list.length<=6;$('#more').textContent=all?'Show less −':'View all projects +'
list.slice(0,all?100:6).forEach((p,i)=>{let [n,c,s,d]=p,b=btn('#grid','',()=>openItem(p));b.className='tile';reveal(b,i%2*85);let img=el('img',{src:s+'.jpg',loading:'lazy',alt:n});if([12,13].includes(s))img.style.objectPosition='50% 32%';let box=el('div');if(s==='mj0')box.className='staticCover';box.append(img);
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
if(Array.isArray(data)){let img=el('img',{src:data[k]+(data[k]==='dusk'?'.svg':'.jpg'),alt:name+' '+(k+1),onclick:()=>media.classList.toggle('zoom')});img.title='Click to zoom';if(data[k]===19){let frame=el('div',{className:'artFrame'});frame.append(img);media.append(frame)}else media.append(img);btn('#caption','Zoom',img.onclick)
if(data.length>1){turn=dir=>openItem([name,cat,src,desc,data],(k+dir+data.length)%data.length);btn('#caption','←',()=>turn(-1));cap.append((k+1)+' / '+data.length);btn('#caption','→',()=>turn(1))}}
else if(data.endsWith('.mp4')){let v=el('video',{controls:true,autoplay:true,playsInline:true,src:data,poster:src+(src==='dusk'?'.svg':'.jpg')});media.append(v);v.play().catch(()=>{})}
else{let f=el('iframe',{src:'https://www.youtube-nocookie.com/embed/'+data+'?autoplay=1',title:name,allow:'autoplay; fullscreen; picture-in-picture',allowFullscreen:true});media.append(f);cap.append(el('a',{href:'https://youtu.be/'+data,textContent:'Watch on YouTube ↗',target:'_blank',rel:'noopener'}))}
if(!dial.open)dial.showModal();document.body.style.overflow='hidden'}
$('#close').onclick=()=>dial.close();dial.onclose=()=>{media.replaceChildren();document.body.style.overflow='';turn=null};dial.onclick=e=>{if(e.target===dial)dial.close()}
addEventListener('keydown',e=>{let dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!dir||e.target.tagName==='INPUT')return;if(dial.open)turn?.(dir)})
let range=$('input');range.oninput=()=>$('.compare').style.setProperty('--x',range.value+'%')
;[['Buddhist temple',33,34],['Campus architecture',30,32],['Under the overpass',29,31]].forEach(([n,a,b],i)=>btn('#pairs','0'+(i+1)+'   /   '+n,()=>{$('#photo').src=a+'.jpg';$('#sketch').src=b+'.jpg';range.value=50;range.oninput();select('#pairs',i)}))
$('#pairs button').click()
let ids=[26,35,36,38,27]
;['I sketched two lives for an avocado. The rock star won.','I built a miniature stage with speakers, a guitar and a red floor.','I arranged the props and adjusted the light around the figure.','A small light turned the tabletop into a concert venue.','The final shot brings the crowd, stage lights and tiny guitarist together.'].forEach((n,i)=>btn('#steps','0'+(i+1),()=>{$('#desc').textContent=n;$('#processImage img').src=ids[i]+'.jpg';select('#steps',i);$('#processImage').onclick=()=>openItem(['Avocado Rockstar','','','',ids],i)}))
$('#steps button').click()
