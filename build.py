#!/usr/bin/env python3
"""בונה עמוד נפרד לכל רכב מתוך cars.js.

הרצה:  python3 build.py
יוצר:  cars/<id>/index.html  לכל רכב, ו-sitemap.xml
יש להריץ אחרי כל שינוי ב-cars.js.
"""
import html, json, os, shutil, subprocess, urllib.parse

SITE = 'https://caryad2.github.io/car-yad2-site'   # לעדכן כשיהיה דומיין משלכם
PHONE = '972537720800'
ROOT = os.path.dirname(os.path.abspath(__file__))

data = json.loads(subprocess.check_output(
    ['node', '-e', "global.window={};require('./cars.js');"
     "console.log(JSON.stringify({brands:window.BRANDS,cars:window.CARS}))"],
    cwd=ROOT))
BRANDS, CARS = data['brands'], data['cars']

e = lambda s: html.escape(str(s), quote=True)
fmt = lambda n: f'{int(n):,}'


def name(c):
    return f"{BRANDS.get(c['brand'], c['brand'])} {c['model']}"


def wa(text):
    return f'https://wa.me/{PHONE}?text=' + urllib.parse.quote(text)


# ===== קידום: תמונות מוקטנות, תמונות שיתוף, תגיות ונתונים מובנים =====
from PIL import Image, ImageFilter, ImageEnhance, ImageOps
IMG = os.path.join(ROOT, 'images')
_dims = {}


def dims(rel):
    """רוחב וגובה של תמונה (נתיב יחסי לתיקיית האתר)."""
    if rel not in _dims:
        with Image.open(os.path.join(ROOT, rel)) as im:
            _dims[rel] = im.size
    return _dims[rel]


def wh(rel):
    w, h = dims(rel)
    return f'width="{w}" height="{h}"'


def _resize(src, dst, width, quality):
    # נוצר רק אם חסר. כשמחליפים תמונה של רכב באותו שם – למחוק את הגרסאות המוקטנות שלה
    if os.path.exists(dst):
        return
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert('RGB')
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(dst, quality=quality, optimize=True, progressive=True)


def _og(src, dst, mode):
    """תמונת שיתוף 1200x630. mode='contain': הרכב כולו, על רקע מטושטש מאותה תמונה. 'cover': חיתוך."""
    if os.path.exists(dst):
        return
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    W, H = 1200, 630
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert('RGB')
        cover = ImageOps.fit(im, (W, H), Image.LANCZOS)
        if mode == 'cover':
            out = cover
        else:
            out = ImageEnhance.Brightness(cover.filter(ImageFilter.GaussianBlur(28))).enhance(0.55)
            fg = im.copy(); fg.thumbnail((W, H), Image.LANCZOS)
            out.paste(fg, ((W - fg.width) // 2, (H - fg.height) // 2))
        out.save(dst, quality=85, optimize=True, progressive=True)


# גרסאות מוקטנות לכל תמונות הרכבים: md לכרטיסים (800), xs לתמונות הממוזערות בגלריה (240)
_photos = {p for c in CARS for p in c['photos']}
for sub, width, q in (('md', 800, 80), ('xs', 240, 75)):
    d = os.path.join(IMG, 'cars', sub)
    for p in _photos:
        _resize(os.path.join(IMG, 'cars', p), os.path.join(d, p), width, q)
    for f in os.listdir(d) if os.path.isdir(d) else []:
        if f not in _photos:
            os.remove(os.path.join(d, f))
# תמונות שיתוף
_og(os.path.join(IMG, 'lot.jpg'), os.path.join(IMG, 'og', 'site.jpg'), 'cover')
for c in CARS:
    _og(os.path.join(IMG, 'cars', c['photos'][0]), os.path.join(IMG, 'og', f"car-{c['id']}.jpg"), 'contain')
for f in os.listdir(os.path.join(IMG, 'og')):
    if f.startswith('car-') and f[4:-4] not in {c['id'] for c in CARS}:
        os.remove(os.path.join(IMG, 'og', f))
# לוגו בגודל שמוצג בפועל (פי 3 לצגים חדים)
for src, dst, h in (('logo-black.png', 'logo-black-sm.png', 156), ('logo-white.png', 'logo-white-sm.png', 360)):
    if not os.path.exists(os.path.join(IMG, dst)):
        with Image.open(os.path.join(IMG, src)) as im:
            im = im.convert('RGBA').resize((round(im.width * h / im.height), h), Image.LANCZOS)
            im.quantize(colors=128, method=Image.Quantize.FASTOCTREE).save(os.path.join(IMG, dst), optimize=True)

LOGO_B = 'images/logo-black-sm.png'
LOGO_W = 'images/logo-white-sm.png'


def logo_header(prefix):
    return f'<img src="{prefix}{LOGO_B}" {wh(LOGO_B)} alt="לוגו קאר יד 2">'


def logo_footer(prefix):
    return f'<img src="{prefix}{LOGO_W}" {wh(LOGO_W)} alt="לוגו קאר יד 2 – מאז 2018" loading="lazy">'


def photo_img(c, prefix, alt, extra=''):
    """תמונת כרטיס: הדפדפן בוחר בין 800 פיקסלים לגרסה המלאה לפי גודל המסך."""
    p = c['photos'][0]
    return (f'<img src="{prefix}images/cars/{p}" srcset="{prefix}images/cars/md/{p} 800w, {prefix}images/cars/{p} {dims("images/cars/" + p)[0]}w" '
            f'sizes="(max-width: 600px) 92vw, 400px" {wh("images/cars/" + p)} alt="{e(alt)}" loading="lazy"{extra}>')


POOL = ['מימון, הוראת קבע מגיל 18, צ׳קים ואשראי בתשלומים.',
        'מתחייבים לתקינות מנוע, גיר ושלדה בבדיקה לפני הקנייה.',
        'שמוטקין 1, ראשון לציון.']


def fit(text, pool=POOL, lo=120, hi=160):
    """משלים תיאור לאורך 120–160 תווים, רק במשפטים אמיתיים מהאתר."""
    for x in pool:
        if len(text) >= lo:
            break
        if len(text) + 1 + len(x) <= hi:
            text += ' ' + x
    return text


def km_short(km):
    return f'{int(km / 1000 + 0.5)} אלף ק״מ'


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False).replace('</', '<\\/') + '</script>'


def crumbs_ld(items):
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(items)]}


SOCIAL = ['https://www.tiktok.com/@car_yad2_israel', 'https://www.instagram.com/car_yad2_israel',
          'https://www.facebook.com/share/1AUKVzKMPA/']
