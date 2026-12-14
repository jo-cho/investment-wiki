(function () {
  function init() {
    document.querySelectorAll('[data-tax-demo]').forEach(function (box) {
      if (box.dataset.ready) return;
      box.dataset.ready = 'true';
      const gross = box.querySelector('[data-gross]');
      const rate = box.querySelector('[data-rate]');
      function update() {
        const g = Math.min(1e12, Math.max(0, Number(gross.value) || 0));
        const r = Math.min(100, Math.max(0, Number(rate.value) || 0));
        const tax = Math.round(g * r / 100);
        box.querySelector('[data-tax]').textContent = tax.toLocaleString('ko-KR') + '원';
        box.querySelector('[data-net]').textContent = (g - tax).toLocaleString('ko-KR') + '원';
        box.querySelector('[data-tax-bar]').style.width = r + '%';
        box.querySelector('[data-net-bar]').style.width = (100-r) + '%';
      }
      gross.addEventListener('input', update);
      rate.addEventListener('input', update);
      update();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
