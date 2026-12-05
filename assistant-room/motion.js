const artwork = { width:940, height:1672 };
const ink = '#302218';
const place = {
  coffee: { x:656, y:570, scale:.235, anchor:[810,615], hit:[718,593,143,179], period:7200, area:[649,550,291,347],
    idle:'M711 679Q716 654 771 642Q777 628 807 626Q832 626 852 637Q910 617 940 639V882Q911 885 863 872L736 831Q715 824 716 803V747Q704 719 711 679Z' },
  sleep: { x:356, y:897, scale:.225, anchor:[438,983], hit:[405,958,180,123], period:6400, area:[358,898,280,252],
    idle:'M382 1056Q386 1017 434 1004Q492 986 552 1010Q604 1029 608 1071Q609 1106 561 1120Q510 1137 452 1129Q390 1119 382 1087Z' },
  reading: { x:452, y:1121, scale:.296, anchor:[642,1169], hit:[550,1147,194,238], period:7600, area:[489,1125,292,368],
    idle:'M507 1319Q516 1285 563 1269Q570 1226 593 1186Q621 1156 647 1156Q704 1154 748 1195L758 1210V1371L767 1415Q748 1445 715 1458Q678 1489 624 1481Q567 1468 515 1439Q491 1413 507 1319Z' },
};
const titles = { coffee:'喝咖啡', sleep:'睡觉', reading:'看书' };
const names = Object.keys(place);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const TAU = 2*Math.PI;
const clamp = value=>Math.max(0,Math.min(1,value));
const smooth = value=>{
  const t=clamp(value);
  return t*t*(3-2*t);
};
const windowed = (p,start,peak,end)=>smooth((p-start)/(peak-start))*(1-smooth((p-peak)/(end-peak)));

const paths = {
  coffeePenguin:'M426 269Q429 254 499 252C519 196 562 153 619 140C690 121 773 151 805 214C831 260 828 309 821 349C815 377 799 399 804 423C808 450 822 485 831 524C841 568 853 622 844 655Q838 683 791 689C780 736 751 767 717 782Q681 797 605 800C581 822 547 836 516 834Q482 832 475 794L433 783Q418 806 391 808C347 811 314 773 291 733Q265 689 291 667Q312 645 344 665L352 656Q337 596 371 532C322 512 286 472 280 420C270 369 296 318 337 310L354 307Q359 281 376 277Q398 274 428 280Z',
  leftFoot: 'M554 795C549 770 558 748 575 745Q588 740 601 753Q614 724 639 731Q655 734 668 754Q686 741 699 754C712 770 692 809 670 832C650 854 631 871 610 874C577 878 559 834 554 795Z',
  rightFoot: 'M780 789C786 760 804 731 822 727Q835 722 846 736Q856 709 875 713Q889 716 894 733Q906 723 916 735C930 750 900 788 878 804C857 826 818 850 797 836Q773 823 780 789Z',
  readingFootArea:'M438 778C456 744 476 700 492 674C527 674 562 693 596 696C631 688 660 694 680 710C713 714 739 725 763 721C786 703 805 681 832 680C854 683 868 683 891 685C922 690 938 704 945 731C954 774 916 832 865 856C842 868 820 874 776 870C743 876 712 889 671 894C620 903 589 901 552 883C519 867 468 844 438 819Z',
  readingBody:'M424 639H850C865 642 883 657 884 675C886 718 857 760 818 785C781 811 731 829 686 836C617 847 541 839 478 815C447 805 422 787 402 763Z',
  readingBelly:'M493 647C490 686 503 721 517 743C533 771 554 798 579 812C621 836 660 847 705 853L905 845V630Z'
};

function loadImage(url) {
  const img=new Image();
  if(window.xiaobuTourRefresh)img.crossOrigin='anonymous';
  img.src=url;
  return img.decode().then(()=>img);
}

function raster(width,height) {
  const canvas=document.createElement('canvas');
  canvas.width=width;
  canvas.height=height;
  return canvas;
}

