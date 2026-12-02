(() => {
  'use strict';
  const stage = document.getElementById('gallery');
  const canvas = document.getElementById('bead-scene');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const links = document.getElementById('bead-links');
  const preview = document.getElementById('bead-preview');
  const button = document.getElementById('motion');
  const poster = document.getElementById('opening-poster');
  const start = document.getElementById('opening-start');
  const artwork = poster.querySelector('.opening-art');
  let initialView = {scale:1, x:214, y:543};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const lengthMs = 5000;
  const opening = !location.hash || location.hash === '#home';
  const colors = ['#d26238','#3a59eb','#d6f680','#434c36','#c2acf1','#d26238','#3a59eb','#e2a6a5'];
  const shapes = ['triangle','circle','square','circle','circle','triangle','circle','square'];
  const clamp = (x, lo=0, hi=1) => Math.max(lo,Math.min(hi,x));
  const mix = (a,b,t) => a+(b-a)*t;
  function ease(t){t=clamp(t);return t*t*(3-2*t)}
  function ramp(t,a,b){return ease((t-a)/(b-a))}
  // One continuous rail, traced in travel order from the left arch to the bottom run.
  const path = document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',`M207.00 800.00
    C222.49 691.58 239.38 587.39 243.61 514.88
    C246.42 470.53 274.58 450.11 321.05 449.41
    C364.70 447.30 393.56 459.97 401.30 488.13
    C422.42 559.23 399.90 651.46 416.79 695.81
    C427.35 726.08 447.77 739.46 475.93 728.90
    C524.50 714.11 608.28 690.18 648.41 698.62
    C670.23 702.85 675.16 714.82 664.60 733.82
    C657.56 747.90 648.41 747.90 646.30 740.16
    C635.74 704.96 630.81 551.49 628.70 460.67
    C627.29 380.42 626.58 282.56 632.92 239.62
    C635.74 215.68 640.66 200.90 666.71 189.63
    C709.66 170.62 773.02 179.78 791.32 212.86
    C807.51 234.69 801.88 391.68 804.70 485.31
    C805.40 540.93 805.40 600.06 812.44 628.22
    C825.82 676.10 865.94 691.58 924.38 692.99
    C989.14 694.40 1027.16 680.32 1038.42 619.07
    C1050.39 550.08 1041.24 439.55 1048.28 407.87
    C1053.91 374.78 1087.70 349.44 1129.24 351.55
    C1169.37 352.26 1194.71 376.19 1205.27 405.06
    C1217.94 446.59 1203.86 698.62 1205.27 788.03
    C1205.27 829.57 1199.64 850.69 1186.97 817.60
    C1176.41 789.44 1160.22 731.01 1154.58 692.29
    C1148.25 640.90 1147.54 336.06 1138.39 298.05
    C1128.54 279.74 1110.23 278.34 1087.00 277.63
    C952.54 273.41 492.82 272.70 417.50 293.82
    C392.15 300.86 382.30 319.87 398.49 335.36
    C416.09 353.66 624.47 364.22 789.91 380.42
    C885.66 388.86 982.81 395.90 983.51 408.58
    C984.22 426.18 815.96 411.39 652.63 403.65
    C545.62 398.72 453.40 395.90 409.75 405.76
    C369.62 414.91 373.85 431.81 396.38 443.07
    C487.19 474.05 664.60 476.16 809.62 482.50
    C944.79 487.42 1016.60 490.24 1023.64 508.54
    C1034.20 533.89 1000.41 543.04 938.46 545.15
    C841.30 547.97 682.90 527.55 575.19 532.48
    C475.93 538.82 355.54 531.07 323.86 578.94
    C314.01 594.43 311.19 633.86 309.78 666.94
    C306.26 778.88 327.38 889.41 391.45 921.79
    C475.22 966.14 870.17 966.14 1205.98 955.58`);
  const total = path.getTotalLength();
  const steps = Math.ceil(total/5);
  const depthKnots = [[0,0],[.1,30],[.19,-75],[.31,95],[.43,40],[.55,-110],[.65,-50],[.75,130],[.83,-55],[.90,0],[1,0]];
  function railDepth(u){
    const k = depthKnots.findIndex(p=>p[0]>=u);
    if(k<=0)return 0;
    const [a,b]=[depthKnots[k-1],depthKnots[k]];
    return mix(a[1],b[1],ease((u-a[0])/(b[0]-a[0])));
  }
  const rail = Array.from({length:steps+1},(_,i)=>{
    const u=i/steps,p=path.getPointAtLength(total*u);
    return {x:p.x,y:p.y,z:railDepth(u)};
  });
  // Place the traveling beads over their counterparts in the supplied first frame.
  const incoming = [[243,559],[365,652],[501,567],[623,611],[785,680],[895,810],[1019,767],[1115,866],[1287,864]]
    .map(([x,y])=>[207+(x-1287)/2.15,800+(y-864)/2.15]);
  function along(s){
    if(s<0){
      const v=clamp(8+s/65,0,8),i=Math.min(Math.floor(v),7),f=v-i;
      return {x:mix(incoming[i][0],incoming[i+1][0],f),y:mix(incoming[i][1],incoming[i+1][1],f),z:0};
    }
    const n=clamp(s/total)*steps,i=Math.min(Math.floor(n),steps-1),f=n-i,a=rail[i],b=rail[i+1];
    return {x:mix(a.x,b.x,f),y:mix(a.y,b.y,f),z:mix(a.z,b.z,f)};
  }
  // Outlines keep the current block lettering independent of the moving rail.
  const lettering = new Path2D();
  const glyphs = {
    P:'M0 3H57Q104 3 104 33V74Q104 101 57 101H42V139H0ZM42 23V82H62V23Z',
    O:'M0 32Q0 0 52 0Q104 0 104 32V109Q104 142 52 142Q0 142 0 109ZM42 23V119H62V23Z',
    R:'M0 3H58Q104 3 104 33V57Q104 69 88 76Q104 80 104 95V139H62V85H42V139H0ZM42 23V64H62V23Z',
    T:'M0 3H101V23H71V139H30V23H0Z',
    F:'M0 3H69V23H42V57H67V78H42V139H0Z',
    L:'M0 3H42V119H70V139H0Z',
    I:'M0 3H42V139H0Z'
  };
  const offsets=[0,137,278,412,541,640,781,880,953];
  Array.from('PORTFOLIO').forEach((letter,i)=>{
    lettering.addPath(new Path2D(glyphs[letter]),new DOMMatrix().translate(offsets[i],0));
  });
  const atlas = new Image();
  const textures = [];
  let width=0,height=0,time=opening?0:1,frame=0,origin=null,active=-1;
  const beads=works.map((work,i)=>{
    const btn=document.createElement('a'), im=new Image();
    btn.href=routeTo(work.id);btn.className='bead-link';btn.setAttribute('aria-label','查看'+work.title);
    links.append(btn);
    im.onload=()=>{if(time===1)draw()};
    im.src='bead-covers/'+(work.beadCover || work.id)+'.webp';
    btn.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')select(i)});
    btn.addEventListener('pointerleave',()=>{if(!btn.matches(':focus-visible'))select(-1)});
    btn.addEventListener('focus',()=>select(i));
    btn.addEventListener('blur',()=>select(-1));
    return {work,btn,im};
  });
  function select(i){
    if(time<1)i=-1;
    active=i;preview.hidden=i<0;
    if(i>=0){
      preview.querySelector('img').src=beads[i].im.src;
      preview.querySelector('strong').textContent=beads[i].work.title;
    }
    draw();
  }
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active>=0)select(-1)});
  // Camera orbits a point on the rail. The overview is an exact orthographic
  // projection; in the ride the focal length and near/far scale create parallax.
  function camera(t,head,narrow){
    const ride=ramp(t,0,.19)*(1-ramp(t,.70,.99)), settle=ramp(t,.56,.98);
    const aim=along(head-124), back=along(head-278), ahead=along(head+78);
    const dx=ahead.x-back.x,dy=ahead.y-back.y,mag=Math.hypot(dx,dy)||1;
    const nx=dx/mag,ny=dy/mag;
    const yaw=ride*nx*.65, pitch=-ride*ny*.55;
    const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    const initialScale=initialView.scale;
    const finalScale=Math.min(width/(narrow?1120:1321),height/(narrow?1020:983));
    const scale=mix(mix(initialScale,finalScale,settle),Math.min(width/560,height/420,2.8),ride);
    const focus={x:mix(mix(initialView.x,narrow?704:740,settle),aim.x+nx*45,ride),
      y:mix(mix(initialView.y,narrow?560:579,settle),aim.y+ny*45,ride),z:aim.z*ride};
    function project(p){
      const x=p.x-focus.x,y=p.y-focus.y,z=p.z-focus.z;
      const side=cy*x-sy*z,depth=sy*x+cy*z;
      const vertical=cp*y+sp*depth,forward=-sp*y+cp*depth;
      const lens=1-forward*ride/440;
      const size=scale/Math.max(.15,lens);
      return {x:width/2+side*size,y:height/2+vertical*size,k:size,d:forward,visible:lens>.16};
    }
    return {project,ride,settle};
  }
  function shape(kind,r,brush=ctx){
    brush.beginPath();
    if(kind==='circle')brush.arc(0,0,r,0,Math.PI*2);
    if(kind==='square')brush.roundRect(-r,-r,r*2,r*2,r*.26);
    if(kind==='triangle'){
      brush.moveTo(-r*.93,-r*.75);brush.quadraticCurveTo(-r*.95,-r*1.12,-r*.58,-r*.97);
      brush.lineTo(r*.86,-r*.27);brush.quadraticCurveTo(r*1.17,-r*.08,r*.89,r*.14);
      brush.lineTo(-r*.55,r*.94);brush.quadraticCurveTo(-r*.93,r*1.15,-r*.93,r*.73);brush.closePath();
    }
  }
  // Reuse the supplied icon artwork so the moving grains track and rotate with each bead.
  function loadTextures(){
    const centers=[1186,1410,512,724,960,1186,1410,1636];
    const sheet=document.createElement('canvas');
    sheet.width=atlas.naturalWidth;sheet.height=atlas.naturalHeight;
    const brush=sheet.getContext('2d');
    brush.drawImage(atlas,0,0);
    for(const x of centers){
      const sprite=document.createElement('canvas');
      sprite.width=180;sprite.height=180;
      const pixels=brush.getImageData(x-90,131,180,180);
      for(let i=0;i<pixels.data.length;i+=4){
        const rgb=pixels.data.subarray(i,i+3);
        const delta=Math.max(...Array.from(rgb,c=>Math.abs(c-245)));
        const opacity=Math.min(1,delta/74);
        if(opacity>0)for(let j=0;j<3;j++)rgb[j]=245+(rgb[j]-245)/opacity;
        pixels.data[i+3]=255*opacity;
      }
      sprite.getContext('2d').putImageData(pixels,0,0);
      textures.push(sprite);
    }
    draw();
  }
  // The gallery outline uses the same colours as the moving bead.
  const rimColors=[
    ['#d76f39','#f5db79'],['#3973ee','#b0eee8'],['#d8f979','#a3de88'],
    ['#62213c','#e9a24e'],['#cc86d9','#6387ee'],['#d76f39','#f5db79'],
    ['#3973ee','#b0eee8'],['#e69892','#a63bbf']
  ];
  function paintCover(i,r){
    const image=beads[i].im;
    const side=Math.min(image.naturalWidth,image.naturalHeight);
    const sx=(image.naturalWidth-side)/2,sy=(image.naturalHeight-side)/2;
    const rim=ctx.createLinearGradient(-r*.35,-r,r*.35,r);
    rim.addColorStop(0,rimColors[i][0]);rim.addColorStop(1,rimColors[i][1]);
    ctx.save();
    shape(shapes[i],r);
    ctx.clip();
    ctx.drawImage(image,sx,sy,side,side,-r,-r,2*r,2*r);
    ctx.strokeStyle=rim;
    // Only the inner half of this stroke is visible inside the clip.
    ctx.lineWidth=2*Math.min(2.6,Math.max(1.2,r*.075));
    ctx.lineJoin='round';ctx.stroke();ctx.restore();
  }
  function paintBead(p,r,tilt,i){
    if(!p.visible||p.x<-2*r||p.y<-2*r||p.x>width+2*r||p.y>height+2*r)return;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(tilt);
    const reveal=beads[i].im.naturalWidth?ramp(time,.91,.99):0;
    ctx.globalAlpha=1-reveal;
    if(textures[i])ctx.drawImage(textures[i],-1.31*r,-1.31*r,2.62*r,2.62*r);
    else{
      const fill=ctx.createLinearGradient(-r,r,r,-r);
      fill.addColorStop(0,'#ecdfbf');fill.addColorStop(1,colors[i]);
      ctx.fillStyle=fill;shape(shapes[i],r);ctx.fill();
    }
    if(reveal>0){
      ctx.globalAlpha=reveal;
      paintCover(i,r);
    }
    ctx.restore();
  }
  function draw(){
    if(!width||!height)return;
    const t=time,narrow=width<650;
    poster.hidden=t>=.12;
    if(!poster.hidden)poster.style.opacity=String(1-ramp(t,.005,.12));
    // A short ease at either end preserves an even cruising speed through the bends.
    const u=clamp(t/.965),edge=.14;
    const traveled=u<edge?u*u/(2*edge):u>1-edge?1-edge-(1-u)*(1-u)/(2*edge):u-edge/2;
    const advance=traveled/(1-edge);
    // On phones use more of the bottom rail to give each project a separate touch target.
    const lastInset=narrow?31:159,gap=narrow?110:66;
    const head=mix(-65,total-lastInset,advance);
    const cam=camera(t,head,narrow),pr=cam.project;
    ctx.clearRect(0,0,width,height);
    if(t>0 && cam.ride<.99){
      const origin=pr({x:349,y:480,z:0});
      ctx.save();ctx.globalAlpha=(1-cam.ride)*ramp(t,0,.1);
      ctx.translate(origin.x,origin.y);ctx.scale(origin.k*830/1057,origin.k*113/142);
      ctx.fillStyle='#050505';ctx.fill(lettering,'evenodd');ctx.restore();
    }
    const beadPoints=beads.map((b,i)=>{
      const s=head-(7-i)*mix(65,gap,ramp(t,.74,.97)), pos=along(s), end=along(s+7);
      const p=pr(pos),next=pr(end);
      const tilt=cam.ride*Math.sin(Math.atan2(next.y-p.y,next.x-p.x))*.66;
      const radius=(narrow?mix(30,45,cam.settle):30)*p.k*(active===i?1.23:1);
      return {p,radius,tilt,i,b};
    });
    // Depth-sort short sections with the beads, so a crossing can pass in front of or behind them.
    const layers=[];
    const projected=rail.map(pr);
    for(let i=0;i<projected.length;i++){
      const p=projected[i],before=projected[Math.max(0,i-1)],after=projected[Math.min(steps,i+1)];
      const dx=after.x-before.x,dy=after.y-before.y,mag=Math.hypot(dx,dy)||1;
      p.nx=-dy/mag;p.ny=dx/mag;
      p.r=p.k*3;
    }
    for(let start=0;start<steps;start+=3){
      const end=Math.min(start+3,steps),mid=(start+end)>>1;
      const points=projected.slice(start,end+1);
      if(points.some(p=>!p.visible)||points.every(p=>p.x < -32)||points.every(p=>p.x>width+32)
        ||points.every(p=>p.y< -32)||points.every(p=>p.y>height+32))continue;
      layers.push({start,end,depth:mix(rail[mid].z,projected[mid].d,cam.ride)});
    }
    const stack=[1,3,4,2,5,8,6,0];
    beadPoints.forEach(b=>{
      const s=head-(7-b.i)*mix(65,gap,ramp(t,.74,.97));
      const near=along(s).z;
      layers.push({bead:b,depth:mix(near,b.p.d,cam.ride)+38+(1-ramp(t,0,.15))*stack[b.i]});
    });
    layers.sort((a,b)=>a.depth-b.depth);
    for(const l of layers){
      if(l.bead){const {b,p,radius,tilt,i}=l.bead;paintBead(p,radius,tilt,i);continue}
      const {start,end}=l;
      ctx.fillStyle='#090909';ctx.beginPath();
      for(let i=start;i<=end;i++){
        const p=projected[i],over=i===end&&end<steps?.55:0;
        const x=p.x+p.nx*p.r+p.ny*over,y=p.y+p.ny*p.r-p.nx*over;
        if(i===start)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      for(let i=end;i>=start;i--){
        const p=projected[i],over=i===end&&end<steps?.55:0;
        ctx.lineTo(p.x-p.nx*p.r+p.ny*over,p.y-p.ny*p.r-p.nx*over);
      }
      ctx.closePath();ctx.fill();
    }
    links.hidden=t<1;
    if(t===1)beadPoints.forEach(({b,p,i})=>{
      const target=Math.min(gap*p.k,Math.max(44,2*(narrow?45:30)*p.k));
      Object.assign(b.btn.style,{left:p.x+'px',top:p.y+'px',width:target+'px',height:Math.max(44,target)+'px'});
      if(i===active){
        const w=Math.min(315,width-24);preview.style.width=w+'px';
        preview.style.left=clamp(p.x,w/2+10,width-w/2-10)+'px';
        preview.style.top=(p.y-target/2-10)+'px';
      }
    });
  }
  function resize(){
    const box=stage.getBoundingClientRect();
    if(!box.width||!box.height)return;
    width=box.width;height=box.height;
    if(!poster.hidden){
      const art=artwork.getBoundingClientRect(), ratio=art.width/2048;
      initialView.scale=2.15*ratio;
      initialView.x=207+(box.left+width/2-art.left-1287*ratio)/initialView.scale;
      initialView.y=800+(box.top+height/2-art.top-864*ratio)/initialView.scale;
    }
    const dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);draw();
  }
  function finish(){
    cancelAnimationFrame(frame);frame=0;time=1;
    start.hidden=true;button.hidden=false;button.textContent='重播开场';draw();
  }
  function tick(now){
    if(origin===null)origin=now;
    time=clamp((now-origin)/lengthMs);draw();
    if(time<1)frame=requestAnimationFrame(tick);else finish();
  }
  function play(){
    if(frame)cancelAnimationFrame(frame);
    if(reduced.matches){finish();button.focus({preventScroll:true});return}
    time=0;origin=null;active=-1;preview.hidden=true;
    poster.hidden=false;start.hidden=true;button.hidden=false;
    button.textContent='跳过开场';resize();frame=requestAnimationFrame(tick);
    button.focus({preventScroll:true});
  }
  start.addEventListener('click',play);
  button.addEventListener('click',()=>frame?finish():play());
  reduced.addEventListener('change',()=>{if(reduced.matches && frame)finish()});
  window.addEventListener('hashchange',()=>{select(-1);finish();resize()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)finish()});
  new ResizeObserver(resize).observe(stage);
  atlas.onload=loadTextures;atlas.src='bead-index.png';
  resize();if(time===1)finish();
})();
