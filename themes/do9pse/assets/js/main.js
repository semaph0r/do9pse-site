(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('nav.top ul');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('open');
      var expanded = menu.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }
})();
