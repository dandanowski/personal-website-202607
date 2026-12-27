/* The sea behind the stones: swell, and the odd wave breaking. Every page has one.
   The homepage drives it from causeway.js, along with the rest of its weather. On every
   other page, where the Causeway closes the page, the second half of this file does. */
(function(){
  var SH=580,LINE=232,CELL=3; // canvas height, and how far down it the horizon is: the rest is room for spray
  function rnd(a,b){return a+Math.random()*(b-a)}
  function snap(v,u){u=u||CELL;return Math.round(v/u)*u}
  function sq(c,x,y,w,h){c.fillRect(snap(x),snap(y),w||CELL,h||w||CELL)}
  function hue(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
  function dark(){return document.documentElement.dataset.sky==="storm"}

  /* air.open(x,y): how much spray may show there, 0 to 1. air.wind(): px a second.
     air.sun: whether there is a sun in the sky to light a path on the water. */
  function Sea(canvas,air){
  var q=canvas.getContext("2d"),W=0,t=0,sky="clear",amount="fuller",bricks=false,colours=null,spray=[],nextWave=1.5;
  function size(w,scene,much,blocky){
    var d=Math.min(devicePixelRatio||1,2);W=w;sky=scene;amount=much;bricks=blocky;
    canvas.width=W*d;canvas.height=SH*d;q.setTransform(d,0,0,d,0,0);colours=[hue("--color-sea-far"),hue("--color-sea-near")];
  }
  function calm(){spray=[];nextWave=t+1.5}
  function breaker(){ // a swell meets the rock
    var k={clear:.5,evening:.55,rain:.75,snow:.55,storm:1.15,dull:.6,night:.5}[sky]*(amount==="fuller"?1.25:1),x=rnd(.04,.96)*W,n=Math.round(170*k),i;
    for(i=0;i<n;i++){var u=rnd(-1,1);spray.push({x:x+u*46*k,y:LINE+rnd(46,64),vx:u*74+rnd(-16,16),vy:-rnd(110,300)*Math.sqrt(k)*(1.1-Math.abs(u)*.7),r:.6+1.9*Math.pow(Math.random(),2),life:1,d:rnd(.5,.85)})}
    for(i=0;i<7;i++)spray.push({x:x+rnd(-62,62)*k,y:LINE+rnd(24,50),vx:rnd(-12,12),vy:-rnd(26,64)*k,r:rnd(22,44)*k,life:1,d:.45,mist:true});
    nextWave=t+{clear:rnd(7,12),evening:rnd(8,13),rain:rnd(4,8),snow:rnd(8,13),storm:rnd(1.8,3.8),dull:rnd(6,10),night:rnd(8,13)}[sky]/(amount==="fuller"?1.6:1);
  }
  function step(dt){
    t+=dt;if(t>nextWave)breaker();
    var w=air.wind()*.3;
    spray=spray.filter(function(p){p.vy+=(p.mist?14:380)*dt;p.vx+=(w-p.vx)*(p.mist?.6:.35)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return(p.life-=dt*p.d)>0&&p.y<LINE+80});
  }
  function draw(){
    q.clearRect(0,0,W,SH);if(!colours)return;if(bricks)return drawBlocks();
    var y=LINE,f=q.createLinearGradient(0,y,0,SH),i,j,rough={clear:.5,evening:.35,rain:.8,snow:.5,storm:1.5,dull:.6,night:.4}[sky];
    f.addColorStop(0,colours[0]);f.addColorStop(.4,colours[1]);f.addColorStop(1,colours[1]);q.fillStyle=f;q.fillRect(0,y,W,SH-y);
    q.lineCap="round";
    for(i=0;i<9;i++){ // swell: closer together, finer and slower towards the horizon
      var ly=y+3+Math.pow(i,1.55)*3.4,gap=70+i*34,len=16+i*9,n=Math.ceil(W/gap)+2,drift=(t*(3+i*2.2)*(1+rough))%gap;
      q.lineWidth=.8+i*.16;q.strokeStyle="rgba(255,255,255,"+(dark()?.16:.3)+")";q.beginPath();
      for(j=-1;j<n;j++){var o=Math.sin(j*12.9+i*78.2)*.5+.5,x=j*gap+o*gap*.8-drift,b=Math.sin(t*.9+j+i)*rough;q.moveTo(x,ly+b);q.quadraticCurveTo(x+len*o*.5,ly+b-1.4*rough,x+len*(.4+o),ly+b)}
      q.stroke();
    }
    if(air.sun&&sky==="evening"&&W>=760){ // the sun's road on the water
      var sx=W*.8;for(i=0;i<16;i++){var gy=y+2+i*3.6,wd=(7+i*4.2)*(.7+.3*Math.sin(t*1.3+i*2.1));q.fillStyle="rgba(255,243,210,"+(.75-i*.035)+")";q.fillRect(sx-wd+Math.sin(t*.8+i)*3,gy,wd*2,1.6)}
    }
    if(amount==="still")return;
    var rgb=dark()?"190,208,230":"255,255,255";
    spray.forEach(function(p){
      var a=air.open(p.x,p.y)*Math.min(1,p.life*1.6);if(a<.02)return;var py=p.y;
      if(p.mist){var m=q.createRadialGradient(p.x,py,0,p.x,py,p.r);m.addColorStop(0,"rgba("+rgb+","+(a*.16).toFixed(3)+")");m.addColorStop(1,"rgba("+rgb+",0)");q.fillStyle=m;q.fillRect(p.x-p.r,py-p.r,p.r*2,p.r*2);return}
      q.fillStyle="rgba("+rgb+","+(a*.9).toFixed(2)+")";q.beginPath();q.arc(p.x,py,p.r,0,6.2832);q.fill();
    });
  }
  // The same sea in brick mode, as squares on a 3px grid.
  function drawBlocks(){
    var y=snap(LINE),i,j,n,rough={clear:.5,evening:.35,rain:.8,snow:.5,storm:1.5,dull:.6,night:.4}[sky];
    for(i=0;i<7;i++){q.fillStyle=colours[0];q.globalAlpha=1;q.fillRect(0,y+i*18,W,i===6?SH:18);q.fillStyle=colours[1];q.globalAlpha=i/6;q.fillRect(0,y+i*18,W,i===6?SH:18)}q.globalAlpha=1;
    q.fillStyle="rgba(255,255,255,"+(dark()?.16:.32)+")";
    for(i=0;i<8;i++){var ly=y+3+snap(Math.pow(i,1.5)*3.6),gap=78+i*36,shift=(t*(3+i*2.2)*(1+rough))%gap;n=Math.ceil(W/gap)+2;
      for(j=-1;j<n;j++){var o=Math.sin(j*12.9+i*78.2)*.5+.5,x=snap(j*gap+o*gap*.8-shift),len=snap(15+i*6+o*18),up=Math.sin(t*.9+j+i)*rough>.35?3:0;q.fillRect(x,ly,len,3);if(up)q.fillRect(x+snap(len*.3),ly-3,snap(len*.4),3)}}
    if(air.sun&&sky==="evening"&&W>=760){var sx=snap(W*.8);for(i=0;i<9;i++){var wd=snap((8+i*7)*(.75+.25*Math.sin(t*1.3+i*2.1)),6);q.fillStyle="rgba(255,243,210,"+(.75-i*.06)+")";q.fillRect(sx-wd,y+3+i*6,wd*2,3)}}
    if(amount==="still")return;
    var rgb=dark()?"190,208,230":"255,255,255";
    spray.forEach(function(p){if(p.mist)return;var a=air.open(p.x,p.y)*Math.min(1,p.life*1.6);if(a<.05)return;q.fillStyle="rgba("+rgb+","+(a*.9).toFixed(2)+")";sq(q,p.x,p.y,p.r>1.5?6:3)});
  }
  return{size:size,step:step,draw:draw,calm:calm};
  }
  Sea.HEIGHT=SH;Sea.LINE=LINE;window.Sea=Sea;

  /* ---- the foot of every page but the home page ---- */
  var shore=document.querySelector(".shore.end");if(!shore)return;
  var hold=document.getElementById("hold"),still=matchMedia("(prefers-reduced-motion: reduce)"),paused=false,seen=false,raf=0,last=0,scene="clear";
  var sea=Sea(shore.querySelector(".sea"),{
    open:function(x,y){return Math.max(0,Math.min(1,(y-LINE+70)/50))}, // spray is gone before it reaches the words above
    wind:function(){return{storm:-300,rain:-55,evening:-16}[scene]||-10}
  });
  function moving(){return !paused&&!still.matches}
  function frame(now){raf=0;sea.step(Math.min(.05,(now-last)/1000||0));last=now;sea.draw();run()}
  function run(){if(!raf&&seen&&moving())raf=requestAnimationFrame(frame)}
  function reset(){sea.size(document.documentElement.clientWidth,scene,document.documentElement.dataset.weather||"fuller",!shore.querySelector(".rock"));sea.calm();hold.hidden=still.matches;sea.draw();run()}
  hold.addEventListener("click",function(){paused=!paused;hold.textContent=paused?"Play the waves":"Pause the waves";run()});
  document.addEventListener("sky",function(e){scene=e.detail;reset()});
  still.addEventListener("change",reset);
  new IntersectionObserver(function(e){seen=e[0].isIntersecting;run()}).observe(shore);
  var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(reset,120)});
  reset();
})();
