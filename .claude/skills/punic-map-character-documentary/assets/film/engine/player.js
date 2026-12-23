/* Original 2D deterministic technical demo. No external renderer, random state or 3D puppets. */
(() => {
  const c=document.getElementById('screen'), ctx=c.getContext('2d'), W=c.width,H=c.height;
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
  const assets=new Map();
  function img(src){
    if(!assets.has(src)){const i=new Image();i.src=src;assets.set(src,i);}
    return assets.get(src);
  }
  function loaded(src){const i=img(src);return i.complete&&i.naturalWidth?i:null;}
  function image(src,x,y,w,h){const i=loaded(src);if(i)ctx.drawImage(i,x,y,w,h);}
  function label(s,x,y,size=25){ctx.font='600 '+size+'px Georgia, serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#172c3d';ctx.strokeText(s,x,y);ctx.fillStyle='#f4ebd6';ctx.fillText(s,x,y);}
  function drawMap(shot,t){
    const m=window.MAP_DATA, a=m.pins[shot.view.focus], k=smooth((t-shot.start)/(shot.end-shot.start));
    const scale=shot.view.scale_start+(shot.view.scale_end-shot.view.scale_start)*k;
    // Focus anchor defined in the same coordinates as the projected base; stable during zoom.
    const offX=a[0]*(1-scale),offY=a[1]*(1-scale);
    ctx.fillStyle='#172c3d';ctx.fillRect(0,0,W,H);
    ctx.save();ctx.translate(offX,offY);ctx.scale(scale,scale);image(m.base,0,0,W,H);ctx.restore();
    // A pin is screen sized, its origin is transformed by the same map camera matrix.
    for(const n of shot.pins){const p=m.pins[n];const x=offX+p[0]*scale,y=offY+p[1]*scale;
      const appear=n==='Rome'?smooth(t/.35):smooth((t-1.3)/.35);
      if(appear<=0)continue;ctx.save();ctx.globalAlpha=appear;ctx.fillStyle='#f3dfbc';ctx.beginPath();ctx.arc(x,y,5,0,2*Math.PI);ctx.fill();
      ctx.strokeStyle='#d47767';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,11+2*(1-appear),0,2*Math.PI);ctx.stroke();
      label(n,x,y-18,28);ctx.restore();
    }
    label('PHYSICAL GEOGRAPHY • DEMO',W/2,H-40,20);
  }
  function drawActors(shot,t){
    image(shot.set,0,0,W,H);
    for(const a of shot.actors){const p=window.CAST[a.id],src=t>=a.reaction_at&&p.reaction?p.reaction:p.neutral;
      const ih=340*a.scale, iw=270*a.scale;
      ctx.save();ctx.translate(a.x,a.y-ih); if(a.mirror)ctx.scale(-1,1);
      image(src,-iw/2,0,iw,ih);ctx.restore();
    }
  }
  function renderOut(t){
    t=clamp(Number(t)||0,0,Math.max(0,window.FILM.duration-1e-6));
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#172c3d';ctx.fillRect(0,0,W,H);
    const shot=window.SHOTS.find(s=>t>=s.start&&t<s.end);
    if(shot?.type==='map')drawMap(shot,t);
    if(shot?.type==='actors')drawActors(shot,t);
    return shot?.id||null;
  }
  window.renderOut=renderOut;
  const required=[window.MAP_DATA.base,...Object.values(window.CAST).flatMap(a=>[a.neutral,a.reaction].filter(Boolean)),...window.SHOTS.map(s=>s.set).filter(Boolean)].filter(Boolean);
  window.ready=Promise.all([...new Set(required)].map(src=>new Promise((resolve,reject)=>{const i=img(src);if(i.complete){i.naturalWidth?resolve():reject(Error(src));}else{i.addEventListener('load',resolve,{once:true});i.addEventListener('error',()=>reject(Error(src)),{once:true});}})));
  window.ready.then(()=>renderOut(0)).catch(e=>{document.getElementById('status').textContent='Missing asset: '+e.message});
})();
