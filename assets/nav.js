/* Mobile menu. Progressive: without JS the burger stays hidden and the
   links are still in the page for crawlers and no-JS readers. */
(function () {
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (!burger || !menu) return;
  burger.hidden = false;
  function set(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
  }
  burger.addEventListener('click', function () {
    set(burger.getAttribute('aria-expanded') !== 'true');
  });
  Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) {
    a.addEventListener('click', function () { set(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') set(false);
  });
  var wide = window.matchMedia('(min-width: 901px)');
  var onChange = function () { if (wide.matches) set(false); };
  if (wide.addEventListener) wide.addEventListener('change', onChange);
  else if (wide.addListener) wide.addListener(onChange);
})();