// Prepare transparent rendering layers in memory; leave the source illustrations untouched.
function spriteFor(img) {
  const surface=raster(img.naturalWidth,img.naturalHeight);
  const ctx=surface.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(img,0,0);
  const pixels=ctx.getImageData(0,0,surface.width,surface.height);
  const data=pixels.data;
  for(let i=0;i<data.length;i+=4) {
    const light=Math.min(data[i],data[i+1],data[i+2]);
    const color=Math.max(data[i],data[i+1],data[i+2])-light;
    if(light>234&&color<22) data[i+3]=Math.round(255*clamp(Math.max((246-light)/12,(color-9)/13)));
  }
  ctx.putImageData(pixels,0,0);
  return surface;
}

function replaceUnderFeet(surface) {
  // Reconstruct this stretch as one seat and one silhouette, with one uninterrupted body contour.
  const repair=raster(surface.width,surface.height);
  const ctx=repair.getContext('2d');
  const body=new Path2D(paths.readingBody);
  ctx.save();
  ctx.clip(new Path2D(paths.readingFootArea));
  ctx.fillStyle='#fee7ce';
  ctx.fillRect(428,666,534,241);
  ctx.fillStyle='#444b5c';
  ctx.fill(body);
  ctx.save();
  ctx.clip(body);
  ctx.fillStyle='#fff1e0';
  ctx.fill(new Path2D(paths.readingBelly));
  ctx.restore();
  ctx.strokeStyle='#291b10';
  ctx.lineWidth=20;
  ctx.lineJoin='round';
  ctx.stroke(body);
  ctx.restore();
  // Feather toward the original ink/cream boundary, away from either foot.
  ctx.globalCompositeOperation='destination-in';
  const along=ctx.createLinearGradient(447,0,522,0);
  along.addColorStop(0,'transparent');
  along.addColorStop(1,'black');
  ctx.fillStyle=along;
  ctx.fillRect(0,0,repair.width,repair.height);
  const top=ctx.createLinearGradient(0,675,0,696);
  top.addColorStop(0,'transparent');
  top.addColorStop(1,'black');
  ctx.fillStyle=top;
  ctx.fillRect(0,0,repair.width,repair.height);
  surface.getContext('2d').drawImage(repair,0,0);
}

function prepareCoffee(image) {
  const source=spriteFor(image);
  const still=raster(source.width,source.height);
  const ctx=still.getContext('2d');
  ctx.clip(new Path2D(paths.coffeePenguin));
  ctx.drawImage(source,0,0);
  return { still };
}

function prepareReading(image) {
  const still=spriteFor(image);
  replaceUnderFeet(still);
  return { still,left:new Path2D(paths.leftFoot),right:new Path2D(paths.rightFoot) };
}

function teaSteam(ctx,x,y,p,opacity) {
  for(let i=0;i<3;i++) {
    const life=(p*2+i/3)%1;
    const drift=Math.sin(life*TAU+i)*13;
    const top=y-45-life*118;
    ctx.globalAlpha=opacity*.6*Math.sin(life*Math.PI);
    ctx.strokeStyle='#a16b43';
    ctx.lineWidth=12-life*5;
    ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(x+(i-1)*28+drift,top+40);
    ctx.bezierCurveTo(x+(i-1)*28+drift-30,top+20,x+(i-1)*28+drift+23,top+19,x+(i-1)*28+drift+3,top);
    ctx.stroke();
  }
}

function drawCoffee(ctx,layers,p,opacity) {
  ctx.drawImage(layers.still,0,0);
  teaSteam(ctx,406,298,p,opacity);
}

function drawFoot(ctx,foot,x,y,phase) {
  ctx.save();
  ctx.translate(x,y+15*Math.sin(phase));
  ctx.rotate(.09*Math.sin(phase+.6));
  ctx.translate(-x,-y);
  ctx.fillStyle='#ffbd23';
  ctx.strokeStyle=ink;
  ctx.lineWidth=17;
  ctx.lineJoin='round';
  ctx.fill(foot);
  ctx.stroke(foot);
  ctx.restore();
}

