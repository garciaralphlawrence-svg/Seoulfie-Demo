/* Kapitan (free mode) knowledge for the Seoulfie concept site, built from data.js. */
(function () {
  var S = window.SEOULFIE; if (!S) return;
  var site = location.href.replace(/[#?].*$/, '').replace(/[^\/]*$/, '');
  var faq = [];
  function add(q, a) { faq.push({ site: 'seoulfie', q: q, a: a }); }
  add(['what is seoulfie', 'about', 'who are you', 'self shoot studio', 'self photo studio', 'ano ito'],
    S.name + ' is a Korean-style self photo studio in Quezon City. No photographer, no pressure: just you, your moment, and the freedom to film the real you.');
  add(['how much', 'price', 'rate', 'magkano', 'package', 'cost'],
    'The package is **₱750** for 1–3 persons: 20 mins photoshoot, 10 mins photo selection, 1 backdrop, prints (1 pc 4R, 2 pcs photo grid, 3 pcs wallet size), a free A4 print and all digital copies free. Promos change monthly, so message Seoulfie for this month\'s deal.');
  add(['add on', 'add-on', 'extra person', 'extra time', 'extra backdrop', 'keychain', 'extra print', 'dagdag'],
    'Add-ons: extra person ₱100 · extra backdrop ₱100 · extra print ₱50 · extra 10 mins ₱100 · 2 keychains ₱100 (with a free 6 pcs wallet size).');
  add(['where', 'address', 'location', 'saan', 'how to get there', 'map'],
    'Seoulfie is at **' + S.address + '**. [Open the map](' + site + '#visit)');
  add(['open', 'hours', 'schedule', 'what time', 'anong oras', 'sunday', 'bukas'],
    'Open **' + S.hours + '**, every day of the week.');
  add(['book', 'reserve', 'booking', 'appointment', 'slot', 'pa-book', 'walk in'],
    'Use the [booking form](' + site + '#book): pick a date, time and backdrop and it prepares a message for Seoulfie on Messenger. You can also call ' + S.phone + '.');
  add(['contact', 'phone', 'call', 'number', 'messenger', 'facebook', 'instagram'],
    'Call [' + S.phone + '](' + S.tel + '), message on [Messenger](' + S.messenger + '), or follow [Facebook](' + S.facebook + ') and [Instagram @seoulfie.studio](' + S.instagram + ').');
  add(['backdrop', 'background', 'color', 'colour', 'kulay'],
    'Backdrops include ' + S.backdrops.map(function (b) { return b.name; }).join(', ') + '. See real sessions on each colour in the [Backdrops section](' + site + '#backdrops).');
  add(['light room', 'dark room', 'red velvet', 'room'],
    'There is a **Light Room** (soft, bright colour backdrops) and a **Dark Room** (moody tones and the red velvet curtain).');
  add(['photographer', 'who takes', 'self shoot how', 'how does it work', 'paano'],
    'There is no photographer. You get 20 minutes in the studio to shoot yourselves, then 10 minutes to choose your photos for printing. All digital copies are yours.');
  add(['pets', 'dog', 'cat', 'kids', 'baby', 'family', 'group', 'barkada', 'maternity', 'graduation', 'birthday'],
    'Yes! Seoulfie shoots solo, couples, barkada, families, kids\' birthdays, graduation, maternity, and even pets. Groups bigger than 3 add ₱100 per extra person.');
  add(['props', 'costume'],
    'Props are in the studio for you to use, from sunglasses to balloons. Ask Seoulfie what is available for your theme.');
  add(['korean', 'language', 'english', 'tagalog'],
    'The team speaks ' + S.languages + '.');
  add(['digital copy', 'soft copy', 'files', 'download'],
    'All digital copies are included free with the package.');
  window.KAPITAN_KB = {
    v: 2,
    sites: { seoulfie: { name: S.name, url: site,
      greeting: "Hi! I'm Kapitan, Seoulfie's assistant. Ask me about the package, add-ons, hours or booking, in English or Taglish.",
      suggestions: ['How much is the package?', 'What time are you open?', 'Where are you?', 'How do I book?'],
      aliases: ['seoulfie', 'seoulfie studio'] } },
    faq: faq,
    chunks: []
  };
})();
