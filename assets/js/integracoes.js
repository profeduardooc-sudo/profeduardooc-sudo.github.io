/* =====================================================================
   Integrações do site (WhatsApp, e-mail, redes, compra, formulários,
   Reels, YouTube, Google Analytics + aviso de cookies).
   Os valores vêm de assets/js/config.js — não é preciso mexer aqui.
   ===================================================================== */
(function () {
  const C = window.SITE_CONFIG || {};
  const PH_WA = '5521900000000';
  const PH_WA_TEXT = '(21) 90000-0000';
  const PH_MAIL = 'contato@seudominio.com.br';
  const page = location.pathname.split('/').pop() || 'index.html';
  const wa = C.whatsapp || {};
  const waNumber = String(wa.numero || '').replace(/\D/g, '');
  const ICONS = (document.querySelector('use[href*="icons.svg"]') || { getAttribute: () => 'assets/img/icons.svg#' })
    .getAttribute('href').split('#')[0];

  /* ---------- utilidades ---------- */
  const removeProv = (el) => el.querySelectorAll('.prov').forEach((p) => p.remove());
  const replaceText = (root, from, to) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue.includes(from)) n.nodeValue = n.nodeValue.split(from).join(to);
    }
  };
  const formatPhone = (n) => {
    const m = n.replace(/^55/, '').match(/^(\d{2})(\d{4,5})(\d{4})$/);
    return m ? '(' + m[1] + ') ' + m[2] + '-' + m[3] : n;
  };
  const icon = (name) => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', ICONS + '#' + name);
    svg.appendChild(use);
    return svg;
  };
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const track = (name, params) => { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); };

  /* ---------- 1. WhatsApp ---------- */
  const defaultMsg = () => {
    if (page.startsWith('servicos')) return wa.mensagemOrcamento || wa.mensagemPadrao;
    if (page.startsWith('cursos')) return wa.mensagemCursos || wa.mensagemPadrao;
    return wa.mensagemPadrao;
  };
  const waLink = (msg) => 'https://wa.me/' + (waNumber || PH_WA) + (msg ? '?text=' + encodeURIComponent(msg) : '');

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => {
    // Mantém a mensagem que o link já tiver; senão usa a "ficha" do botão ou da página
    const txt = new URL(a.href).searchParams.get('text');
    a.href = waLink(txt || a.dataset.waMsg || defaultMsg());
    if (waNumber) {
      removeProv(a);
      replaceText(a, PH_WA_TEXT, formatPhone(waNumber));
    }
  });

  /* ---------- 2. E-mail ---------- */
  if (C.email) {
    document.querySelectorAll('a[href^="mailto:' + PH_MAIL + '"]').forEach((a) => {
      a.href = 'mailto:' + C.email;
      removeProv(a);
      replaceText(a, PH_MAIL, C.email);
    });
    replaceText(document.body, PH_MAIL, C.email);
  }

  /* ---------- 3. Redes sociais ---------- */
  const redes = C.redes || {};
  document.querySelectorAll('[data-social]').forEach((a) => {
    const url = redes[a.dataset.social];
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      removeProv(a);
    } else if (a.closest('.socials')) {
      a.hidden = true; // ícone do rodapé some até ter o link
    } else {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const old = a.innerHTML;
        a.textContent = 'Em breve!';
        setTimeout(() => { a.innerHTML = old; }, 1800);
      });
    }
  });

  /* ---------- 4. Links de compra ---------- */
  const compra = C.linksDeCompra || {};
  document.querySelectorAll('[data-buy]').forEach((a) => {
    // Se o botão já tem um link de pagamento no HTML, ele vale mesmo sem config
    const fixo = a.getAttribute('href');
    const url = compra[a.dataset.buy] || (fixo && fixo !== '#' ? fixo : '');
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
    } else if (a.hasAttribute('data-optional')) {
      // Plataforma ainda sem link (ex.: Hotmart em aprovação): mostra "em breve"
      a.removeAttribute('href');
      a.removeAttribute('target');
      a.classList.add('is-pending');
      a.setAttribute('aria-disabled', 'true');
      a.firstChild.textContent = a.firstChild.textContent.replace('Comprar na ', '').trim() + ' · em breve ';
    } else {
      a.href = 'cursos.html#lista-espera';
      a.removeAttribute('target');
    }
  });

  /* ---------- 5. Esconder avisos "provisório" de itens já configurados ---------- */
  const has = (key) => {
    const v = C[key];
    return Array.isArray(v) ? v.length > 0 : !!v;
  };
  document.querySelectorAll('[data-hide-when]').forEach((e) => {
    if (has(e.dataset.hideWhen)) e.remove();
  });

  /* ---------- 6. Reels do Instagram ---------- */
  const reels = (C.reels || []).filter((r) => r && r.url);
  const TAGS = { 'nr-10': 'tag-red', 'nbr 5410': 'tag-blue', 'automação': 'tag-green', 'educação': 'tag-yellow', 'dicas': 'tag-navy' };
  const tagClass = (t) => TAGS[String(t || '').toLowerCase()] || 'tag-blue';

  // Página inicial: cartões que abrem o Reel no Instagram (mais leve)
  const homeReels = document.querySelector('[data-reels="cards"]');
  if (homeReels && reels.length) {
    const cards = homeReels.querySelectorAll('.reel');
    cards.forEach((card, i) => {
      const r = reels[i];
      if (!r) { card.remove(); return; }
      card.href = r.url;
      const cap = card.querySelector('.reel-cap');
      cap.textContent = '';
      if (r.tag) cap.appendChild(el('span', 'tag ' + tagClass(r.tag), r.tag));
      cap.appendChild(document.createTextNode(r.titulo || 'Assistir no Instagram'));
    });
  }

  // Página Conteúdos: Reels incorporados de verdade
  const embedReels = document.querySelector('[data-reels="embed"]');
  if (embedReels && reels.length) {
    embedReels.textContent = '';
    embedReels.classList.add('reels-embed');
    reels.forEach((r) => {
      const q = el('blockquote', 'instagram-media');
      q.setAttribute('data-instgrm-permalink', r.url);
      q.setAttribute('data-instgrm-version', '14');
      const a = el('a', null, r.titulo || 'Ver este Reel no Instagram');
      a.href = r.url;
      a.target = '_blank';
      a.rel = 'noopener';
      q.appendChild(a);
      embedReels.appendChild(q);
    });
    // só carrega o script do Instagram quando a seção aparece na tela
    const loadIg = () => {
      if (document.getElementById('ig-embed')) return;
      const s = el('script');
      s.id = 'ig-embed';
      s.async = true;
      s.src = 'https://www.instagram.com/embed.js';
      document.body.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => {
        if (ents.some((x) => x.isIntersecting)) { loadIg(); io.disconnect(); }
      }, { rootMargin: '300px' });
      io.observe(embedReels);
    } else {
      loadIg();
    }
  }

  /* ---------- 7. YouTube (carrega o vídeo só ao clicar = site rápido) ---------- */
  const videos = (C.youtube || []).filter((v) => v && v.id);
  const ytLite = (v) => {
    const wrap = el('div', 'yt-frame');
    const b = el('button', 'yt-lite');
    b.type = 'button';
    b.style.backgroundImage = 'url(https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg)';
    b.setAttribute('aria-label', 'Assistir: ' + (v.titulo || 'vídeo'));
    const play = el('span', 'yt-big-play');
    play.appendChild(icon('i-play'));
    b.appendChild(play);
    if (v.titulo) b.appendChild(el('span', 'yt-lite-title', v.titulo));
    b.addEventListener('click', () => {
      const f = el('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1&rel=0';
      f.title = v.titulo || 'Vídeo do YouTube';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      b.replaceWith(f);
      track('video_play', { video: v.titulo || v.id });
    });
    wrap.appendChild(b);
    return wrap;
  };
  const ytFeatured = document.querySelector('[data-youtube="featured"]');
  if (ytFeatured && videos.length) {
    ytFeatured.textContent = '';
    ytFeatured.appendChild(ytLite(videos[0]));
  }
  const ytList = document.querySelector('[data-youtube="list"]');
  if (ytList && videos.length > 1) {
    videos.slice(1).forEach((v) => ytList.appendChild(ytLite(v)));
    ytList.hidden = false;
  }

  /* ---------- 8. Formulários ---------- */
  const LABELS = {
    nome: 'Nome', email: 'E-mail', whatsapp: 'WhatsApp', servico: 'Serviço', assunto: 'Assunto',
    cidade: 'Cidade/bairro', mensagem: 'Mensagem', interesse: 'Interesses'
  };
  const SUBJECTS = { orcamento: 'Pedido de orçamento', contato: 'Nova mensagem', lista: 'Lista de espera' };
  const web3key = (C.formulario || {}).web3formsKey;

  document.querySelectorAll('form[data-form]').forEach((form) => {
    // campo invisível anti-robô
    const hp = el('input', 'hp');
    hp.type = 'checkbox';
    hp.name = 'botcheck';
    hp.tabIndex = -1;
    hp.setAttribute('aria-hidden', 'true');
    hp.autocomplete = 'off';
    form.appendChild(hp);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      const btn = form.querySelector('button[type="submit"]');
      const show = (msg, ok) => {
        status.textContent = msg;
        status.hidden = false;
        status.classList.toggle('is-error', !ok);
      };
      const fd = new FormData(form);
      if (fd.get('botcheck')) return;

      const tipo = form.dataset.form;
      const assunto = SUBJECTS[tipo] || 'Mensagem';
      const data = {};
      fd.forEach((v, k) => {
        if (k === 'botcheck' || !String(v).trim()) return;
        data[k] = data[k] ? data[k] + ', ' + v : String(v);
      });

      if (web3key) {
        const oldHtml = btn.innerHTML;
        btn.disabled = true;
        btn.textContent = 'Enviando…';
        try {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(Object.assign({
              access_key: web3key,
              subject: assunto + ' pelo site',
              from_name: 'Site Eduardo Siqueira'
            }, data))
          });
          const json = await res.json();
          if (!json.success) throw new Error(json.message);
          show('Mensagem enviada! Eu respondo pessoalmente em breve.', true);
          form.reset();
          track('formulario_enviado', { tipo: tipo });
        } catch (err) {
          show('Não foi possível enviar agora. Tente de novo ou fale comigo pelo WhatsApp.', false);
        }
        btn.disabled = false;
        btn.innerHTML = oldHtml;
      } else {
        // sem chave do Web3Forms: monta a mensagem e abre o WhatsApp
        const lines = ['*' + assunto + ' (pelo site)*'];
        Object.keys(data).forEach((k) => lines.push('*' + (LABELS[k] || k) + ':* ' + data[k]));
        window.open(waLink(lines.join('\n')), '_blank', 'noopener');
        show('Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar!', true);
        track('formulario_whatsapp', { tipo: tipo });
      }
    });
  });

  /* ---------- 9. Medir cliques importantes (Analytics) ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.href.includes('wa.me/')) track('clique_whatsapp', { pagina: page });
    if (a.dataset.buy) track('clique_comprar', { produto: a.dataset.buy });
    if (a.dataset.social) track('clique_rede', { rede: a.dataset.social });
  });

  /* ---------- 10. Google Analytics + aviso de cookies (LGPD) ---------- */
  const GA = C.googleAnalytics;
  const KEY = 'cookies-consentimento';
  const getConsent = () => { try { return localStorage.getItem(KEY); } catch (err) { return null; } };
  const setConsent = (v) => { try { localStorage.setItem(KEY, v); } catch (err) { /* navegador sem armazenamento */ } };

  const loadGA = () => {
    if (!GA || window.__gaLoaded) return;
    window.__gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA);
    const s = el('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA);
    document.head.appendChild(s);
  };

  const showBanner = () => {
    if (document.querySelector('.cookie-banner')) return;
    const bar = el('div', 'cookie-banner');
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Aviso de cookies');
    const p = el('p');
    p.appendChild(document.createTextNode('Uso cookies de estatística (Google Analytics) para entender quais conteúdos são mais úteis. Você aceita? '));
    const link = el('a', null, 'Saiba mais');
    link.href = 'privacidade.html';
    p.appendChild(link);
    const actions = el('div', 'cookie-actions');
    const no = el('button', 'btn btn-ghost btn-sm', 'Recusar');
    const yes = el('button', 'btn btn-yellow btn-sm', 'Aceitar');
    no.type = yes.type = 'button';
    no.addEventListener('click', () => { setConsent('nao'); bar.remove(); document.body.classList.remove('has-cookie-banner'); });
    yes.addEventListener('click', () => { setConsent('sim'); bar.remove(); document.body.classList.remove('has-cookie-banner'); loadGA(); });
    actions.append(no, yes);
    bar.append(p, actions);
    document.body.appendChild(bar);
    document.body.classList.add('has-cookie-banner');
  };

  if (GA) {
    const c = getConsent();
    if (c === 'sim') loadGA();
    else if (!c) showBanner();
    // link no rodapé para mudar a escolha
    const fb = document.querySelector('.footer-bottom');
    if (fb) {
      const btn = el('button', 'cookie-link', 'Preferências de cookies');
      btn.type = 'button';
      btn.addEventListener('click', showBanner);
      fb.appendChild(btn);
    }
  }
})();
