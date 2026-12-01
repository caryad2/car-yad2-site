// טופס "קנייה / טרייד-אין": 2 תמונות + פרטים → וואטסאפ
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

  // תצוגה מקדימה של התמונות
  Array.prototype.forEach.call(form.querySelectorAll('.photo-slot'), function (slot) {
    var input = slot.querySelector('input'), img = slot.querySelector('img'), empty = slot.querySelector('.ph-empty');
    input.addEventListener('change', function () {
      var f = input.files && input.files[0];
      if (!f) { img.hidden = true; empty.hidden = false; return; }
      img.src = URL.createObjectURL(f); img.hidden = false; empty.hidden = true;
    });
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
    var files = [form.photo1.files[0], form.photo2.files[0]].filter(Boolean);
    var missing = [];
    if (!d.car) missing.push('יצרן ודגם');
    if (!d.price) missing.push('מחיר מבוקש');
    if (!d.phone) missing.push('טלפון');
    if (files.length < 2) missing.push('2 תמונות');
    if (missing.length) { err.textContent = 'חסר: ' + missing.join(', '); err.hidden = false; return; }
    err.hidden = true;
    var text = buildText(d);
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: d.mode === 'trade' ? 'פנייה-טרייד-אין' : 'פנייה-מכירת-רכב', title: 'טופס רכב', event: true }); } catch (x) {}

    // בטלפון: שיתוף התמונות + הטקסט ישירות לוואטסאפ
    if (navigator.canShare && navigator.canShare({ files: files })) {
      navigator.share({ files: files, text: text + '\n\nלשליחה לקאר יד 2: 053-772-0800' }).then(function () {
        note.textContent = 'נשלח! אם לא בחרתם את הצ׳אט של קאר יד 2 (053-772-0800), שלחו לנו שוב.'; note.hidden = false;
      }).catch(function () {});
      return;
    }
    // במחשב / דפדפן שלא תומך בשיתוף תמונות: פותחים צ׳אט עם הפרטים, ואת התמונות מצרפים בצ׳אט
    window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text + '\n\n(מצרף/ת 2 תמונות)'), '_blank', 'noopener');
    note.textContent = 'נפתח צ׳אט עם הפרטים – צרפו בו את 2 התמונות ושלחו.'; note.hidden = false;
  });
})();
