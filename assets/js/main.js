/* Eduardo Siqueira — interações do site */
(function () {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu');

  /* Cabeçalho fica escuro ao rolar */
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menu do celular */
  const setMenu = (open) => {
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  toggle.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* Filtro do catálogo (Cursos e e-books) */
  const filterBtns = document.querySelectorAll('[data-filter]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      let shown = 0;
      document.querySelectorAll('[data-cat]').forEach((item) => {
        const match = cat === 'todos' || item.dataset.cat === cat;
        item.classList.toggle('is-hidden', !match);
        if (match) { shown++; item.classList.add('is-visible'); }
      });
      const empty = document.querySelector('.empty-msg');
      if (empty) empty.hidden = shown > 0;
    });
  });

  /* Artigos: barra de progresso de leitura */
  const progress = document.querySelector('.read-progress span');
  if (progress) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  /* Artigos: compartilhar no WhatsApp e copiar link */
  document.querySelectorAll('[data-share-whats]').forEach((a) => {
    a.href = 'https://wa.me/?text=' + encodeURIComponent(document.title + ' ' + location.href);
  });
  document.querySelectorAll('[data-copy-link]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        btn.textContent = 'Link copiado!';
      } catch (err) {
        btn.textContent = 'Não foi possível copiar';
      }
      setTimeout(() => { btn.textContent = 'Copiar link'; }, 2500);
    });
  });

  /* Números que "sobem" quando aparecem na tela */
  const countUp = (el) => {
    const target = Number(el.dataset.count);
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('pt-BR');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* Elementos aparecem suavemente ao rolar */
  const items = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('[data-count]');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    counters.forEach((el) => { el.textContent = el.dataset.count; });
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px 60px 0px' });  // começa a aparecer antes de entrar na tela
  items.forEach((el) => io.observe(el));

  /* Vitrine de projetos (Início): troca imagens e vídeos com transição */
  document.querySelectorAll('[data-showcase]').forEach((box) => {
    const slides = [...box.querySelectorAll('.sc-slide')];
    const dots = [...box.querySelectorAll('.sc-dots button')];
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, timer = null;
    const show = (n) => {
      clearTimeout(timer);
      slides[i].classList.remove('is-active'); dots[i] && dots[i].classList.remove('is-active');
      const v0 = slides[i].querySelector('video'); if (v0) v0.pause();
      i = (n + slides.length) % slides.length;
      const s = slides[i];
      s.classList.add('is-active'); dots[i] && dots[i].classList.add('is-active');
      if (calmo) return;
      const v = s.querySelector('video');
      if (v) {
        v.currentTime = 0;
        const p = v.play();
        v.onended = () => show(i + 1);
        if (p && p.catch) p.catch(() => { timer = setTimeout(() => show(i + 1), +s.dataset.dur || 5000); });
      } else {
        timer = setTimeout(() => show(i + 1), +s.dataset.dur || 5000);
      }
    };
    dots.forEach((d, n) => d.addEventListener('click', () => show(n)));
    show(0);
  });

  /* Ano atual no rodapé */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
