/* Seoulfie concept: motion. The page is fully readable without this file. */
(function () {
  'use strict';
  var body = document.body;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function done() { body.classList.remove('is-loading'); }
  if (reduce || !window.gsap) {
    document.querySelectorAll('.fill-text').forEach(function (p) { p.style.color = ''; });
    done(); return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  /* smooth scroll */
  var lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var el = document.querySelector(id); if (!el) return;
      e.preventDefault(); lenis.scrollTo(el, { offset: id === '#book' ? -90 : 0 });
    });
  });

  /* ---------- loader: one camera flash, then the poster builds ---------- */
  var safety = setTimeout(function () { intro.progress(1); done(); }, 6000);
  var heroSplit = new SplitText('.hero-word', { type: 'chars' });
  var intro = gsap.timeline({ paused: true });
  intro
    .from('.loader-icon', { scale: .6, opacity: 0, duration: .6, ease: 'back.out(2)' })
    .to('.flash', { opacity: 1, duration: .08, ease: 'none' }, '+=.25')
    .add(function () { document.querySelector('.loader').style.background = 'transparent'; document.querySelector('.loader-icon').style.opacity = 0; })
    .to('.flash', { opacity: 0, duration: .7, ease: 'power2.out' })
    .add(function () { clearTimeout(safety); done(); }, '-=.5')
    .from(heroSplit.chars, { yPercent: 110, opacity: 0, duration: 1, ease: 'expo.out', stagger: .045 }, '-=.6')
    .from('.hero-from', { opacity: 0, y: 12, duration: .6 }, '<.2')
    .from('.hero-script', { opacity: 0, scale: .82, rotate: -16, duration: 1.1, ease: 'expo.out' }, '<.25')
    .from('.rolls > span', { scaleY: 0, duration: 1, ease: 'expo.inOut', stagger: { each: .05, from: 'random' } }, '<.1')
    .from('.rolls-open', { opacity: 0, x: -20, duration: .6 }, '-=.4')
    .from('.card-ftry', { yPercent: 70, rotate: 8, opacity: 0, duration: 1.1, ease: 'expo.out' }, '-=.5')
    .from('.lights', { opacity: 0, y: 20, duration: .8 }, '<.2')
    .from('.hero-foot > *', { opacity: 0, y: 20, duration: .7, stagger: .08 }, '<.1')
    .from('.nav', { yPercent: -100, duration: .7, ease: 'expo.out', clearProps: 'transform' }, '<');
  var start = function () { intro.play(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else window.addEventListener('load', start);

  /* hero parallax on scroll */
  gsap.to('.hero-script', { yPercent: -40, rotate: -2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.card-ftry', { yPercent: -30, rotate: -4, ease: 'none', scrollTrigger: { trigger: '.rolls', start: 'top 60%', end: 'bottom top', scrub: true } });

  /* ---------- headings: masked line reveal ---------- */
  document.fonts.ready.then(function () {
    document.querySelectorAll('h2.split').forEach(function (h) {
      var s = new SplitText(h, { type: 'lines', linesClass: 'line' });
      var inner = s.lines.map(function (l) { var w = document.createElement('span'); w.style.display = 'block'; while (l.firstChild) w.appendChild(l.firstChild); l.appendChild(w); return w; });
      gsap.from(inner, { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: h, start: 'top 85%' } });
    });

    /* statement: words fill in as you scroll */
    var ft = document.querySelector('.fill-text');
    var ws = new SplitText(ft, { type: 'words', wordsClass: 'w' });
    gsap.to(ws.words, { color: '#201b18', stagger: .1, ease: 'none', scrollTrigger: { trigger: ft, start: 'top 75%', end: 'bottom 45%', scrub: true } });
    ScrollTrigger.refresh();
  });

  /* ---------- image mask reveals + parallax ---------- */
  gsap.utils.toArray('.how-imgs .mask, .room-img').forEach(function (m) {
    gsap.fromTo(m, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: m, start: 'top 85%' } });
  });
  gsap.to('.how-imgs .m2', { yPercent: -16, ease: 'none', scrollTrigger: { trigger: '.how-imgs', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.utils.toArray('.para').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.utils.toArray('.how-row, .addons dl div, .facts div').forEach(function (r) {
    gsap.from(r, { opacity: 0, y: 30, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: r, start: 'top 90%' } });
  });
  gsap.from('.chips', { autoAlpha: 0, y: 20, duration: .6, stagger: .04, ease: 'expo.out', scrollTrigger: { trigger: '.chips', start: 'top 88%' } });
  gsap.from('.bd-stage figure', { y: 80, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.bd-stage', start: 'top 85%' } });
  gsap.from('.pkg-card', { y: 80, rotate: -3, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.pkg-card', start: 'top 85%' } });
  gsap.from('.book', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.book', start: 'top 88%' } });

  /* ---------- pinned horizontal: who shoots here (desktop) ---------- */
  ScrollTrigger.matchMedia({
    '(min-width: 901px)': function () {
      var track = document.querySelector('.who-track');
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      gsap.to(track, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: '.who', pin: '.who-pin', start: 'top top', end: function () { return '+=' + dist(); }, scrub: 1, invalidateOnRefresh: true } });
    }
  });

  /* ---------- velocity marquee ---------- */
  var track = document.querySelector('.marquee-track');
  var half = function () { return track.scrollWidth / 2; };
  var mx = 0, vel = 0;
  ScrollTrigger.create({ onUpdate: function (s) { vel = gsap.utils.clamp(-30, 30, s.getVelocity() / 120); } });
  gsap.ticker.add(function () {
    mx -= 1.1 + Math.abs(vel); vel *= .92;
    if (-mx >= half()) mx += half();
    track.style.transform = 'translate3d(' + mx + 'px,0,0)';
  });

  /* ---------- count-up ---------- */
  var c = document.querySelector('.count');
  gsap.from(c, { textContent: 0, duration: 1.6, ease: 'power2.out', snap: { textContent: 1 }, scrollTrigger: { trigger: '.proof', start: 'top 80%' } });

  /* ---------- magnetic buttons ---------- */
  if (matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.magnetic').forEach(function (b) {
      var xTo = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), yTo = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .25); yTo((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('mouseleave', function () { xTo(0); yTo(0); });
    });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
