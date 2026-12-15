(function () {
  var grid = document.getElementById('grid');
  var box = document.getElementById('filters');
  var empty = document.getElementById('empty');
  if (!grid || !box) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('a.card[data-cat]'));
  if (empty) empty.hidden = cards.length > 0;

  var cats = [];
  cards.forEach(function (c) { if (cats.indexOf(c.dataset.cat) < 0) cats.push(c.dataset.cat); });
  if (cats.length < 2) return;           // filter baru muncul kalau ada 2 kategori atau lebih

  function show(cat) {
    cards.forEach(function (c) { c.hidden = cat !== 'all' && c.dataset.cat !== cat; });
    Array.prototype.forEach.call(box.children, function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.cat === cat));
    });
  }
  ['all'].concat(cats).forEach(function (cat) {
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.cat = cat;
    if (cat === 'all') b.innerHTML = '<span lang="id">Semua</span><span lang="en">All</span>';
    else b.textContent = cat;
    b.addEventListener('click', function () { show(cat); });
    box.appendChild(b);
  });
  box.hidden = false;
  show('all');
})();
