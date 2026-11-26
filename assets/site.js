/* =========================================================
   SimCraft Labs — спільний скрипт
   1) тінь верхньої панелі при прокрутці
   2) поява блоків при прокрутці
   3) генератор «топографічних» ізоліній (герой + прев'ю карток)
   ========================================================= */
(function(){
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. верхня панель ---------- */
  const bar = document.querySelector('.topbar');
  if(bar){
    const onScroll = () => bar.classList.toggle('is-scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, {passive:true}); onScroll();
  }

  /* ---------- 2. поява при прокрутці ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {rootMargin:'0px 0px -8% 0px', threshold:.08});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- 3. шум і ізолінії ---------- */
  function makeNoise(seed){
    // класичний градієнтний шум з детермінованою перестановкою
    let s = seed >>> 0 || 1;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    const p = new Uint8Array(512), base = [...Array(256).keys()];
    for(let i=255;i>0;i--){ const j = Math.floor(rnd()*(i+1)); [base[i],base[j]] = [base[j],base[i]]; }
    for(let i=0;i<512;i++) p[i] = base[i & 255];
    const g = [[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
    const fade = t => t*t*t*(t*(t*6-15)+10);
    return (x,y) => {
      const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
      const xf = x - Math.floor(x), yf = y - Math.floor(y);
      const d = (h,dx,dy) => { const v = g[h & 7]; return v[0]*dx + v[1]*dy; };
      const aa = p[p[X]+Y], ab = p[p[X]+Y+1], ba = p[p[X+1]+Y], bb = p[p[X+1]+Y+1];
      const u = fade(xf), v = fade(yf);
      const x1 = d(aa,xf,yf)   + u*(d(ba,xf-1,yf)   - d(aa,xf,yf));
      const x2 = d(ab,xf,yf-1) + u*(d(bb,xf-1,yf-1) - d(ab,xf,yf-1));
      return x1 + v*(x2 - x1);
    };
  }

  function field(noise, cols, rows, scale, t, bump){
    const f = new Float32Array((cols+1)*(rows+1));
    for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++){
      const x = i*scale, y = j*scale;
      let v = noise(x + t*0.6, y - t*0.25) * 1.0
            + noise(x*2.1 + 40, y*2.1 + t*0.4) * 0.45
            + noise(x*4.3 - 17, y*4.3) * 0.18;
      if(bump){
        const dx = i - bump.x, dy = j - bump.y;
        v += bump.h * Math.exp(-(dx*dx + dy*dy) / bump.r);
      }
      f[j*(cols+1)+i] = v;
    }
    return f;
  }

  // marching squares: малює всі сегменти рівня одним path
  function contour(ctx, f, cols, rows, step, level){
    const W = cols + 1;
    const lerp = (a,b) => (level - a) / (b - a);
    ctx.beginPath();
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const a = f[j*W+i], b = f[j*W+i+1], c = f[(j+1)*W+i+1], d = f[(j+1)*W+i];
      let idx = 0;
      if(a > level) idx |= 8; if(b > level) idx |= 4; if(c > level) idx |= 2; if(d > level) idx |= 1;
      if(idx === 0 || idx === 15) continue;
      const x = i*step, y = j*step;
      const top    = [x + step*lerp(a,b), y];
      const right  = [x + step, y + step*lerp(b,c)];
      const bottom = [x + step*lerp(d,c), y + step];
      const left   = [x, y + step*lerp(a,d)];
      const seg = (p,q) => { ctx.moveTo(p[0],p[1]); ctx.lineTo(q[0],q[1]); };
      switch(idx){
        case 1: case 14: seg(left,bottom); break;
        case 2: case 13: seg(bottom,right); break;
        case 3: case 12: seg(left,right); break;
        case 4: case 11: seg(top,right); break;
        case 5: seg(left,top); seg(bottom,right); break;
        case 6: case 9: seg(top,bottom); break;
        case 7: case 8: seg(left,top); break;
        case 10: seg(left,bottom); seg(top,right); break;
      }
    }
    ctx.stroke();
  }

  /* --- гіпсометрична шкала для прев'ю (низовина → височина) --- */
  const HYPSO = [
    [-.6,[120,170,120]],[-.25,[164,196,128]],[0,[214,214,150]],
    [.2,[226,196,132]],[.4,[204,150,96]],[.65,[164,104,70]],[1,[120,84,70]]
  ];
  function hypso(v){
    for(let k=1;k<HYPSO.length;k++){
      if(v <= HYPSO[k][0]){
        const [v0,c0] = HYPSO[k-1], [v1,c1] = HYPSO[k];
        const t = Math.max(0, Math.min(1, (v - v0) / (v1 - v0)));
        return c0.map((c,n) => c + (c1[n]-c)*t);
      }
    }
    return HYPSO[HYPSO.length-1][1];
  }

  const ECON = [[236,230,214],[214,222,206],[170,200,190],[116,164,168],[63,122,134]];

  function setup(canvas){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr,0,0,dpr,0,0);
    return {ctx, w:r.width, h:r.height};
  }

  /* ---------- герой: живі ізолінії, реагують на курсор ---------- */
  function hero(canvas){
    const noise = makeNoise(7);
    const step = 9, scale = 0.035;
    let ctx, w, h, cols, rows;
    let t = 0, last = 0, running = true, visible = true;
    const mouse = {x:-999, y:-999, h:0, target:0};

    function resize(){
      ({ctx, w, h} = setup(canvas));
      cols = Math.ceil(w/step); rows = Math.ceil(h/step);
    }
    function frame(now){
      if(!running) return;
      requestAnimationFrame(frame);
      if(!visible || now - last < 33) return;   // ~30 к/с — досить для плавності
      last = now;
      t += 0.0035;
      mouse.h += (mouse.target - mouse.h) * 0.08;
      draw();
    }
    function draw(){
      const bump = mouse.h > 0.01 ? {x:mouse.x/step, y:mouse.y/step, h:mouse.h, r:220} : null;
      const f = field(noise, cols, rows, scale, t, bump);
      ctx.clearRect(0,0,w,h);
      ctx.lineJoin = 'round';
      for(let k=-9;k<=9;k++){
        const level = k * 0.075;
        const major = k % 4 === 0;
        ctx.strokeStyle = major ? 'rgba(21,23,27,.30)' : 'rgba(21,23,27,.13)';
        ctx.lineWidth = major ? 1.2 : 0.8;
        contour(ctx, f, cols, rows, step, level);
      }
    }

    resize(); draw();
    new ResizeObserver(() => { resize(); draw(); }).observe(canvas);
    if(reduceMotion) return;

    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    const host = canvas.parentElement;
    if(matchMedia('(pointer:fine)').matches){
      host.addEventListener('pointermove', e => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.target = 0.55;
      });
      host.addEventListener('pointerleave', () => { mouse.target = 0; });
    }
    requestAnimationFrame(frame);
  }

  /* ---------- прев'ю: статична «карта» з гіпсометрією ---------- */
  function preview(canvas){
    const seed = +canvas.dataset.seed || 3;
    const mode = canvas.dataset.mode || 'relief';   // relief | econ
    const noise = makeNoise(seed);
    const {ctx, w, h} = setup(canvas);
    const step = 6, scale = 0.028;
    const cols = Math.ceil(w/step), rows = Math.ceil(h/step);
    const f = field(noise, cols, rows, scale, seed * 0.13, null);

    // заливка
    const img = ctx.createImageData(cols+1, rows+1);
    for(let n=0;n<f.length;n++){
      let c;
      if(mode === 'econ'){
        // ступінчаста картограма (5 класів), як на справжніх економічних картах
        const v = Math.max(0, Math.min(.999, (f[n] + .5) / 1.0));
        c = ECON[Math.floor(v * ECON.length)];
      } else c = hypso(f[n]);
      img.data[n*4] = c[0]; img.data[n*4+1] = c[1]; img.data[n*4+2] = c[2]; img.data[n*4+3] = 255;
    }
    const off = document.createElement('canvas');
    off.width = cols+1; off.height = rows+1;
    off.getContext('2d').putImageData(img,0,0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, (cols+1)*step, (rows+1)*step);

    // ізолінії поверх
    ctx.lineJoin = 'round';
    for(let k=-8;k<=8;k++){
      ctx.strokeStyle = k % 4 === 0 ? 'rgba(21,23,27,.32)' : 'rgba(21,23,27,.12)';
      ctx.lineWidth = k % 4 === 0 ? 1 : .7;
      contour(ctx, f, cols, rows, step, k * 0.09);
    }

    if(mode === 'econ'){
      // «центри господарства» — кружки різного розміру
      const rnd = makeNoise(seed + 99);
      ctx.fillStyle = 'rgba(21,23,27,.85)';
      ctx.strokeStyle = '#fbfaf6'; ctx.lineWidth = 2;
      for(let i=0;i<14;i++){
        const x = (rnd(i*1.7, .3) * .5 + .5) * w, y = (rnd(.7, i*1.3) * .5 + .5) * h;
        const r = 3 + Math.abs(rnd(i*.9, i*.4)) * 18;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.stroke(); ctx.fill();
      }
    }
  }

  document.querySelectorAll('canvas[data-topo="hero"]').forEach(hero);
  const drawPreviews = () => document.querySelectorAll('canvas[data-topo="preview"]').forEach(preview);
  drawPreviews();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawPreviews, 150); });
})();
