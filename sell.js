// טופס "קנייה / טרייד-אין": פרטי רכב ומחיר → צ׳אט הוואטסאפ של קאר יד 2
(function () {
  var PHONE = '972537720800';
  var modal = document.getElementById('sellModal');
  if (!modal) return;
  var form = document.getElementById('sellForm');
  var err = document.getElementById('sellError');
  var note = document.getElementById('sellNote');
  var title = document.getElementById('sellTitle');
  var lastBtn = null;

  var setMode = function (mode) {
    form.querySelector('input[name="mode"][value="' + mode + '"]').checked = true;
    form.querySelector('.trade-only').hidden = mode !== 'trade';
    title.textContent = mode === 'trade' ? 'בדיקת טרייד-אין' : 'שלחו לנו את הרכב';
  };
  var open = function (mode, btn) {
    lastBtn = btn; setMode(mode || 'sell');
    err.hidden = true; note.hidden = true;
    modal.hidden = false; document.body.style.overflow = 'hidden';
    form.querySelector('input[name="car"]').focus();
  };
  var close = function () {
    modal.hidden = true; document.body.style.overflow = '';
    if (lastBtn) lastBtn.focus();
  };

  Array.prototype.forEach.call(document.querySelectorAll('.sell-open'), function (b) {
    b.addEventListener('click', function () { open(b.getAttribute('data-mode'), b); });
  });
  document.getElementById('sellClose').addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
  Array.prototype.forEach.call(form.querySelectorAll('input[name="mode"]'), function (r) {
    r.addEventListener('change', function () { setMode(r.value); });
  });

  var buildText = function (d) {
    var lines = [d.mode === 'trade' ? 'היי, אני מעוניין/ת בטרייד-אין 🚗' : 'היי, אני רוצה למכור את הרכב שלי 🚗', ''];
    var add = function (k, v) { if (v) lines.push(k + ': ' + v); };
    add('רכב', d.car); add('שנה', d.year); add('ק״מ', d.km); add('יד', d.hand);
    add('מחיר מבוקש', d.price ? d.price + ' ₪' : '');
    if (d.mode === 'trade') add('מעוניין/ת ברכב מהמגרש', d.want);
    add('פרטים נוספים', d.notes); add('שם', d.name); add('טלפון', d.phone);
    return lines.join('\n');
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(form);
    var d = {}; fd.forEach(function (v, k) { if (typeof v === 'string') d[k] = v.trim(); });
    var missing = [];
    if (!d.car) missing.push('יצרן ודגם');
    if (!d.price) missing.push('מחיר מבוקש');
    if (!d.phone) missing.push('טלפון');
    if (missing.length) { err.textContent = 'חסר: ' + missing.join(', '); err.hidden = false; return; }
    err.hidden = true;
    var text = buildText(d);
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: d.mode === 'trade' ? 'פנייה-טרייד-אין' : 'פנייה-מכירת-רכב', title: 'טופס רכב', event: true }); } catch (x) {}

    // פותחים ישר את הצ׳אט של קאר יד 2 עם כל הפרטים; את התמונות מצרפים בצ׳אט
    window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    note.textContent = 'נפתח הצ׳אט שלנו עם כל הפרטים – רק ללחוץ שליחה בוואטסאפ.'; note.hidden = false;
  });
})();
