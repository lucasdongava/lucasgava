/* FAQ: abre e fecha deslizando a altura. Sem JS, ou com "reduzir movimento", o <details> funciona normal. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  var EASE = 'cubic-bezier(.32,.72,0,1)';
  document.querySelectorAll('.faq details').forEach(function (d) {
    var head = d.querySelector('summary'), body = d.querySelector('p'), anim = null;
    var opening = d.open;
    d.classList.toggle('is-open', d.open);

    head.addEventListener('click', function (e) {
      e.preventDefault();
      var from = d.offsetHeight;      /* altura atual, mesmo no meio de uma animacao */
      if (anim) anim.cancel();
      opening = !opening;
      d.classList.toggle('is-open', opening);
      d.style.height = '';
      d.open = true;                  /* precisa estar aberto para medir e para animar o fechamento */
      var cs = getComputedStyle(d);
      var closed = head.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      var to = opening ? d.offsetHeight : closed;
      d.style.overflow = 'hidden';
      anim = d.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 480, easing: EASE });
      body.animate(opening
        ? [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }]
        : [{ opacity: 1 }, { opacity: 0 }],
        { duration: opening ? 480 : 220, easing: 'ease', fill: opening ? 'none' : 'forwards' });
      anim.onfinish = function () {
        d.open = opening;
        d.style.overflow = '';
        body.getAnimations().forEach(function (a) { a.cancel(); });
        anim = null;
      };
    });
  });
})();