function drawReading(ctx,layers,p) {
  ctx.drawImage(layers.still,0,0);
  drawFoot(ctx,layers.left,622,747,p*TAU*3);
  drawFoot(ctx,layers.right,835,728,p*TAU*3+Math.PI);
}

function drawSleep(ctx,layers,p,opacity) {
  ctx.drawImage(layers.still,0,0);
  const marks=[
    { at:.12,x:270,y:465,size:80 },
    { at:.33,x:175,y:367,size:105 },
    { at:.54,x:89,y:254,size:133 }
  ];
  ctx.fillStyle='#435d65';
  ctx.strokeStyle='#fff6de';
  ctx.lineWidth=9;
  ctx.lineJoin='round';
  for(const mark of marks) {
    const life=(p-mark.at)/.46;
    if(life<0||life>1) continue;
    const size=mark.size*(.84+.16*smooth(life));
    ctx.font=`750 ${size}px system-ui`;
    ctx.globalAlpha=opacity*windowed(life,0,.35,1)*.94;
    const x=mark.x+Math.sin(life*Math.PI)*18;
    const y=mark.y-84*smooth(life);
    ctx.strokeText('Z',x,y);
    ctx.fillText('Z',x,y);
  }
}

const drawActivity={ coffee:drawCoffee, sleep:drawSleep, reading:drawReading };

