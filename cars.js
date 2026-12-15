// ===== מלאי הרכבים של קאר יד 2 =====
// כל רכב הוא בלוק אחד. כדי להוריד רכב שנמכר: מוחקים את הבלוק שלו.
// sold: true משאיר את הרכב באתר עם תגית "נמכר".
// photos: רשימת תמונות מתוך התיקייה images/cars (הראשונה מופיעה בכרטיס).

window.BRANDS = {
  nissan: 'ניסאן', hyundai: 'יונדאי', vw: 'פולקסווגן', kia: 'קיה',
  mercedes: 'מרצדס', mazda: 'מאזדה', peugeot: 'פיג׳ו', bmw: 'ב.מ.וו',
  toyota: 'טויוטה', skoda: 'סקודה', honda: 'הונדה', yamaha: 'ימאהה',
  suzuki: 'סוזוקי', mitsubishi: 'מיצובישי', seat: 'סיאט', audi: 'אאודי',
  chevrolet: 'שברולט', ford: 'פורד', renault: 'רנו', citroen: 'סיטרואן',
  opel: 'אופל', alfa: 'אלפא רומיאו', dacia: 'דאציה', cadillac: 'קדילאק', ktm: 'KTM', fiat: 'פיאט', dodge: 'דודג׳', mg: 'MG', infiniti: 'אינפיניטי', subaru: 'סובארו', lexus: 'לקסוס', volvo: 'וולוו', tesla: 'טסלה'
};

