/* Seoulfie concept: backdrop picker, booking form and nav. Works with or without anim.js. */
(function () {
  'use strict';
  var D = window.SEOULFIE;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- backdrop picker ---------- */
  var sec = $('.backdrops'), chips = $('.chips'), stage = $('.bd-stage'), select = $('#bd-select');
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  D.backdrops.forEach(function (b, i) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'chip'; btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    btn.dataset.id = b.id;
    btn.innerHTML = '<i style="--c:' + b.hex + '"></i>' + esc(b.name);
    chips.appendChild(btn);
    var o = document.createElement('option'); o.value = b.name; o.textContent = b.name; select.appendChild(o);
  });

  function show(id, animate) {
    var b = D.backdrops.filter(function (x) { return x.id === id; })[0]; if (!b) return;
    sec.style.setProperty('--bd', b.hex); sec.style.setProperty('--bd-ink', b.ink);
    [].forEach.call(chips.children, function (c) { c.setAttribute('aria-selected', c.dataset.id === id ? 'true' : 'false'); });
    var html = b.shots.slice(0, 4).map(function (s) {
      return '<figure><img src="assets/img/shots/' + s + '.webp" alt="A Seoulfie session on the ' + esc(b.name) + ' backdrop" width="1080" height="1350" loading="lazy"></figure>';
    }).join('');
    stage.innerHTML = html;
    if (animate && window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.from(stage.children, { y: 60, opacity: 0, duration: .8, ease: 'expo.out', stagger: .07, clearProps: 'opacity' });
    }
  }
  chips.addEventListener('click', function (e) {
    var c = e.target.closest('.chip'); if (!c) return;
    show(c.dataset.id, true);
    select.value = D.backdrops.filter(function (x) { return x.id === c.dataset.id; })[0].name;
    updateTotal();
  });
  show(D.backdrops[0].id, false);

  /* ---------- booking form → Messenger ---------- */
  var form = $('#book'), total = $('.book-total'), msg = $('.book-msg');
  var dateIn = form.elements.date;
  var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateIn.min = today.toISOString().slice(0, 10);

  function estimate() {
    var pax = form.elements.pax.value, n = pax === '6+' ? 6 : +pax;
    var extra = Math.max(0, n - 3);
    return { n: pax, extra: extra, sum: D.package.price + extra * D.addons.pax };
  }
  function updateTotal() {
    var e = estimate();
    total.innerHTML = 'Estimate: <b>₱' + e.sum.toLocaleString('en-PH') + '</b>' +
      (e.extra ? ' · package ₱750 + ' + e.extra + ' extra ' + (e.extra > 1 ? 'persons' : 'person') + ' × ₱100' + (form.elements.pax.value === '6+' ? ' (more for bigger groups)' : '') : ' · the ₱750 package');
  }
  form.addEventListener('change', updateTotal);
  updateTotal();

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var bad = [];
    ['name', 'date', 'time'].forEach(function (k) {
      var el = form.elements[k], ok = el.value.trim() !== '';
      el.classList.toggle('invalid', !ok); el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok) bad.push(el);
    });
    if (bad.length) { msg.textContent = 'Please fill in your name, date and time.'; bad[0].focus(); return; }
    var f = form.elements, e = estimate();
    var d = new Date(f.date.value + 'T00:00:00');
    var text = 'Hi Seoulfie! I would like to book a self-shoot session.\n' +
      'Name: ' + f.name.value.trim() + '\n' +
      'Date: ' + d.toLocaleDateString('en-PH', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + '\n' +
      'Time: ' + f.time.value + '\n' +
      'Persons: ' + e.n + '\n' +
      'Backdrop: ' + f.backdrop.value + '\n' +
      (f.occasion.value.trim() ? 'Occasion: ' + f.occasion.value.trim() + '\n' : '') +
      'Estimate: P' + e.sum + '\nIs this slot available?';
    function go() { window.open(D.messenger, '_blank', 'noopener'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        msg.textContent = 'Copied! Messenger is opening. Paste the message and send it to Seoulfie.'; go();
      }, function () { msg.textContent = 'Messenger is opening. Tell Seoulfie your date, time and backdrop.'; go(); });
    } else { msg.textContent = 'Messenger is opening. Tell Seoulfie your date, time and backdrop.'; go(); }
  });

  /* ---------- nav ---------- */
  var nav = $('.nav'), last = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > last && y > 400);
    last = y;
  }, { passive: true });
})();
