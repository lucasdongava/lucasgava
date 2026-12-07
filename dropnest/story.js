/* Ilustracoes animadas em ciclo (Dropnest). So mexe em opacidade, escala e recorte;
   com "reduzir movimento" nada roda e tudo aparece parado. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  function all(sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); }

  /* roda "frames" em cada item, um depois do outro, dentro de um ciclo de "total" ms.
     frames: lista de [momento em ms a partir da vez do item, estilos] */
  function seq(items, total, start, step, frames) {
    items.forEach(function (el, i) {
      var t0 = start + i * step, kf = frames.map(function (f) {
        var k = { offset: Math.min(1, (t0 + f[0]) / total) };
        for (var p in f[1]) k[p] = f[1][p];
        return k;
      });
      var first = Object.assign({}, kf[0], { offset: 0 }), last = Object.assign({}, kf[kf.length - 1], { offset: 1 });
      el.animate([first].concat(kf, [last]), { duration: total, iterations: Infinity, easing: 'linear' });
    });
  }
  /* aparece quando chega a vez e some no fim do ciclo */
  function appear(items, total, start, step) {
    items.forEach(function (el, i) {
      var t = (start + i * step) / total;
      el.animate([
        { opacity: 0, transform: 'translateY(6px)', offset: 0 },
        { opacity: 0, transform: 'translateY(6px)', offset: t },
        { opacity: 1, transform: 'none', offset: t + 380 / total },
        { opacity: 1, transform: 'none', offset: 0.93 },
        { opacity: 0, transform: 'none', offset: 1 }
      ], { duration: total, iterations: Infinity });
    });
  }
  /* efeito de digitacao: revela da esquerda para a direita */
  function type(items, total, start, step) {
    items.forEach(function (el, i) {
      var t = (start + i * step) / total;
      el.animate([
        { clipPath: 'inset(0 100% 0 0)', offset: 0 },
        { clipPath: 'inset(0 100% 0 0)', offset: t, easing: 'steps(14)' },
        { clipPath: 'inset(0 0% 0 0)', offset: t + 900 / total },
        { clipPath: 'inset(0 0% 0 0)', offset: 1 }
      ], { duration: total, iterations: Infinity });
    });
  }
  var PULSE = [[0, { transform: 'scale(1)' }], [180, { transform: 'scale(1.1)' }], [440, { transform: 'scale(1)' }]];
  var PRESS = [[0, { transform: 'translateY(0)' }], [130, { transform: 'translateY(3px)' }], [900, { transform: 'translateY(3px)' }], [1050, { transform: 'translateY(0)' }]];

  /* ---------- Dropnest ---------- */
  /* venda > custo > pagamento > envio > lucro */
  all('.panel .rows').forEach(function (r) { appear(all(':scope > div', r), 7000, 300, 800); });
  all('.demo').forEach(function (d) {
    var rows = all('.rows > div', d), chips = all('.chip', d), icons = all('.icons > span', d), go = all('.btn', d);
    if (rows.length) appear(rows, 6500, 300, 650);
    if (chips.length) appear(chips, 6500, rows.length ? 2500 : 200, 350);
    if (icons.length) seq(icons, 4200, 200, 320, PULSE);
    if (go.length) seq(go, 4200, 1600, 0, [[0, { transform: 'scale(1)' }], [150, { transform: 'scale(.95)' }], [400, { transform: 'scale(1)' }]]);
  });
  appear(all('.orders tbody tr'), 8000, 400, 700);
  appear(all('.alerts .card > *'), 8000, 3400, 300);

  /* ---------- outros ---------- */
  seq(all('.v-keys kbd'), 5200, 300, 160, PRESS);
  type(all('.v-form span'), 5200, 1100, 1000);
  type(all('.v-pw'), 4600, 200, 0);
  seq(all('.v-meter i'), 4600, 900, 140, [[0, { opacity: 0.15 }], [200, { opacity: 1 }], [2600, { opacity: 1 }], [2900, { opacity: 0.15 }]]);
  seq(all('.v-tags > *'), 4800, 300, 600, PULSE);
  seq(all('.v-flow i'), 4200, 300, 700, PULSE);
  seq(all('.v-usb'), 4000, 400, 0, [[0, { transform: 'translateX(-16px)' }], [600, { transform: 'translateX(0)' }], [2800, { transform: 'translateX(0)' }], [3400, { transform: 'translateX(-16px)' }]]);
  /* passos da seguranca acendem em ordem */
  seq(all('.st'), 6400, 200, 1400, [[0, { opacity: 0.4 }], [300, { opacity: 1 }], [1300, { opacity: 1 }], [1700, { opacity: 0.4 }]]);
})();
