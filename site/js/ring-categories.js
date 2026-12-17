/* CORNICHE İSTANBUL — ANA SAYFA HALKASI kategori verisi
   Kaynak: Emel Hanım'ın yeni ana sayfa konsept görseli (2026-11-15, ilk tur)
   + aynı gün ikinci tur talimatı (halka 10 kategoriden 6'ya düşürüldü).
   NOT: Bu dosya BİLEREK js/categories-data.js (CORNICHE_CATEGORIES) içeriğinden
   AYRI tutuldu. CORNICHE_CATEGORIES hâlâ projeler/index.html'deki gerçek
   kategori sekmelerini ve proje detay sayfasındaki kategori etiketini besliyor;
   oraya dokunursak proje filtreleme bozulur.

   ÜÇÜNCÜ TUR DEĞİŞİKLİĞİ (2026-11-21): Müşteri halka MEKANİZMASINI bozmadan
   kategori sayısını eskiden olduğu gibi 10'a çıkarmak istedi. main.js'teki
   yerleşim matematiği (place/geometry/resolveCenterOverlap, 360°/items.length
   açı hesabı) zaten items.length'e göre otomatik ayarlanıyor — kodda sabit
   bir "6" veya "10" değeri yok, bu yüzden sadece veri dizisine 4 eleman
   eklemek yeterli oldu (CDP ile görsel doğrulandı, bkz. proje notları).
   Eklenen 4 kategori — aynı gün ikinci turda çıkarılmıştı, şimdi geri geldi:
     - Çocuk Odaları (Kids' Rooms) → ARTIK GERÇEK BİR HEDEFİ VAR:
       projeler/cocuk-odalari.html (ikinci tur sırasında bu sayfa yoktu,
       genel projeler sayfasına gidiyordu — sonradan oluşturuldu, link
       düzeltildi). img: gerçek konsept/render görseli, uydurulmadı.
     - Özel Mobilya (Bespoke Furniture) → koleksiyon/mobilya.html, gerçek
       ürün fotoğrafı kullanılıyor.
     - Tekstil (Textiles) → koleksiyon/tekstil.html. Bu sayfada hâlâ gerçek
       ürün fotoğrafı YOK (sadece logo) — img: null bırakıldı, main.js'teki
       placeholder (--vizon renk kutusu) fallback'i kullanılıyor, görsel
       İCAT EDİLMEDİ.
     - Sanat (Art) → koleksiyon/sanat.html. Aynı sebeple img: null — bu
       sayfada da hâlâ gerçek fotoğraf yok, placeholder kullanılıyor.
   Otel Projeleri, Konut, Yat & Marin, Ticari Mekânlar, Yenileme (ilk 6'nın
   5'i) aynı kaldı, dokunulmadı. isHotel alanı hâlâ yok — tüm 10 kart aynı
   stilde (gümüş çerçeve), ayrım kavramı geçersiz.

   AYRICA BU TURDA DÜZELTİLDİ: Villa kartının görseli 404 veriyordu —
   `savoy-project` klasörü 32a011e'deki mükerrer-kayıt temizliğinde silinmişti
   (dragos/proje-a-b/savoy-project aynı 5 fotoğrafı taşıyordu, tek projeye
   indirildi) ama ring-categories.js buraya hâlâ eski yolu gösteriyordu.
   Gerçek Villa kategorisindeki proje artık "baku-villa" (bkz. projects-data.js)
   — görsel path'i oraya güncellendi.

   Alan notları (önceki turdan, hâlâ geçerli):
   - "tr" ve "en" alanları ayrı tutuluyor — "en" alanı ileride gerçek EN
     sitesi kodlanınca kullanılacak, şu an main.js'teki TR/EN butonu sadece
     "hazırlanıyor" uyarısı veriyor, içerik hiç değişmiyor.
   - "link": ilk 6 kategori CORNICHE_CATEGORIES id'leriyle eşleştirildi
     (otel/villa/konut/yat/ticari/yenileme) — project.category alanları
     doldurulduğunda bu halka kartları doğru filtreye düşsün diye. Son 4
     kategori (Kids' Rooms/Bespoke/Textiles/Art) kendi gerçek sayfalarına
     gidiyor, projeler/index.html filtresine değil.
   - main.js'teki yerleşim matematiği kart sayısını items.length üzerinden
     okuyor (360°/n açı aralığı dahil) — 10 karta otomatik uyarlanıyor,
     main.js'te sabit bir "6" veya "10" değeri yok. */
