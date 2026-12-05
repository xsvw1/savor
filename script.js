/* SAVOR one-page interactions */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.getElementById('siteHeader');
  var progressBar = document.querySelector('.progress span');
  var nav = document.getElementById('primaryNav');
  var navToggle = document.getElementById('navToggle');

  /* ---------- header + scroll progress ---------- */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (progressBar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealItems.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
      io.observe(el);
    });
  }

  /* ---------- case tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.case-tab'));
  var sets = Array.prototype.slice.call(document.querySelectorAll('.case-set'));

  function activateCase(id) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-case') === String(id);
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', String(on));
    });
    sets.forEach(function (set) {
      var on = set.id === 'case-' + id;
      set.classList.toggle('is-active', on);
      if (on) {
        set.removeAttribute('hidden');
        var compare = set.querySelector('[data-compare]');
        if (compare) resetCompare(compare);
      } else {
        set.setAttribute('hidden', '');
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateCase(tab.getAttribute('data-case'));
    });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var i = tabs.indexOf(document.activeElement);
      var next = e.key === 'ArrowRight' ? (i + 1) % tabs.length : (i - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      activateCase(tabs[next].getAttribute('data-case'));
    });
  });

  /* ---------- menu sample tabs ---------- */
  var menuTabs = Array.prototype.slice.call(document.querySelectorAll('.menu-tab'));
  var menuSets = Array.prototype.slice.call(document.querySelectorAll('.menu-set'));

  function activateMenu(id) {
    menuTabs.forEach(function (tab) {
      var on = tab.getAttribute('data-menu') === String(id);
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', String(on));
    });
    menuSets.forEach(function (set) {
      var on = set.id === 'menu-' + id;
      set.classList.toggle('is-active', on);
      if (on) set.removeAttribute('hidden');
      else set.setAttribute('hidden', '');
    });
  }

  menuTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateMenu(tab.getAttribute('data-menu'));
    });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var i = menuTabs.indexOf(document.activeElement);
      var next = e.key === 'ArrowRight' ? (i + 1) % menuTabs.length : (i - 1 + menuTabs.length) % menuTabs.length;
      menuTabs[next].focus();
      activateMenu(menuTabs[next].getAttribute('data-menu'));
    });
  });

  /* ---------- before / after divider ---------- */
  var MIN = 30;
  var MAX = 70;
  var START = 50;

  function setSplit(compare, pct) {
    pct = Math.max(MIN, Math.min(MAX, pct));
    compare.style.setProperty('--split', pct + '%');
    var divider = compare.querySelector('.compare-divider');
    if (divider) {
      divider.setAttribute('aria-valuenow', String(Math.round(pct)));
      divider.setAttribute('aria-valuetext', '비포 문구 ' + Math.round(pct) + '퍼센트');
    }
  }

  function resetCompare(compare) {
    if (window.innerWidth <= 900) return;
    setSplit(compare, START);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-compare]'), function (compare) {
    var stage = compare.querySelector('.compare-stage');
    var divider = compare.querySelector('.compare-divider');
    if (!stage || !divider) return;

    var dragging = false;

    function pctFromEvent(clientX) {
      var rect = stage.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * 100;
    }

    function start(e) {
      if (window.innerWidth <= 900) return;
      dragging = true;
      divider.classList.add('is-dragging');
      if (e.pointerId !== undefined && divider.setPointerCapture) {
        try { divider.setPointerCapture(e.pointerId); } catch (err) {}
      }
      move(e);
    }
    function move(e) {
      if (!dragging) return;
      setSplit(compare, pctFromEvent(e.clientX));
    }
    function end() {
      dragging = false;
      divider.classList.remove('is-dragging');
    }

    divider.addEventListener('pointerdown', start);
    divider.addEventListener('pointermove', move);
    divider.addEventListener('pointerup', end);
    divider.addEventListener('pointercancel', end);
    window.addEventListener('pointerup', end);

    divider.addEventListener('keydown', function (e) {
      var now = parseFloat(getComputedStyle(compare).getPropertyValue('--split')) || START;
      var step = e.shiftKey ? 10 : 4;
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(compare, now - step); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(compare, now + step); }
      if (e.key === 'Home') { e.preventDefault(); setSplit(compare, MIN); }
      if (e.key === 'End') { e.preventDefault(); setSplit(compare, MAX); }
    });

    setSplit(compare, START);
  });

  window.addEventListener('resize', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-compare]'), function (compare) {
      if (window.innerWidth <= 900) {
        compare.style.removeProperty('--split');
      } else {
        var now = parseFloat(getComputedStyle(compare).getPropertyValue('--split')) || START;
        setSplit(compare, now);
      }
    });
    if (window.innerWidth > 860) closeNav();
  });

  /* ---------- smooth anchor offset (header) ---------- */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute('href');
    if (!id || id === '#') return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    var top = target.getBoundingClientRect().top + window.pageYOffset - (window.innerWidth > 860 ? 76 : 64);
    window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
  });
})();
