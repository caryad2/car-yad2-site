// תפריט צד (שלושה קווים) – נטען בכל עמודי האתר
(function () {
  var me = document.currentScript && document.currentScript.src;
  var ROOT = me ? me.replace(/menu\.js(\?.*)?$/, '') : './';
  var SOCIAL = [
    { name: 'Instagram', url: 'https://www.instagram.com/car_yad2_israel' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@car_yad2_israel' },
    { name: 'Facebook', url: 'https://www.facebook.com/share/1AUKVzKMPA/' }
  ];
  var ICON = {
    brands: '<path d="M12 2l3 6 6 .9-4.5 4.4 1 6.2L12 16.8 6.5 19.5l1-6.2L3 8.9 9 8z"/>',
    cars: '<path d="M5 17h-2v-5l2-5h11l3 5h2v5h-2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
    contact: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    about: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    terms: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/>',
    privacy: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9.5a2 2 0 0 1 4 0V11"/>',
    social: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>'
  };
  var svg = function (k) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + '</svg>'; };
  var items = [
    ['brands', 'מותגי רכב', ROOT + '#about-brands'],
    ['cars', 'כל הרכבים שלנו', ROOT + 'inventory/'],
    ['contact', 'יצירת קשר', ROOT + '#about-contact'],
    ['about', 'מי אנחנו', ROOT + '#about-us'],
    ['terms', 'תקנון האתר', ROOT + 'terms/'],
    ['privacy', 'מדיניות פרטיות', ROOT + 'privacy/']
  ];

  // טעינת רכיב הנגישות
  var a11y = document.createElement('script'); a11y.src = ROOT + 'a11y.js'; document.body.appendChild(a11y);

  var topbar = document.querySelector('.topbar');
  var setTop = function () { if (topbar) document.documentElement.style.setProperty('--topbar-h', topbar.offsetHeight + 'px'); };
  setTop(); window.addEventListener('resize', setTop);

  var bar = document.querySelector('.topbar-in');
  if (!bar) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-btn';
  btn.setAttribute('aria-label', 'פתיחת תפריט');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'sideMenu');
  btn.innerHTML = '<span></span><span></span><span></span>';
  bar.insertBefore(btn, bar.firstChild);

  var drawer = document.createElement('div');
  drawer.className = 'side-menu';
  drawer.id = 'sideMenu';
  drawer.hidden = true;
  drawer.innerHTML =
    '<div class="side-backdrop" data-close></div>' +
    '<div class="side-panel" role="dialog" aria-modal="true" aria-label="תפריט">' +
      '<div class="side-top"><a href="' + ROOT + '" class="brand"><img src="' + ROOT + 'images/logo-black-sm.png" width="203" height="156" alt="לוגו קאר יד 2"><span>קאר יד 2</span></a>' +
      '<button type="button" class="side-close" data-close aria-label="סגירת תפריט"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<nav aria-label="תפריט ראשי"><ul class="side-links">' + items.map(function (it) {
        return '<li><a href="' + it[2] + '" data-close>' + svg(it[0]) + '<span>' + it[1] + '</span></a></li>';
      }).join('') + '</ul></nav>' +
      '<div class="side-social"><div class="side-label">' + svg('social') + '<span>רשתות חברתיות</span></div>' +
        '<div class="side-social-links">' + SOCIAL.map(function (s) {
          return '<a href="' + s.url + '" target="_blank" rel="noopener">' + s.name + '</a>';
        }).join('') + '</div></div>' +
      '<div class="side-foot"><a class="btn btn-dark" href="https://wa.me/972537720800" target="_blank" rel="noopener">וואטסאפ</a>' +
        '<a class="btn btn-line" href="tel:+972537720800" dir="ltr">053-772-0800</a></div>' +
    '</div>';
  document.body.appendChild(drawer);

  var open = function () {
    drawer.hidden = false;
    requestAnimationFrame(function () { drawer.classList.add('open'); });
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawer.querySelector('.side-close').focus();
  };
  var close = function () {
    drawer.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(function () { drawer.hidden = true; }, 250);
    btn.focus();
  };
  btn.addEventListener('click', open);
  drawer.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !drawer.hidden) close();
  });
})();