(function (global) {
  var RING_CATEGORIES = [
    { id: 'villa',       tr: 'Villa',             en: 'Villa',             de: 'Villen',            img: 'assets/projeler-web/baku-villa/01-giris.webp',          link: 'projeler/index.html?kategori=villa',  w: 180, h: 120 },
    { id: 'renovation',  tr: 'Renovasyon',        en: 'Renovation',        de: 'Sanierung',         img: 'assets/projeler-web/kalender-kasri/02-perde-uygulamasi.webp',     link: 'projeler/index.html?kategori=yenileme', w: 180, h: 120 },
    { id: 'residential', tr: 'Konut',             en: 'Residential',       de: 'Wohnprojekte',      img: 'assets/projeler-web/grel-maya-project/01-corniche-salon.webp', link: 'projeler/index.html?kategori=konut',   w: 180, h: 120 },
    /* madde 4 (2026-12-11 müşteri revizyonu) — eski görsel
       (kemer-prive/01-merdiven-alti.webp) bir KONUT projesinin merdiven
       fotoğrafıydı, Otel Projeleri ile ilgisi yoktu. Gerçek yeni otel
       fotoğrafları gelene kadar geçici olarak abant-kosk-otel/01-lounge.webp
       kullanılıyor (en azından gerçekten bir otel projesi). Yeni fotoğraflar
       gelince bu satır güncellenecek. */
    { id: 'hospitality', tr: 'Otel Projeleri',    en: 'Hospitality',       de: 'Hotelprojekte',     img: 'assets/projeler-web/abant-kosk-otel/01-lounge.webp',    link: 'projeler/index.html?kategori=otel',    w: 180, h: 120 },
    /* Yat & Marin halkaya geri açıldı (Foto Paketi 6, 2026-12-14 müşteri
       talimatı) — eski yenikoy-project/01-banyo.webp (ilgisiz bir banyo
       fotoğrafı) kaldırıldı, yerine yeni projeler/yat-marin.html sayfasının
       kendi kapak görseli geldi (Aydınlatma/Aksesuar/Tekstil'in kapak
       görselini halka kartında da yeniden kullanma deseniyle aynı). Link
       artık projeler/index.html?kategori=yat DEĞİL, doğrudan yeni statik
       sayfaya gidiyor (müşteri talimatı: "Menüdeki ve ana sayfadaki 'Yat &
       Marin' bağlantıları bu sayfaya gitsin"). */
    { id: 'yacht-marine',tr: 'Yat & Marin',       en: 'Yacht & Marine',    de: 'Yachten & Maritimes', img: 'assets/koleksiyon-web/yat-marin/kapak.webp',            link: 'projeler/yat-marin.html',              w: 180, h: 120 },
    { id: 'commercial',  tr: 'Ticari Mekânlar',   en: 'Commercial Spaces', de: 'Gewerberäume',      img: 'assets/projeler-web/berkozan/02-toplanti-odasi.webp',   link: 'projeler/index.html?kategori=ticari',  w: 180, h: 120 },
    { id: 'kids-rooms',  tr: 'Çocuk Odaları',     en: "Kids' Rooms",       de: 'Kinderzimmer',      img: 'assets/cocuk-odalari/maya/01-concept.webp',             link: 'projeler/cocuk-odalari.html',          w: 180, h: 120 },
    { id: 'bespoke',     tr: 'Özel Mobilya',      en: 'Bespoke Furniture', de: 'Maßgefertigte Möbel', img: 'assets/koleksiyon-web/mobilya/01.webp',                 link: 'koleksiyon/mobilya.html',              w: 180, h: 120 },
    /* Foto Paketi 2 — Aydınlatma (2026-12-12 müşteri talimatı, OKU_BENI.txt):
       halkaya yeni bir Aydınlatma kartı eklendi — kapak görseli 00_KAPAK_
       dosyasının kendisi (bkz. aydinlatma-data.js kapak alanı). Daha önce bu
       kategori hiç halkada yoktu (Tekstil/Sanat gibi fotoğraf gelene kadar
       beklemiyordu, sadece hiç eklenmemişti). */
    { id: 'lighting',    tr: 'Aydınlatma',        en: 'Lighting',          de: 'Beleuchtung',       img: 'assets/koleksiyon-web/aydinlatma/avize-mekanda-065.webp', link: 'koleksiyon/aydinlatma.html',           w: 180, h: 120 },
    /* Foto Paketi 3 — Aksesuar (2026-12-12 müşteri talimatı, OKU_BENI.txt):
       halkaya yeni bir Aksesuar kartı eklendi — KART görseli (00_KART_
       obje-015, yeşil kristal tepsi), KAPAK DEĞİL (OKU_BENI net: kapak sadece
       geniş sayfa kapağında, kart/halka için küçük çözünürlüklü KART görseli
       kullanılacak — bkz. aksesuar-data.js kart alanı). */
    { id: 'accessories', tr: 'Aksesuar',          en: 'Accessories',       de: 'Accessoires',       img: 'assets/koleksiyon-web/aksesuar/obje-015.webp',          link: 'koleksiyon/aksesuar.html',             w: 180, h: 120 },
    /* Foto Paketi 4 — Tekstil (2026-12-12 müşteri talimatı, OKU_BENI.txt):
       Tekstil kartı halkaya GERİ AÇILDI — kapak görseli 00_KAPAK_halo-01
       dosyasının kendisi (bkz. tekstil-data.js kapak alanı), Aydınlatma/
       Aksesuar'ın halkaya eklenme deseniyle aynı. Daha önce img:null olduğu
       için aşağıdaki yorum bloğunda gizliydi (madde 5, 2026-12-11). */
    { id: 'textiles',    tr: 'Tekstil',           en: 'Textiles',          de: 'Textilien',         img: 'assets/koleksiyon-web/tekstil/halo-01.webp',            link: 'koleksiyon/tekstil.html',              w: 180, h: 120 },
    /* Sanat hâlâ geçici olarak halka + ızgara görünümünden kaldırılmış
       durumda (madde 5, 2026-12-11 müşteri revizyonu) — img:null olduğu için
       gri boş kutu görünüyordu (Yat & Marin'in yukarıdaki aynı sebeple
       gizlenmesiyle birebir aynı durum). Bu paketin kapsamı dışında, gerçek
       fotoğraf gelince satır geri açılacak. Menüdeki (hamburger) Koleksiyon
       alt linkleri bu diziden beslenmiyor, düz metin linkler — fotoğrafsız
       boş görünmüyorlar, o yüzden menüye dokunulmadı.
    { id: 'art',         tr: 'Sanat',             en: 'Art',               img: null,                                                     link: 'koleksiyon/sanat.html',                w: 180, h: 120 } */
  ];

  global.CORNICHE_RING_CATEGORIES = RING_CATEGORIES;
})(window);
