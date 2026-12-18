// Orthographic projection of two tilted, independently rotating orbital bands.
// Only the decorative layer is a canvas. The portrait is a separate, static WebP.
export function createOrbits(canvas) {
  const c=canvas.getContext('2d');
  if (!c) return () => {};
  const tau=2*Math.PI, {sin,cos}=Math;
  const dots=Array.from({length:96},(_,i)=>[i*283%1000,i*571%820,0.45+(i%7)*0.15]);
  function sphere(x,y,r) {
    const g=c.createRadialGradient(x-r*.2,y-r*.4,0,x,y,r);
    [[0,'#fbebff'],[.36,'#ba86eb'],[.49,'#291749'],[.68,'#10091c'],[.79,'#653894'],[.89,'#e9cfff'],[1,'#8c37fd']].forEach(([pos,col])=>g.addColorStop(pos,col));
    c.beginPath(); c.arc(x,y,r,0,tau); c.fillStyle=g; c.fill();
    c.strokeStyle='#ffe1ff'; c.lineWidth=1.1; c.stroke();
  }
  function band(k,t) {
    const a=k ? .44+.1*cos(t) : -.5+.1*sin(t);
    const b=k ? .39+.085*sin(t) : .4+.08*cos(t);
    const radius=k ? 424 : 454, width=k ? 26 : 34;
    const rot=k ? 1-t : t-.4;
    c.save(); c.translate(500,k?461:369); c.rotate(a);
    // Trace a translucent ribbon, then add illuminated rails and moving reflections.
    function path(offset, start=0, end=tau) {
      c.beginPath(); c.ellipse(0,offset,radius,radius*b,0,start,end);
    }
    function stroke(offset,colour,w,start=0,end=tau) {
      path(offset,start,end); c.strokeStyle=colour; c.lineWidth=w; c.stroke();
    }
    c.globalCompositeOperation='lighter';
    stroke(0,'rgba(93,14,210,.075)',width+68);
    stroke(0,'rgba(140,25,255,.11)',width+28);
    for(let j=0;j<10;j++) {
      const y=width*(j/9-.5);
      stroke(y,k?'rgba(138,35,255,.095)':'rgba(202,46,255,.1)',4);
    }
    for(const y of [-width/2,width/2]) {
      stroke(y,'rgba(144,39,255,.18)',13);
      stroke(y,'rgba(217,61,255,.44)',5);
      stroke(y,'#bb79ff',1.7);
      for(let j=0;j<4;j++) {
        const n=rot+j*tau/4;
        stroke(y,'#954be9',2.8,n-.26,n+.04);
        stroke(y,'#fff4ff',1.9,n-.08,n+.043);
      }
    }
    c.beginPath();
    for(let j=0;j<120;j++) {
      if(j%20>10)continue;
      const n=j*tau/120+rot,x=cos(n)*radius,y=sin(n)*radius*b;
      c.moveTo(x,y-5);c.lineTo(x,y+(j%5?3:7));
    }
    c.strokeStyle='rgba(226,141,255,.61)';c.lineWidth=1.25;c.stroke();
    for(const n of [rot,rot+Math.PI]) {
      const x=radius*cos(n),y=radius*b*sin(n);
      const g=c.createRadialGradient(x,y,0,x,y,63);
      g.addColorStop(0,'#f694ff');g.addColorStop(.4,'#8b1cff65');g.addColorStop(1,'#a020fa00');
      c.fillStyle=g; c.fillRect(x-63,y-63,126,126);
      c.globalCompositeOperation='source-over'; sphere(x,y,(k?13:18)*(1+.25*sin(n)));
      c.globalCompositeOperation='lighter';
    }
    c.restore();
  }
  return function draw(t) {
    const w=Math.max(1,Math.round(canvas.clientWidth*Math.min(window.devicePixelRatio||1,1.65)));
    if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w*.82);}
    c.setTransform(w/1000,0,0,w/1000,0,0); c.clearRect(0,0,1000,820);
    for(const [x,y,r] of dots){
      c.fillStyle='rgba(217,161,255,'+(.4+.28*cos(y+t*3))+')';
      c.beginPath();c.arc(x+9*sin(y+t),y+21*cos(t+x),r,0,tau);c.fill();
    }
    c.fillStyle='rgba(169,117,238,.3)'; c.font='13px monospace';
    for(let i=0;i<4;i++) for(let j=0;j<12;j++){
      c.fillText('0x'+((j*53+i*27+Math.floor(t*6))%256).toString(16).padStart(2,'0'),[72,145,837,916][i],(j*55+36+i*15+t*660/tau)%660+40);
    }
    band(1,t);band(0,t);
  };
}
