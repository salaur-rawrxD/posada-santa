/* Toast + confetti shared by host and player. */
function toast(msg){ const d=document.createElement("div"); d.className="toast"; d.textContent=msg; document.body.appendChild(d); setTimeout(()=>d.remove(),2500); }
const Confetti = (() => { let cv, cx, parts = [], raf = null;
  function tick(){ cx.clearRect(0,0,cv.width,cv.height);
    parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore();});
    parts=parts.filter(p=>p.y<cv.height+30); raf = parts.length ? requestAnimationFrame(tick) : (cx.clearRect(0,0,cv.width,cv.height), null); }
  return n => { cv = cv || document.getElementById("confetti"); if (!cv) return; cx = cx || cv.getContext("2d"); cv.width=innerWidth; cv.height=innerHeight;
    const cols=["#e83e8c","#f2913d","#2fb8a8","#f6c945","#8a4fd8","#fbf3e4"];
    for(let i=0;i<(n||160);i++) parts.push({x:innerWidth/2+(Math.random()-.5)*innerWidth*.7,y:-20-Math.random()*innerHeight*.3,vx:(Math.random()-.5)*6,vy:Math.random()*3+2,r:Math.random()*3,vr:(Math.random()-.5)*.3,w:6+Math.random()*6,h:8+Math.random()*8,c:cols[i%cols.length]});
    if(!raf) tick(); };
})();
