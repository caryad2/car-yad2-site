(function () {
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('#mThumbs button'));
  var photo = document.getElementById('mPhoto');
  var counter = document.getElementById('mCounter');
  var srcs = thumbs.map(function (b) { var im = b.querySelector('img'); return im.getAttribute('data-full') || im.getAttribute('src'); });
  var i = 0, n = srcs.length;

  function show(k) {
    i = (k + n) % n;
    photo.src = srcs[i];
    counter.textContent = (i + 1) + ' / ' + n;
    thumbs.forEach(function (b, j) { b.setAttribute('aria-current', String(j === i)); });
  }
  if (n < 2) {
    document.getElementById('mPrev').hidden = document.getElementById('mNext').hidden = true;
    document.getElementById('mThumbs').hidden = true;
  }
  thumbs.forEach(function (b, j) { b.addEventListener('click', function () { show(j); }); });
  document.getElementById('mNext').addEventListener('click', function () { show(i + 1); });
  document.getElementById('mPrev').addEventListener('click', function () { show(i - 1); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(i + 1);
    if (e.key === 'ArrowRight') show(i - 1);
  });
  // החלקה בטלפון
  var x0 = null;
  photo.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  photo.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });

  var track = function (path, title) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: title, event: true }); } catch (e) {}
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var car = a.getAttribute('data-car');
    if (h.indexOf('wa.me') > -1) track(car ? 'פנייה-וואטסאפ/' + car : 'פנייה-וואטסאפ/כללי', 'וואטסאפ');
    else if (h.indexOf('tel:') === 0) track('פנייה-טלפון', 'לחיצה על התקשרו');
  });

  var share = document.getElementById('share');
  share.addEventListener('click', function () {
    var url = share.getAttribute('data-url'), title = share.getAttribute('data-title');
    if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
    var done = function () { share.textContent = 'הקישור הועתק ✓'; setTimeout(function () { share.textContent = 'שיתוף'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { window.prompt('העתיקו את הקישור:', url); });
    else window.prompt('העתיקו את הקישור:', url);
    track('שיתוף-רכב/' + title, 'שיתוף');
  });

  // 4 רכבים אקראיים בתחתית, משתנים בכל כניסה
  var more = document.getElementById('more');
  if (more && window.CARS && window.CARS.length) {
    var cur = more.getAttribute('data-current');
    var pool = window.CARS.filter(function (c) { return c.id !== cur; });
    for (var r = pool.length - 1; r > 0; r--) { var k = Math.floor(Math.random() * (r + 1)); var t = pool[r]; pool[r] = pool[k]; pool[k] = t; }
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); };
    var B = window.BRANDS || {};
    more.innerHTML = pool.slice(0, 4).map(function (c) {
      var name = (B[c.brand] || c.brand) + ' ' + c.model;
      var specs = [c.year, c.hand ? 'יד ' + c.hand : null, c.km ? Math.round(c.km / 1000) + ' אלף ק״מ' : null, c.engine, c.gear].filter(Boolean);
      return '<a class="card card-link" href="../../cars/' + esc(c.id) + '/">' +
        '<span class="card-photo"><img src="../../images/cars/' + esc(c.photos[0]) + '" srcset="../../images/cars/md/' + esc(c.photos[0]) + ' 800w, ../../images/cars/' + esc(c.photos[0]) + ' 1400w" sizes="(max-width: 600px) 92vw, 400px" alt="' + esc(name) + '" loading="lazy">' +
        (c.tag ? '<span class="chip chip-tag">' + esc(c.tag) + '</span>' : '') + '</span>' +
        '<span class="card-body"><h3>' + esc(name) + '</h3><span class="specs">' +
        specs.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</span>' +
        '<span class="card-foot"><strong class="price">₪' + Number(c.price).toLocaleString('en-US') + '</strong><span class="btn btn-line">לפרטים</span></span></span></a>';
    }).join('');
  }
})();
