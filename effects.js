function atmosphere(c,slide,t,drift,zoom){
const w=c.canvas.width,h=c.canvas.height,s=t/1000
c.save()
if(slide===0){
const k=Math.max(w/1600,h/900),left=w*.72-1150*k,top=h*.395-355*k
c.translate(left,top);c.scale(k,k)
c.fillStyle='#140f1f';c.strokeStyle='#160f20'
for(let i=0;i<11;i++){
let x=1520-s*77-i*30,y=315+Math.sin(i*11)*46+Math.cos(s+i)*10-s*3
let a=Math.cos(s*6+i)*9
c.save();c.translate(x,y);c.scale(.7+i%3*.24,.7+i%3*.24);c.beginPath();c.moveTo(-15,a-4);c.quadraticCurveTo(-5,a,0,0);c.quadraticCurveTo(6,a-1,15,a-4);c.quadraticCurveTo(7,a+3,0,4);c.fill();c.restore()
}
c.fillRect(0,634,1650,12)
c.fillStyle='#fa702d';c.fillRect(0,633,1660,2)
for(let i=0;i<6;i++){
let x=1850-s*315+i*194
c.fillStyle='#180f1d';c.beginPath();c.moveTo(x,632);c.lineTo(x+(i?0:19),577);c.lineTo(x+190,577);c.lineTo(x+190,632);c.fill()
c.fillStyle='#a53b2e';c.fillRect(x+15,579,174,3)
for(let j=0;j<8;j++){c.fillStyle=(j+i)%3?'#ffad59':'#b74e3a';c.fillRect(x+20+j*21,590,15,19)}
c.fillStyle='#632136';c.fillRect(x+6,616,183,3)
if(!i){c.fillStyle='#ffefa1';c.shadowBlur=18;c.shadowColor='#ffaa43';c.fillRect(x+5,614,9,5);c.shadowBlur=0}
}
c.fillStyle='#100c15';for(let i=0;i<12;i++){let x=(i*191+s*510)%2000-230;c.fillRect(x,470,9,204);c.fillRect(x-24,480,51,6)}
c.fillRect(0,650,1600,30)
}else if(slide===3){
let bw=w<=800?w:w*.72,iw=Math.max(bw,h/1.5)*zoom,cx=w-bw/2+drift*12,y=h*.32-iw*.069
c.lineCap='round'
for(let i=0;i<410;i++){
let a=(i*.618033+s*(.64+i%5*.1))%1,x=((i*.754877-a*.09+1)%1)*w,py=a*h,dx=(x-cx)/iw
let hit=y+iw*dx*dx*.58
if(py>hit&&Math.abs(dx)<.26&&(i%6||py<h*.59))continue
c.strokeStyle='rgba(230,238,255,'+(.06+i%5*.036)+')';c.lineWidth=i%3*.42+.45;c.beginPath();c.moveTo(x,py);c.lineTo(x-2,py+8+i%9);c.stroke()
}
for(let i=0;i<50;i++){let u=(s*2.4+i*.716)%1,dx=Math.sin(i*33)*.236;c.fillStyle='rgba(255,238,226,'+(.7-u*.7)+')';c.beginPath();c.arc(cx+dx*iw+u*8,y+iw*dx*dx*.58-28*u*(1-u),1.6-u,0,Math.PI*2);c.fill()}
}else if(slide===1){
c.globalCompositeOperation='screen'
for(let i=0;i<4;i++){let p=(s*.45+i*.244)%1;c.strokeStyle='rgba(255,121,43,'+Math.sin(p*Math.PI)*.7+')';c.lineWidth=1.4;c.beginPath();c.moveTo(p*w*1.5-240,h*(.74+i*.06)-p*h*.6);c.lineTo(p*w*1.5-60,h*(.74+i*.06)-p*h*.6-65);c.stroke()}
}else if(slide===2){
let x=w*.65,y=h*.47,a=Math.min(h,w)*(.135+.02*Math.cos(s*1.8));c.strokeStyle='#fff9';c.lineWidth=2
for(let i=0;i<4;i++){c.beginPath();c.moveTo(x+a-22,y-a);c.lineTo(x+a,y-a);c.lineTo(x+a,y-a+22);c.stroke();c.translate(x,y);c.rotate(Math.PI/2);c.translate(-x,-y)}
c.fillStyle='#ff552b';c.globalAlpha=.7+.3*Math.cos(s*4);c.beginPath();c.arc(x-a+6,y-a-18,4,0,Math.PI*2);c.fill()
}
c.restore()
}
