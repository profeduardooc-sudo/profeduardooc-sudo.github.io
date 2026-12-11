/* =========================================================
   CE Soluções Elétricas — efeitos "FUTURO"
   - abertura "ligando o sistema" (1x por visita)
   - rede de partículas elétricas no topo das páginas
   - barra de progresso de rolagem
   - brilho que segue o cursor
   - cartões que inclinam em 3D com luz
   Tudo desliga sozinho para quem pede menos movimento.
   ========================================================= */
(function () {
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toque = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* (a abertura fica em assets/js/abertura.js) */

  /* ---------- 2. Barra de progresso ---------- */
  const bar = document.createElement('div');
  bar.className = 'fx-progress';
  document.body.appendChild(bar);
  const progresso = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
  };
  progresso();
  addEventListener('scroll', progresso, { passive: true });

  if (calmo) return;

  /* ---------- 3. Brilho do cursor ---------- */
  let mouseX = -999, mouseY = -999;
  if (!toque) {
    const glow = document.createElement('div'); glow.className = 'fx-cursor';
    const dot = document.createElement('div'); dot.className = 'fx-dot';
    document.body.append(glow, dot);
    let gx = 0, gy = 0;
    addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.transform = 'translate(' + mouseX + 'px,' + mouseY + 'px)';
    }, { passive: true });
    (function seguir() {
      gx += (mouseX - gx) * 0.12; gy += (mouseY - gy) * 0.12;
      glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
      requestAnimationFrame(seguir);
    })();
  }

  /* ---------- 4. Rede de partículas elétricas ---------- */
  document.querySelectorAll('.hero, .page-hero').forEach((sec) => {
    const cv = document.createElement('canvas');
    cv.className = 'fx-canvas';
    cv.setAttribute('aria-hidden', 'true');
    sec.prepend(cv);
    const ctx = cv.getContext('2d');
    let w, h, pts = [], visivel = true, dpr = Math.min(devicePixelRatio || 1, 2);
    const cores = ['34,211,238', '255,196,0', '139,92,246'];
    const montar = () => {
      w = sec.clientWidth; h = sec.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, (w * h) / 14000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
        r: Math.random() * 1.8 + .6, c: cores[Math.random() < .7 ? 0 : (Math.random() < .6 ? 1 : 2)]
      }));
    };
    montar();
    addEventListener('resize', montar);
    new IntersectionObserver((e) => { visivel = e[0].isIntersecting; }).observe(sec);
    const LIG = 130;
    (function quadro() {
      requestAnimationFrame(quadro);
      if (!visivel) return;
      ctx.clearRect(0, 0, w, h);
      const rect = cv.getBoundingClientRect();
      const mx = mouseX - rect.left, my = mouseY - rect.top;
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy);
        if (d < 160) { p.x -= dx * .012; p.y -= dy * .012; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LIG) {
            ctx.strokeStyle = 'rgba(' + a.c + ',' + (1 - d / LIG) * .35 + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const dm = Math.hypot(mx - a.x, my - a.y);
        if (dm < 180) {
          ctx.strokeStyle = 'rgba(255,196,0,' + (1 - dm / 180) * .6 + ')';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(' + a.c + ',.9)';
        ctx.shadowColor = 'rgba(' + a.c + ',1)'; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }
    })();
  });

  /* ---------- 5. Cartões 3D com luz ---------- */
  if (!toque) {
    const sel = '.card, .ebook-card, .edu-card, .skill-group, .value, .info-card, .product, .p-card, .tl-card, .buy-step, .yt-card, .card-dark';
    document.querySelectorAll(sel).forEach((el) => {
      el.classList.add('fx-tilt');
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', px * 100 + '%');
        el.style.setProperty('--my', py * 100 + '%');
        el.style.transform = 'perspective(900px) rotateX(' + (0.5 - py) * 7 + 'deg) rotateY(' + (px - 0.5) * 9 + 'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

})();
