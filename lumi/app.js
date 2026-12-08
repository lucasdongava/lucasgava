(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var can = !calm && window.IntersectionObserver && Element.prototype.animate;
  var EASE = 'cubic-bezier(.32,.72,0,1)';

  /* o banner ocupa exatamente o resto da primeira tela, abaixo da faixa */
  var fic = document.querySelector('.fic');
  function fit() { document.documentElement.style.setProperty('--fic', fic.offsetHeight + 'px'); }
  fit();
  addEventListener('resize', fit);

  function once(els, fn, opt) {
    var io = new IntersectionObserver(function (es) {
      var n = 0;
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target, n++); } });
    }, opt);
    els.forEach(function (el) { io.observe(el); });
  }
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  var nav = document.querySelector('.nav'), hero = document.querySelector('.hero');

  /* frase que acende conforme a leitura */
  var line = document.getElementById('statement');
  line.innerHTML = line.textContent.trim().split(' ').map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
  var words = [].slice.call(line.children);

  /* entradas */
  if (can) {
    document.documentElement.classList.add('js');
    once(all('.rise, .reveal, .float'), function (el) { el.classList.add('in'); }, { threshold: .2 });
    once(all('.scene.mini'), function (el) { el.classList.add('on'); }, { threshold: .35 });
  }

  /* rolagem: topo, profundidade, frase e etapas */
  var layers = all('[data-par]'), chapters = all('.chapter'), scenes = all('.scene.big');
  var waiting = false;
  function paint() {
    waiting = false;
    var vh = innerHeight;
    document.documentElement.style.setProperty('--navtop', Math.max(0, fic.offsetHeight - scrollY) + 'px');
    nav.classList.toggle('solid', hero.getBoundingClientRect().bottom <= 70);
    var cur = 0;
    chapters.forEach(function (c, i) { if (c.getBoundingClientRect().top < vh * .55) cur = i; });
    chapters.forEach(function (c, i) { c.classList.toggle('on', i === cur); scenes[i].classList.toggle('on', i === cur && c.getBoundingClientRect().top < vh * .8); });
    if (calm) return;
    /* o card do banner recua e esmaece enquanto sai da tela */
    var out = Math.max(0, Math.min(1, scrollY / (hero.offsetHeight + 60)));
    out = out * out * (3 - 2 * out);
    hero.style.scale = 1 - out * .07;
    hero.style.opacity = 1 - out * .85;
    var wide = innerWidth > 900;
    layers.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var d = (r.top + r.height / 2 - vh / 2) * +el.dataset.par;
      el.style.translate = wide ? '0 ' + d.toFixed(1) + 'px' : '';
    });
    var lr = line.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (vh * .9 - lr.top) / (vh * .55 + lr.height * .5)));
    words.forEach(function (w, i) { w.classList.toggle('lit', i < p * words.length); });
  }
  function ask() { if (!waiting) { waiting = true; requestAnimationFrame(paint); } }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  paint();


  /* roda de cuidados: abre em leque a partir do topo e depois gira, com os textos em pe */
  var wheel = document.querySelector('.scene-wheel'), sats = all('.sat'), core = document.querySelector('.core');
  function turn(el, from, to, opt) { return el.animate([{ rotate: from + 'deg' }, { rotate: to + 'deg' }], opt); }
  function spin() {
    var IN = 'cubic-bezier(.65,0,.35,1)';
    sats.forEach(function (s, i) {
      var a = +s.dataset.a, opt = { duration: 2000, delay: 120 + i * 80, easing: IN, fill: 'both' };
      turn(s, 0, a, opt);
      turn(s.querySelector('.level'), 0, -a, opt);
    });
    core.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 1360, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
    [[wheel, 1]].concat(all('.scene-wheel .dot').map(function (d) { return [d, -1]; })).forEach(function (p) {
      var el = p[0], k = p[1];
      var start = turn(el, 0, 7.2 * k, { duration: 2400, delay: 360, easing: 'cubic-bezier(.333,0,.667,.333)', fill: 'forwards' });
      start.onfinish = function () { turn(el, 7.2 * k, 367.2 * k, { duration: 60000, iterations: Infinity }); };
    });
  }
  if (can) once([wheel], spin, { threshold: .35 });
  else sats.forEach(function (s) {
    s.style.rotate = s.dataset.a + 'deg';
    s.querySelector('.level').style.rotate = -s.dataset.a + 'deg';
  });

  /* assistente: demonstracao, nao responde sobre saude */
  var form = document.getElementById('ask'), q = document.getElementById('q'), reply = document.getElementById('reply');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!q.value.trim()) { q.focus(); return; }
    reply.textContent = 'This is a design demo, so nothing was sent or analysed. For a real concern, talk to a health professional. In an emergency, call your local emergency number.';
  });
  q.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
  });
  /* camera e microfone: so demonstracao, nao pede permissao nem envia nada */
  all('[data-demo]').forEach(function (b) {
    b.addEventListener('click', function () { reply.textContent = 'Design demo: no camera, microphone or upload is used here.'; });
  });

  /* exemplos digitados no campo */
  if (!calm) {
    var list = ['Is this mole normal?', 'I have had a headache since yesterday...', 'My skin is dry and itchy...', 'I want to talk about my cycle...'];
    var i = 0, n = 0, del = false;
    (function type() {
      var s = list[i];
      n += del ? -1 : 1;
      q.placeholder = s.slice(0, n) || ' ';
      var wait = del ? 22 : 52;
      if (!del && n === s.length) { del = true; wait = 1800; }
      else if (del && n === 0) { del = false; i = (i + 1) % list.length; wait = 400; }
      setTimeout(type, wait);
    })();
  }

  /* perguntas abrem e fecham com suavidade */
  all('.faq details').forEach(function (d) {
    var sm = d.querySelector('summary'), run = null;
    sm.addEventListener('click', function (e) {
      e.preventDefault();
      var opening = !d.classList.contains('is-open');
      var from = d.offsetHeight;
      if (run) run.cancel();
      d.classList.toggle('is-open', opening);
      if (calm || !d.animate) { d.open = opening; return; }
      d.open = true;
      var to = opening ? d.offsetHeight : sm.offsetHeight + parseFloat(getComputedStyle(d).borderTopWidth) + parseFloat(getComputedStyle(d).borderBottomWidth);
      run = d.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 450, easing: EASE });
      run.onfinish = function () { d.open = opening; run = null; };
    });
  });
})();
