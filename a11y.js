// נגישות: דילוג לתוכן, תפריט נגישות, קישור להצהרת נגישות, לכידת פוקוס בחלונות
// נטען בכל עמודי האתר (דרך menu.js)
(function () {
  var me = document.currentScript && document.currentScript.src;
  var ROOT = me ? me.replace(/a11y\.js(\?.*)?$/, '') : './';
  var KEY = 'cy2-a11y';
  var html = document.documentElement;

  // ===== דילוג לתוכן הראשי =====
  var main = document.querySelector('main');
  if (main) {
    if (!main.id) main.id = 'main';
    main.setAttribute('tabindex', '-1');
    var skip = document.createElement('a');
    skip.href = '#' + main.id;
    skip.className = 'skip-link';
    skip.textContent = 'דלג לתוכן הראשי';
    document.body.insertBefore(skip, document.body.firstChild);
  }

  // ===== קישור להצהרת נגישות בתחתית כל עמוד =====
  var foot = document.querySelector('.footer-in > div');
  if (foot) {
    var line = document.createElement('div');
    line.innerHTML = '<a href="' + ROOT + 'terms/">תקנון האתר</a> · <a href="' + ROOT + 'privacy/">מדיניות פרטיות</a> · <a href="' + ROOT + 'accessibility/">הצהרת נגישות</a>';
    foot.appendChild(line);
  }

  // ===== הגדרות נגישות שמורות =====
  var OPTS = [
    ['bigtext', 'הגדלת טקסט'],
    ['contrast', 'ניגודיות גבוהה'],
    ['mono', 'גווני אפור'],
    ['links', 'הדגשת קישורים'],
    ['font', 'גופן קריא'],
    ['nomotion', 'עצירת אנימציות'],
    ['cursor', 'סמן גדול']
  ];
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
  var apply = function () {
    OPTS.forEach(function (o) { html.classList.toggle('a11y-' + o[0], !!state[o[0]]); });
    html.classList.remove('a11y-zoom-1', 'a11y-zoom-2', 'a11y-zoom-3');
    if (state.zoom) html.classList.add('a11y-zoom-' + state.zoom);
  };
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} apply(); render(); };
  apply();

  // ===== כפתור ותפריט נגישות =====
  var ICON = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M4 8l8 2 8-2"/><path d="M12 10v5"/><path d="M8 21l4-6 4 6"/></svg>';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'a11y-btn';
  btn.setAttribute('aria-label', 'תפריט נגישות');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'a11yPanel');
  btn.innerHTML = ICON;
  document.body.appendChild(btn);

  var panel = document.createElement('div');
  panel.className = 'a11y-panel';
  panel.id = 'a11yPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'הגדרות נגישות');
  panel.hidden = true;
  document.body.appendChild(panel);

  function render() {
    var z = state.zoom || 0;
    panel.innerHTML =
      '<div class="a11y-head"><h2>נגישות</h2><button type="button" class="a11y-close" aria-label="סגירת תפריט נגישות">✕</button></div>' +
      '<div class="a11y-zoom" role="group" aria-label="גודל תצוגה">' +
        '<button type="button" data-zoom="-1" aria-label="הקטנת תצוגה">א-</button>' +
        '<span aria-live="polite">' + (100 + z * 15) + '%</span>' +
        '<button type="button" data-zoom="1" aria-label="הגדלת תצוגה">א+</button>' +
      '</div>' +
      '<ul class="a11y-list">' + OPTS.map(function (o) {
        return '<li><button type="button" data-opt="' + o[0] + '" aria-pressed="' + (!!state[o[0]]) + '">' + o[1] + '</button></li>';
      }).join('') + '</ul>' +
      '<button type="button" class="a11y-reset">איפוס הגדרות</button>' +
      '<a class="a11y-statement" href="' + ROOT + 'accessibility/">הצהרת נגישות</a>';
  }
  render();

  var open = function () {
    panel.hidden = false; btn.setAttribute('aria-expanded', 'true');
    var f = panel.querySelector('button'); if (f) f.focus();
  };
  var close = function () { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); };
  btn.addEventListener('click', function () { panel.hidden ? open() : close(); });
  panel.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.classList.contains('a11y-close')) return close();
    if (t.classList.contains('a11y-reset')) { state = {}; try { localStorage.removeItem(KEY); } catch (x) {} apply(); render(); panel.querySelector('.a11y-reset').focus(); return; }
    var focusSel;
    if (t.hasAttribute('data-zoom')) {
      state.zoom = Math.max(0, Math.min(3, (state.zoom || 0) + Number(t.getAttribute('data-zoom'))));
      focusSel = '[data-zoom="' + t.getAttribute('data-zoom') + '"]';
    } else if (t.hasAttribute('data-opt')) {
      var k = t.getAttribute('data-opt'); state[k] = !state[k];
      focusSel = '[data-opt="' + k + '"]';
    }
    save();
    if (focusSel) { var nf = panel.querySelector(focusSel); if (nf) nf.focus(); }
  });

  // ===== Esc סוגר, ולכידת פוקוס בכל חלון פתוח =====
  var visible = function (el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { close(); return; }
    if (e.key !== 'Tab') return;
    var dlg = [panel].concat(Array.prototype.slice.call(document.querySelectorAll('.side-menu:not([hidden]) .side-panel, .modal:not([hidden]) [role="dialog"]')))
      .filter(function (d) { return d && !d.hidden && visible(d); }).pop();
    if (!dlg) return;
    var items = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea, select, [tabindex]:not([tabindex="-1"])')).filter(visible);
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (!dlg.contains(document.activeElement)) { e.preventDefault(); first.focus(); return; }
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
})();
