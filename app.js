(function () {
  var WA = 'https://wa.me/972537720800';
  var BRANDS = window.BRANDS || {};
  var LOGOS = window.BRAND_LOGOS || {};
  var CARS = (window.CARS || []).map(function (c) {
    var name = (BRANDS[c.brand] || c.brand) + ' ' + c.model;
    return Object.assign({}, c, {
      name: name,
      photos: (c.photos || []).map(function (p) { return 'images/cars/' + p; })
    });
  });
  // סדר אקראי בכל כניסה לאתר
  for (var r = CARS.length - 1; r > 0; r--) {
    var j = Math.floor(Math.random() * (r + 1)); var t = CARS[r]; CARS[r] = CARS[j]; CARS[j] = t;
  }
  var state = { type: 'all', brand: null, open: null, photo: 0 };

  var fmtNum = function (n) { return Number(n).toLocaleString('en-US'); };
  var kmShort = function (km) { return km ? Math.round(km / 1000) + ' אלף ק״מ' : null; };
  var waFor = function (c) { return WA + '?text=' + encodeURIComponent('היי, אני מתעניין/ת ב' + c.name + ' שראיתי באתר\n' + new URL('cars/' + c.id + '/', location.href).href); };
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
  // מדידת פניות ב-GoatCounter (פועל רק אחרי שהסקריפט של GoatCounter נטען)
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

  function render() {
    var t = state.type;
    var byType = CARS.filter(function (c) { return t === 'all' || c.type === t; });
    var counts = {};
    byType.forEach(function (c) { counts[c.brand] = (counts[c.brand] || 0) + 1; });
    if (state.brand && !counts[state.brand]) state.brand = null;
    var shown = byType.filter(function (c) { return !state.brand || c.brand === state.brand; });
    var unit = t === 'moto' ? 'אופנועים' : t === 'car' ? 'רכבים' : 'כלי רכב';

    // tabs
    var tabs = $('tabs'); tabs.innerHTML = '';
    [['all', 'הכול'], ['car', 'רכבים'], ['moto', 'אופנועים']].forEach(function (x) {
      tabs.appendChild(el('button', { type: 'button', 'aria-pressed': String(t === x[0]), text: x[1],
        on: { click: function () { state.type = x[0]; render(); } } }));
    });

    // brand tiles
    var brands = $('brands'); brands.innerHTML = '';
    var tile = function (id, label, mark, count) {
      return el('button', { type: 'button', 'aria-pressed': String(state.brand === id),
        on: { click: function () { state.brand = id; render(); } } }, [
        (id && LOGOS[id]) ? el('span', { 'class': 'badge logo' }, [el('img', { src: 'images/brands/' + LOGOS[id], alt: '' })]) : el('span', { 'class': 'badge', text: mark }),
        el('span', { 'class': 'bname', text: label }),
        el('span', { 'class': 'bcount', text: count + ' ' + unit })
      ]);
    };
    brands.appendChild(tile(null, 'כל היצרנים', '★', byType.length));
    Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).forEach(function (b) {
      brands.appendChild(tile(b, BRANDS[b] || b, (BRANDS[b] || b).charAt(0), counts[b]));
    });

    $('summary').textContent = state.brand
      ? 'מציג ' + shown.length + ' ' + unit + ' של ' + BRANDS[state.brand]
      : 'מציג ' + shown.length + ' ' + unit + ' מכל היצרנים';
    $('clearBrand').hidden = !state.brand;

    // cards
    var grid = $('grid'); grid.innerHTML = '';
    shown.forEach(function (c) {
      var specs = [c.year, c.hand ? 'יד ' + c.hand : null, kmShort(c.km), c.engine, c.gear].filter(Boolean);
      var n = c.photos.length;
      grid.appendChild(el('article', { 'class': 'card' + (c.sold ? ' sold' : '') }, [
        el('a', { 'class': 'card-photo', href: 'cars/' + c.id + '/', 'aria-label': 'לתמונות ופרטים מלאים: ' + c.name }, [
          el('img', { src: c.photos[0], alt: c.name, loading: 'lazy' }),
          c.tag ? el('span', { 'class': 'chip chip-tag', text: c.tag }) : null,
          c.sold ? el('span', { 'class': 'chip chip-sold', text: 'נמכר' }) : null,
          el('span', { 'class': 'chip chip-more', text: (n > 1 ? n + ' תמונות' : 'תמונה 1') + ' · לפרטים מלאים' })
        ]),
        el('div', { 'class': 'card-body' }, [
          el('h3', {}, [el('a', { href: 'cars/' + c.id + '/', text: c.name })]),
          el('div', { 'class': 'specs' }, specs.map(function (s) { return el('span', { text: String(s) }); })),
          el('p', { 'class': 'features', text: (c.extras || []).join(' · ') }),
          el('div', { 'class': 'card-foot' }, [
            el('strong', { 'class': 'price', text: c.sold ? 'נמכר' : '₪' + fmtNum(c.price) }),
            c.sold ? null : el('a', { 'class': 'btn btn-dark', href: waFor(c), 'data-car': c.name, target: '_blank', rel: 'noopener', text: 'מעוניין/ת' })
          ])
        ])
      ]));
    });
    $('empty').hidden = shown.length > 0;
  }

  function openCar(id) { var oc = CARS.find(function (x) { return x.id === id; }); if (oc) track('צפייה-ברכב/' + oc.name, 'צפייה ב' + oc.name); state.open = id; state.photo = 0; renderModal(); $('modal').hidden = false; document.body.style.overflow = 'hidden'; $('mClose').focus(); }
  function closeCar() { state.open = null; $('modal').hidden = true; document.body.style.overflow = ''; }

  function renderModal() {
    var c = CARS.find(function (x) { return x.id === state.open; });
    if (!c) return;
    var n = c.photos.length, i = Math.min(state.photo, n - 1);
    $('mPhoto').src = c.photos[i];
    $('mPhoto').alt = c.name + ' – תמונה ' + (i + 1);
    $('mCounter').textContent = (i + 1) + ' / ' + n;
    $('mPrev').hidden = $('mNext').hidden = n < 2;
    var th = $('mThumbs'); th.innerHTML = ''; th.hidden = n < 2;
    c.photos.forEach(function (p, k) {
      th.appendChild(el('button', { type: 'button', 'aria-label': 'תמונה ' + (k + 1), 'aria-current': String(k === i),
        on: { click: function () { state.photo = k; renderModal(); } } }, [el('img', { src: p, alt: '' })]));
    });
    $('mTag').hidden = !c.tag; $('mTag').textContent = c.tag || '';
    $('mName').textContent = c.name;
    $('mPrice').textContent = c.sold ? 'נמכר' : '₪' + fmtNum(c.price);
    var rows = $('mRows'); rows.innerHTML = '';
    [['שנת ייצור', c.year], ['יד', c.hand], ['קילומטראז׳', c.km ? fmtNum(c.km) + ' ק״מ' : null], ['מנוע', c.engine],
     ['תיבת הילוכים', c.gear], ['הנעה', c.drive], ['צבע', c.color], ['טסט עד', c.test]]
      .filter(function (r) { return r[1]; })
      .forEach(function (r) { rows.appendChild(el('div', {}, [el('span', { text: r[0] }), el('strong', { text: String(r[1]) })])); });
    var ex = $('mExtras'); ex.innerHTML = '';
    (c.extras || []).forEach(function (x) { ex.appendChild(el('li', { text: x })); });
    $('mWa').href = waFor(c);
    $('mWa').setAttribute('data-car', c.name);
  }

  $('clearBrand').addEventListener('click', function () { state.brand = null; render(); });
  $('mClose').addEventListener('click', closeCar);
  $('modal').addEventListener('click', function (e) { if (e.target === this) closeCar(); });
  $('mNext').addEventListener('click', function () { var c = CARS.find(function (x) { return x.id === state.open; }); state.photo = (state.photo + 1) % c.photos.length; renderModal(); });
  $('mPrev').addEventListener('click', function () { var c = CARS.find(function (x) { return x.id === state.open; }); state.photo = (state.photo - 1 + c.photos.length) % c.photos.length; renderModal(); });
  document.addEventListener('keydown', function (e) {
    if ($('modal').hidden) return;
    if (e.key === 'Escape') closeCar();
    if (e.key === 'ArrowLeft') $('mNext').click();
    if (e.key === 'ArrowRight') $('mPrev').click();
  });

  $('leadForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    track('פנייה-טופס', 'שליחת טופס פרטים');
    var txt = 'היי, השארתי פרטים באתר:\nשם: ' + f.name.value + '\nטלפון: ' + f.phone.value + (f.msg.value ? '\nמחפש/ת: ' + f.msg.value : '');
    window.open(WA + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });

  // מותגים בלשונית "מותגי רכבים" – כל מותג מוביל לעמוד שלו
  var ab = document.getElementById('aboutBrands');
  if (ab) {
    var bc = {};
    CARS.forEach(function (c) { bc[c.brand] = (bc[c.brand] || 0) + 1; });
    Object.keys(bc).sort(function (a, b) { return (BRANDS[a] || a).localeCompare(BRANDS[b] || b, 'he'); }).forEach(function (b) {
      ab.appendChild(el('a', { href: 'brands/' + b + '/' }, [
        LOGOS[b] ? el('span', { 'class': 'badge logo' }, [el('img', { src: 'images/brands/' + LOGOS[b], alt: '' })])
                 : el('span', { 'class': 'badge', text: (BRANDS[b] || b).charAt(0) }),
        el('span', { 'class': 'bname', text: BRANDS[b] || b }),
        el('span', { 'class': 'bcount', text: bc[b] + (bc[b] === 1 ? ' כלי רכב' : ' כלי רכב') })
      ]));
    });
  }

  // לשוניות
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var selectTab = function (t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
      if (!d) return;
      var nt = tabs[(k + d + tabs.length) % tabs.length]; selectTab(nt); nt.focus();
    });
  });

  render();
})();
