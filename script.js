
// Simple fireworks effect on a canvas
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let W = canvas.width = innerWidth;
let H = canvas.height = innerHeight;

window.addEventListener('resize', ()=>{W=canvas.width=innerWidth;H=canvas.height=innerHeight});

function rand(min,max){return Math.random()*(max-min)+min}

class Particle{
  constructor(x,y,color){
    this.x=x;this.y=y;
    this.vx=rand(-4,4);this.vy=rand(-6,6);
    this.life=rand(40,120);
    this.maxLife=this.life;
    this.color=color;
    this.size=rand(1,3);
  }
  update(){
    this.vy+=0.06; // gravity
    this.x+=this.vx;this.y+=this.vy;
    this.life--;
  }
  draw(){
    ctx.beginPath();
    ctx.globalAlpha = Math.max(this.life/this.maxLife,0);
    ctx.fillStyle = this.color;
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fill();
  }
}

let particles=[];

function explode(x,y){
  const colors=['#ffd86b','#ff6b6b','#ffd3e0','#9be7ff','#c6ffb3'];
  const count=rand(30,90)|0;
  for(let i=0;i<count;i++){
    particles.push(new Particle(x,y,colors[i%colors.length]));
  }
}

function loop(){
  ctx.clearRect(0,0,W,H);
  if(Math.random()<0.03){
    explode(rand(100,W-100), rand(100, H-200));
  }
  particles.forEach((p,i)=>{
    p.update();
    p.draw();
    if(p.life<=0) particles.splice(i,1);
  });
  requestAnimationFrame(loop);
}
loop();

// Share button: create a sharable data URL of the HTML (very simple)
document.getElementById('shareBtn').addEventListener('click', async ()=>{
  try{
    const html = `<!doctype html>\n<html>\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Happy Diwali</title></head><body>${document.querySelector('.card').outerHTML}<canvas id="fireworks" style="position:fixed;inset:0;pointer-events:none"></canvas><script>${loop.toString()}();<\/script></body></html>`;
    const blob = new Blob([html], {type:'text/html'});
    const url = URL.createObjectURL(blob);
    await navigator.clipboard.writeText(url);
    alert('Short share link copied to clipboard. Send this URL to friends (works in modern browsers).');
  }catch(e){
    alert('Could not copy share link. You can share the whole ZIP or upload the folder to any static host (GitHub Pages / Netlify).');
  }
});
