/* Entradas suaves ao rolar e transicoes de abas e menu.
   O conteudo so e escondido pelo proprio script: sem JS, ou com "reduzir movimento", tudo aparece normal. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver || !Element.prototype.animate) return;
  var EASE = 'cubic-bezier(.215,.61,.355,1)';
  function enter(el, delay, y, time) {
    el.animate([{ opacity: 0, transform: 'translateY(' + y + 'px)' }, { opacity: 1, transform: 'none' }],
      { duration: time || 560, delay: delay || 0, easing: EASE, fill: 'backwards' });
  }

  var SEL = [
    /* loja */ '.hero .wrap > *:not(.shelf)', '.prod', '.head', '.tabs', '.panel:not([hidden])', '.channels', '.stats > div', '.g3 > *', '.split > *', '.shot', '.alerts > *', '.g4 > *', '.cloud', '.band', '.start > *',
    /* keyra */ 'main h1', 'main h2', 'main section > p', 'main article', 'main .card', 'main table', 'main > p', 'main > ul',
    '.hero2 .wrap > *', '.hero2 > :not(.wrap)', '.stats .wrap > *', '.center', '.f', '.sec2 > *', '.dc', '.endpanel', '.hub-hero', '.hcols > *', '.tl', '.tp'
  ].join(',');

  var items = [].slice.call(document.querySelectorAll(SEL));
  /* nao anima um item que ja esta dentro de outro animado */
  items = items.filter(function (el) { return !items.some(function (o) { return o !== el && o.contains(el); }); });

  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.style.opacity = '';
      enter(e.target, Math.min(n++, 5) * 70, 14);
    });
  }, { rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { el.style.opacity = '0'; io.observe(el); });
  addEventListener('beforeprint', function () { items.forEach(function (el) { el.style.opacity = ''; }); });

  /* abas */
  document.querySelectorAll('[data-t]').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = document.getElementById(b.dataset.t);
      p.style.opacity = '';
      enter(p, 0, 8, 320);
    });
  });

  /* menu do celular */
  var burger = document.querySelector('.burger'), menu = document.querySelector('.menu');
  if (burger && menu) burger.addEventListener('click', function () {
    if (burger.getAttribute('aria-expanded') === 'true') enter(menu, 0, -8, 260);
  });
})();
