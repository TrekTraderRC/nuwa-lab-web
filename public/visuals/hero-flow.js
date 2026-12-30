/* NUWA Lab V5: coherent continuous contour / network field, with reduced-motion fallback. */
(() => {
  if (window.__nuwaFlowActive) return;
  window.__nuwaFlowActive = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 700px)');
  const state = { canvas:null,ctx:null,w:0,h:0,dpr:1,time:0,raf:0,last:0 };
  const TAU = Math.PI * 2;
  const wave = (u, v, t) => {
    const traveling = Math.sin(TAU*(u*.92+t*.0074)+v*.52)*24;
    const detail = Math.sin(TAU*(u*1.9-t*.006)+v*.16)*10;
    const longBend = -22*Math.sin(u*Math.PI*1.35+.25);
    return state.h*(.765+v*.018)+traveling+detail+longBend;
  };
  function render(t){
    const ctx=state.ctx, W=state.w, H=state.h;
    if (!ctx || W<2 || H<2) return;
    const light=document.documentElement.dataset.theme==='light';
    const lean=small.matches || reduced.matches;
    ctx.clearRect(0,0,W,H);
    ctx.save();
    // Contour surface, drawn as one connected continuous field. No image layers.
    const layers=lean?7:14;
    for(let layer=layers-1;layer>=0;layer--){
      const lv=layer*1.0;
      const path=new Path2D(); path.moveTo(0,wave(0,lv,t));
      const step=lean?15:9;
      for(let x=step;x<W+step;x+=step) path.lineTo(x,wave(x/W,lv,t));
      path.lineTo(W,H);path.lineTo(0,H);path.closePath();
      const gradient=ctx.createLinearGradient(0,H*.68,0,H);
      const alpha=light?.018:.018+(.017*(1-layer/layers));
      gradient.addColorStop(0,`rgba(211,136,245,${alpha})`);
      gradient.addColorStop(.58,`rgba(154,73,203,${alpha*1.2})`);
      gradient.addColorStop(1,'rgba(66,24,105,0)');
      ctx.fillStyle=gradient;ctx.fill(path);
      if(layer===0 || layer%3===0){
        const pathLine=new Path2D();pathLine.moveTo(0,wave(0,lv,t));
        for(let x=step;x<W+step;x+=step)pathLine.lineTo(x,wave(x/W,lv,t));
        const lineGrad=ctx.createLinearGradient(0,0,W,0);
        lineGrad.addColorStop(0,'rgba(177,120,225,0)');
        lineGrad.addColorStop(.17,`rgba(213,154,251,${light?.06:.20})`);
        lineGrad.addColorStop(.56,`rgba(251,198,255,${light?.14:layer===0?.65:.27})`);
        lineGrad.addColorStop(.85,`rgba(213,154,251,${light?.06:.25})`);
        lineGrad.addColorStop(1,'rgba(177,120,225,0)');
        ctx.strokeStyle=lineGrad;ctx.lineWidth=layer===0?1.75:.65;
        ctx.shadowColor='#d79af9';ctx.shadowBlur=layer===0?(light?4:15):3;
        ctx.stroke(pathLine);ctx.shadowBlur=0;
      }
    }
    // Transverse network fibres: restrained perspective not a flat mesh image.
    if(!lean){
      for(let col=0;col<41;col++){
        const u=col/40;
        const p=new Path2D();p.moveTo(u*W,wave(u,0,t));
        for(let k=1;k<13;k++){
          const v=k*1.03;
          const drift=Math.sin(u*9+v*.27+t*.13)*3;
          p.lineTo(u*W+drift,wave(u,v,t));
        }
        ctx.strokeStyle=`rgba(232,178,255,${light?.018:.025})`;
        ctx.lineWidth=.6;ctx.stroke(p);
      }
    }
    // Sparse particles orbit within the same moving network field.
    const count=lean?16:63;
    for(let i=0;i<count;i++){
      const u=(i*.61803398875)%1;
      const v=1+((i*.754877666)%1)*11;
      const x=u*W;
      const y=wave(u,v,t);
      if(y<0||y>H)continue;
      const shimmer=.45+.55*Math.sin(t*.66+i*1.7);
      const r=i%11===0?1.65:.7;
      ctx.fillStyle=`rgba(241,193,255,${(light?.13:.28)*shimmer})`;
      ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
    }
    // Scattered low-opacity engineering signal trajectories in empty margins.
    if(!lean){
      for(let i=0;i<4;i++){
        const start= i%2===0 ? W*.07 : W*.78;
        const yy=H*(.15+i*.13);
        const p=new Path2D();p.moveTo(start,yy);
        p.bezierCurveTo(start+W*.05, yy-18, start+W*.11,yy+20,start+W*.14,yy-2);
        ctx.strokeStyle=`rgba(217,163,246,${light?.025:.045})`;
        ctx.lineWidth=.75;ctx.stroke(p);
      }
    }
    ctx.restore();
  }
  function resize(){
    if(!state.canvas)return;
    const box=state.canvas.getBoundingClientRect();
    state.dpr=Math.min(devicePixelRatio||1,1.5);
    state.w=Math.max(1,box.width);state.h=Math.max(1,box.height);
    state.canvas.width=Math.round(state.w*state.dpr);
    state.canvas.height=Math.round(state.h*state.dpr);
    state.ctx.setTransform(state.dpr,0,0,state.dpr,0,0);
    render(state.time);
  }
  function tick(now){
    if(!state.canvas?.isConnected){state.raf=0;return;}
    if(document.visibilityState!=='hidden'&&now-state.last>38){state.last=now;state.time=now/1000;render(state.time)}
    state.raf=requestAnimationFrame(tick);
  }
  function attach(){
    const c=document.querySelector('.hero-flow-canvas');
    if(c===state.canvas)return;
    if(state.raf)cancelAnimationFrame(state.raf);
    state.canvas=c;state.ctx=c?.getContext('2d',{alpha:true})||null;
    if(c&&state.ctx){resize();if(!reduced.matches)state.raf=requestAnimationFrame(tick)}
  }
  new MutationObserver(attach).observe(document.documentElement,{childList:true,subtree:true});
  new MutationObserver(()=>render(reduced.matches?0:state.time)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  addEventListener('resize',resize,{passive:true});
  reduced.addEventListener('change',()=>{if(state.raf)cancelAnimationFrame(state.raf);state.raf=0;state.time=0;render(0);if(!reduced.matches&&state.canvas)state.raf=requestAnimationFrame(tick)});
  attach();
})();
