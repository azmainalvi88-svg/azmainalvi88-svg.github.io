function atmosphere(c,t){
const w=c.canvas.width,h=c.canvas.height,s=t/1000
c.save()

const k=Math.max(w/1600,h/900),left=w*.72-1150*k,top=h*.395-355*k
c.translate(left,top);c.scale(k,k)
c.fillStyle='#140f1f';c.strokeStyle='#160f20'
for(let i=0;i<11;i++){
let x=1710-((s*77+i*30+200)%1820),y=315+Math.sin(i*11)*46+Math.cos(s+i)*10-Math.sin(s*.4)*19
let a=Math.cos(s*6+i)*9
c.save();c.translate(x,y);c.scale(.7+i%3*.24,.7+i%3*.24);c.beginPath();c.moveTo(-15,a-4);c.quadraticCurveTo(-5,a,0,0);c.quadraticCurveTo(6,a-1,15,a-4);c.quadraticCurveTo(7,a+3,0,4);c.fill();c.restore()
}
c.fillRect(0,634,1650,12)
c.fillStyle='#fa702d';c.fillRect(0,633,1660,2)
for(let i=0;i<6;i++){
let x=1850-Math.sin(s*.4)*1915+i*194
c.fillStyle='#180f1d';c.beginPath();c.moveTo(x,632);c.lineTo(x+(i?0:19),577);c.lineTo(x+190,577);c.lineTo(x+190,632);c.fill()
c.fillStyle='#a53b2e';c.fillRect(x+15,579,174,3)
for(let j=0;j<8;j++){c.fillStyle=(j+i)%3?'#ffad59':'#b74e3a';c.fillRect(x+20+j*21,590,15,19)}
c.fillStyle='#632136';c.fillRect(x+6,616,183,3)
if(!i){c.fillStyle='#ffefa1';c.shadowBlur=18;c.shadowColor='#ffaa43';c.fillRect(x+5,614,9,5);c.shadowBlur=0}
}
c.fillStyle='#100c15';for(let i=0;i<11;i++){let x=i*191+(s*510)%191-191;c.fillRect(x,470,9,204);c.fillRect(x-24,480,51,6)}
c.fillRect(0,650,1600,30)
c.restore()
}