window.CARS = [
  {
    id: 'audi-a1-2017', type: 'car', brand: 'audi', model: 'A1', price: 49900,
    year: 2017, km: 160000, engine: '1000 טורבו', gear: 'אוטומט', test: 'חודש 4',
    extras: ['צורה חדשה מתיחת פנים', '3 מצבי נהיגה', 'מערכת מולטימדיה', 'ג׳אנטים מגנזיום', 'שליטה מלאה מההגה'],
    photos: ['audi-a1-2017-1.jpg', 'audi-a1-2017-2.jpg', 'audi-a1-2017-3.jpg', 'audi-a1-2017-4.jpg', 'audi-a1-2017-5.jpg', 'audi-a1-2017-6.jpg', 'audi-a1-2017-7.jpg', 'audi-a1-2017-8.jpg', 'audi-a1-2017-9.jpg', 'audi-a1-2017-10.jpg']
  },
  {
    id: 'peugeot-208-2017', type: 'car', brand: 'peugeot', model: '208 PUREACTIVE', price: 16900,
    year: 2017, hand: '03', km: 180000, engine: '1200 טורבו', gear: 'אוטומט', test: 'חודש 3',
    extras: ['רמת גימור PUREACTIVE', 'מערכת מולטימדיה', 'מזגן קור חום'],
    photos: ['peugeot-208-2017-1.jpg', 'peugeot-208-2017-2.jpg', 'peugeot-208-2017-3.jpg', 'peugeot-208-2017-4.jpg', 'peugeot-208-2017-5.jpg', 'peugeot-208-2017-6.jpg', 'peugeot-208-2017-7.jpg', 'peugeot-208-2017-8.jpg', 'peugeot-208-2017-9.jpg', 'peugeot-208-2017-10.jpg']
  },
  {
    id: 'ktm-790duke-2020', type: 'moto', brand: 'ktm', model: '790 DUKE', price: 21900,
    year: 2020, hand: '01', km: 37000, engine: '790',
    extras: ['דגם מפואר', 'מסך TFT', '4 מצבי נהיגה', 'קוויקשיפטר למעלה ולמטה', '2 צמיגים חדשים', 'בקרת החלקה', 'בקרת ווילי', 'משאבות ברמבו'],
    photos: ['ktm-790duke-2020-1.jpg', 'ktm-790duke-2020-2.jpg', 'ktm-790duke-2020-3.jpg', 'ktm-790duke-2020-4.jpg', 'ktm-790duke-2020-5.jpg', 'ktm-790duke-2020-6.jpg']
  },
  {
    id: 'lexus-gs300-2008', type: 'car', brand: 'lexus', model: 'GS300 PREMIUM', price: 18900,
    year: 2008, km: 230000, engine: '3000', drive: 'הנעה אחורית', test: 'חודש 3',
    extras: ['רמת גימור PREMIUM', 'בולמים אדפטיביים', 'מצלמת רוורס', 'שליטה מלאה מההגה', 'חימום וקירור במושבים', 'מושבי עור חשמליים עם זכרונות', 'סאנרוף', 'ג׳אנטים מגנזיום', 'בקרת שיוט'],
    photos: ['lexus-gs300-2008-1.jpg', 'lexus-gs300-2008-2.jpg', 'lexus-gs300-2008-3.jpg', 'lexus-gs300-2008-4.jpg', 'lexus-gs300-2008-5.jpg', 'lexus-gs300-2008-6.jpg', 'lexus-gs300-2008-7.jpg', 'lexus-gs300-2008-8.jpg', 'lexus-gs300-2008-9.jpg', 'lexus-gs300-2008-10.jpg']
  },
  {
    id: 'bmw-116i-2014', type: 'car', brand: 'bmw', model: '116i PREMIUM', price: 19900,
    year: 2014, km: 140000, engine: '1600', drive: 'הנעה אחורית', test: 'חודש',
    extras: ['רמת גימור PREMIUM', '4 מצבי נהיגה', 'מערכת מולטימדיה', 'שליטה מלאה מההגה', 'ג׳אנטים מגנזיום'],
    photos: ['bmw-116i-2014-1.jpg', 'bmw-116i-2014-2.jpg', 'bmw-116i-2014-3.jpg', 'bmw-116i-2014-4.jpg', 'bmw-116i-2014-5.jpg', 'bmw-116i-2014-6.jpg', 'bmw-116i-2014-7.jpg', 'bmw-116i-2014-8.jpg', 'bmw-116i-2014-9.jpg', 'bmw-116i-2014-10.jpg']
  },
  {
    id: 'kia-sportage-2021', type: 'car', brand: 'kia', model: 'ספורטאז׳ URBAN', price: 79900,
    year: 2021, hand: 1, km: 150000, engine: '1600 טורבו דיזל', gear: 'אוטומט', test: 'חודש 4',
    extras: ['רמת גימור URBAN', 'מערכת מולטימדיה', 'שליטה מלאה מההגה', 'בקרת סטייה מנתיבים', '3 מצבי נהיגה'],
    photos: ['kia-sportage-2021-1.jpg', 'kia-sportage-2021-2.jpg', 'kia-sportage-2021-3.jpg', 'kia-sportage-2021-4.jpg', 'kia-sportage-2021-5.jpg', 'kia-sportage-2021-6.jpg', 'kia-sportage-2021-7.jpg', 'kia-sportage-2021-8.jpg', 'kia-sportage-2021-9.jpg', 'kia-sportage-2021-10.jpg']
  },
  {
    id: 'infiniti-q50', type: 'car', brand: 'infiniti', model: 'Q50 PREMIUM', price: 34900,
    year: 2014, km: 200000, engine: '2000 טורבו', drive: 'הנעה אחורית', test: 'חודש 3',
    extras: ['רמת גימור PREMIUM', '211 כ״ס', 'גג נפתח', 'מושבי עור חשמליים', 'מערכת מולטימדיה', 'שליטה מלאה מההגה', 'ג׳אנטים מגנזיום'],
    photos: ['infiniti-q50-1.jpg', 'infiniti-q50-2.jpg', 'infiniti-q50-3.jpg', 'infiniti-q50-4.jpg', 'infiniti-q50-5.jpg', 'infiniti-q50-6.jpg', 'infiniti-q50-7.jpg', 'infiniti-q50-8.jpg', 'infiniti-q50-9.jpg', 'infiniti-q50-10.jpg']
  },
  {
    id: 'opel-corsa', type: 'car', brand: 'opel', model: 'קורסה ENJOY FIX', price: 19900,
    year: 2016, hand: '2 פרטי', km: 170000, engine: '1.4 טורבו', gear: 'אוטומט', test: 'חודש 6',
    tag: 'אחרי טיפול גדול',
    extras: ['רמת גימור ENJOY FIX', 'אחרי טיפול גדול', 'צורה חדשה', 'מערכת שמע', 'שליטה מלאה מההגה', 'מראות חשמליות'],
    photos: ['opel-corsa-1.jpg', 'opel-corsa-2.jpg', 'opel-corsa-3.jpg', 'opel-corsa-4.jpg', 'opel-corsa-5.jpg', 'opel-corsa-6.jpg', 'opel-corsa-7.jpg', 'opel-corsa-8.jpg', 'opel-corsa-9.jpg', 'opel-corsa-10.jpg', 'opel-corsa-11.jpg']
  },
  {
    id: 'mg3', type: 'car', brand: 'mg', model: '3 COMFORT', price: 15900,
    year: 2015, hand: 2, km: 110000, engine: '1500 בנזין', gear: 'ידני', test: 'חודש 6',
    tag: 'הכי חסכוני',
    extras: ['רמת גימור COMFORT', 'צורה חדשה', 'שליטה מלאה מההגה', 'מראות חשמליות', 'הכי חסכוני בקטגוריה'],
    photos: ['mg3-1.jpg', 'mg3-2.jpg', 'mg3-3.jpg', 'mg3-4.jpg', 'mg3-5.jpg', 'mg3-6.jpg', 'mg3-7.jpg', 'mg3-8.jpg', 'mg3-9.jpg', 'mg3-10.jpg', 'mg3-11.jpg']
  },
  {
    id: 'dodge-caliber', type: 'car', brand: 'dodge', model: 'קליבר SXT', price: 9900,
    year: 2007, km: 200000, engine: '2000', gear: 'אוטומט', test: 'חודש 5',
    extras: ['רמת גימור SXT', '156 כ״ס', 'צורה חדשה', 'שליטה מלאה בהגה', 'כיסאות עור', 'ג׳אנטים מגנזיום', 'דגם ארה״ב'],
    photos: ['dodge-caliber-1.jpg', 'dodge-caliber-2.jpg', 'dodge-caliber-3.jpg', 'dodge-caliber-4.jpg', 'dodge-caliber-5.jpg', 'dodge-caliber-6.jpg', 'dodge-caliber-7.jpg', 'dodge-caliber-8.jpg', 'dodge-caliber-9.jpg']
  },
  {
    id: 'renault-clio', type: 'car', brand: 'renault', model: 'קליאו EXPRESSION', price: 14900,
    year: 2015, hand: 2, km: 200000, engine: '1200 טורבו', gear: 'אוטומט', test: 'חצי שנה',
    extras: ['רמת גימור EXPRESSION', '120 כ״ס', 'הנעה בכפתור', 'שליטה מההגה'],
    photos: ['renault-clio-1.jpg', 'renault-clio-2.jpg', 'renault-clio-3.jpg', 'renault-clio-4.jpg', 'renault-clio-5.jpg', 'renault-clio-6.jpg', 'renault-clio-7.jpg', 'renault-clio-8.jpg', 'renault-clio-9.jpg']
  },
  {
    id: 'skoda-octavia', type: 'car', brand: 'skoda', model: 'אוקטביה STYLE', price: 29900,
    year: 2016, engine: '2000 טורבו דיזל', gear: 'אוטומט', test: 'חודש 10',
    tag: 'קיט VRS',
    extras: ['רמת גימור STYLE – דגם מפואר', 'קיט VRS', 'צורה חדשה', '150 כ״ס', 'סלון עור', 'כסאות חשמליים עם זכרונות', 'גג פנורמי נפתח מלא', 'פנסי לד', 'ספוילר', 'ג׳אנטים מגנזיום'],
    photos: ['skoda-octavia-1.jpg', 'skoda-octavia-2.jpg', 'skoda-octavia-3.jpg', 'skoda-octavia-4.jpg', 'skoda-octavia-5.jpg', 'skoda-octavia-6.jpg', 'skoda-octavia-7.jpg', 'skoda-octavia-8.jpg', 'skoda-octavia-9.jpg']
  },
  {
    id: 'fiat-500', type: 'car', brand: 'fiat', model: '500 MY POP', price: 12900,
    year: 2015, km: 143000, engine: '1250', gear: 'אוטומט', test: 'חודש 6',
    extras: ['רמת גימור MY POP', 'מזגן מקפיא', 'ג׳אנטים מגנזיום', 'סלון 2 צבעים'],
    photos: ['fiat-500-1.jpg', 'fiat-500-2.jpg', 'fiat-500-3.jpg', 'fiat-500-4.jpg', 'fiat-500-5.jpg', 'fiat-500-6.jpg', 'fiat-500-7.jpg', 'fiat-500-8.jpg', 'fiat-500-9.jpg']
  },
  {
    id: 'nissan-juke', type: 'car', brand: 'nissan', model: 'ג׳וק TEKNA', price: 27900,
    year: 2015, hand: 1, engine: '1600', test: 'חודש 4',
    extras: ['רמת גימור TEKNA – דגם מפואר', 'מצלמות 360', 'חיישנים 360', 'ג׳אנטים מגנזיום', 'גג נפתח', 'סלון מעור'],
    photos: ['nissan-juke-1.jpg', 'nissan-juke-2.jpg', 'nissan-juke-3.jpg', 'nissan-juke-4.jpg', 'nissan-juke-5.jpg', 'nissan-juke-6.jpg', 'nissan-juke-7.jpg', 'nissan-juke-8.jpg', 'nissan-juke-9.jpg', 'nissan-juke-10.jpg']
  },
  {
    id: 'audi-q3', type: 'car', brand: 'audi', model: 'Q3 PREMIUM', price: 29900,
    year: 2013, km: 230000, engine: '2000 טורבו (CCZ)', gear: 'אוטומט', drive: '4X4 קוואטרו', test: 'חודש 6',
    tag: 'קוואטרו',
    extras: ['רמת גימור PREMIUM', '4X4 קוואטרו', 'גג פנורמי כפול נפתח', 'ג׳אנטים מגנזיום חתך נמוך', 'מושבים חשמליים'],
    photos: ['audi-q3-1.jpg', 'audi-q3-2.jpg', 'audi-q3-3.jpg', 'audi-q3-4.jpg', 'audi-q3-5.jpg', 'audi-q3-6.jpg', 'audi-q3-7.jpg', 'audi-q3-8.jpg', 'audi-q3-9.jpg', 'audi-q3-10.jpg']
  },
  {
    id: 'ford-edge', type: 'car', brand: 'ford', model: 'אדג׳ SEL PLUS', price: 31900,
    year: 2015, hand: 1, km: 200000, engine: '2000 טורבו', gear: 'אוטומט', test: 'חודש 4',
    extras: ['רמת גימור SEL PLUS', '240 כ״ס', 'גג פנורמי כפול נפתח', 'מושבי עור', 'כסאות חשמליים', 'שליטה מלאה מההגה', 'ג׳אנטים מגנזיום'],
    photos: ['ford-edge-1.jpg', 'ford-edge-2.jpg', 'ford-edge-3.jpg', 'ford-edge-4.jpg', 'ford-edge-5.jpg', 'ford-edge-6.jpg', 'ford-edge-7.jpg', 'ford-edge-8.jpg', 'ford-edge-9.jpg', 'ford-edge-10.jpg']
  },
  {
    id: 'hyundai-sonata', type: 'car', brand: 'hyundai', model: 'סונטה LIMITED היברידית', price: 39900,
    year: 2017, hand: 2, km: 80000, engine: '2000 היברידי', test: 'חודש 10',
    tag: 'מנוע חדש',
    extras: ['רמת גימור LIMITED', 'מנוע חדש – 80 אלף ק״מ', 'מושבי עור', 'מושבים חשמליים', 'גג פנורמי כפול נפתח', 'שליטה מלאה מההגה', '4 מצבי נהיגה'],
    photos: ['hyundai-sonata-1.jpg', 'hyundai-sonata-2.jpg', 'hyundai-sonata-3.jpg', 'hyundai-sonata-4.jpg', 'hyundai-sonata-5.jpg', 'hyundai-sonata-6.jpg', 'hyundai-sonata-7.jpg', 'hyundai-sonata-8.jpg', 'hyundai-sonata-9.jpg', 'hyundai-sonata-10.jpg']
  },
  {
    id: 'vw-scirocco-orange', type: 'car', brand: 'vw', model: 'שירוקו', price: 33900,
    km: 200000, engine: '1400 טורבו', gear: 'אוטומט', color: 'ייחודי – כתום ושחור', test: 'חודש 4',
    tag: 'סטייג׳ 2',
    extras: ['160 כ״ס', 'סטייג׳ 2', 'מערכת אגזוזים', 'צבע ייחודי', '3 מצבי נהיגה', 'ג׳אנטים VRS'],
    photos: ['vw-scirocco-orange-1.jpg', 'vw-scirocco-orange-2.jpg', 'vw-scirocco-orange-3.jpg', 'vw-scirocco-orange-4.jpg', 'vw-scirocco-orange-5.jpg', 'vw-scirocco-orange-6.jpg', 'vw-scirocco-orange-7.jpg', 'vw-scirocco-orange-8.jpg', 'vw-scirocco-orange-9.jpg']
  },
  {
    id: 'mitsubishi-pajero', type: 'car', brand: 'mitsubishi', model: 'פג׳רו DAKAR', price: 49900,
    year: 2008, hand: 3, km: 400000, engine: '3800 V6 בנזין', drive: '4X4 עם נעילות', test: 'חודש 3',
    tag: 'נדיר מאוד',
    extras: ['רמת גימור DAKAR', '250 כ״ס', 'צורה חדשה', 'יד 3 – נדיר מאוד למצוא', 'מערכת מולטימדיה', 'סאנרוף', 'כסאות חשמליים', 'ריפודים מעור'],
    photos: ['mitsubishi-pajero-1.jpg', 'mitsubishi-pajero-2.jpg', 'mitsubishi-pajero-3.jpg', 'mitsubishi-pajero-4.jpg', 'mitsubishi-pajero-5.jpg', 'mitsubishi-pajero-6.jpg', 'mitsubishi-pajero-7.jpg', 'mitsubishi-pajero-8.jpg', 'mitsubishi-pajero-9.jpg']
  },
  {
    id: 'audi-a3', type: 'car', brand: 'audi', model: 'A3', price: 11900,
    year: 2008, km: 191000, engine: '1800 טורבו', gear: 'אוטומט',
    extras: ['מערכת מולטימדיה', 'שליטה מלאה מההגה', 'ג׳אנטים מגנזיום'],
    photos: ['audi-a3-1.jpg', 'audi-a3-2.jpg', 'audi-a3-3.jpg', 'audi-a3-4.jpg', 'audi-a3-5.jpg', 'audi-a3-6.jpg', 'audi-a3-7.jpg', 'audi-a3-8.jpg', 'audi-a3-9.jpg', 'audi-a3-10.jpg']
  },
  {
    id: 'nissan-qashqai', type: 'car', brand: 'nissan', model: 'קשקאי VISIA', price: 23900,
    year: 2016, km: 165000, engine: '1600 טורבו דיזל', gear: 'אוטומט', test: 'חודש 3',
    extras: ['רמת גימור VISIA', 'שליטה מלאה מההגה', 'מערכת מולטימדיה', 'ג׳אנטים מגנזיום'],
    photos: ['nissan-qashqai-1.jpg', 'nissan-qashqai-2.jpg', 'nissan-qashqai-3.jpg', 'nissan-qashqai-4.jpg', 'nissan-qashqai-5.jpg', 'nissan-qashqai-6.jpg', 'nissan-qashqai-7.jpg', 'nissan-qashqai-8.jpg', 'nissan-qashqai-9.jpg', 'nissan-qashqai-10.jpg']
  },
  {
    id: 'audi-a6-2012', type: 'car', brand: 'audi', model: 'A6 LUXURY', price: 26900,
    year: 2012, hand: 5, km: 170000, engine: '2800', test: 'חודש 7',
    extras: ['רמת גימור LUXURY', '204 כ״ס', 'מזגן מפוצל', 'ג׳אנטים מגנזיום RS', 'מערכת מולטימדיה', 'מסך עולה יורד', 'כסאות חשמליים', 'מושבים מעור'],
    photos: ['audi-a6-2012-1.jpg', 'audi-a6-2012-2.jpg', 'audi-a6-2012-3.jpg', 'audi-a6-2012-4.jpg', 'audi-a6-2012-5.jpg', 'audi-a6-2012-6.jpg', 'audi-a6-2012-7.jpg', 'audi-a6-2012-8.jpg', 'audi-a6-2012-9.jpg', 'audi-a6-2012-10.jpg']
  },
  {
    id: 'bmw-x1', type: 'car', brand: 'bmw', model: 'X1 BUSINESS', price: 24900,
    year: 2012, km: 200000, engine: '2000 טורבו', gear: 'אוטומט', test: 'חודש 4',
    extras: ['רמת גימור BUSINESS', 'מסך מולטימדיה', 'בקרת שיוט', 'סלון מעור', 'ג׳אנטים מגנזיום'],
    photos: ['bmw-x1-1.jpg', 'bmw-x1-2.jpg', 'bmw-x1-3.jpg', 'bmw-x1-4.jpg', 'bmw-x1-5.jpg', 'bmw-x1-6.jpg', 'bmw-x1-7.jpg', 'bmw-x1-8.jpg', 'bmw-x1-9.jpg', 'bmw-x1-10.jpg']
  },
  {
    id: 'seat-leon-fr', type: 'car', brand: 'seat', model: 'לאון FR', price: 34900,
    year: 2014, km: 230000, engine: '1400 טורבו', gear: 'ידני', test: 'חודש 4',
    extras: ['רמת גימור FR', 'דגם קופה 2 דלתות', 'גג פנורמי נפתח', 'ג׳אנטים מגנזיום', 'מושבי עור ואלקנטרה', '4 מצבי נהיגה'],
    photos: ['seat-leon-fr-1.jpg', 'seat-leon-fr-2.jpg', 'seat-leon-fr-3.jpg', 'seat-leon-fr-4.jpg', 'seat-leon-fr-5.jpg', 'seat-leon-fr-6.jpg', 'seat-leon-fr-7.jpg', 'seat-leon-fr-8.jpg', 'seat-leon-fr-9.jpg', 'seat-leon-fr-10.jpg']
  },
  {
    id: 'ktm-smc690', type: 'moto', brand: 'ktm', model: 'SMC 690', price: 32900,
    year: 2020, km: 35000, engine: '690', test: 'חודש 3',
    tag: 'רישיון A1',
    extras: ['מתאים לרישיון A1', '2 מצבי נהיגה', 'TCS', 'ביטול ABS', 'אגזוז ARROW', 'קלאץ׳ ברמבו'],
    photos: ['ktm-smc690-1.jpg', 'ktm-smc690-2.jpg', 'ktm-smc690-3.jpg', 'ktm-smc690-4.jpg', 'ktm-smc690-5.jpg', 'ktm-smc690-6.jpg', 'ktm-smc690-7.jpg']
  },
  {
    id: 'suzuki-gsxs750', type: 'moto', brand: 'suzuki', model: 'GSX-S 750', price: 29900,
    year: 2020, km: 50000, engine: '750', test: 'חודש 11',
    tag: 'אגזוז ARROW',
    extras: ['4 מצבי TCS', 'אגזוז פול סיסטם ARROW', 'סליידרים לשלדה', 'משכך היגוי', 'מצלמות קדימה ואחורה שפועלות בזמן רכיבה'],
    photos: ['suzuki-gsxs750-1.jpg', 'suzuki-gsxs750-2.jpg', 'suzuki-gsxs750-3.jpg', 'suzuki-gsxs750-4.jpg', 'suzuki-gsxs750-5.jpg', 'suzuki-gsxs750-6.jpg', 'suzuki-gsxs750-7.jpg']
  },
  {
    id: 'mercedes-c200', type: 'car', brand: 'mercedes', model: 'C200 TAXIPREMIUM', price: 66900,
    year: 2018, engine: '2200 טורבו דיזל', test: 'חודש 3',
    extras: ['רמת גימור TAXIPREMIUM', 'צורה חדשה', 'ריפודי עור אדומים', 'מושבים חשמליים', 'תאורת אווירה', 'חזית AMG', 'ג׳אנטים מגנזיום', '8 מצבי נהיגה'],
    photos: ['mercedes-c200-1.jpg', 'mercedes-c200-2.jpg', 'mercedes-c200-3.jpg', 'mercedes-c200-4.jpg', 'mercedes-c200-5.jpg', 'mercedes-c200-6.jpg', 'mercedes-c200-7.jpg', 'mercedes-c200-8.jpg', 'mercedes-c200-9.jpg', 'mercedes-c200-10.jpg']
  },
  {
    id: 'mazda6', type: 'car', brand: 'mazda', model: '6 PREMIUM', price: 52900,
    year: 2016, km: 190000, engine: '2500', test: 'חודש 3',
    extras: ['רמת גימור PREMIUM', 'מושבי עור', 'מושבים חשמליים', 'שליטה מלאה מההגה', 'שיפטרים להעברת הילוכים', '2 מצבי נהיגה', 'מערכת מולטימדיה', 'ג׳אנטים מגנזיום'],
    photos: ['mazda6-1.jpg', 'mazda6-2.jpg', 'mazda6-3.jpg', 'mazda6-4.jpg', 'mazda6-5.jpg', 'mazda6-6.jpg', 'mazda6-7.jpg', 'mazda6-8.jpg', 'mazda6-9.jpg', 'mazda6-10.jpg']
  },
  {
    id: 'cadillac-ats', type: 'car', brand: 'cadillac', model: 'ATS PREMIUM', price: 38900,
    year: 2013, engine: '2000 טורבו',
    tag: 'סטייג׳ 1',
    extras: ['רמת גימור PREMIUM', '272 כ״ס', 'סטייג׳ 1', 'ברקסים ברמבו', 'מושבים חשמליים מעור', 'חיישנים 360', 'מערכת מולטימדיה', '4 מצבי נהיגה'],
    photos: ['cadillac-ats-1.jpg', 'cadillac-ats-2.jpg', 'cadillac-ats-3.jpg', 'cadillac-ats-4.jpg', 'cadillac-ats-5.jpg', 'cadillac-ats-6.jpg', 'cadillac-ats-7.jpg', 'cadillac-ats-8.jpg', 'cadillac-ats-9.jpg', 'cadillac-ats-10.jpg']
  },
  {
    id: 'subaru-impreza', type: 'car', brand: 'subaru', model: 'אימפרזה', price: 14900,
    year: 2015, hand: 3, km: 200000, engine: '1600', gear: 'אוטומט', test: 'חודש 4',
    extras: ['מערכת מולטימדיה', 'ריפודים חדשים'],
    photos: ['subaru-impreza-1.jpg', 'subaru-impreza-2.jpg', 'subaru-impreza-3.jpg', 'subaru-impreza-4.jpg', 'subaru-impreza-5.jpg', 'subaru-impreza-6.jpg', 'subaru-impreza-7.jpg', 'subaru-impreza-8.jpg']
  },
  {
    id: 'audi-tt', type: 'car', brand: 'audi', model: 'TT S-LINE', price: 57900,
    km: 200000, engine: '2000 טורבו', drive: '2X4', test: 'חודש 6',
    tag: 'סטייג׳ 3',
    extras: ['רמת גימור S-LINE', 'סטייג׳ 3', 'מושבי S-LINE מעור ובד', 'מערכת מולטימדיה', 'ג׳אנטים מגנזיום', 'ספוילר חשמלי מתכוונן', '3 מצבי נהיגה'],
    photos: ['audi-tt-1.jpg', 'audi-tt-2.jpg', 'audi-tt-3.jpg', 'audi-tt-4.jpg', 'audi-tt-5.jpg', 'audi-tt-6.jpg', 'audi-tt-7.jpg', 'audi-tt-8.jpg', 'audi-tt-9.jpg']
  },
  {
    id: 'renault-grand-coupe', type: 'car', brand: 'renault', model: 'גראנד קופה', price: 32900,
    year: 2019, hand: 1, km: 300000, engine: '1500 טורבו דיזל', test: 'חודש 3',
    extras: ['מערכת מולטימדיה', 'תאורת אווירה', '5 מצבי נהיגה', 'מושבים חצי עור חצי אלקנטרה', 'ג׳אנטים מגנזיום'],
    photos: ['renault-grand-coupe-1.jpg', 'renault-grand-coupe-2.jpg', 'renault-grand-coupe-3.jpg', 'renault-grand-coupe-4.jpg', 'renault-grand-coupe-5.jpg', 'renault-grand-coupe-6.jpg', 'renault-grand-coupe-7.jpg', 'renault-grand-coupe-8.jpg', 'renault-grand-coupe-9.jpg', 'renault-grand-coupe-10.jpg']
  },
  {
    id: 'audi-a6', type: 'car', brand: 'audi', model: 'A6 PREMIUM', price: 24900,
    year: 2011, km: 230000, engine: '2000 טורבו', test: 'חודשיים',
    extras: ['רמת גימור PREMIUM', 'מערכת מולטימדיה', '5 מצבי נהיגה', 'מושבי עור חשמליים', 'סאנרוף', 'מערכת שמע BOSE', 'שליטה מלאה מההגה', 'פנסי DRL', 'ג׳אנטים מגנזיום'],
    photos: ['audi-a6-1.jpg', 'audi-a6-2.jpg', 'audi-a6-3.jpg', 'audi-a6-4.jpg', 'audi-a6-5.jpg', 'audi-a6-6.jpg', 'audi-a6-7.jpg', 'audi-a6-8.jpg', 'audi-a6-9.jpg', 'audi-a6-10.jpg']
  },
  {
    id: 'vw-polo-gti', type: 'car', brand: 'vw', model: 'פולו GTI', price: 34900,
    year: 2012, hand: 1, km: 180000, engine: '1400 טווין טורבו', gear: 'אוטומט', test: 'חודש 4',
    tag: 'GTI',
    extras: ['רמת גימור GTI PERFORMANCE', '200 כ״ס', 'דגם קופה 2 דלתות', 'גג פנורמי נפתח', 'גיר אוטומט', 'ג׳אנטים מגנזיום', 'מערכת מולטימדיה אנדרואיד', 'שיפטרים בהגה', 'שליטה מלאה מההגה'],
    photos: ['vw-polo-gti-1.jpg', 'vw-polo-gti-2.jpg', 'vw-polo-gti-3.jpg', 'vw-polo-gti-4.jpg', 'vw-polo-gti-5.jpg', 'vw-polo-gti-6.jpg', 'vw-polo-gti-7.jpg', 'vw-polo-gti-8.jpg', 'vw-polo-gti-9.jpg', 'vw-polo-gti-10.jpg']
  },
  {
    id: 'suzuki-grand-vitara', type: 'car', brand: 'suzuki', model: 'גראנד ויטרה JLX-E', price: 44900,
    year: 2015, km: 250000, engine: '2400', gear: 'אוטומט', drive: '4X4 עם נעילות', color: 'רפטור שחור נגד שריטות', test: 'חודש 6',
    extras: ['רמת גימור JLX-E', '168 כ״ס', 'תפירה חדשה לכל המושבים מעור', 'צבע רפטור שחור נגד שריטות', 'מערכת מולטימדיה', 'בר לד', '4X4 עם נעילות'],
    photos: ['suzuki-grand-vitara-1.jpg', 'suzuki-grand-vitara-2.jpg', 'suzuki-grand-vitara-3.jpg', 'suzuki-grand-vitara-4.jpg', 'suzuki-grand-vitara-5.jpg', 'suzuki-grand-vitara-6.jpg', 'suzuki-grand-vitara-7.jpg', 'suzuki-grand-vitara-8.jpg', 'suzuki-grand-vitara-9.jpg', 'suzuki-grand-vitara-10.jpg']
  },
  {
    id: 'suzuki-vitara-2015', type: 'car', brand: 'suzuki', model: 'ויטרה GLX', price: 39900,
    year: 2015, hand: 2, km: 164000, engine: '1600', gear: 'אוטומט',
    extras: ['רמת גימור GLX', 'שליטה מלאה מההגה', 'שיפטרים להעברת הילוכים', 'ג׳אנטים מגנזיום'],
    photos: ['suzuki-vitara-2015-1.jpg', 'suzuki-vitara-2015-2.jpg', 'suzuki-vitara-2015-3.jpg', 'suzuki-vitara-2015-4.jpg', 'suzuki-vitara-2015-5.jpg', 'suzuki-vitara-2015-6.jpg', 'suzuki-vitara-2015-7.jpg', 'suzuki-vitara-2015-8.jpg', 'suzuki-vitara-2015-9.jpg', 'suzuki-vitara-2015-10.jpg']
  },
  {
    id: 'dacia-duster-2019', type: 'car', brand: 'dacia', model: 'דאסטר', price: 39900,
    year: 2019, hand: 3, km: 300000, engine: '1600 טורבו דיזל', gear: 'אוטומט', test: 'חודש 3',
    extras: ['גיר אוטומט', 'מזגן מקפיא', 'מערכת מולטימדיה', 'ג׳אנטים מגנזיום'],
    photos: ['dacia-duster-2019-1.jpg', 'dacia-duster-2019-2.jpg', 'dacia-duster-2019-3.jpg', 'dacia-duster-2019-4.jpg', 'dacia-duster-2019-5.jpg', 'dacia-duster-2019-6.jpg', 'dacia-duster-2019-7.jpg', 'dacia-duster-2019-8.jpg', 'dacia-duster-2019-9.jpg', 'dacia-duster-2019-10.jpg']
  },
  {
    id: 'dacia-duster', type: 'car', brand: 'dacia', model: 'דאסטר', price: 34900,
    year: 2018, hand: 1, km: 300000, engine: '1600 טורבו דיזל', gear: 'אוטומט', test: 'חודש 3',
    extras: ['גיר אוטומט', 'מערכת מולטימדיה', 'שליטה מלאה מההגה', 'ג׳אנטים מגנזיום'],
    photos: ['dacia-duster-1.jpg', 'dacia-duster-2.jpg', 'dacia-duster-3.jpg', 'dacia-duster-4.jpg', 'dacia-duster-5.jpg', 'dacia-duster-6.jpg', 'dacia-duster-7.jpg', 'dacia-duster-8.jpg', 'dacia-duster-9.jpg', 'dacia-duster-10.jpg']
  },
  {
    id: 'suzuki-vitara', type: 'car', brand: 'suzuki', model: 'ויטרה', price: 34900,
    year: 1990, engine: '1600 של בלאנו', gear: 'ידני', drive: '4X4 עם נעילות', color: 'מדברי – רפטור נגד שריטות', test: 'חודשיים',
    extras: ['4X4 עם נעילות', 'שנורקל נשם', 'צבע מדברי רפטור נגד שריטות', 'מנוע 1600 של בלאנו'],
    photos: ['suzuki-vitara-1.jpg', 'suzuki-vitara-2.jpg', 'suzuki-vitara-3.jpg', 'suzuki-vitara-4.jpg', 'suzuki-vitara-5.jpg', 'suzuki-vitara-6.jpg', 'suzuki-vitara-7.jpg', 'suzuki-vitara-8.jpg', 'suzuki-vitara-9.jpg']
  },
  {
    id: 'kia-sportage', type: 'car', brand: 'kia', model: 'ספורטאז׳ URBAN', price: 59900,
    year: 2019, hand: 2, km: 138000, engine: '2000', gear: 'אוטומט', test: 'חודש 2',
    extras: ['רמת גימור URBAN', 'שליטה מלאה מההגה', 'ג׳אנטים מגנזיום', 'מערכת מולטימדיה'],
    photos: ['kia-sportage-1.jpg', 'kia-sportage-2.jpg', 'kia-sportage-3.jpg', 'kia-sportage-4.jpg', 'kia-sportage-5.jpg', 'kia-sportage-6.jpg', 'kia-sportage-7.jpg', 'kia-sportage-8.jpg', 'kia-sportage-9.jpg', 'kia-sportage-10.jpg']
  },
  {
    id: 'alfa-giulietta', type: 'car', brand: 'alfa', model: 'ג׳ולייטה QV MONZA', price: 37900,
    year: 2014, km: 105000, engine: '1750 טורבו', gear: 'אוטומט', test: 'חודש 3',
    tag: 'תלתן ירוק',
    extras: ['240 כ״ס', 'רמת גימור QV MONZA', 'מושבי אלקנטרה ועור', '3 מצבי נהיגה', 'ג׳אנטים מגנזיום', 'שליטה מלאה מההגה', 'שיפטרים להעברת הילוכים', 'תאורת אווירה', 'מערכת שמע מטורפת'],
    photos: ['alfa-giulietta-1.jpg', 'alfa-giulietta-2.jpg', 'alfa-giulietta-3.jpg', 'alfa-giulietta-4.jpg', 'alfa-giulietta-5.jpg',
             'alfa-giulietta-6.jpg', 'alfa-giulietta-7.jpg', 'alfa-giulietta-8.jpg', 'alfa-giulietta-9.jpg', 'alfa-giulietta-10.jpg']
  },
  {
    id: 'hyundai-santafe', type: 'car', brand: 'hyundai', model: 'סנטה פה EXECUTIVE', price: 13900,
    year: 2008, hand: 2, km: 200000, engine: '2700 בנזין', drive: '4X4 עם נעילה', test: 'חודש 3',
    extras: ['רמת גימור EXECUTIVE – הכי מפואר', '7 מקומות', 'כסאות חשמליים', 'מזגן מפוצל', 'סאנרוף', 'שליטה מלאה מההגה', 'מערכת מולטימדיה'],
    photos: ['hyundai-santafe-1.jpg', 'hyundai-santafe-2.jpg', 'hyundai-santafe-3.jpg', 'hyundai-santafe-4.jpg', 'hyundai-santafe-5.jpg',
             'hyundai-santafe-6.jpg', 'hyundai-santafe-7.jpg', 'hyundai-santafe-8.jpg', 'hyundai-santafe-9.jpg', 'hyundai-santafe-10.jpg']
  },
  {
    id: 'hyundai-i30', type: 'car', brand: 'hyundai', model: 'i30 פרימיום', price: 17900,
    year: 2013, km: 151000, engine: '1600', gear: 'אוטומט',
    extras: ['רמת גימור PREMIUM', 'מערכת מולטימדיה', 'שליטה מלאה מההגה', 'גג פנורמי כפול'],
    photos: ['hyundai-i30-1.jpg', 'hyundai-i30-2.jpg', 'hyundai-i30-3.jpg', 'hyundai-i30-4.jpg', 'hyundai-i30-5.jpg',
             'hyundai-i30-6.jpg', 'hyundai-i30-7.jpg', 'hyundai-i30-8.jpg', 'hyundai-i30-9.jpg', 'hyundai-i30-10.jpg']
  },
  {
    id: 'vw-scirocco', type: 'car', brand: 'vw', model: 'שירוקו', price: 33900,
    year: 2009, km: 150000, engine: '1400', gear: 'אוטומט', color: 'ירוק מיוחד', test: 'חודש 4',
    tag: 'הכי נדירה בארץ',
    extras: ['160 כ״ס ברישיון', 'מערכת אגזוזים', 'קויילוברים', 'ג׳אנטים מגנזיום', 'טמבונים GTS', 'ספוילר', 'מערכת מולטימדיה'],
    photos: ['vw-scirocco-1.jpg', 'vw-scirocco-2.jpg', 'vw-scirocco-3.jpg', 'vw-scirocco-4.jpg', 'vw-scirocco-5.jpg',
             'vw-scirocco-6.jpg', 'vw-scirocco-7.jpg', 'vw-scirocco-8.jpg', 'vw-scirocco-9.jpg', 'vw-scirocco-10.jpg']
  },
  {
    id: 'kia-optima', type: 'car', brand: 'kia', model: 'אופטימה PANORAMIC', price: 37900,
    year: 2019, km: 240000, engine: '2000 טורבו דיזל', test: 'חודש 3',
    extras: ['רמת גימור PANORAMIC', 'מושבי עור חשמליים', 'זכרונות במושבים', 'גג פנורמי כפול נפתח', 'שליטה מלאה מההגה', 'צורה חדשה', '4 מצבי נהיגה', 'ג׳אנטים מגנזיום'],
    photos: ['kia-optima-1.jpg', 'kia-optima-2.jpg', 'kia-optima-3.jpg', 'kia-optima-4.jpg', 'kia-optima-5.jpg',
             'kia-optima-6.jpg', 'kia-optima-7.jpg', 'kia-optima-8.jpg', 'kia-optima-9.jpg', 'kia-optima-10.jpg']
  },
  {
    id: 'mercedes-cls350', type: 'car', brand: 'mercedes', model: 'CLS350', price: 79900,
    year: 2013, km: 250000, engine: '3500', drive: 'הנעה אחורית', test: 'חודש 3',
    extras: ['יבוא אישי', '3 מצבי נהיגה', 'מושבים חשמליים מעור', 'חימום וקירור במושבים', '4 מקומות ישיבה', 'ג׳אנטים מגנזיום AMG'],
    photos: ['mercedes-cls350-1.jpg', 'mercedes-cls350-2.jpg', 'mercedes-cls350-3.jpg', 'mercedes-cls350-4.jpg', 'mercedes-cls350-5.jpg',
             'mercedes-cls350-6.jpg', 'mercedes-cls350-7.jpg', 'mercedes-cls350-8.jpg', 'mercedes-cls350-9.jpg', 'mercedes-cls350-10.jpg']
  },
  {
    id: 'mazda3', type: 'car', brand: 'mazda', model: '3 SPIRIT', price: 69900,
    year: 2020, engine: '2000', test: 'חודש 3',
    extras: ['רמת גימור SPIRIT', 'צורה חדשה', 'פנסי לד', 'ג׳אנטים OZ מגנזיום', 'גג נפתח', '3 מצבי נהיגה', 'מערכת מולטימדיה', 'לוח שעונים דיגיטלי'],
    photos: ['mazda3-1.jpg', 'mazda3-2.jpg', 'mazda3-3.jpg', 'mazda3-4.jpg', 'mazda3-5.jpg',
             'mazda3-6.jpg', 'mazda3-7.jpg', 'mazda3-8.jpg', 'mazda3-9.jpg', 'mazda3-10.jpg']
  },
  {
    id: 'peugeot508', type: 'car', brand: 'peugeot', model: '508 GT', price: 49900,
    year: 2020, hand: 2, km: 140000, engine: '1600 טורבו', gear: 'אוטומט', test: '7 חודשים',
    extras: ['מערכת מולטימדיה', 'שליטה מלאה מההגה', '5 מצבי נהיגה', 'מושבים חשמליים', 'בקרת שיוט', 'ג׳אנטים מגנזיום', 'חלון בגג'],
    photos: ['peugeot508-1.jpg', 'peugeot508-2.jpg', 'peugeot508-3.jpg', 'peugeot508-4.jpg', 'peugeot508-5.jpg',
             'peugeot508-6.jpg', 'peugeot508-7.jpg', 'peugeot508-8.jpg', 'peugeot508-9.jpg', 'peugeot508-10.jpg']
  },
  {
    id: 'bmw520', type: 'car', brand: 'bmw', model: '520 PERFORMANCE', price: 79900,
    year: 2012, hand: 6, km: 200000, engine: '2000 טווין טורבו', test: 'חודש 4',
    extras: ['רמת גימור PERFORMANCE', 'קיט שינוי צורה ל-2024', 'מושבים חשמליים', 'סאנרוף – גג נפתח', 'מערכת אגזוזים על שלט', 'פנסי לייזר', 'פנסי לד מאחור', 'ג׳אנטים מגנזיום'],
    photos: ['bmw520-1.jpg', 'bmw520-2.jpg', 'bmw520-3.jpg', 'bmw520-4.jpg', 'bmw520-5.jpg',
             'bmw520-6.jpg', 'bmw520-7.jpg', 'bmw520-8.jpg', 'bmw520-9.jpg', 'bmw520-10.jpg']
  }
];