DEALER_ID = f'{SITE}/#dealer'
DEALER = {
    '@context': 'https://schema.org', '@type': 'AutoDealer', '@id': DEALER_ID,
    'name': 'קאר יד 2', 'alternateName': 'Car_yad2_israel', 'url': f'{SITE}/',
    'logo': f'{SITE}/images/logo-black.png', 'image': f'{SITE}/images/lot.jpg',
    'telephone': '+972-53-772-0800', 'foundingDate': '2018',
    'address': {'@type': 'PostalAddress', 'streetAddress': 'שמוטקין 1', 'addressLocality': 'ראשון לציון', 'addressCountry': 'IL'},
    # מוצאי שבת לא נכלל: שעת הפתיחה משתנה לפי צאת השבת, וחסרה שעה מדויקת
    'openingHoursSpecification': [
        {'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], 'opens': '08:00', 'closes': '20:00'},
        {'@type': 'OpeningHoursSpecification', 'dayOfWeek': 'Friday', 'opens': '08:00', 'closes': '14:00'}],
    'paymentAccepted': 'מימון, הוראת קבע, צ׳קים, כרטיס אשראי',
    'sameAs': SOCIAL,
}


def seo(title, desc, url, og_rel, og_type='website', og_title=None, og_alt='', lds=()):
    """כל תגיות הקידום של עמוד: תיאור, canonical, שיתוף ונתונים מובנים."""
    assert len(title) <= 60, (len(title), title)
    assert 120 <= len(desc) <= 160, (len(desc), desc)
    w, h = dims(og_rel)
    return '\n'.join([
        f'<title>{e(title)}</title>',
        f'<meta name="description" content="{e(desc)}">',
        f'<link rel="canonical" href="{url}">',
        f'<meta property="og:type" content="{og_type}">',
        '<meta property="og:site_name" content="קאר יד 2">',
        '<meta property="og:locale" content="he_IL">',
        f'<meta property="og:title" content="{e(og_title or title)}">',
        f'<meta property="og:description" content="{e(desc)}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{SITE}/{og_rel}">',
        f'<meta property="og:image:width" content="{w}">',
        f'<meta property="og:image:height" content="{h}">',
        f'<meta property="og:image:alt" content="{e(og_alt or og_title or title)}">',
        '<meta name="twitter:card" content="summary_large_image">',
    ] + [ld(x) for x in lds])


def short_title(*options):
    for t in options:
        if len(t) <= 60:
            return t
    return options[-1][:60]


def rows(c):
    r = [('שנת ייצור', c.get('year')), ('יד', c.get('hand')),
         ('קילומטראז׳', fmt(c['km']) + ' ק״מ' if c.get('km') else None),
         ('מנוע', c.get('engine')), ('תיבת הילוכים', c.get('gear')), ('הנעה', c.get('drive')),
         ('צבע', c.get('color')), ('טסט עד', c.get('test'))]
    return [(k, v) for k, v in r if v]


def specs(c):
    s = [c.get('year'), f"יד {c['hand']}" if c.get('hand') else None,
         f"{round(c['km'] / 1000)} אלף ק״מ" if c.get('km') else None, c.get('engine'), c.get('gear')]
    return [str(x) for x in s if x]


def card(c, prefix):
    chips = ''.join(f'<span>{e(s)}</span>' for s in specs(c))
    tag = f'<span class="chip chip-tag">{e(c["tag"])}</span>' if c.get('tag') else ''
    return f'''<a class="card card-link" href="{prefix}cars/{c['id']}/">
  <span class="card-photo">{photo_img(c, prefix, name(c))}{tag}</span>
  <span class="card-body"><h3>{e(name(c))}</h3><span class="specs">{chips}</span>
  <span class="card-foot"><strong class="price">₪{fmt(c['price'])}</strong><span class="btn btn-line">לפרטים</span></span></span>
</a>'''


def page(c):
    n = name(c)
    url = f"{SITE}/cars/{c['id']}/"
    photos = [f"../../images/cars/{p}" for p in c['photos']]
    yr = f" {c['year']}" if c.get('year') else ''
    title = short_title(f"{n}{yr} – ₪{fmt(c['price'])} | קאר יד 2 ראשון לציון",
                        f"{n}{yr} – ₪{fmt(c['price'])} | קאר יד 2", f"{n}{yr} | קאר יד 2")
    det = [f"יד {c['hand']}" if c.get('hand') else None, f"{fmt(c['km'])} ק״מ" if c.get('km') else None,
           f"מנוע {c['engine']}" if c.get('engine') else None, c.get('gear')]
    det = ', '.join(x for x in det if x)
    desc = fit(f"{n}{yr} למכירה בקאר יד 2 בראשון לציון" + (f": {det}" if det else '') + f". מחיר ₪{fmt(c['price'])}.")
    N = len(photos)
    thumbs = ''.join(
        f'<button type="button" data-i="{i}" aria-label="תמונה {i + 1}"{" aria-current=\"true\"" if i == 0 else ""}>'
        f'<img src="../../images/cars/xs/{c["photos"][i]}" data-full="{p}" {wh("images/cars/xs/" + c["photos"][i])} '
        f'alt="{e(n)}{yr} – תמונה {i + 1} מתוך {N}" loading="lazy"></button>' for i, p in enumerate(photos))
    rws = ''.join(f'<div><span>{e(k)}</span><strong>{e(v)}</strong></div>' for k, v in rows(c))
    extras = ''.join(f'<li>{e(x)}</li>' for x in c.get('extras', []))
    tag = f'<span class="tag">{e(c["tag"])}</span>' if c.get('tag') else ''
    msg = f'היי, אני מתעניין/ת ב{n} שראיתי באתר\n{url}'
    # רכבים נוספים
    more = [x for x in CARS if x['id'] != c['id']][:4]   # גיבוי; car.js מחליף ב-4 אקראיים
    more_html = ''.join(card(x, '../../') for x in more)
    product = {
        '@context': 'https://schema.org', '@type': 'Car', 'name': n,
        'brand': BRANDS.get(c['brand'], c['brand']), 'image': [f"{SITE}/images/cars/{p}" for p in c['photos'][:3]],
        'url': url, 'itemCondition': 'https://schema.org/UsedCondition',
        'offers': {'@type': 'Offer', 'price': c['price'], 'priceCurrency': 'ILS', 'url': url,
                   'itemCondition': 'https://schema.org/UsedCondition',
                   'availability': 'https://schema.org/InStock',
                   'seller': {'@type': 'AutoDealer', '@id': DEALER_ID, 'name': 'קאר יד 2'}}}
    if c.get('year'): product['vehicleModelDate'] = str(c['year'])
    if c.get('km'): product['mileageFromOdometer'] = {'@type': 'QuantitativeValue', 'value': c['km'], 'unitCode': 'KMT'}
    if c.get('gear'): product['vehicleTransmission'] = c['gear']
    crumbs = crumbs_ld([('ראשי', f'{SITE}/'), ('כל הרכבים', f'{SITE}/inventory/'), (n, url)])
    head = seo(title, desc, url, f"images/og/car-{c['id']}.jpg", og_type='product',
               og_title=f"{n}{yr} – ₪{fmt(c['price'])}", og_alt=f"{n}{yr}", lds=(product, crumbs))

    return f'''<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{head}
<link rel="icon" href="../../images/logo-black.png">
<link rel="apple-touch-icon" href="../../images/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="קאר יד 2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../style.css">
</head>
<body>
<header class="topbar">
  <div class="wrap topbar-in">
    <a href="../../" class="brand">{logo_header("../../")}<span>קאר יד 2</span></a>
    <nav aria-label="ניווט ראשי" class="nav">
      <a href="../../inventory/">כל הרכבים</a>
      <a href="../../#payment">תשלום ואחריות</a>
      <a href="../../#contact">צור קשר</a>
    </nav>
    <a class="btn btn-dark pill" href="{e(wa(msg))}" target="_blank" rel="noopener" data-car="{e(n)}">דברו איתנו בוואטסאפ</a>
  </div>
</header>

<main class="wrap car-page">
  <nav class="crumbs" aria-label="פירורי לחם"><a href="../../">ראשי</a> › <a href="../../inventory/">כל הרכבים</a> › <span>{e(n)}</span></nav>
  <div class="car-layout">
    <section class="gallery car-gallery" aria-label="תמונות">
      <div class="main-photo">
        <img id="mPhoto" src="{photos[0]}" {wh("images/cars/" + c["photos"][0])} alt="{e(n)}">
        <button type="button" class="arrow prev" id="mPrev" aria-label="התמונה הקודמת"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
        <button type="button" class="arrow next" id="mNext" aria-label="התמונה הבאה"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
        <span class="counter" id="mCounter" dir="ltr">1 / {len(photos)}</span>
      </div>
      <div class="thumbs" id="mThumbs" role="group" aria-label="תמונות ממוזערות">{thumbs}</div>
    </section>
    <section class="details car-details">
      <div class="d-head"><div>{tag}<h1>{e(n)}</h1></div></div>
      <strong class="d-price">₪{fmt(c['price'])}</strong>
      <div class="d-perks"><span>מימון</span><span>הוראת קבע מגיל 18</span><span>צ׳קים</span><span>אשראי בתשלומים</span></div>
      <p class="d-promise"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg><span>מתחייבים לתקינות <strong>מנוע, גיר ושלדה</strong> בבדיקה לפני הקנייה</span></p>
      <div class="rows">{rws}</div>
      <div><h2 class="sub">אבזור ותוספות</h2><ul class="extras">{extras}</ul></div>
      <div class="row d-actions">
        <a class="btn btn-dark" href="{e(wa(msg))}" target="_blank" rel="noopener" data-car="{e(n)}">שלחו וואטסאפ על הרכב</a>
        <a class="btn btn-line" href="tel:+{PHONE}">התקשרו</a>
        <button type="button" class="btn btn-line" id="share" data-url="{url}" data-title="{e(n)} – ₪{fmt(c['price'])}">שיתוף</button>
      </div>
      <p class="muted where">שמוטקין 1, ראשון לציון · א׳–ה׳ 08:00–20:00 · ו׳ 08:00–14:00 · מוצ״ש עד 00:00</p>
    </section>
  </div>

  <section class="section more">
    <h2>רכבים נוספים במגרש</h2>
    <div class="grid" id="more" data-current="{c['id']}">{more_html}</div>
    <p style="text-align:center;margin-top:28px"><a class="btn btn-dark" href="../../inventory/">לכל הרכבים</a></p>
  </section>
</main>

<footer class="footer">
  <div class="wrap footer-in">
    {logo_footer("../../")}
    <div>
      <div>© קאר יד 2 · שמוטקין 1, ראשון לציון · <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></div>
      <div>car_yad2_israel · <a href="https://www.tiktok.com/@car_yad2_israel" target="_blank" rel="noopener">TikTok</a> · <a href="https://www.instagram.com/car_yad2_israel" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/share/1AUKVzKMPA/" target="_blank" rel="noopener">Facebook</a></div>
    </div>
  </div>
</footer>
<script src="../../cars.js"></script>
<script src="../../car.js"></script>
<script src="../../menu.js"></script>
<script data-goatcounter="https://caryad2.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''


out = os.path.join(ROOT, 'cars')
if os.path.isdir(out):
    shutil.rmtree(out)
for c in CARS:
    d = os.path.join(out, c['id'])
    os.makedirs(d)
    with open(os.path.join(d, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(page(c))

# ===== לוגואים של מותגים: images/brands/<brand>.png / .svg / .jpg / .webp =====
LOGOS = {}
bdir = os.path.join(ROOT, 'images', 'brands')
for fn in sorted(os.listdir(bdir)) if os.path.isdir(bdir) else []:
    stem, ext = os.path.splitext(fn)
    if ext.lower() in ('.png', '.svg', '.jpg', '.jpeg', '.webp'):
        LOGOS[stem] = fn
with open(os.path.join(ROOT, 'brand-logos.js'), 'w', encoding='utf-8') as f:
    f.write('// נוצר אוטומטית ע"י build.py\nwindow.BRAND_LOGOS = ' + json.dumps(LOGOS) + ';\n')


# ===== עמוד לכל מותג =====
def brand_page(bid, cars):
    bn = BRANDS.get(bid, bid)
    url = f"{SITE}/brands/{bid}/"
    logo = (f'<span class="badge logo brand-hero-logo"><img src="../../images/brands/{LOGOS[bid]}" {wh("images/brands/" + LOGOS[bid])} alt="{e(bn)}"></span>'
            if bid in LOGOS else f'<span class="badge brand-hero-logo">{e(bn[0])}</span>')
    cards = ''.join(card(x, '../../') for x in cars)
    others = sorted({x['brand'] for x in CARS} - {bid}, key=lambda k: BRANDS.get(k, k))
    chips = ''.join(f'<a href="../{o}/">{e(BRANDS.get(o, o))}</a>' for o in others)
    models = []
    for x in cars:
        if x['model'] not in models:
            models.append(x['model'])
    base = f"{bn} יד שנייה למכירה בקאר יד 2, שמוטקין 1 ראשון לציון."
    shown = []
    room = 160 - 1 - len(POOL[0])   # להשאיר מקום למשפט על אפשרויות התשלום
    for m_ in models:
        if len(base) + len(' דגמים במגרש: ' + ', '.join(shown + [m_]) + '.') <= room:
            shown.append(m_)
    desc = fit(base + (f" דגמים במגרש: {', '.join(shown)}." if shown else ''),
               [POOL[0], 'צוות קאר יד 2 זמין לכם אישית.', POOL[1]])
    title = short_title(f"{bn} יד שנייה למכירה | קאר יד 2 ראשון לציון", f"{bn} יד שנייה | קאר יד 2")
    head = seo(title, desc, url, f"images/og/car-{cars[0]['id']}.jpg", og_title=f"{bn} יד שנייה – קאר יד 2",
               og_alt=name(cars[0]), lds=(crumbs_ld([('ראשי', f'{SITE}/'), ('מותגי רכבים', f'{SITE}/#about-brands'), (bn, url)]),))
    return f'''<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{head}
<link rel="icon" href="../../images/logo-black.png">
<link rel="apple-touch-icon" href="../../images/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="קאר יד 2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../style.css">
</head>
<body>
<header class="topbar">
  <div class="wrap topbar-in">
    <a href="../../" class="brand">{logo_header("../../")}<span>קאר יד 2</span></a>
    <nav aria-label="ניווט ראשי" class="nav">
      <a href="../../inventory/">כל הרכבים</a>
      <a href="../../#payment">תשלום ואחריות</a>
      <a href="../../#about">עלינו</a>
    </nav>
    <a class="btn btn-dark pill" href="{e(wa(f'היי, אני מחפש/ת {bn} – מה יש לכם במגרש?'))}" target="_blank" rel="noopener">דברו איתנו בוואטסאפ</a>
  </div>
</header>
<main class="wrap car-page">
  <nav class="crumbs" aria-label="פירורי לחם"><a href="../../">ראשי</a> › <a href="../../#about">מותגי רכבים</a> › <span>{e(bn)}</span></nav>
  <div class="brand-hero">{logo}<div><h1>{e(bn)} יד שנייה</h1><p class="muted">כל רכבי {e(bn)} שנמצאים עכשיו במגרש</p></div></div>
  <h2 class="sr-only">רכבי {e(bn)} במגרש</h2>
  <div class="grid">{cards}</div>
  <section class="section">
    <h2 class="sub">מותגים נוספים במגרש</h2>
    <div class="brand-chips">{chips}</div>
    <p style="margin-top:28px"><a class="btn btn-dark" href="../../inventory/">לכל הרכבים</a></p>
  </section>
</main>
<footer class="footer">
  <div class="wrap footer-in">
    {logo_footer("../../")}
    <div>
      <div>© קאר יד 2 · שמוטקין 1, ראשון לציון · <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></div>
      <div>car_yad2_israel · <a href="https://www.tiktok.com/@car_yad2_israel" target="_blank" rel="noopener">TikTok</a> · <a href="https://www.instagram.com/car_yad2_israel" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/share/1AUKVzKMPA/" target="_blank" rel="noopener">Facebook</a></div>
    </div>
  </div>
</footer>
<script src="../../menu.js"></script>
<script data-goatcounter="https://caryad2.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''


bout = os.path.join(ROOT, 'brands')
if os.path.isdir(bout):
    shutil.rmtree(bout)
BRAND_IDS = []
for bid in sorted({c['brand'] for c in CARS}):
    cars = [c for c in CARS if c['brand'] == bid]
    os.makedirs(os.path.join(bout, bid))
    with open(os.path.join(bout, bid, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(brand_page(bid, cars))
    BRAND_IDS.append(bid)




# ===== כרטיסים ב-HTML הסטטי (זהים למה ש-app.js בונה; app.js מערבב אותם מחדש בכל כניסה) =====
WA_BASE = f'https://wa.me/{PHONE}'


def js_specs(c):
    s_ = [c.get('year'), f"יד {c['hand']}" if c.get('hand') else None, km_short(c['km']) if c.get('km') else None,
          c.get('engine'), c.get('gear')]
    return [str(x) for x in s_ if x]


def js_card(c, root):
    n = name(c); href = f"{root}cars/{c['id']}/"; k = len(c['photos'])
    waurl = WA_BASE + '?text=' + urllib.parse.quote(f"היי, אני מתעניין/ת ב{n} שראיתי באתר\n{SITE}/cars/{c['id']}/")
    chips = (f'<span class="chip chip-tag">{e(c["tag"])}</span>' if c.get('tag') else '') + \
            ('<span class="chip chip-sold">נמכר</span>' if c.get('sold') else '') + \
            f'<span class="chip chip-more">{(str(k) + " תמונות") if k > 1 else "תמונה 1"} · לפרטים מלאים</span>'
    price = 'נמכר' if c.get('sold') else f"₪{fmt(c['price'])}"
    btn = '' if c.get('sold') else f'<a class="btn btn-dark" href="{e(waurl)}" data-car="{e(n)}" target="_blank" rel="noopener">מעוניין/ת</a>'
    return (f'<article class="card{" sold" if c.get("sold") else ""}"><a class="card-photo" href="{href}" aria-label="לתמונות ופרטים מלאים: {e(n)}">'
            f'{photo_img(c, root, n)}{chips}</a><div class="card-body"><h3><a href="{href}">{e(n)}</a></h3>'
            f'<div class="specs">{"".join(f"<span>{e(x)}</span>" for x in js_specs(c))}</div>'
            f'<p class="features">{e(" · ".join(c.get("extras", [])))}</p>'
            f'<div class="card-foot"><strong class="price">{price}</strong>{btn}</div></div></article>')


def mini_card(c, root):
    n = name(c); meta = ' · '.join(str(x) for x in [c.get('year'), km_short(c['km']) if c.get('km') else None] if x)
    return (f'<a class="mini" href="{root}cars/{c["id"]}/"><span class="mini-photo">{photo_img(c, root, n)}</span>'
            f'<span class="mini-body"><strong class="mini-name">{e(n)}</strong><span class="mini-meta">{e(meta)}</span>'
            f'<span class="mini-price">₪{fmt(c["price"])}</span></span></a>')


def brand_tiles(root):
    out = []
    for b in sorted({c['brand'] for c in CARS}, key=lambda k: BRANDS.get(k, k)):
        bn = BRANDS.get(b, b)
        badge = (f'<span class="badge logo"><img src="{root}images/brands/{LOGOS[b]}" {wh("images/brands/" + LOGOS[b])} alt=""></span>'
                 if b in LOGOS else f'<span class="badge">{e(bn[0])}</span>')
        out.append(f'<a href="{root}brands/{b}/">{badge}<span class="bname">{e(bn)}</span></a>')
    return ''.join(out)


INV_HEAD = seo('כל הרכבים והאופנועים במגרש | קאר יד 2 ראשון לציון',
               fit('כל הרכבים והאופנועים יד שנייה שעומדים עכשיו בקאר יד 2, שמוטקין 1 ראשון לציון.'),
               f'{SITE}/inventory/', 'images/og/site.jpg', og_title='כל הרכבים במגרש – קאר יד 2',
               og_alt='המגרש של קאר יד 2 בשמוטקין 1, ראשון לציון',
               lds=(crumbs_ld([('ראשי', f'{SITE}/'), ('כל הרכבים', f'{SITE}/inventory/')]),))


# ===== עמוד "כל הרכבים" =====
INVENTORY = f'''<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{INV_HEAD}
<link rel="icon" href="../images/logo-black.png">
<link rel="apple-touch-icon" href="../images/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="קאר יד 2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../style.css">
</head>
<body data-root="../">
<header class="topbar">
  <div class="wrap topbar-in">
    <a href="../" class="brand">{logo_header("../")}<span>קאר יד 2</span></a>
    <nav aria-label="ניווט ראשי" class="nav">
      <a href="../">ראשי</a>
      <a href="../#payment">תשלום ואחריות</a>
      <a href="../#about">עלינו</a>
      <a href="../#contact">צור קשר</a>
    </nav>
    <a class="btn btn-dark pill" href="https://wa.me/{PHONE}" target="_blank" rel="noopener">דברו איתנו בוואטסאפ</a>
  </div>
</header>
<main>
  <section class="wrap section" style="padding-top:28px">
    <nav class="crumbs" aria-label="פירורי לחם"><a href="../">ראשי</a> › <span>כל הרכבים</span></nav>
    <div class="inv-head">
      <div>
        <h1 class="inv-title">כל הרכבים במגרש</h1>
        <p class="muted">כל מה שעומד עכשיו במגרש. לחצו על רכב לתמונות ולפרטים מלאים.</p>
      </div>
      <div class="tabs" role="group" aria-label="סינון לפי סוג" id="tabs"></div>
    </div>
    <h2 class="sub">בחרו יצרן – לחיצה תפתח את כל הרכבים שלו</h2>
    <div class="brands" role="group" aria-label="סינון לפי יצרן" id="brands">{brand_tiles("../")}</div>
    <div class="summary"><span id="summary" aria-live="polite"></span><button type="button" class="btn-small" id="clearBrand" hidden>הצג את כל היצרנים</button></div>
    <div class="grid" id="grid">{"".join(js_card(c, "../") for c in CARS)}</div>
    <div class="empty" id="empty" hidden>אין כרגע כלי רכב מהסוג הזה במלאי – שלחו הודעה ונעדכן אתכם כשמגיע.</div>
  </section>
</main>
<footer class="footer">
  <div class="wrap footer-in">
    {logo_footer("../")}
    <div>
      <div>© קאר יד 2 · שמוטקין 1, ראשון לציון · <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></div>
      <div>car_yad2_israel · <a href="https://www.tiktok.com/@car_yad2_israel" target="_blank" rel="noopener">TikTok</a> · <a href="https://www.instagram.com/car_yad2_israel" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/share/1AUKVzKMPA/" target="_blank" rel="noopener">Facebook</a></div>
    </div>
  </div>
</footer>
<script src="../cars.js"></script>
<script src="../brand-logos.js"></script>
<script src="../app.js"></script>
<script src="../menu.js"></script>
<script data-goatcounter="https://caryad2.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''
os.makedirs(os.path.join(ROOT, 'inventory'), exist_ok=True)
with open(os.path.join(ROOT, 'inventory', 'index.html'), 'w', encoding='utf-8') as f:
    f.write(INVENTORY)


# ===== הצהרת נגישות =====
import datetime
# תאריך העדכון של כל מסמך – לשנות ידנית רק כשהטקסט של אותו מסמך משתנה
ACCESS_DATE = '06/12/2026'
TERMS_DATE = '06/12/2026'
PRIVACY_DATE = '06/12/2026'
ACCESS_HEAD = seo('הצהרת נגישות | קאר יד 2 ראשון לציון', 'הצהרת הנגישות של אתר קאר יד 2 לפי ת״י 5568 ברמה AA: ההתאמות שבוצעו, תפריט הנגישות, איך נבדק האתר, דרך חלופית לקבלת מידע ופרטי קשר בנושא נגישות.', f'{SITE}/accessibility/', 'images/og/site.jpg', og_title='הצהרת נגישות – קאר יד 2', og_alt='המגרש של קאר יד 2 בשמוטקין 1, ראשון לציון', lds=(crumbs_ld([('ראשי', f'{SITE}/'), ('הצהרת נגישות', f'{SITE}/accessibility/')]),))
ACCESS = f'''<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{ACCESS_HEAD}
<link rel="icon" href="../images/logo-black.png">
<link rel="apple-touch-icon" href="../images/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="קאר יד 2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../style.css">
</head>
<body>
<header class="topbar">
  <div class="wrap topbar-in">
    <a href="../" class="brand">{logo_header("../")}<span>קאר יד 2</span></a>
    <nav aria-label="ניווט ראשי" class="nav">
      <a href="../">ראשי</a>
      <a href="../inventory/">כל הרכבים</a>
      <a href="../#contact">צור קשר</a>
    </nav>
    <a class="btn btn-dark pill" href="https://wa.me/{PHONE}" target="_blank" rel="noopener">דברו איתנו בוואטסאפ</a>
  </div>
</header>
<main class="wrap section statement">
  <nav class="crumbs" aria-label="פירורי לחם"><a href="../">ראשי</a> › <span>הצהרת נגישות</span></nav>
  <h1>הצהרת נגישות</h1>
  <p>קאר יד 2 רואה חשיבות רבה במתן שירות שוויוני לכל לקוחותיה, ופועלת כדי שהאתר יהיה נוח ונגיש גם לאנשים עם מוגבלות.</p>

  <h2>רמת הנגישות באתר</h2>
  <p>באתר בוצעו התאמות נגישות בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג–2013, ולתקן הישראלי ת"י 5568 – קווים מנחים לנגישות תכנים באינטרנט, ברמה AA, המבוסס על הנחיות WCAG 2.0 של ארגון W3C.</p>

  <h2>התאמות הנגישות שבוצעו</h2>
  <ul class="extras">
    <li>האתר בנוי בעברית ובכיוון ימין-לשמאל, עם מבנה כותרות ברור וסימון אזורים (כותרת, תפריט, תוכן, תחתית).</li>
    <li>ניתן לנווט בכל האתר באמצעות המקלדת בלבד, עם סימון ברור של הרכיב שבפוקוס. הרכיב שבפוקוס אינו מוסתר על ידי הפס העליון או כפתור הנגישות, וגם בקפיצה לסעיף הכותרת מופיעה במלואה.</li>
    <li>קישור "דלג לתוכן הראשי" בתחילת כל עמוד.</li>
    <li>לתמונות הרכבים ולתמונות האתר יש טקסט חלופי.</li>
    <li>לכפתורים ולשדות הטפסים יש תוויות ברורות, והודעות שגיאה מוקראות לקוראי מסך.</li>
    <li>כל הכפתורים והקישורים העצמאיים באתר הם בגודל לחיצה של 44×44 פיקסלים לפחות, עם גבול בניגודיות של 3:1 לפחות מול הרקע. מצב פעיל של כפתור מסומן גם בסימן ולא רק בצבע, וקישורים בתחתית העמוד מסומנים בקו תחתון.</li>
    <li>חלונות קופצים ותפריטים נסגרים במקש Esc, והפוקוס נשאר בתוכם כל עוד הם פתוחים.</li>
    <li>ניגודיות צבעים בין טקסט לרקע בהתאם לדרישות רמה AA.</li>
    <li>האתר מותאם לתצוגה בטלפון, בטאבלט ובמחשב, ותומך בהגדלת תצוגה בדפדפן.</li>
    <li>האתר מכבד את הגדרת המערכת להפחתת תנועה.</li>
  </ul>

  <h2>תפריט הנגישות</h2>
  <p>בכל עמוד יש כפתור נגישות (בפינה השמאלית התחתונה) שמאפשר: הגדלה והקטנה של התצוגה, הגדלת טקסט, ניגודיות גבוהה, גווני אפור, הדגשת קישורים, גופן קריא, עצירת אנימציות וסמן עכבר גדול. ההגדרות נשמרות לביקור הבא.</p>

  <h2>איך נבדק האתר</h2>
  <p>האתר נבדק בדפדפן Chrome, בתצוגת טלפון ובתצוגת מחשב. כל עמודי האתר עברו בדיקה אוטומטית של ניגודיות צבעים, טקסט חלופי, תוויות שדות, שפה וכיוון, מבנה כותרות ותקינות ARIA, ובנוסף בדיקה מלאה של ניווט במקלדת. הבדיקה האחרונה בוצעה בתאריך {ACCESS_DATE}.</p>
  <p>האתר בנוי לפי תקני HTML ו-ARIA, ולכן הוא אמור לעבוד גם בדפדפנים אחרים ועם קוראי מסך. עם זאת, הוא לא נבדק בהם ידנית. אם נתקלתם בבעיה בדפדפן או בטכנולוגיה מסייעת כלשהי, נשמח לשמוע ולתקן.</p>

  <h2>חלקים שאינם בשליטתנו</h2>
  <p>חלק מהשירותים באתר פועלים דרך גורמים חיצוניים – וואטסאפ, Waze, Google Maps, TikTok, Instagram ו-Facebook. הנגישות של שירותים אלה באחריות החברות המפעילות אותם. תמונות הרכבים מצולמות במגרש, ותיאור מפורט של כל רכב מופיע בטקסט בעמוד הרכב.</p>
  <p><strong>דרך חלופית לקבלת מידע:</strong> כל מידע שמופיע באתר, כולל פרטי רכבים ומחירים, אפשר לקבל גם בטלפון או בוואטסאפ 053-772-0800, ונשמח לעזור גם במילוי פרטים במקום הטפסים באתר.</p>

  <h2>נגישות המגרש</h2>
  <p>המגרש נמצא בשמוטקין 1, ראשון לציון. לפרטים על הסדרי הנגישות במגרש ולתיאום עזרה בהגעה ובקבלת השירות, פנו אלינו לפני ההגעה בטלפון או בוואטסאפ <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a>.</p>

  <h2>נתקלתם בבעיה? דברו איתנו</h2>
  <p>אם נתקלתם ברכיב שאינו נגיש, או שאתם זקוקים לעזרה בקבלת מידע על רכב – נשמח לעזור ולתקן.</p>
  <ul class="extras">
    <li>רכז נגישות: צוות קאר יד 2</li>
    <li>טלפון ווואטסאפ: <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></li>
    <li>כתובת: שמוטקין 1, ראשון לציון</li>
  </ul>
  <p>כדי שנוכל לטפל בפנייה, נשמח אם תציינו את העמוד שבו נתקלתם בבעיה ותיאור קצר שלה.</p>

  <p class="muted">הצהרה זו עודכנה בתאריך {ACCESS_DATE}.</p>
</main>
<footer class="footer">
  <div class="wrap footer-in">
    {logo_footer("../")}
    <div>
      <div>© קאר יד 2 · שמוטקין 1, ראשון לציון · <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></div>
    </div>
  </div>
</footer>
<script src="../menu.js"></script>
</body>
</html>
'''
os.makedirs(os.path.join(ROOT, 'accessibility'), exist_ok=True)
with open(os.path.join(ROOT, 'accessibility', 'index.html'), 'w', encoding='utf-8') as f:
    f.write(ACCESS)


# ===== תקנון האתר =====
TERMS_HEAD = seo('תקנון האתר | קאר יד 2 ראשון לציון', 'תקנון השימוש באתר קאר יד 2: המידע על הרכבים והמחירים, פניות ועסקאות, תשלום ומימון, ההתחייבות לתקינות מנוע, גיר ושלדה, טרייד-אין ויצירת קשר.', f'{SITE}/terms/', 'images/og/site.jpg', og_title='תקנון האתר – קאר יד 2', og_alt='המגרש של קאר יד 2 בשמוטקין 1, ראשון לציון', lds=(crumbs_ld([('ראשי', f'{SITE}/'), ('תקנון האתר', f'{SITE}/terms/')]),))
TERMS = f'''<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{TERMS_HEAD}
<link rel="icon" href="../images/logo-black.png">
<link rel="apple-touch-icon" href="../images/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="קאר יד 2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../style.css">
</head>
<body>
<header class="topbar">
  <div class="wrap topbar-in">
    <a href="../" class="brand">{logo_header("../")}<span>קאר יד 2</span></a>
    <nav aria-label="ניווט ראשי" class="nav">
      <a href="../">ראשי</a>
      <a href="../inventory/">כל הרכבים</a>
      <a href="../#contact">צור קשר</a>
    </nav>
    <a class="btn btn-dark pill" href="https://wa.me/{PHONE}" target="_blank" rel="noopener">דברו איתנו בוואטסאפ</a>
  </div>
</header>
<main class="wrap section statement">
  <nav class="crumbs" aria-label="פירורי לחם"><a href="../">ראשי</a> › <span>תקנון האתר</span></nav>
  <h1>תקנון האתר</h1>
  <nav class="toc" aria-label="תוכן העניינים">
    <a href="#t1">כללי</a><a href="#t2">המידע על הרכבים</a><a href="#t3">פניות ועסקאות</a><a href="#t4">תשלום ומימון</a>
    <a href="#t5">קנייה וטרייד-אין</a><a href="#t6">פרטיות</a><a href="#t7">קניין רוחני</a><a href="#t8">אחריות</a><a href="#t9">יצירת קשר</a>
  </nav>

  <h2 id="t1">1. כללי</h2>
  <p>אתר זה מופעל על ידי קאר יד 2, מגרש רכבים ואופנועים יד שנייה בשמוטקין 1, ראשון לציון (להלן: "קאר יד 2" או "אנחנו"). השימוש באתר מהווה הסכמה לתנאי תקנון זה. אם אינכם מסכימים לתנאים, אנא הימנעו משימוש באתר.</p>
  <p>התקנון כתוב בלשון זכר מטעמי נוחות בלבד, והוא מיועד לכל המינים.</p>

  <h2 id="t2">2. המידע על הרכבים באתר</h2>
  <ul class="extras">
    <li>המידע על הרכבים באתר – תמונות, מפרט, אבזור, קילומטראז׳, מחיר ותוקף טסט – מוצג לנוחותכם, ואנחנו עושים מאמץ שיהיה מדויק ומעודכן.</li>
    <li>ייתכנו טעויות הקלדה או אי-התאמות. כמו כן, רכב עשוי להימכר או שמחירו עשוי להשתנות לפני שהאתר עודכן.</li>
    <li>הפרטים המחייבים לגבי כל רכב, לרבות עברו ומצבו, הם אלה שיפורטו בחוזה ובטופס הגילוי שייחתמו במגרש, כנדרש לפי חוק מכירת רכב משומש (זכאות למידע וגילוי נאות), התשס״ח–2008.</li>
    <li>אנחנו ממליצים לכל רוכש לבדוק את הרכב במכון בדיקה מוסמך לפני הרכישה.</li>
  </ul>

  <h2 id="t3">3. פניות ועסקאות</h2>
  <p>לא ניתן לרכוש רכב או לשמור רכב דרך האתר. פנייה דרך האתר, בוואטסאפ או בטלפון אינה מהווה הזמנה, שמירת רכב או התחייבות לעסקה מצד מי מהצדדים. עסקה תיחשב כמושלמת רק לאחר חתימה על חוזה בכתב במגרש.</p>

  <h2 id="t4">4. תשלום, מימון והתחייבות בבדיקה</h2>
  <ul class="extras">
    <li>אפשרויות התשלום המוצגות באתר – מימון, הוראת קבע (מגיל 18), צ׳קים ותשלומים בכרטיס אשראי – כפופות לאישור הגורם המממן או חברת האשראי, ולתנאים שייקבעו בחוזה.</li>
    <li>אנחנו מתחייבים לתקינות מנוע, גיר ושלדה בבדיקה לפני הקנייה. תנאי ההתחייבות המלאים יפורטו בחוזה הרכישה.</li>
  </ul>

  <h2 id="t5">5. קנייה וטרייד-אין</h2>
  <p>פרטים שתשלחו על רכב שאתם מעוניינים למכור או להעביר בטרייד-אין משמשים לבדיקה ראשונית בלבד. כל הצעת מחיר שתינתן לפני בדיקת הרכב במגרש היא הערכה ראשונית, שאינה מחייבת את מי מהצדדים.</p>

  <h2 id="t6">6. פרטיות</h2>
  <p>האתר אינו שומר פרטים אישיים, ופרטים שתשלחו אלינו ישמשו לטיפול בפנייה ובעסקה בלבד. כל הפרטים מופיעים ב<a href="../privacy/">מדיניות הפרטיות</a>.</p>

  <h2 id="t7">7. קניין רוחני</h2>
  <p>התמונות, הטקסטים, הלוגו והעיצוב של האתר שייכים לקאר יד 2, ואין להעתיק אותם או לעשות בהם שימוש מסחרי ללא אישור בכתב. סמלי יצרני הרכב המופיעים באתר שייכים לבעליהם, ומוצגים לצורך זיהוי הרכבים בלבד.</p>

  <h2 id="t8">8. אחריות וקישורים חיצוניים</h2>
  <ul class="extras">
    <li>אנחנו עושים מאמץ שהאתר יפעל ללא תקלות, אך איננו יכולים להבטיח זמינות רציפה או היעדר שגיאות.</li>
    <li>באתר יש קישורים לשירותים חיצוניים – וואטסאפ, Waze, Google Maps, TikTok, Instagram ו-Facebook. השימוש בהם כפוף לתנאים של אותם שירותים, ואין לנו שליטה עליהם.</li>
    <li>אין באמור בתקנון זה כדי לגרוע מזכויותיכם לפי חוק הגנת הצרכן, התשמ״א–1981, חוק מכירת רכב משומש, או כל דין אחר.</li>
  </ul>

  <h2>9. שינויים בתקנון ודין חל</h2>
  <p>אנחנו רשאים לעדכן את התקנון מעת לעת. הנוסח המחייב הוא הנוסח המופיע באתר במועד השימוש. על תקנון זה ועל השימוש באתר יחולו דיני מדינת ישראל.</p>

  <h2 id="t9">10. יצירת קשר</h2>
  <ul class="extras">
    <li>קאר יד 2 – שמוטקין 1, ראשון לציון</li>
    <li>טלפון ווואטסאפ: <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></li>
  </ul>

  <p class="muted">התקנון עודכן בתאריך {TERMS_DATE}.</p>
</main>
<footer class="footer">
  <div class="wrap footer-in">
    {logo_footer("../")}
    <div>
      <div>© קאר יד 2 · שמוטקין 1, ראשון לציון · <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></div>
    </div>
  </div>
</footer>
<script src="../menu.js"></script>
</body>
</html>
'''
os.makedirs(os.path.join(ROOT, 'terms'), exist_ok=True)
with open(os.path.join(ROOT, 'terms', 'index.html'), 'w', encoding='utf-8') as f:
    f.write(TERMS)


# ===== מדיניות פרטיות =====
PRIVACY_HEAD = seo('מדיניות פרטיות | קאר יד 2 ראשון לציון', 'מדיניות הפרטיות של קאר יד 2: איזה מידע נאסף באתר ובטפסים, למה הוא משמש, למי הוא עובר, כמה זמן נשמר ואיך מבקשים לעיין בו, לתקן או למחוק אותו.', f'{SITE}/privacy/', 'images/og/site.jpg', og_title='מדיניות פרטיות – קאר יד 2', og_alt='המגרש של קאר יד 2 בשמוטקין 1, ראשון לציון', lds=(crumbs_ld([('ראשי', f'{SITE}/'), ('מדיניות פרטיות', f'{SITE}/privacy/')]),))
PRIVACY = f'''<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{PRIVACY_HEAD}
<link rel="icon" href="../images/logo-black.png">
<link rel="apple-touch-icon" href="../images/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="קאר יד 2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../style.css">
</head>
<body>
<header class="topbar">
  <div class="wrap topbar-in">
    <a href="../" class="brand">{logo_header("../")}<span>קאר יד 2</span></a>
    <nav aria-label="ניווט ראשי" class="nav">
      <a href="../">ראשי</a>
      <a href="../inventory/">כל הרכבים</a>
      <a href="../#contact">צור קשר</a>
    </nav>
    <a class="btn btn-dark pill" href="https://wa.me/{PHONE}" target="_blank" rel="noopener">דברו איתנו בוואטסאפ</a>
  </div>
</header>
<main class="wrap section statement">
  <nav class="crumbs" aria-label="פירורי לחם"><a href="../">ראשי</a> › <span>מדיניות פרטיות</span></nav>
  <h1>מדיניות פרטיות</h1>
  <p>הפרטיות שלכם חשובה לנו. במסמך זה מוסבר איזה מידע מגיע אלינו כשאתם משתמשים באתר או פונים אלינו, למה אנחנו משתמשים בו ומה הזכויות שלכם. המדיניות נכתבה בהתאם לחוק הגנת הפרטיות, התשמ״א–1981.</p>
  <nav class="toc" aria-label="תוכן העניינים">
    <a href="#p1">מי אנחנו</a><a href="#p2">איזה מידע נאסף</a><a href="#p3">למה הוא משמש</a><a href="#p4">העברה לאחרים</a>
    <a href="#p5">שמירה ואבטחה</a><a href="#p6">הזכויות שלכם</a><a href="#p7">יצירת קשר</a>
  </nav>

  <h2 id="p1">1. מי אחראי על המידע</h2>
  <p>האתר מופעל על ידי קאר יד 2, מגרש רכבים ואופנועים יד שנייה בשמוטקין 1, ראשון לציון. אנחנו האחראים על המידע שנמסר לנו כמתואר במסמך זה.</p>

  <h2 id="p2">2. איזה מידע נאסף</h2>
  <h3>באתר עצמו – אין הרשמה ואין שמירת פרטים</h3>
  <ul class="extras">
    <li>אין באתר הרשמה, חשבון משתמש או רכישה מקוונת.</li>
    <li><strong>הטפסים באתר אינם נשמרים אצלנו,</strong> ואינם נשלחים למייל, למאגר נתונים או לשירות חיצוני. כשאתם ממלאים טופס (השארת פרטים, קנייה או טרייד-אין) ולוחצים "שליחה בוואטסאפ", נפתח וואטסאפ עם הודעה שבה כבר כתובים הפרטים שמילאתם.</li>
    <li><strong>הפרטים עוברים ל-WhatsApp כבר בפתיחת הצ׳אט.</strong> הפרטים נמצאים בתוך הקישור שפותח את וואטסאפ, ולכן הם מגיעים לשירות WhatsApp של חברת Meta כבר בשלב הזה, עוד לפני ששלחתם את ההודעה. אלינו הם מגיעים רק אם תלחצו "שלח" בוואטסאפ.</li>
    <li><strong>מה נדרש בכל טופס:</strong> בטופס "השארת פרטים" נדרש רק מספר טלפון. בטופס קנייה וטרייד-אין נדרשים יצרן ודגם, מחיר מבוקש וטלפון. כל שאר השדות רשות.</li>
  </ul>
  <h3>נתוני שימוש כלליים</h3>
  <ul class="extras">
    <li><strong>סטטיסטיקת ביקורים:</strong> בעמוד הבית, ברשימת הרכבים ובעמודי הרכבים והמותגים אנחנו משתמשים בשירות GoatCounter. כך אנחנו יודעים כמה אנשים ביקרו, באילו עמודים, מאיזה אתר הגיעו, ומה סוג הדפדפן, גודל המסך והמדינה שממנה גלשו (לפי כתובת ה-IP). אנחנו גם סופרים לחיצות על כפתורי וואטסאפ (כולל על איזה רכב לחצו), על חיוג ועל ניווט, וכן שליחת טפסים. נספרת רק הלחיצה עצמה, בלי מה שכתבתם בטופס. לפי GoatCounter, השירות אינו משתמש בעוגיות (Cookies), אינו שומר מידע בדפדפן ואינו שומר את כתובת ה-IP.</li>
    <li><strong>אחסון האתר:</strong> האתר מאוחסן בשירות GitHub Pages. GitHub רושם ושומר את כתובת ה-IP של מבקרים באתר לצורכי אבטחה, לפי מדיניות הפרטיות שלו.</li>
    <li><strong>גופנים:</strong> הגופן באתר נטען משירות Google Fonts. לכן הדפדפן שלכם פונה לשרתי Google בכל טעינת עמוד, ו-Google מקבלת את כתובת ה-IP שלכם כדי לשלוח את הגופן ולצורכי אבטחה. Google Fonts אינו יוצר עוגיות.</li>
    <li><strong>הגדרות נגישות:</strong> אם תשנו הגדרה בתפריט הנגישות, היא נשמרת בזיכרון של הדפדפן שלכם בלבד (localStorage) ואינה מועברת אלינו. ההגדרה נשארת עד שתלחצו "איפוס הגדרות" בתפריט הנגישות או תמחקו את נתוני הגלישה.</li>
    <li><strong>עוגיות:</strong> האתר אינו יוצר עוגיות.</li>
  </ul>
  <h3>מידע שאתם שולחים לנו</h3>
  <p>כשאתם פונים אלינו בוואטסאפ או בטלפון, מגיעים אלינו הפרטים שבחרתם למסור – למשל שם, מספר טלפון, פרטי רכב שאתם מעוניינים למכור או להחליף, מחיר מבוקש והרכב שמעניין אתכם.</p>
  <p>אינכם חייבים על פי חוק למסור לנו פרטים. עם זאת, בלי פרטי קשר לא נוכל לחזור אליכם ולטפל בפנייה.</p>

  <h2 id="p3">3. למה אנחנו משתמשים במידע</h2>
  <ul class="extras">
    <li>מענה לפנייה שלכם ומסירת מידע על רכבים.</li>
    <li>מתן הצעת מחיר ראשונית לרכב שתרצו למכור או להעביר בטרייד-אין.</li>
    <li>תיאום ביקור במגרש, ביצוע עסקה ובדיקת אפשרויות תשלום ומימון.</li>
    <li>עמידה בחובות שחלות עלינו לפי דין.</li>
    <li>שיפור האתר, על בסיס נתוני ביקורים כלליים שאינם מזהים.</li>
  </ul>
  <p>לא נשלח לכם הודעות פרסום ושיווק בלי שהסכמתם לכך.</p>

  <h2 id="p4">4. העברת מידע לאחרים</h2>
  <ul class="extras">
    <li><strong>אנחנו לא מוכרים ולא משכירים מידע אישי.</strong></li>
    <li>הודעות בוואטסאפ עוברות דרך שירות WhatsApp של חברת Meta, וכפופות למדיניות הפרטיות שלו.</li>
    <li>אם תבחרו בתשלום דרך מימון, הוראת קבע או כרטיס אשראי, נעביר לגורם המממן או לחברת האשראי את הפרטים הנדרשים לעסקה – רק בהסכמתכם ולצורך העסקה.</li>
    <li>נמסור מידע לרשויות כאשר הדבר נדרש על פי דין או על פי צו של בית משפט.</li>
    <li><strong>ספקי שירות טכניים:</strong> כדי שהאתר יפעל, מגיעים נתונים טכניים, בעיקר כתובת IP, ל-GitHub (אחסון האתר), ל-Google (גופנים) ול-GoatCounter (סטטיסטיקה), כמתואר בסעיף 2. ספקים אלה ו-WhatsApp עשויים לשמור מידע מחוץ לישראל.</li>
  </ul>

  <h2 id="p5">5. שמירה ואבטחה</h2>
  <ul class="extras">
    <li><strong>באתר עצמו</strong> לא נשמר מידע אישי.</li>
    <li><strong>פניות בוואטסאפ ובטלפון</strong> נשמרות במכשירי העסק רק כל עוד הן נדרשות לטיפול בפנייה ובעסקה, או כל עוד הדין מחייב אותנו לשמור מסמכי עסקה. אחר כך הן נמחקות. אפשר גם לבקש מחיקה בכל עת (ראו סעיף 6).</li>
    <li><strong>סטטיסטיקת הביקורים</strong> נשמרת ב-GoatCounter כנתונים מצטברים, בלי כתובת IP.</li>
    <li><strong>הגדרות הנגישות</strong> נשמרות בדפדפן שלכם עד שתאפסו אותן.</li>
  </ul>
  <p>אנחנו נוקטים אמצעים סבירים כדי לשמור על המידע, אך אין מערכת שמוגנת לחלוטין מפני חדירה.</p>

  <h2 id="p6">6. הזכויות שלכם</h2>
  <ul class="extras">
    <li><strong>עיון:</strong> לבקש לראות את המידע שנמסר לנו עליכם.</li>
    <li><strong>תיקון:</strong> לבקש לתקן מידע שאינו נכון, שלם, ברור או מעודכן.</li>
    <li><strong>מחיקה:</strong> לבקש למחוק מידע שאינו נדרש לנו עוד.</li>
    <li><strong>הסרה מדיוור:</strong> אם הסכמתם לקבל מאיתנו הודעות, תוכלו לבקש להפסיק בכל עת.</li>
  </ul>
  <p>לבקשה כזו פנו אלינו בוואטסאפ, בטלפון או בכתב לכתובת המגרש (הפרטים בסעיף 9). העיון במידע הוא ללא תשלום, ונשיב לבקשת עיון תוך 30 יום מהיום שקיבלנו אותה.</p>

  <h2>7. ילדים ובני נוער</h2>
  <p>האתר מיועד לבגירים. אפשרות התשלום בהוראת קבע זמינה מגיל 18.</p>

  <h2>8. שינויים במדיניות</h2>
  <p>אנחנו עשויים לעדכן מדיניות זו מעת לעת, למשל כשנוסיף שירות חדש לאתר. הנוסח המעודכן יופיע תמיד בעמוד זה, עם תאריך העדכון.</p>

  <h2 id="p7">9. יצירת קשר בנושא פרטיות</h2>
  <ul class="extras">
    <li>אחראי פרטיות: צוות קאר יד 2</li>
    <li>טלפון ווואטסאפ: <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></li>
    <li>כתובת: שמוטקין 1, ראשון לציון</li>
    <li>פנייה בכתב: בוואטסאפ למספר שלמעלה, או בדואר לכתובת המגרש</li>
  </ul>
  <p>ראו גם את <a href="../terms/">תקנון האתר</a>.</p>

  <p class="muted">מדיניות זו עודכנה בתאריך {PRIVACY_DATE}.</p>
</main>
<footer class="footer">
  <div class="wrap footer-in">
    {logo_footer("../")}
    <div>
      <div>© קאר יד 2 · שמוטקין 1, ראשון לציון · <a href="tel:+{PHONE}" dir="ltr">053-772-0800</a></div>
    </div>
  </div>
</footer>
<script src="../menu.js"></script>
</body>
</html>
'''
os.makedirs(os.path.join(ROOT, 'privacy'), exist_ok=True)
with open(os.path.join(ROOT, 'privacy', 'index.html'), 'w', encoding='utf-8') as f:
    f.write(PRIVACY)



# ===== עמוד הבית (index.html נערך ידנית; build.py ממלא רק את האזורים המסומנים) =====
import re as _re
HOME_HEAD = seo('קאר יד 2 – מגרש רכבים יד שנייה בראשון לציון',
                'קאר יד 2 – מגרש רכבים ואופנועים יד שנייה בשמוטקין 1, ראשון לציון, מאז 2018. קנייה, מכירה וטרייד-אין, מימון והתחייבות לתקינות מנוע, גיר ושלדה.',
                f'{SITE}/', 'images/og/site.jpg', og_alt='המגרש של קאר יד 2 בשמוטקין 1, ראשון לציון', lds=(DEALER,))
home_path = os.path.join(ROOT, 'index.html')
home = open(home_path, encoding='utf-8').read()


def fill(src, key, content):
    a, b = f'<!--{key}-->', f'<!--/{key}-->'
    assert src.count(a) == 1 and src.count(b) == 1, key
    return _re.sub(_re.escape(a) + '.*?' + _re.escape(b), lambda m: a + content + b, src, flags=_re.S)


home = fill(home, 'seo', '\n' + HOME_HEAD + '\n')
home = fill(home, 'carousel', ''.join(js_card(c, '') for c in CARS[:15]))
home = fill(home, 'aboutBrands', brand_tiles(''))
home = fill(home, 'allCars', ''.join(mini_card(c, '') for c in CARS))
home = fill(home, 'logo', logo_header(''))
home = fill(home, 'flogo', logo_footer(''))
open(home_path, 'w', encoding='utf-8').write(home)

with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    f.write(f'  <url><loc>{SITE}/</loc></url>\n')
    f.write(f'  <url><loc>{SITE}/inventory/</loc></url>\n')
    f.write(f'  <url><loc>{SITE}/accessibility/</loc></url>\n')
    f.write(f'  <url><loc>{SITE}/terms/</loc></url>\n')
    f.write(f'  <url><loc>{SITE}/privacy/</loc></url>\n')
    for c in CARS:
        f.write(f"  <url><loc>{SITE}/cars/{c['id']}/</loc></url>\n")
    for bid in BRAND_IDS:
        f.write(f"  <url><loc>{SITE}/brands/{bid}/</loc></url>\n")
    f.write('</urlset>\n')
with open(os.path.join(ROOT, 'robots.txt'), 'w') as f:
    f.write(f'User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n')

print(f'built {len(CARS)} car pages, {len(BRAND_IDS)} brand pages, {len(LOGOS)} logos')
