/* ============================================================
   Dra. Raíssa de Alexandria — interações
   ============================================================ */
(function () {
  'use strict';

  /* ---- Nav: estado ao rolar ---- */
  var nav = document.querySelector('.nav');
  var wa = document.querySelector('.wa-float');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('scrolled', y > 40);
    if (wa) wa.classList.toggle('show', y > 480);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Menu mobile ---- */
  var toggle = document.querySelector('.menu-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    function setMenuOpen(open) {
      links.classList.toggle('open', open);
      toggle.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }

    toggle.addEventListener('click', function () {
      setMenuOpen(!links.classList.contains('open'));
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) setMenuOpen(false);
    });
  }

  /* ---- Revelações ao rolar ---- */
  var reveals = document.querySelectorAll('.reveal');
  function revealInView() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach(function (el) {
      if (el.classList.contains('in')) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add('in');
    });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    // Fallback caso o observer não dispare (ex.: render headless)
    revealInView();
    window.addEventListener('load', revealInView);
    window.addEventListener('scroll', revealInView, { passive: true });
    setTimeout(function () {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }, 2600);
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Parallax suave do retrato ---- */
  var mqMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  var parallaxEls = document.querySelectorAll('[data-parallax]');
  if (mqMotion.matches && parallaxEls.length) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var y = window.scrollY || window.pageYOffset;
          parallaxEls.forEach(function (el) {
            var speed = parseFloat(el.getAttribute('data-parallax')) || 0.05;
            el.style.transform = 'translateY(' + (-y * speed) + 'px)';
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---- FAQ accordion ---- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        var oa = other.querySelector('.faq-a');
        oa.style.maxHeight = null;
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Ano no rodapé ---- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
