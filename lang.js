(function () {
  var buttons = document.querySelectorAll('[data-set]');
  function set(lang) {
    document.documentElement.lang = lang;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.set === lang)); });
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  set(saved || (/^(id|ms)/i.test(navigator.language) ? 'id' : 'en'));
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      set(b.dataset.set);
      try { localStorage.setItem('lang', b.dataset.set); } catch (e) {}
    });
  });
})();
