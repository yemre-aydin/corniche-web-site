/* CORNICHE İSTANBUL — kategori verisi (Bölüm 5 tablosu)
   Yat & Marin teyit bekliyor (Corniche_Web_1_Bilgisayar.md Bölüm 14) —
   onay gelmezse bu kategori kaldırılıp kalan 5 tanesi 72° aralıkla dağıtılacak. */
(function (global) {
  // introTr/introEn (2026-12-11 müşteri revizyonu, PAKET 2 madde 1) — kategori
  // sayfasında başlığın altına çıkan tanıtım metni, müşterinin kendi verdiği
  // metin birebir (uydurulmadı). Yat & Marin'in metni de eklendi — sayfa/halka
  // hâlâ gizli (bkz. ring-categories.js), ama metin ileride açılınca hazır
  // olsun diye şimdiden girildi.
  var CATEGORIES = [
    { id: 'otel',    tr: 'Otel Projeleri',    en: 'Hospitality',       de: 'Hotelprojekte',     slug: 'otel-projeleri',    angle: -90, w: 220, h: 146, isHotel: true,  labelPos: 'above',
      introTr: 'Bir otelde misafirin hatırladığı şey, mekânın ona hissettirdiğidir. Lobiden odaya kadar markanın karakterini taşıyan, yoğun kullanıma dayanıklı ve zamansız iç mekânlar tasarlıyor, uyguluyoruz.',
      introEn: "What guests remember about a hotel is how it made them feel. We design and deliver interiors that carry the character of the brand from lobby to room: timeless, and built for intensive use.",
      introDe: 'Was einem Gast von einem Hotel in Erinnerung bleibt, ist das Gefühl, das ihm die Räumlichkeiten vermitteln. Von der Lobby bis zum Gästezimmer gestalten und realisieren wir zeitlose Innenräume, die den Charakter der Marke widerspiegeln und höchsten Beanspruchungen standhalten.' },
    { id: 'villa',   tr: 'Villa',             en: 'Villa',             de: 'Villen',            slug: 'villa',             angle: -30, w: 180, h: 120, isHotel: false, labelPos: 'above',
      introTr: 'Villa projelerinde mimariyle iç mekânı tek bir bütün olarak ele alıyoruz. Geniş hacimleri sıcak, dengeli ve ailenin yaşam ritmine uygun alanlara dönüştürüyoruz.',
      introEn: 'In villa projects, we treat architecture and interior as one whole, turning generous volumes into warm, balanced spaces shaped around the family\'s way of life.',
      introDe: 'Bei unseren Villenprojekten betrachten wir Architektur und Innenraumgestaltung als eine harmonische Einheit. Großzügige Raumkonzepte verwandeln wir in warme, ausgewogene Wohnbereiche, die sich dem Lebensrhythmus und den Bedürfnissen der Familie anpassen.' },
    { id: 'konut',   tr: 'Konut',             en: 'Residential',      de: 'Wohnprojekte',      slug: 'konut',             angle: 30,  w: 180, h: 120, isHotel: false, labelPos: 'below',
      introTr: 'Bir ev, sahibini anlatmalı. Dairelerden yalı dairelerine kadar her konut projesinde ışığı, manzarayı ve günlük yaşamı merkeze alan, size ait hissettiren iç mekânlar kurguluyoruz.',
      introEn: 'A home should tell the story of the people who live in it. From apartments to waterfront residences, we create interiors built around light, view and everyday life: spaces that feel like yours.',
      introDe: 'Ein Zuhause sollte die Persönlichkeit seiner Bewohner widerspiegeln. Von Wohnungen bis hin zu Residenzen am Wasser gestalten wir Innenräume, bei denen Licht, Ausblick und Alltag im Mittelpunkt stehen – Räume, die sich ganz nach Ihnen anfühlen.' },
    { id: 'yat',     tr: 'Yat & Marin',       en: 'Yacht & Marine',    de: 'Yachten & Maritimes', slug: 'yat-marin',         angle: 90,  w: 180, h: 120, isHotel: false, labelPos: 'below',
      // link (Foto Paketi 6, 2026-12-14) — CORNICHE_RING_CATEGORIES zaten
      // kendi link'ini veriyor, bu alan sadece ring-categories.js eksik/
      // yüklenmemiş olsaydı devreye girecek yedek (main.js: cat.link ||
      // 'projeler/index.html?kategori=' + cat.id).
      link: 'projeler/yat-marin.html',
      introTr: 'Denizde yaşam, karada olduğu kadar özen ister. Yat iç mekânları için perde, jaluzi, döşeme ve tekstil uygulamalarının yanında, Corniche Mare koleksiyonumuzla nevresimden sofraya kadar denize özel çözümler sunuyoruz.',
      introEn: 'Life at sea deserves the same care as life on land. Alongside curtains, blinds, upholstery and textiles for yacht interiors, our Corniche Mare collection offers sea-ready pieces from bed linen to tableware.',
      introDe: 'Das Leben auf dem Wasser verdient ebenso viel Sorgfalt wie das Leben an Land. Neben Vorhängen, Jalousien, Polsterungen und Textilien für Yacht-Innenräume bieten wir mit unserer Kollektion Corniche Mare maritime Lösungen – von Bettwäsche bis zur Tischkultur.' },
    { id: 'ticari',  tr: 'Ticari Mekânlar',   en: 'Commercial Spaces', de: 'Gewerberäume',      slug: 'ticari-mekanlar',   angle: 150, w: 180, h: 120, isHotel: false, labelPos: 'below',
      introTr: 'Ofis ve ticari mekânlarda iç mimari, markanın ilk izlenimidir. Çalışanlar için verimli, ziyaretçiler için akılda kalıcı, kurum kimliğini yansıtan mekânlar tasarlıyoruz.',
      introEn: "In offices and commercial spaces, the interior is a brand's first impression. We design spaces that work for the people inside them, stay with visitors, and reflect the identity of the company.",
      introDe: 'In Büros und gewerblichen Räumlichkeiten ist die Innenarchitektur der erste Eindruck, den eine Marke hinterlässt. Wir gestalten Räume, die für Mitarbeiter ein produktives Arbeitsumfeld schaffen, Besuchern in Erinnerung bleiben und die Identität des Unternehmens widerspiegeln.' },
    { id: 'yenileme',tr: 'Renovasyon',        en: 'Renovation',        de: 'Sanierung',         slug: 'yenileme',          angle: 210, w: 180, h: 120, isHotel: false, labelPos: 'above',
      introTr: 'Var olan bir mekânın ruhunu koruyarak onu bugünün yaşamına uyarlıyoruz. Tarihi yapılardan yıllanmış dairelere kadar, mekânın hikâyesine saygı duyan yenileme projeleri.',
      introEn: 'We adapt existing spaces to today\'s life while keeping their spirit. From historic buildings to long-loved apartments, renovations that respect the story of the space.',
      introDe: 'Wir bewahren den Charakter und die Seele bestehender Räume und passen sie an die Anforderungen des modernen Lebens an. Von historischen Gebäuden bis hin zu in die Jahre gekommenen Wohnungen – Renovierungen, die die Geschichte des Ortes respektieren.' }
  ];

  global.CORNICHE_CATEGORIES = CATEGORIES;
})(window);
