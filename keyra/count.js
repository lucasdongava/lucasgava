/* Contagem animada dos numeros de destaque (.stats), uma vez, quando aparecem na tela.
   Sem JS ou com "reduzir movimento", o valor final ja esta escrito no HTML. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return;
  var items = [];
  document.querySelectorAll('.stats *').forEach(function (el) {
    if (el.children.length) return;
    var m = el.textContent.trim().match(/^(\D*)(\d+)(.*)$/);
    /* so o numero grande: ignora legendas como "AES and ChaCha20" */
    if (!m || m[1].length > 1 || m[3].length > 5) return;
    var to = +m[2];
    /* ano comeca perto (1980 -> 2003) e o zero conta para baixo (9 -> 0) */
    var from = to === 0 ? 9 : (to > 1900 && to < 2100 ? to - 23 : 0);
    items.push({ el: el, pre: m[1], post: m[3], from: from, to: to, final: el.textContent });
  });
  if (!items.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var it = items.filter(function (i) { return i.el === e.target; })[0], t0 = null, DUR = 1600;
      requestAnimationFrame(function step(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / DUR), k = 1 - Math.pow(1 - p, 3);
        it.el.textContent = p === 1 ? it.final : it.pre + Math.round(it.from + (it.to - it.from) * k) + it.post;
        if (p < 1) requestAnimationFrame(step);
      });
    });
  }, { rootMargin: '0px 0px -40px 0px' });

  items.forEach(function (it) {
    it.el.style.fontVariantNumeric = 'tabular-nums';
    it.el.textContent = it.pre + it.from + it.post;
    io.observe(it.el);
  });
})();
