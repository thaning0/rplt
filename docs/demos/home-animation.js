/* Homepage playback of the published RPLT trajectories; no tracking computation. */
(() => {
  'use strict';
  const N=128, BLUE='#0072b2', INK='#202831', GRAY='#99a5b1', TARGET='#be6c3d';
  const src=document.currentScript.dataset.traces;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const regionCache=new WeakMap(), pointsCache=new WeakMap(), truthCache=new WeakMap();
  function bytes(s){const raw=atob(s),a=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i);return a}
  function doubles(s){const a=bytes(s),v=new DataView(a.buffer),out=new Float64Array(a.byteLength/8);for(let i=0;i<out.length;i++)out[i]=v.getFloat64(i*8,true);return out}
  // Same native 96x96 occupied-region geometry and centering as the Explorer.
  function region(t,n){
    if(!regionCache.has(t))regionCache.set(t,new Map());
    const cache=regionCache.get(t);if(cache.has(n))return cache.get(n);
    const raw=t.regions[n];if(raw===null)return null;
    const bits=bytes(raw),has=(x,y)=>x>=0&&x<96&&y>=0&&y<96&&(bits[(x*96+y)>>3]&(128>>((x*96+y)&7)));
    const h=6/96;let sx=0,sy=0,count=0;
    for(let x=0;x<96;x++)for(let y=0;y<96;y++)if(has(x,y)){sx+=x+.5;sy+=y+.5;count++}
    if(!count)return null;
    const cx=sx/count*h-3,cy=sy/count*h-3,X=x=>x*h-3-cx,Y=y=>y*h-3-cy;
    const fill=new Path2D(),edge=new Path2D();
    for(let x=0;x<96;x++){let y=0;while(y<96){if(!has(x,y)){y++;continue}const start=y;while(y<96&&has(x,y))y++;fill.rect(X(x),Y(start),h,(y-start)*h)}}
    const seg=(a,b,c,d)=>{edge.moveTo(X(a),Y(b));edge.lineTo(X(c),Y(d))};
    for(let x=0;x<96;x++)for(let y=0;y<96;y++)if(has(x,y)){
      if(!has(x-1,y))seg(x,y,x,y+1);if(!has(x+1,y))seg(x+1,y,x+1,y+1);
      if(!has(x,y-1))seg(x,y,x+1,y);if(!has(x,y+1))seg(x,y+1,x+1,y+1);
    }
    const value={fill,edge};cache.set(n,value);return value;
  }
  function truthPath(d){
    if(truthCache.has(d))return truthCache.get(d);
    const segs=d.truth_geometry,key=p=>p.map(v=>Math.round(v*1e10)).join(','),incident=new Map(),unused=new Set(segs.map((_,i)=>i)),p=new Path2D();
    for(let i=0;i<segs.length;i++)for(const v of segs[i]){const k=key(v);if(!incident.has(k))incident.set(k,[]);incident.get(k).push(i)}
    while(unused.size){const i=unused.values().next().value;unused.delete(i);const [a,b]=segs[i];p.moveTo(...a);p.lineTo(...b);let last=b;
      while(key(last)!==key(a)){const j=(incident.get(key(last))||[]).find(i=>unused.has(i));if(j===undefined)break;unused.delete(j);const [u,v]=segs[j];last=key(u)===key(last)?v:u;p.lineTo(...last)}}
    truthCache.set(d,p);return p;
  }
  function points(t,n){
    if(!pointsCache.has(t))pointsCache.set(t,new Map());
    const cache=pointsCache.get(t);if(!cache.has(n)){const p=t.points[n];cache.set(n,p?[doubles(p[0]),doubles(p[1])]:null)}
    return cache.get(n);
  }
  function draw(panel,n,half,returns){
    const {canvas,score,d,t}=panel,r=canvas.getBoundingClientRect(),w=r.width,h=r.height;
    if(!w||!h)return;
    const dpr=Math.min(devicePixelRatio||1,2),W=Math.round(w*dpr),H=Math.round(h*dpr);
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
    const c=canvas.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
    const s=Math.min(w,h)/(2*half),ox=w/2,oy=h/2,truth=d.truth[n],p=t.position[n];
    const X=x=>ox+s*(x-truth[0]),Y=y=>oy-s*(y-truth[1]);
    const shape=region(t,n),angle=t.theta[n];
    if(shape&&p&&angle!==null){
      c.save();c.translate(X(p[0]),Y(p[1]));c.scale(s,-s);c.rotate(angle);
      c.fillStyle=BLUE+'28';c.fill(shape.fill);c.strokeStyle=BLUE;c.lineWidth=1.6/s;c.stroke(shape.edge);c.restore();
    }
    c.save();c.translate(ox,oy);c.scale(s,-s);c.rotate(d.phase+d.omega*Math.max(0,n-1));
    c.strokeStyle=INK;c.lineWidth=1.4/s;c.setLineDash([4.5/s,3/s]);c.stroke(truthPath(d));c.restore();
    if(returns){
      const obs=points(t,n);
      if(obs){
        c.beginPath();
        const cl=obs[1];for(let j=0;j<cl.length;j+=2){const x=X(cl[j]),y=Y(cl[j+1]);c.moveTo(x+1.6,y);c.arc(x,y,1.6,0,Math.PI*2)}
        c.fillStyle=GRAY;c.globalAlpha=.82;c.fill();c.globalAlpha=1;
        c.beginPath();const tg=obs[0];for(let j=0;j<tg.length;j+=2){const x=X(tg[j]),y=Y(tg[j+1]);c.moveTo(x-2.8,y);c.lineTo(x+2.8,y);c.moveTo(x,y-2.8);c.lineTo(x,y+2.8)}
        c.strokeStyle=TARGET;c.lineWidth=1.3;c.stroke();
      }
    }
    if(p){const x=X(p[0]),y=Y(p[1]);c.beginPath();c.moveTo(x-3,y-3);c.lineTo(x+3,y+3);c.moveTo(x-3,y+3);c.lineTo(x+3,y-3);c.strokeStyle=BLUE;c.lineWidth=1.4;c.stroke()}
    c.strokeStyle=INK;c.fillStyle=INK;c.lineWidth=1;c.beginPath();c.moveTo(9,h-9);c.lineTo(9+s,h-9);c.stroke();
    c.font='10px system-ui';c.textAlign='center';c.fillText('1 unit',9+s/2,h-13);
    const v=t.score_ok[n]?t.world_iou[n]:null;
    score.textContent='IoU '+(v!==null&&Number.isFinite(v)?v.toFixed(2):'—');
    panel.warning.textContent=t.failure_at!==null&&n>=t.failure_at?'Failed at scan '+t.failure_at:t.lost[n]?'Track lost':!shape?'No valid estimate':'';
  }

  let pendingLoad=null, attempts=0;
  function load(){
    if(window.RPLT_HOME_TRACES)return Promise.resolve(window.RPLT_HOME_TRACES);
    if(pendingLoad)return pendingLoad;
    pendingLoad=new Promise((resolve,reject)=>{
      const tag=document.createElement('script'),url=new URL(src,document.baseURI);
      if(++attempts>1&&url.protocol!=='file:')url.searchParams.set('retry',attempts);
      let done=false;
      function finish(err){
        if(done)return;done=true;clearTimeout(deadline);tag.remove();
        if(err)reject(err);else resolve(window.RPLT_HOME_TRACES);
      }
      const deadline=setTimeout(()=>finish(new Error('Download timed out')),45000);
      tag.src=url.href;tag.onload=()=>finish(window.RPLT_HOME_TRACES?null:new Error('Missing animation data'));
      tag.onerror=()=>finish(new Error('Unable to download animation data'));
      document.head.appendChild(tag);
    });
    pendingLoad.catch(()=>{pendingLoad=null});
    return pendingLoad;
  }

  function player(root){
    const q=s=>root.querySelector(s),hero=root.dataset.animation==='shapes',half=hero?2.85:4;
    const play=q('.play'),prev=q('.prev'),next=q('.next'),scan=q('.scan'),counter=q('.counter'),speed=q('.speed'),returns=q('.returns'),status=q('.animation-status'),grid=q('.animation-grid'),poster=q('.animation-poster');
    let n=0,timer=null,running=false,requested=hero&&!reduced.matches,ready=false,failed=false,panels=[],visible=true;
    function sync(){
      play.textContent=failed?'Retry':!ready?(requested?'Cancel play':'Play when ready'):running?'Ⅱ Pause':'▶ Play';
      play.setAttribute('aria-pressed',String(running||requested));play.disabled=false;
      scan.disabled=prev.disabled=next.disabled=speed.disabled=returns.disabled=!ready;
      prev.disabled=!ready||n===0;next.disabled=!ready||n===N;
      scan.value=n;counter.textContent=n===0?'Prior / 128':'Scan '+n+' / 128';
    }
    function render(){sync();if(ready)for(const p of panels)draw(p,n,half,returns.checked)}
    function stop(){clearTimeout(timer);timer=null;running=false;requested=false;sync()}
    function tick(){
      if(!running)return;
      n=n===N?0:n+1;render();
      timer=setTimeout(tick,(n===0?6:n===N?10:1)*1000/Number(speed.value));
    }
    function start(){
      if(!ready){requested=true;sync();return}
      if(running)return;
      requested=false;running=true;sync();
      timer=setTimeout(tick,(n===0?6:1)*1000/Number(speed.value));
    }
    function seek(value){stop();n=Math.max(0,Math.min(N,value));render()}
    async function init(){
      failed=false;status.textContent='Loading saved trajectories…';sync();
      try{
        const data=await load();
        if(data.root!==24||data.updates!==N)throw new Error('Unexpected trajectory data');
        panels=Array.from(grid.querySelectorAll('.animation-panel')).map(el=>{
          const d=data.shapes[el.dataset.shape],t=d.tracks[el.dataset.rho];
          if(t.regions.length!==N+1||t.points.length!==N+1)throw new Error('Incomplete trajectory');
          return {canvas:el.querySelector('canvas'),score:el.querySelector('.iou'),warning:el.querySelector('.warning'),d,t};
        });
        ready=true;poster.hidden=true;grid.hidden=false;status.textContent='';render();
        if(requested&&visible&&!document.hidden)start();
      }catch(e){failed=true;ready=false;requested=false;status.textContent=e.message+'. Select Retry.';sync()}
    }
    play.addEventListener('click',()=>{if(failed){requested=true;init()}else if(running||requested)stop();else start()});
    prev.addEventListener('click',()=>seek(n-1));next.addEventListener('click',()=>seek(n+1));
    scan.addEventListener('input',()=>seek(Number(scan.value)));
    speed.addEventListener('change',()=>{if(running){clearTimeout(timer);timer=setTimeout(tick,1000/Number(speed.value))}});
    returns.addEventListener('change',render);
    if('ResizeObserver' in window)new ResizeObserver(()=>{if(ready)render()}).observe(grid);
    else window.addEventListener('resize',render);
    if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(!visible&&running)stop();else if(visible&&ready&&requested&&!document.hidden)start();
    },{threshold:0}).observe(root);
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop();else if(!document.hidden&&visible&&ready&&requested)start()});
    reduced.addEventListener?.('change',e=>{if(e.matches)stop()});
    init();
  }
  document.querySelectorAll('[data-animation]').forEach(player);
})();
