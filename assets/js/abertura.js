/* =========================================================
   CE Soluções Elétricas — ABERTURA CINEMATOGRÁFICA
   Aparece 1x por visita (na primeira página aberta).
   Para desligar: remova a linha <script src="assets/js/abertura.js">
   das páginas. Estilos em assets/css/futuro.css (bloco "ABERTURA").
   ========================================================= */
(function () {
  const html = document.documentElement;
  if (!html.classList.contains('fx-intro-on')) return;
  try { sessionStorage.setItem('fx-intro', '1'); } catch (e) {}

  /* trilhas: saem das bordas e chegam perto do centro (800,450) */
  const trilhas = [
    'M0 150 H420 L520 250 H700 L770 400',
    'M1600 120 H1180 L1080 220 H900 L830 400',
    'M0 760 H380 L480 660 H690 L770 500',
    'M1600 780 H1220 L1120 680 H910 L830 500',
    'M800 0 V170 L750 220 V370',
    'M800 900 V730 L850 680 V530',
    'M0 450 H560 L600 420 H740',
    'M1600 450 H1040 L1000 480 H860'
  ];
  const fins = [[770, 400], [830, 400], [770, 500], [830, 500], [750, 370], [850, 530], [740, 420], [860, 480]];
  let svg = '<svg class="fx-circuit" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
  trilhas.forEach((d, i) => {
    const atraso = (i * 0.07).toFixed(2);
    svg += '<path class="tr" pathLength="1" d="' + d + '" style="animation-delay:' + atraso + 's"/>';
    svg += '<path class="sp" pathLength="1" d="' + d + '" style="animation-delay:' + (0.15 + i * 0.07).toFixed(2) + 's"/>';
  });
  fins.forEach((p, i) => {
    svg += '<circle class="nd" cx="' + p[0] + '" cy="' + p[1] + '" r="6" style="transform-origin:' + p[0] + 'px ' + p[1] + 'px;animation-delay:' + (0.85 + i * 0.03).toFixed(2) + 's"/>';
  });
  svg += '</svg>';

  /* nome letra por letra (ELÉTRICAS em amarelo) */
  let i = 0;
  const palavra = (txt, cls) => '<span class="w">' + txt.split('').map((c) =>
    '<span class="l ' + (cls || '') + '" style="--i:' + (i++) + '">' + c + '</span>').join('') + '</span>';
  const nome = palavra('CE') + ' ' + palavra('SOLUÇÕES') + ' ' + palavra('ELÉTRICAS', 'y');

  const logo = 'assets/img/logo-ce.svg';
  const box = document.createElement('div');
  box.className = 'fx-intro';
  box.setAttribute('role', 'presentation');
  box.innerHTML =
    '<div class="fx-door fx-door-top"></div><div class="fx-door fx-door-bot"></div>' + svg +
    '<div class="fx-stage">' +
      '<div class="fx-breaker" aria-hidden="true"><div class="fx-slot"><div class="fx-lever"></div></div>' +
        '<div class="fx-state"><span class="off">OFF</span><span class="on">ON</span></div></div>' +
      '<div class="fx-brand" aria-hidden="true">' +
        '<div class="fx-logo"><img class="main" src="' + logo + '" alt=""><img class="g1" src="' + logo + '" alt=""><img class="g2" src="' + logo + '" alt=""></div>' +
        '<div class="fx-name">' + nome + '</div>' +
        '<div class="fx-tagline">ENERGIA · AUTOMAÇÃO · EDUCAÇÃO</div>' +
      '</div>' +
    '</div>' +
    '<div class="fx-flash"></div>';
  document.body.appendChild(box);

  const timers = [];
  const em = (ms, fn) => timers.push(setTimeout(fn, ms));
  const add = (c) => box.classList.add(c);
  let fim = false;

  const abrir = () => {
    if (fim) return; fim = true;
    timers.forEach(clearTimeout);
    add('is-seam');
    setTimeout(() => {
      add('is-open');
      html.classList.remove('fx-intro-on');   // site aparece por trás das portas
    }, 260);
    setTimeout(() => box.remove(), 1300);
  };

  em(1950, () => add('is-on'));                                   // alavanca sobe
  em(2200, () => { add('is-flash'); add('is-shake'); add('is-logo'); });
  em(4000, abrir);                                                // portas abrem

  addEventListener('keydown', (e) => { if (e.key === 'Escape') abrir(); }, { once: true });
})();