export async function createRoomMotion(stage,assetPath,options) {
  const asset=name=>assetPath+name+'.'+options.assetFormat;
  const map=document.createElement('div');
  map.className='room-map';
  const background=document.createElement('img');
  background.alt='';
  background.src=asset('room-clean');
  background.className='room-backdrop';
  map.append(background);
  stage.append(map);

  const [original,coffee,sleep,reading]=await Promise.all([
    loadImage(asset('room-original')),
    loadImage(asset('xiaobu-action-coffee')),
    loadImage(asset('xiaobu-action-sleep')),
    loadImage(asset('xiaobu-action-reading')),
    background.decode()
  ]);
  const prepared={
    coffee:prepareCoffee(coffee), sleep:{still:spriteFor(sleep)}, reading:prepareReading(reading)
  };
  const areas=Object.fromEntries(names.map(name=>{
    const pos=place[name];
    const [x,y,w,h]=pos.area;
    const canvas=raster(w,h);
    canvas.className='room-motion-layer';
    canvas.setAttribute('aria-hidden','true');
    canvas.dataset.actionLayer=name;
    Object.assign(canvas.style,{left:x+'px',top:y+'px'});
    // Canvas's natural dimensions are the same coordinate units as the room art.
    const idle=raster(w,h);
    const idleCtx=idle.getContext('2d');
    idleCtx.translate(-x,-y);
    idleCtx.clip(new Path2D(pos.idle));
    idleCtx.drawImage(original,0,0,artwork.width,artwork.height);
    map.append(canvas);
    return [name,{ pos,canvas,idle,ctx:canvas.getContext('2d'), alpha:-1 }];
  }));
  const hotspot=options.hotspot;
  map.append(hotspot);

  let transform;
  function resize(){
    const {width,height}=stage.getBoundingClientRect();
    const scale=Math.max(width/artwork.width,height/artwork.height);
    const dx=(width-artwork.width*scale)/2;
    const dy=height-artwork.height*scale;
    transform={scale,dx,dy};
    map.style.transform=`translate(${dx}px,${dy}px) scale(${scale})`;
    options.reposition();
  }
  const resizeObserver=new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();

  let animationFrame=0;
  let started=0;
  let active;
  let changing;
  let running=false;
  let hiddenAt;
  let queued;
  const transitionTime=470;
  let lastSwitch;
  let actions=[];

  function shuffle(){
    const choices=names.filter(name=>name!==active);
    return choices[Math.floor(Math.random()*choices.length)];
  }

  function announce(name) {
    stage.dataset.activity=name;
    const [left,top,width,height]=place[name].hit;
    Object.assign(hotspot.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
    hotspot.hidden=false;
    options.onActivity(titles[name]);
    options.reposition();
  }

  function setActivity(name,now){
    active=name;
    started=now;
    lastSwitch=now;
    changing=undefined;
    announce(name);
  }

  function beginChange(next,now){
    if(!next||next===active) return;
    if(reduceMotion.matches) setActivity(next,now);
    else changing={from:active,to:next,start:now};
  }

  function paint(name,amount,phase){
    const {pos,ctx,canvas,idle}=areas[name];
    if(amount===0&&areas[name].alpha===0)return;
    areas[name].alpha=amount;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if(name==='coffee'||amount<1) {
      ctx.globalAlpha=name==='coffee'?1:1-amount;
      ctx.drawImage(idle,0,0);
    }
    if(amount===0) return;
    ctx.save();
    ctx.globalAlpha=amount;
    ctx.translate(pos.x-pos.area[0],pos.y-pos.area[1]);
    ctx.scale(pos.scale,pos.scale);
    ctx.imageSmoothingQuality='high';
    drawActivity[name](ctx,prepared[name],phase,amount);
    ctx.restore();
    ctx.globalAlpha=1;
  }

  function tick(now){
    animationFrame=0;
    if(!running||document.hidden) return;
    const motionAllowed=!reduceMotion.matches;
    const period=place[active].period;
    const phase=motionAllowed?((now-started)%period)/period:0;
    if(!changing&&!options.busy()){
      if(queued) {
        beginChange(queued,now);
        queued=undefined;
      } else if(motionAllowed&&!options.fixed&&now-lastSwitch>=period*3) {
        actions=actions.filter(name=>name!==active);
        if(!actions.length) actions=names.filter(name=>name!==active);
        const [next]=actions.splice(Math.floor(Math.random()*actions.length),1);
        beginChange(next||shuffle(),now);
      }
    }
    if(changing){
      const progress=(now-changing.start)/transitionTime;
      if(progress>=2) setActivity(changing.to,now);
      else if(progress>=1&&stage.dataset.activity!==changing.to)announce(changing.to);
    }
    for(const name of names){
      if(changing) {
        const v=(now-changing.start)/transitionTime;
        if(name===changing.from)paint(name,1-smooth(v),phase);
        else if(name===changing.to)paint(name,smooth(v-1),0);
        else paint(name,0,0);
      } else paint(name,name===active?1:0,phase);
    }
    if(motionAllowed||changing||queued) animationFrame=requestAnimationFrame(tick);
  }

  function resume(){
    if(!running||animationFrame||document.hidden)return;
    animationFrame=requestAnimationFrame(tick);
  }
  function suspend(){
    if(animationFrame)cancelAnimationFrame(animationFrame);
    animationFrame=0;
  }
  document.addEventListener('visibilitychange',()=>{
    if(!running) return;
    if(document.hidden) {
      hiddenAt=performance.now();
      suspend();
    }else{
      if(hiddenAt!==undefined) {
        const elapsed=performance.now()-hiddenAt;
        started+=elapsed;
        lastSwitch+=elapsed;
        if(changing)changing.start+=elapsed;
        hiddenAt=undefined;
      }
      resume();
    }
  });
  reduceMotion.addEventListener('change',resume);
  return {
    start(){
      running=true;
      hiddenAt=document.hidden?performance.now():undefined;
      actions=[];
      queued=undefined;
      setActivity(place[options.fixed]?options.fixed:names[Math.floor(Math.random()*names.length)],performance.now());
      resume();
    },
    stop(){
      running=false;
      hotspot.hidden=true;
      suspend();
    },
    switch(){
      const first=changing?.to||active;
      queued=names[(names.indexOf(first)+1)%names.length];
      resume();
    },
    point(){
      const current=place[stage.dataset.activity]||place[active];
      if(!current||!transform) return null;
      const [x,y]=current.anchor;
      return [x*transform.scale+transform.dx,y*transform.scale+transform.dy];
    }
  };
}
