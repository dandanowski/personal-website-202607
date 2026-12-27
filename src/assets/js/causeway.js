/* The homepage's weather: what falls, what settles, the sea, and the switch to bricks.
   sky.js decides which sky it is; this only draws it. How much is set by
   data-weather on <html>: "still", "subtle" or "fuller". */

(function(){var egg=document.getElementById("egg"),root=document.documentElement;egg.title="Rebuild it in bricks";
  egg.addEventListener("click",function(){var on=!("bricks" in root.dataset);if(on)root.dataset.bricks="";else delete root.dataset.bricks;
    egg.setAttribute("aria-pressed",on);egg.title=on?"Back to stone":"Rebuild it in bricks";document.dispatchEvent(new CustomEvent("sky",{detail:root.dataset.scene}))});
  if(/[?&]bricks/.test(location.search))root.dataset.bricks="",egg.setAttribute("aria-pressed",true);
})();

(function(){
  var LIGHT={snow:"Diffuse, bright",clear:"Soft, low from the left",rain:"Diffuse, no direction",evening:"Long, low from the right",storm:"Faint, wide"};
  function hex(c){var g=document.createElement("canvas").getContext("2d");g.fillStyle=c;g.fillRect(0,0,1,1);return"#"+[].slice.call(g.getImageData(0,0,1,1).data,0,3).map(function(n){return(n<16?"0":"")+n.toString(16)}).join("")}
  function lum(h){var n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255].reduce(function(s,c,i){c/=255;c=c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);return s+c*[.2126,.7152,.0722][i]},0)}
  function ratio(a,b){a=lum(a);b=lum(b);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
  document.addEventListener("sky",function(e){
    var c=getComputedStyle(document.documentElement),v=function(n){return c.getPropertyValue(n).trim()},put=function(id,hex){var el=document.getElementById(id);el.innerHTML='<span class="chip" style="--c:'+hex+'"></span>'+hex.toUpperCase()};
    document.getElementById("rh").textContent=document.documentElement.dataset.report;put("t1",v("--sky-low"));put("t2",v("--accent"));document.getElementById("t3").textContent=LIGHT[document.documentElement.dataset.sky];
    // Measured, not claimed: the worst pairing of any text colour with either end of the sky.
    var low=Infinity;["--ink","--soft","--accent"].forEach(function(t){["--sky-high","--sky-low"].forEach(function(b){low=Math.min(low,ratio(v(t),v(b)))})});document.querySelectorAll(".layer").forEach(function(el){var k=getComputedStyle(el);if(document.documentElement.dataset.stone!=="layers")return;["--ink","--soft","--accent"].forEach(function(n){low=Math.min(low,ratio(hex(k.getPropertyValue(n)),hex(k.backgroundColor)))})});low=Math.min(low,ratio(v("--accent"),v("--on-accent").replace(/^#(.)(.)(.)$/,"#$1$1$2$2$3$3")));
    document.getElementById("t4").textContent=(Math.floor(low*10)/10).toFixed(1)+":1, "+(low>=7?"passes AAA":low>=4.5?"passes AA":"fails");
  });
})();

/* The air above the page. One rule: weather gets out of the way of the words.
   Every line of text is a shelter; whatever is falling fades out before it
   gets there, so text always sits on the plain sky its contrast was measured on. */
(function(){
  var c=document.createElement("canvas"),g=c.getContext("2d"),hero=document.querySelector(".hero"),hold=document.getElementById("hold");
  c.className="air";c.setAttribute("aria-hidden","true");document.body.prepend(c);
  var calm=matchMedia("(prefers-reduced-motion: reduce)").matches,paused=false,amount=document.documentElement.dataset.weather||"fuller",sky="clear";
  var W=0,H=0,t=0,last=0,raf=0,seen=true,shelter=[],ledges=[],stones=[],rings=[],shore=document.querySelector(".shore"),bits=[],marks=[],gust=0,nextGust=6;
  var LEAF=["#8c2f12","#b5531a","#6d3a17","#c98a1e"];
  function rnd(a,b){return a+Math.random()*(b-a)}
  function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  function dark(){return document.documentElement.dataset.sky==="storm"}
  function moving(){return !paused&&!calm&&amount!=="still"}
  function falls(){return sky==="rain"||sky==="snow"||sky==="storm"}

  function measure(){
    var end=shore.getBoundingClientRect().bottom+scrollY,d=Math.min(devicePixelRatio||1,2);
    W=document.documentElement.clientWidth;H=Math.round(end);c.style.height=H+"px";c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
    shelter=[];
    document.querySelectorAll(".top a,.hero h1,.lede,.hero .btn.alt,.read h2,.read th,.read td,.hold").forEach(function(el){
      var range=document.createRange();range.selectNodeContents(el);
      [].forEach.call(range.getClientRects(),function(r){if(r.width>2)shelter.push([r.left,r.top+scrollY,r.right,r.bottom+scrollY])});
    });
    stones=[].map.call(shore.querySelectorAll(".t"),function(el){var r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+scrollY+r.height/2,r:r.width*.36,k:r.height*.36}}).filter(function(s){return s.x>-40&&s.x<W+40});
    if("bricks" in document.documentElement.dataset)stones=[].map.call(shore.querySelectorAll(".brick .col>use:first-child"),function(el){return{x:+el.getAttribute("x")+W/2-1200,y:end-590+ +el.getAttribute("y")-5,r:20,k:8}}).filter(function(s){return s.x>-40&&s.x<W+40});
    coastSize(d);
    var old=ledges;
    ledges=[].map.call(document.querySelectorAll(".read,.hero .btn"),function(el,i){
      var r=el.getBoundingClientRect(),n=Math.max(2,Math.round(r.width/4)),inset=el.className==="read"?0:7,L={el:el,x:r.left+inset,w:r.width-inset*2,y:r.top+scrollY,deep:el.className==="read"?0:r.height,h:new Float32Array(n)};
      if(old[i]&&old[i].h.length===n)L.h=old[i].h;return L;
    });
  }

  /* The coast: sea and spray are drawn behind the stone, gulls in the air above.
     All of it obeys the same shelter rule as the rain. */
  var sea=document.querySelector(".sea"),q=sea.getContext("2d"),seaTop=0,skyline=0,SH=580,spray=[],gulls=[],nextWave=1.5;
  function hue(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
  function coastSize(d){
    var b=shore.getBoundingClientRect();seaTop=b.bottom+scrollY-SH;skyline=b.top+scrollY+4;
    sea.width=W*d;sea.height=SH*d;q.setTransform(d,0,0,d,0,0);
    coastSize.c=[hue("--sea1"),hue("--sea2"),hue("--ink")];
    var n={clear:3,evening:2,rain:0,snow:1,storm:0,dull:2,night:0}[sky]*(amount==="fuller"?2:1);if(W<700)n=Math.min(n,1);
    gulls=[];for(var i=0;i<n;i++)gulls.push({x:rnd(.5,1)*W,y:rnd(.12,.42)*skyline,s:rnd(7,13),p:rnd(0,6),f:0,v:rnd(14,26)});
  }
  function breaker(){ // a swell meets the rock
    var k={clear:.5,evening:.55,rain:.75,snow:.55,storm:1.15,dull:.6,night:.5}[sky]*(amount==="fuller"?1.25:1),x=rnd(.04,.96)*W,n=Math.round(170*k),i;
    for(i=0;i<n;i++){var u=rnd(-1,1);spray.push({x:x+u*46*k,y:skyline+rnd(46,64),vx:u*74+rnd(-16,16),vy:-rnd(110,300)*Math.sqrt(k)*(1.1-Math.abs(u)*.7),r:.6+1.9*Math.pow(Math.random(),2),life:1,d:rnd(.5,.85)})}
    for(i=0;i<7;i++)spray.push({x:x+rnd(-62,62)*k,y:skyline+rnd(24,50),vx:rnd(-12,12),vy:-rnd(26,64)*k,r:rnd(22,44)*k,life:1,d:.45,mist:true});
    nextWave=t+{clear:rnd(7,12),evening:rnd(8,13),rain:rnd(4,8),snow:rnd(8,13),storm:rnd(1.8,3.8),dull:rnd(6,10),night:rnd(8,13)}[sky]/(amount==="fuller"?1.6:1);
  }
  function coastStep(dt){
    if(t>nextWave)breaker();
    var w=wind()*.3;
    spray=spray.filter(function(p){p.vy+=(p.mist?14:380)*dt;p.vx+=(w-p.vx)*(p.mist?.6:.35)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return(p.life-=dt*p.d)>0&&p.y<skyline+80});
    gulls.forEach(function(b){b.p+=dt;b.x-=b.v*dt;b.y+=Math.sin(b.p*.5)*4*dt;b.f=Math.sin(b.p*.37+b.s)>.45?Math.sin(b.p*7):Math.max(-.2,b.f-dt);if(b.x<-40){b.x=W+40;b.y=rnd(.12,.42)*skyline}});
  }
  function coastDraw(){
    q.clearRect(0,0,W,SH);if(!coastSize.c)return;if(blocky())return seaBlocks();
    var y=skyline-seaTop,f=q.createLinearGradient(0,y,0,SH),i,j,rough={clear:.5,evening:.35,rain:.8,snow:.5,storm:1.5,dull:.6,night:.4}[sky];
    f.addColorStop(0,coastSize.c[0]);f.addColorStop(.4,coastSize.c[1]);f.addColorStop(1,coastSize.c[1]);q.fillStyle=f;q.fillRect(0,y,W,SH-y);
    q.lineCap="round";
    for(i=0;i<9;i++){ // swell: closer together, finer and slower towards the horizon
      var ly=y+3+Math.pow(i,1.55)*3.4,gap=70+i*34,len=16+i*9,n=Math.ceil(W/gap)+2,drift=(t*(3+i*2.2)*(1+rough))%gap;
      q.lineWidth=.8+i*.16;q.strokeStyle="rgba(255,255,255,"+(dark()?.16:.3)+")";q.beginPath();
      for(j=-1;j<n;j++){var o=Math.sin(j*12.9+i*78.2)*.5+.5,x=j*gap+o*gap*.8-drift,b=Math.sin(t*.9+j+i)*rough;q.moveTo(x,ly+b);q.quadraticCurveTo(x+len*o*.5,ly+b-1.4*rough,x+len*(.4+o),ly+b)}
      q.stroke();
    }
    if(sky==="evening"&&W>=760){ // the sun's road on the water
      var sx=W*.8;for(i=0;i<16;i++){var gy=y+2+i*3.6,wd=(7+i*4.2)*(.7+.3*Math.sin(t*1.3+i*2.1));q.fillStyle="rgba(255,243,210,"+(.75-i*.035)+")";q.fillRect(sx-wd+Math.sin(t*.8+i)*3,gy,wd*2,1.6)}
    }
    if(amount==="still")return;
    var rgb=dark()?"190,208,230":"255,255,255";
    spray.forEach(function(p){
      var a=open(p.x,p.y)*Math.min(1,p.life*1.6);if(a<.02)return;var py=p.y-seaTop;
      if(p.mist){var m=q.createRadialGradient(p.x,py,0,p.x,py,p.r);m.addColorStop(0,"rgba("+rgb+","+(a*.16).toFixed(3)+")");m.addColorStop(1,"rgba("+rgb+",0)");q.fillStyle=m;q.fillRect(p.x-p.r,py-p.r,p.r*2,p.r*2);return}
      q.fillStyle="rgba("+rgb+","+(a*.9).toFixed(2)+")";q.beginPath();q.arc(p.x,py,p.r,0,6.2832);q.fill();
    });
  }
  function drawGulls(){
    if(!coastSize.c)return;g.strokeStyle=coastSize.c[2];g.lineCap="round";
    gulls.forEach(function(b){var a=open(b.x,b.y)*.75;if(a<.03)return;g.globalAlpha=a;g.lineWidth=b.s*.15;var up=b.s*(.34+.3*b.f);g.beginPath();g.moveTo(b.x-b.s,b.y-up*.5);g.quadraticCurveTo(b.x-b.s*.5,b.y-up*1.5,b.x,b.y);g.quadraticCurveTo(b.x+b.s*.5,b.y-up*1.5,b.x+b.s,b.y-up*.5);g.stroke()});g.globalAlpha=1;
  }

  /* Brick mode's weather: the same air, sea and gulls, drawn as squares on a 3px
     grid. Only the drawing differs, so speed, amount and the shelter rule carry over. */
  var CELL=3;
  function blocky(){return "bricks" in document.documentElement.dataset}
  function snap(v,u){u=u||CELL;return Math.round(v/u)*u}
  function sq(c,x,y,w,h){c.fillRect(snap(x),snap(y),w||CELL,h||w||CELL)}
  function steps(ctx,h,x,w,y){ // settled snow, in columns two cells wide
    var u=CELL*2,x0=snap(x),n=Math.floor(w/u),i,a,k;
    for(i=0;i<n;i++){k=Math.floor((i+.5)/n*h.length);a=snap(((h[k-1]||h[k])+h[k]+(h[k+1]||h[k]))/3*Math.min(1,(Math.min(i,n-1-i)+1)/3));if(!a)continue;ctx.fillStyle="#fff";ctx.fillRect(x0+i*u,snap(y)-a,u,a);ctx.fillStyle="#c9d7e4";ctx.fillRect(x0+i*u,snap(y)-CELL/2,u,CELL/2)}
  }
  var PUFF=["....####......","..#######.##..",".#############","##############"];
  function blockCloud(x,y,u){ // each block fades beside the words, like everything else
    x=snap(x);y=snap(y);
    PUFF.forEach(function(row,j){for(var i=0;i<row.length;i++){if(row[i]!=="#")continue;var o=open(x+(i+.5)*u,y+(j+.5)*u);if(o<.05)continue;g.fillStyle="rgba(255,255,255,"+((j===3?.42:.62)*Math.ceil(o*3)/3).toFixed(2)+")";g.fillRect(x+i*u,y+j*u,u,u)}});
  }
  function blockDisc(x,y,r,u,col){x=snap(x);y=snap(y);g.fillStyle=col;var n=Math.ceil(r/u);for(var j=-n;j<n;j++){var w=Math.round(Math.sqrt(Math.max(0,r*r-(j+.5)*(j+.5)*u*u))/u);if(w)g.fillRect(x-w*u,y+j*u,w*2*u,u)}}
  function drawBlocks(){
    var full=amount==="fuller",i,b,o;
    if(sky==="clear"){
      var glow=Math.max(300,W*.24); // morning sun: rings of blocks that thin out beside the words
      for(var gx=0;gx<glow;gx+=24)for(var gy=0;gy<glow;gy+=24){var far=Math.hypot(gx+12,gy+12)/glow;if(far>1)continue;o=Math.ceil(open(gx+12,gy+12)*3)/3*[.7,.48,.28,.14][Math.floor(far*4)];if(o){g.fillStyle="rgba(255,250,224,"+o.toFixed(2)+")";g.fillRect(gx,gy,24,24)}}
      var span=W+900;
      [[.62,.13,1],[.98,.42,.75],[.3,.8,.75]].slice(0,full?3:2).forEach(function(q){blockCloud(((q[0]*span-t*7*q[2])%span+span)%span-300,q[1]*H,snap(24*q[2]*(W<760?.65:1)))});
    }
    if(sky==="evening"){
      var h=hero.querySelector("h1").getBoundingClientRect(),small=W<760,sx=W*(small?.88:.8),sy=small?h.bottom+scrollY-24:H*.27,u=small?6:12,R=small?26:60;
      blockDisc(sx,sy,R*2.3,u,"rgba(255,236,190,.2)");blockDisc(sx,sy,R*1.6,u,"rgba(255,236,190,.35)");blockDisc(sx,sy,R,u,"#fff3d2");
    }
    if(sky==="rain"||sky==="storm"){
      var rgb=sky==="storm"?"186,210,243":"255,255,255",lean=sky==="storm"?-CELL:0;
      bits.forEach(function(b){ // a slanting drop is a short flight of steps
        o=open(b.x,b.y)*(.45+.5*b.z);if(o<.05)return;g.fillStyle="rgba("+rgb+","+o.toFixed(2)+")";
        for(var k=0;k<3;k++)g.fillRect(snap(b.x)-k*lean,snap(b.y)-k*6,3,6)});
      rings.forEach(function(o){var a=.8*(1-o.t),x=o.s.x+(o.x-o.s.x)*.4,w=o.s.r*.9*o.t+3,v=o.s.k*.9*o.t+2;g.fillStyle="rgba("+rgb+","+a.toFixed(2)+")";sq(g,x-w,o.s.y,6,2);sq(g,x+w-3,o.s.y,6,2);sq(g,x-3,o.s.y-v,6,2);sq(g,x-3,o.s.y+v,6,2)});
      g.fillStyle="rgba("+rgb+",.85)";marks.forEach(function(m){sq(g,m.x,m.y)});
    }
    if(sky==="snow"){
      g.fillStyle="#fff";bits.forEach(function(b){o=open(b.x,b.y);if(o<.05)return;g.globalAlpha=o*(.6+.4*b.z);sq(g,b.x,b.y,b.z>.72?6:b.z>.25?3:2)});marks.forEach(function(m){g.globalAlpha=open(m.x,m.y);sq(g,m.x,m.y)});g.globalAlpha=1;
      ledges.forEach(function(L){steps(g,L.h,L.x,L.w,L.y+1)});
    }
    if(!coastSize.c)return;g.fillStyle=coastSize.c[2];
    gulls.forEach(function(b){var a=open(b.x,b.y)*.75;if(a<.05)return;g.globalAlpha=a;var d=b.f>.35?-1:b.f<-.5?1:0,x=snap(b.x),y=snap(b.y);
      g.fillRect(x-1.5,y,3,3);[-1,1].forEach(function(e){g.fillRect(x-1.5+e*3,y-3,3,3);g.fillRect(x-1.5+e*6,y-3+d*3,3,3);g.fillRect(x-1.5+e*9,y+d*3,3,3)})});g.globalAlpha=1;
  }
  function seaBlocks(){
    var y=snap(skyline-seaTop),i,j,n,rough={clear:.5,evening:.35,rain:.8,snow:.5,storm:1.5,dull:.6,night:.4}[sky];
    for(i=0;i<7;i++){q.fillStyle=coastSize.c[0];q.globalAlpha=1;q.fillRect(0,y+i*18,W,i===6?SH:18);q.fillStyle=coastSize.c[1];q.globalAlpha=i/6;q.fillRect(0,y+i*18,W,i===6?SH:18)}q.globalAlpha=1;
    q.fillStyle="rgba(255,255,255,"+(dark()?.16:.32)+")";
    for(i=0;i<8;i++){var ly=y+3+snap(Math.pow(i,1.5)*3.6),gap=78+i*36,shift=(t*(3+i*2.2)*(1+rough))%gap;n=Math.ceil(W/gap)+2;
      for(j=-1;j<n;j++){var o=Math.sin(j*12.9+i*78.2)*.5+.5,x=snap(j*gap+o*gap*.8-shift),len=snap(15+i*6+o*18),up=Math.sin(t*.9+j+i)*rough>.35?3:0;q.fillRect(x,ly,len,3);if(up)q.fillRect(x+snap(len*.3),ly-3,snap(len*.4),3)}}
    if(sky==="evening"&&W>=760){var sx=snap(W*.8);for(i=0;i<9;i++){var wd=snap((8+i*7)*(.75+.25*Math.sin(t*1.3+i*2.1)),6);q.fillStyle="rgba(255,243,210,"+(.75-i*.06)+")";q.fillRect(sx-wd,y+3+i*6,wd*2,3)}}
    if(amount==="still")return;
    var rgb=dark()?"190,208,230":"255,255,255";
    spray.forEach(function(p){if(p.mist)return;var a=open(p.x,p.y)*Math.min(1,p.life*1.6);if(a<.05)return;q.fillStyle="rgba("+rgb+","+(a*.9).toFixed(2)+")";sq(q,p.x,p.y-seaTop,p.r>1.5?6:3)});
  }
  function open(x,y){ // 0 beside a line of text, 1 in clear air
    var near=1e9,i,s;
    for(i=0;i<shelter.length;i++){s=shelter[i];near=Math.min(near,Math.hypot(Math.max(s[0]-x,0,x-s[2]),Math.max(s[1]-y,0,y-s[3])))}
    return clamp((near-5)/(amount==="fuller"?26:48),0,1)*clamp((H-y)/120,0,1);
  }
  function wind(){return (sky==="storm"?-300:sky==="rain"?-55:sky==="evening"?-16:-10)-gust}
  function make(any){
    var b={x:rnd(-.05,1.3)*W,y:any?rnd(-60,H):rnd(-80,-10),z:Math.random(),p:rnd(0,6.3),a:rnd(0,6.3)};
    if(sky==="snow"){b.v=rnd(26,62)*(.6+b.z*.7);b.r=1.1+b.z*2.5}
    else if(sky==="evening"){b.v=rnd(34,60);b.r=rnd(7,12);b.c=LEAF[Math.floor(Math.random()*4)]}
    else b.v=rnd(520,820)*(sky==="storm"?1.25:1);
    return b;
  }
  function want(){
    if(!falls())return 0;
    var k=W*Math.min(H,1000)/1.2e6*(amount==="fuller"?2.6:1);
    return Math.round(k*({rain:120,storm:130,snow:120,evening:9}[sky]));
  }
  function settle(L,x,k){var i=Math.floor((x-L.x)/L.w*L.h.length),top=amount==="fuller"?13:8;for(var d=-3;d<=3;d++)if(L.h[i+d]!==undefined)L.h[i+d]=Math.min(top,L.h[i+d]+k*Math.exp(-d*d/4))}
  function step(dt){
    t+=dt;coastStep(dt);gust*=Math.exp(-dt*.9);
    if(sky==="evening"&&t>nextGust){gust=rnd(90,170);nextGust=t+rnd(9,16)}
    var n=want(),i,j,b,L;
    while(bits.length<n)bits.push(make(true));
    for(i=bits.length-1;i>=0;i--){
      b=bits[i];
      if(b.on){ // a leaf at rest, until it's had long enough or the wind picks up
        if((b.rest-=dt)<0||gust>80){b.on=null;b.y-=3;b.free=.6;b.vy=-30}else continue;
      }
      var y0=b.y,x0=b.x,slow=sky==="snow"||sky==="evening";
      if(b.free>0)b.free-=dt;
      if(slow){b.p+=dt*1.5;b.x+=(wind()*(.5+b.z*.6)+Math.sin(b.p)*(sky==="snow"?16:46))*dt;b.y+=b.v*(sky==="evening"?.55+.7*Math.pow(Math.cos(b.p),2):1)*dt;b.a+=Math.cos(b.p)*1.1*dt}
      else{b.y+=b.v*dt;b.x+=wind()*dt}
      var gone=b.y>H+20||b.x<-60;
      if(!gone&&!(b.free>0))for(j=0;j<ledges.length;j++){
        L=ledges[j];
        if(b.x<L.x||b.x>L.x+L.w||y0>L.y||b.y<L.y)continue;
        if(sky==="evening"){b.on=L;b.y=L.y-2;b.rest=rnd(9,22);b.a=(Math.random()<.5?1.35:-1.35)+rnd(-.2,.2)}
        else{if(sky==="snow")settle(L,b.x,b.r*1.3);else for(var q=0;q<3;q++)marks.push({x:b.x,y:L.y-1,vx:rnd(-55,55),vy:rnd(-110,-40),life:rnd(.16,.32)});gone=true}
        break;
      }
      if(!gone&&!b.on&&!(b.free>0)&&y0<H)for(j=0;j<stones.length;j++){ // flat tops catch some of what falls
        var S=stones[j];if(Math.abs(b.x-S.x)>S.r||y0>S.y||b.y<S.y||Math.random()>.5)continue;
        if(sky==="evening"){b.on=S;b.y=S.y;b.rest=rnd(14,34);b.a=(Math.random()<.5?1.35:-1.35)+rnd(-.3,.3)}
        else{gone=true;if(sky!=="snow"){rings.push({s:S,x:b.x,t:0});for(q=0;q<2;q++)marks.push({x:b.x,y:S.y,vx:rnd(-45,45),vy:rnd(-90,-30),life:rnd(.12,.26)})}}
        break;
      }
      if(gone){if(bits.length>n)bits.splice(i,1);else bits[i]=make(false)}
    }
    rings=rings.filter(function(o){return(o.t+=dt*2.2)<1});
    for(i=marks.length-1;i>=0;i--){b=marks[i];b.vy+=620*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if((b.life-=dt)<0)marks.splice(i,1)}
  }
  function soft(x,y,r,rgb,a){var f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,"rgba("+rgb+","+a+")");f.addColorStop(.45,"rgba("+rgb+","+a*.55+")");f.addColorStop(1,"rgba("+rgb+",0)");g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2)}
  function cloud(x,y,k,a){[[0,0,150],[110,-30,130],[215,4,150],[90,34,150],[-90,24,110],[310,30,105]].forEach(function(b){soft(x+b[0]*k,y+b[1]*k,b[2]*k,"255,255,255",a)})}
  function leaf(ctx,b,x,y,flat){ctx.save();ctx.translate(x,y);ctx.rotate(b.a);ctx.scale(flat?.5:.4+.6*Math.abs(Math.cos(b.p*.8)),1);ctx.fillStyle=b.c;ctx.beginPath();ctx.moveTo(0,-b.r);ctx.bezierCurveTo(b.r*.85,-b.r*.35,b.r*.7,b.r*.6,0,b.r*.8);ctx.bezierCurveTo(-b.r*.7,b.r*.6,-b.r*.85,-b.r*.35,0,-b.r);ctx.fill();ctx.strokeStyle=b.c;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,b.r*.7);ctx.lineTo(b.r*.12,b.r*1.3);ctx.stroke();ctx.restore()}
  function drift(ctx,h,x,w,y){
    if(blocky())return steps(ctx,h,x,w,y);
    var n=h.length,i,s=function(i){var a=0,k=0;for(var d=-3;d<=3;d++){k++;a+=h[i+d]||0}return a/k*Math.sqrt(Math.min(1,(Math.min(i,n-1-i)+.3)/7))};
    ctx.beginPath();ctx.moveTo(x,y);for(i=0;i<n;i++)ctx.lineTo(x+(i+.5)*w/n,y-s(i));ctx.lineTo(x+w,y);ctx.closePath();
    var f=ctx.createLinearGradient(0,y-13,0,y);f.addColorStop(0,"#fff");f.addColorStop(1,"#b9cadb");ctx.fillStyle=f;ctx.fill();
  }
  function draw(){
    g.clearRect(0,0,W,H);coastDraw();
    if(amount==="still")return;if(blocky())return drawBlocks();
    var full=amount==="fuller",i,b,o;
    if(sky==="clear"){
      soft(-40,-60,Math.max(420,W*.42),"255,250,224",.75); // morning sun, just out of view
      var span=W+900,k=full?1:.72;
      [[.62,.24,1.05],[.98,.5,.8],[.3,.86,.7]].slice(0,full?3:2).forEach(function(q){cloud(((q[0]*span-t*7*q[2])%span+span)%span-300,q[1]*H,q[2]*k,.42)});
    }
    if(sky==="evening"){
      var sx=W*(W<760?.88:.8),h=hero.querySelector("h1").getBoundingClientRect(),sy=W<760?h.bottom+scrollY-24:H*.27,r=W<760?26:58;
      soft(sx,sy,r*6.5,"255,236,190",.7);g.fillStyle="#fff3d2";g.beginPath();g.arc(sx,sy,r,0,6.2832);g.fill();
    }
    if(sky==="rain"||sky==="storm"){
      var storm=sky==="storm",lean=wind()/700,rgb=storm?"186,210,243":"255,255,255";g.lineCap="round";
      for(i=0;i<bits.length;i++){b=bits[i];o=open(b.x,b.y)*(.4+.55*b.z)*(storm?.8:1);if(o<.02)continue;var len=11+b.z*13;g.strokeStyle="rgba("+rgb+","+o.toFixed(2)+")";g.lineWidth=.9+b.z*.8;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-len*lean,b.y-len);g.stroke()}
      g.lineWidth=1;rings.forEach(function(o){g.strokeStyle="rgba("+rgb+","+(.8*(1-o.t)).toFixed(2)+")";g.beginPath();g.ellipse(o.s.x+(o.x-o.s.x)*.4,o.s.y,o.s.r*.9*o.t+1,o.s.k*.9*o.t+.5,0,0,6.2832);g.stroke()});
      g.fillStyle="rgba("+rgb+",.85)";marks.forEach(function(m){g.fillRect(m.x,m.y,1.6,1.6)});
    }
    if(sky==="snow"){
      g.fillStyle="#fff";for(i=0;i<bits.length;i++){b=bits[i];o=open(b.x,b.y);if(o<.02)continue;g.globalAlpha=o*(.55+.45*b.z);g.beginPath();g.arc(b.x,b.y,b.r,0,6.2832);g.fill()}
      marks.forEach(function(m){g.globalAlpha=open(m.x,m.y)*Math.min(1,m.life*4);g.beginPath();g.arc(m.x,m.y,m.r,0,6.2832);g.fill()});g.globalAlpha=1;
      ledges.forEach(function(L){drift(g,L.h,L.x,L.w,L.y+1)});
    }
    if(sky==="evening")for(i=0;i<bits.length;i++){b=bits[i];g.globalAlpha=b.on?1:open(b.x,b.y);if(g.globalAlpha>.02)leaf(g,b,b.x,b.y-(b.on?b.r*.25:0),!!b.on)}
    g.globalAlpha=1;drawGulls();
  }

  /* Fuller only: weather that has already settled on the work images. Drawn
     once and still, except that pointing at or tabbing to a project shakes it off. */
  var rests=[];
  function dress(){
    rests=[];document.querySelectorAll(".rest").forEach(function(e){e.remove()});
    if(amount!=="fuller"||sky!=="snow")return;
    document.querySelectorAll(".work figure").forEach(function(fig){
      var e=document.createElement("canvas"),w=fig.clientWidth,d=Math.min(devicePixelRatio||1,2),x=e.getContext("2d");
      e.className="rest";e.setAttribute("aria-hidden","true");e.width=w*d;e.height=46*d;x.scale(d,d);
      if(sky==="snow"){var n=Math.round(w/5),h=new Float32Array(n),p=rnd(0,6);for(var i=0;i<n;i++)h[i]=11+4*Math.sin(i*.07+p)+2*Math.sin(i*.19+p*2);drift(x,h,3,w-6,42);rests.push({e:e,h:h,w:w,x:x})}
      else for(var k=0,m=rnd(5,9);k<m;k++)leaf(x,{r:rnd(8,12),c:LEAF[k%4],p:0,a:(k%2?1.35:-1.35)+rnd(-.2,.2)},rnd(.06,.94)*w,36,true);
      fig.appendChild(e);
      var card=fig.closest("article"),link=card.querySelector("a");
      if(sky!=="snow")card.onpointerenter=shake;link.onfocus=function(){if(link.matches(":focus-visible"))shake()};
      function shake(){
        var top=card.querySelector(".rest");if(!top||top.gone||!moving()||!top.animate)return;top.gone=true;
        top.animate([{transform:"none",opacity:1},{transform:"translateX(-4px)",offset:.12},{transform:"translateX(4px)",offset:.24},{transform:"translateY(70px)",opacity:0}],{duration:700,easing:"ease-in",fill:"forwards"});
      }
    });
  }
  /* Settled snow can be wiped off anything on the page: the panel, the buttons and,
     on Fuller, the work images. The stones are scenery, so they don't respond. */
  var hand=null;
  function wipe(h,w,x,dir,spill){ // clear a hand's width around x, pushing some snow ahead
    var n=h.length,u=w/n,a=Math.floor((x-13)/u),b=Math.ceil((x+13)/u),got=0,i,top=amount==="fuller"?13:8;
    for(i=Math.max(0,a);i<=Math.min(n-1,b);i++){got+=h[i];h[i]=0}
    if(got<.5)return false;
    var j=dir>0?b+1:a-1;for(i=0;i<3;i++,j+=dir)if(h[j]!==undefined){var add=Math.min(top-h[j],got*.12);if(add>0)h[j]+=add}
    if(spill&&moving())for(i=Math.min(14,Math.ceil(got/3));i>0;i--)spill();
    return true;
  }
  /* Snow knocked off a work image. The sky's canvas is off screen and asleep by then,
     so this has its own: there only while something is falling, then gone. */
  var loose=[],dust=null,dustAt=0;
  function chip(x,m,y){
    if(blocky()){var u=m.r>2.4?6:3;x.fillStyle="rgba(84,112,142,.4)";sq(x,m.x,y+1.5,u);x.fillStyle="#fff";return sq(x,m.x,y,u)}
    x.fillStyle="rgba(84,112,142,.4)";x.beginPath();x.arc(m.x,y+.9,m.r+.5,0,6.2832);x.fill(); // a little shade, or it's lost on a white image
    x.fillStyle="#fff";x.beginPath();x.arc(m.x,y,m.r,0,6.2832);x.fill();
  }
  function shed(px,py,dir){
    if(loose.length>240)return;
    loose.push({x:px+rnd(-12,12),y:py-rnd(0,9),vx:dir*rnd(10,120),vy:rnd(-110,-10),life:rnd(.6,1.15),r:rnd(1.3,3.4)});
    if(dust)return;
    var d=Math.min(devicePixelRatio||1,2);dust=document.createElement("canvas");dust.className="dust";dust.setAttribute("aria-hidden","true");
    dust.width=innerWidth*d;dust.height=innerHeight*d;dust.getContext("2d").scale(d,d);document.body.appendChild(dust);dustAt=performance.now();requestAnimationFrame(tumble);
  }
  function tumble(now){
    if(!dust)return;var x=dust.getContext("2d"),dt=Math.max(0,Math.min(.05,(now-dustAt)/1000));dustAt=now;x.clearRect(0,0,dust.width,dust.height);
    loose=loose.filter(function(m){m.vy+=620*dt;m.vx*=1-dt;m.x+=m.vx*dt;m.y+=m.vy*dt;if((m.life-=dt)<=0)return false;x.globalAlpha=Math.min(1,m.life*3);chip(x,m,m.y-scrollY);return true});
    if(loose.length)requestAnimationFrame(tumble);else settleDust();
  }
  function settleDust(){loose=[];if(dust)dust.remove();dust=null}
  // On a touchscreen a sideways swipe over snow wipes it; up and down still scrolls. Not while pinch-zoomed, when sideways is how you get around.
  if(window.visualViewport)visualViewport.addEventListener("resize",function(){document.documentElement.toggleAttribute("data-zoomed",visualViewport.scale>1.01)});
  addEventListener("pointermove",function(e){
    if(sky!=="snow"||amount==="still"){hand=null;return}
    var x=e.clientX,y=e.clientY+scrollY,from=hand&&e.timeStamp-hand.at<150?hand:{x:x,y:y},dx=x-from.x,dir=dx<0?-1:1,n=Math.max(1,Math.ceil(Math.hypot(dx,y-from.y)/8)),hit=false;
    hand={x:x,y:y,at:e.timeStamp};
    for(var k=1;k<=n;k++){
      var px=from.x+dx*k/n,py=from.y+(y-from.y)*k/n;
      ledges.forEach(function(L){ // anywhere on a button counts; on the panel, just its top edge
        if(px<L.x-8||px>L.x+L.w+8||py<L.y-20||py>L.y+(L.deep||16))return;
        if(wipe(L.h,L.w,px-L.x,dir,function(){marks.push({x:px+rnd(-10,10),y:L.y-rnd(1,7),vx:dir*rnd(10,120),vy:rnd(-130,-20),life:rnd(.35,.8),r:rnd(1,2.4)})}))hit=true;
      });
      rests.forEach(function(R){
        var q=R.e.getBoundingClientRect(),lx=px-q.left,ly=py-scrollY-q.top;
        if(lx<-8||lx>R.w+8||ly<10||ly>72)return;
        if(wipe(R.h,R.w-6,lx-3,dir,function(){shed(px,q.top+scrollY+42,dir)})){R.x.clearRect(0,0,R.w,46);drift(R.x,R.h,3,R.w-6,42)}
      });
    }
    if(hit&&!moving())draw();
  },{passive:true});
  document.querySelectorAll(".hero .btn").forEach(function(el){ // keyboard users get a clear button too
    el.addEventListener("focus",function(){if(!el.matches(":focus-visible"))return;ledges.forEach(function(L){if(L.el===el)L.h.fill(0)});if(!moving())draw()});
  });

  function frame(now){raf=0;var dt=Math.min(.05,(now-last)/1000||0);last=now;step(dt);draw();run()}
  function run(){if(!raf&&seen&&moving()){raf=requestAnimationFrame(frame)}}
  function reset(){
    settleDust();bits=[];marks=[];rings=[];spray=[];gust=0;nextWave=t+1.5;measure();
    if(amount!=="still"&&falls()){for(var n=want();bits.length<n;)bits.push(make(true));if(sky==="snow")ledges.forEach(function(L){for(var i=0;i<L.h.length;i++)L.h[i]=calm?7:4})}
    if(calm)bits=[]; // reduced motion: the light and what has settled, nothing mid-air
    hold.hidden=calm||amount==="still";draw();dress();run();
  }
  hold.addEventListener("click",function(){paused=!paused;hold.textContent=paused?"Play the weather":"Pause the weather";run()});
  document.addEventListener("sky",function(e){sky=e.detail;reset()});
  new IntersectionObserver(function(e){seen=e[0].isIntersecting;run()}).observe(c);
  var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(reset,120)});
  if(document.fonts)document.fonts.ready.then(reset);
})();
