(function () {
  var WA = 'https://wa.me/972537720800';
  var ROOT = document.body.getAttribute('data-root') || '';   // '' בעמוד הראשי, '../' בעמוד המלאי
  var BRANDS = window.BRANDS || {};
  var LOGOS = window.BRAND_LOGOS || {};
  var CARS = (window.CARS || []).map(function (c) {
    return Object.assign({}, c, {
      name: (BRANDS[c.brand] || c.brand) + ' ' + c.model,
      photos: (c.photos || []).map(function (p) { return ROOT + 'images/cars/' + p; }),
      md: c.photos && c.photos[0] ? ROOT + 'images/cars/md/' + c.photos[0] : ''
    });
  });
  // סדר אקראי בכל כניסה לאתר
  for (var r = CARS.length - 1; r > 0; r--) {
    var j = Math.floor(Math.random() * (r + 1)); var t = CARS[r]; CARS[r] = CARS[j]; CARS[j] = t;
  }

  var fmtNum = function (n) { return Number(n).toLocaleString('en-US'); };
  var kmShort = function (km) { return km ? Math.round(km / 1000) + ' אלף ק״מ' : null; };
  var carUrl = function (c) { return ROOT + 'cars/' + c.id + '/'; };
  var waFor = function (c) { return WA + '?text=' + encodeURIComponent('היי, אני מתעניין/ת ב' + c.name + ' שראיתי באתר\n' + new URL(carUrl(c), location.href).href); };
  var el = function (tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'on') Object.keys(attrs.on).forEach(function (ev) { e.addEventListener(ev, attrs.on[ev]); });
      else e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (k) { if (k) e.appendChild(k); });
    return e;
  };
  var $ = function (id) { return document.getElementById(id); };
  var badge = function (id, mark) {
    return (id && LOGOS[id]) ? el('span', { 'class': 'badge logo' }, [el('img', { src: ROOT + 'images/brands/' + LOGOS[id], alt: '' })])
                             : el('span', { 'class': 'badge', text: mark });
  };

  // מדידת פניות ב-GoatCounter
  var track = function (path, title) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: title || path, event: true }); } catch (e) {}
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var car = a.getAttribute('data-car');
    if (h.indexOf('wa.me') > -1) track(car ? 'פנייה-וואטסאפ/' + car : 'פנייה-וואטסאפ/כללי', car ? 'וואטסאפ על ' + car : 'וואטסאפ כללי');
    else if (h.indexOf('tel:') === 0) track('פנייה-טלפון', 'לחיצה על התקשרו');
    else if (h.indexOf('waze.com') > -1 || h.indexOf('google.com/maps') > -1) track('ניווט-למגרש', 'ניווט למגרש');
  });

  function makeCard(c) {
    var specs = [c.year, c.hand ? 'יד ' + c.hand : null, kmShort(c.km), c.engine, c.gear].filter(Boolean);
    var n = c.photos.length;
    return el('article', { 'class': 'card' + (c.sold ? ' sold' : '') }, [
      el('a', { 'class': 'card-photo', href: carUrl(c), 'aria-label': 'לתמונות ופרטים מלאים: ' + c.name }, [
        el('img', { src: c.photos[0], srcset: c.md + ' 800w, ' + c.photos[0] + ' 1400w', sizes: '(max-width: 600px) 92vw, 400px', alt: c.name, loading: 'lazy' }),
        c.tag ? el('span', { 'class': 'chip chip-tag', text: c.tag }) : null,
        c.sold ? el('span', { 'class': 'chip chip-sold', text: 'נמכר' }) : null,
        el('span', { 'class': 'chip chip-more', text: (n > 1 ? n + ' תמונות' : 'תמונה 1') + ' · לפרטים מלאים' })
      ]),
      el('div', { 'class': 'card-body' }, [
        el('h3', {}, [el('a', { href: carUrl(c), text: c.name })]),
        el('div', { 'class': 'specs' }, specs.map(function (s) { return el('span', { text: String(s) }); })),
        el('p', { 'class': 'features', text: (c.extras || []).join(' · ') }),
        el('div', { 'class': 'card-foot' }, [
          el('strong', { 'class': 'price', text: c.sold ? 'נמכר' : '₪' + fmtNum(c.price) }),
          c.sold ? null : el('a', { 'class': 'btn btn-dark', href: waFor(c), 'data-car': c.name, target: '_blank', rel: 'noopener', text: 'מעוניין/ת' })
        ])
      ])
    ]);
  }

  // ===== עמוד ראשי: 15 רכבים בגלילה =====
  var track15 = $('carousel');
  if (track15) {
    track15.innerHTML = '';   // ה-HTML הסטטי (לסורקים) מוחלף ב-15 רכבים אקראיים
    CARS.slice(0, 15).forEach(function (c) { track15.appendChild(makeCard(c)); });
    var step = function () { var card = track15.querySelector('.card'); return card ? card.getBoundingClientRect().width + 20 : 300; };
    // בעברית (RTL) "הבא" זז שמאלה
    $('carNext').addEventListener('click', function () { track15.scrollBy({ left: -step(), behavior: 'smooth' }); });
    $('carPrev').addEventListener('click', function () { track15.scrollBy({ left: step(), behavior: 'smooth' }); });
  }

  // ===== עמוד המלאי המלא: סינון + כל הרכבים =====
  var state = { type: 'all', brand: null };
  function render() {
    var t = state.type;
    var byType = CARS.filter(function (c) { return t === 'all' || c.type === t; });
    var counts = {};
    byType.forEach(function (c) { counts[c.brand] = (counts[c.brand] || 0) + 1; });
    if (state.brand && !counts[state.brand]) state.brand = null;
    var shown = byType.filter(function (c) { return !state.brand || c.brand === state.brand; });
    var unit = t === 'moto' ? 'אופנועים' : t === 'car' ? 'רכבים' : 'כלי רכב';

    var tabs = $('tabs'); tabs.innerHTML = '';
    [['all', 'הכול'], ['car', 'רכבים'], ['moto', 'אופנועים']].forEach(function (x) {
      tabs.appendChild(el('button', { type: 'button', 'aria-pressed': String(t === x[0]), text: x[1],
        on: { click: function () { state.type = x[0]; render(); } } }));
    });

    // משבצות מותגים – לחיצה פותחת את העמוד של המותג עם כל הרכבים שלו
    var brands = $('brands'); brands.innerHTML = '';
    Object.keys(counts).sort(function (a, b) { return (BRANDS[a] || a).localeCompare(BRANDS[b] || b, 'he'); }).forEach(function (b) {
      brands.appendChild(el('a', { href: ROOT + 'brands/' + b + '/' }, [
        badge(b, (BRANDS[b] || b).charAt(0)), el('span', { 'class': 'bname', text: BRANDS[b] || b })
      ]));
    });

    $('summary').textContent = state.brand
      ? 'מציג ' + unit + ' של ' + BRANDS[state.brand]
      : 'מציג ' + unit + ' מכל היצרנים';
    $('clearBrand').hidden = !state.brand;

    var grid = $('grid'); grid.innerHTML = '';
    shown.forEach(function (c) { grid.appendChild(makeCard(c)); });
    $('empty').hidden = shown.length > 0;
  }
  if ($('grid')) {
    $('clearBrand').addEventListener('click', function () { state.brand = null; render(); });
    render();
  }

  // ===== טופס השארת פרטים =====
  var form = $('leadForm');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    track('פנייה-טופס', 'שליחת טופס פרטים');
    var txt = 'היי, השארתי פרטים באתר:' + (form.name.value.trim() ? '\nשם: ' + form.name.value.trim() : '') + '\nטלפון: ' + form.phone.value + (form.msg.value ? '\nמחפש/ת: ' + form.msg.value : '');
    window.open(WA + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });

  // ===== לשונית "מותגי רכבים" – כל מותג מוביל לעמוד שלו =====
  var ab = $('aboutBrands');
  if (ab) {
    ab.innerHTML = '';
    var bc = {};
    CARS.forEach(function (c) { bc[c.brand] = (bc[c.brand] || 0) + 1; });
    Object.keys(bc).sort(function (a, b) { return (BRANDS[a] || a).localeCompare(BRANDS[b] || b, 'he'); }).forEach(function (b) {
      ab.appendChild(el('a', { href: ROOT + 'brands/' + b + '/' }, [
        badge(b, (BRANDS[b] || b).charAt(0)),
        el('span', { 'class': 'bname', text: BRANDS[b] || b })
      ]));
    });
  }

  // ===== לשונית "כל הרכבים שלנו" =====
  var allCars = $('allCars');
  if (allCars) {
    allCars.innerHTML = '';
    CARS.forEach(function (c) {
      allCars.appendChild(el('a', { 'class': 'mini', href: carUrl(c) }, [
        el('span', { 'class': 'mini-photo' }, [el('img', { src: c.photos[0], srcset: c.md + ' 800w, ' + c.photos[0] + ' 1400w', sizes: '(max-width: 600px) 92vw, 400px', alt: c.name, loading: 'lazy' })]),
        el('span', { 'class': 'mini-body' }, [
          el('strong', { 'class': 'mini-name', text: c.name }),
          el('span', { 'class': 'mini-meta', text: [c.year, kmShort(c.km)].filter(Boolean).join(' · ') }),
          el('span', { 'class': 'mini-price', text: '₪' + fmtNum(c.price) })
        ])
      ]));
    });
  }

  // ===== לשוניות =====
  var ttabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var selectTab = function (t) {
    ttabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      $(x.getAttribute('aria-controls')).hidden = !on;
    });
  };
  // קישורים מהתפריט: #about-us / #about-brands / #about-cars / #about-contact
  var applyHash = function () {
    var map = { 'about-us': 'tab-about', 'about-brands': 'tab-brands', 'about-cars': 'tab-cars', 'about-contact': 'tab-contact' };
    var id = map[location.hash.slice(1)];
    if (!id || !$(id)) return;
    selectTab($(id));
    var sec = $('about'); if (sec) setTimeout(function () { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
  };
  window.addEventListener('hashchange', applyHash);
  setTimeout(applyHash, 0);

  ttabs.forEach(function (t, k) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
      if (!d) return;
      var nt = ttabs[(k + d + ttabs.length) % ttabs.length]; selectTab(nt); nt.focus();
    });
  });
})();
