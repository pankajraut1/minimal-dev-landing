'use strict';

(function () {
  var storageKey = 'theme';
  var root = document.documentElement;
  var toggle = document.querySelector('[data-theme-toggle]');
  var year = document.getElementById('year');

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  function getTheme() {
    var t = root.dataset.theme;
    return (t === 'dark' || t === 'light') ? t : 'light';
  }

  function setTheme(next) {
    root.dataset.theme = next;

    if (toggle) {
      toggle.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
    }

    try {
      localStorage.setItem(storageKey, next);
    } catch (_) {
      // Non-obvious: localStorage can be blocked in some privacy modes; we still function without persistence.
    }
  }

  // Initialize toggle state from current dataset theme.
  if (toggle) {
    toggle.setAttribute('aria-pressed', getTheme() === 'dark' ? 'true' : 'false');
    toggle.addEventListener('click', function () {
      setTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  // Scroll reveal: IntersectionObserver is lightweight and avoids scroll handlers.
  var animated = Array.prototype.slice.call(document.querySelectorAll('[data-animate]'));
  if (animated.length) {
    var prefersReduced = false;
    try {
      prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {}

    if (prefersReduced) {
      animated.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { root: null, threshold: 0.15 });

      animated.forEach(function (el) { io.observe(el); });
    } else {
      // Fallback for older browsers.
      animated.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }
})();
