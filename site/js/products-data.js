/* CORNICHE İSTANBUL — Koleksiyon ürün verisi
   Kaynak: assets/koleksiyon/<mobilya|avize|aksesuar>/ (müşteriden gelen gerçek ürün fotoğrafları, 2026-11-11)
   Tekstil ve Sanat için görsel henüz gelmedi -> hasPhotos:false, placeholder kutu kullanılacak.
   Ürün ADLARI henüz yok (dosya adları tedarikçi/katalog kodu, anlamlı isim değil) —
   gerçek isim gelene kadar "[Ürün adı · NN]" placeholder kullanılıyor, isim UYDURULMADI.
   Görseller WebP'ye dönüştürüldü (max genişlik 1200px, kalite 80) -> assets/koleksiyon-web/ */
(function (global) {
  var COLLECTION = [
  {
    "id": "mobilya",
    "tr": "Özel Tasarım Mobilya",
    "en": "Bespoke Furniture",
    "de": "Maßgefertigte Möbel",
    "slug": "mobilya",
    /* Foto Paketi 5 — Mobilya (2026-12-13): gerçek kapak fotoğrafı geldi
       (2_Koleksiyondan/00_KAPAK_mobilya-takimi-01.jpg). hasPhotos:true +
       TEK kayıt — Aydınlatma/Tekstil/Aksesuar'daki AYNI desen: bu SADECE
       initCollectionHome()'un Koleksiyon ana sayfasındaki (koleksiyon/index.html)
       "Mobilya" kart kapağını doldurması için kullanılıyor. mobilya.html'in
       KENDİ "Koleksiyondan" galerisi (9 görsel + lightbox) bu diziden değil,
       ayrı js/mobilya-data.js (CORNICHE_MOBILYA) dosyasından besleniyor —
       initProductGrid() mobilya için artık çağrılmıyor (eski
       data-product-grid="mobilya" hook'u mobilya.html'den kaldırıldı).
       Halkadaki "Özel Mobilya" kartı DEĞİŞMEDİ (ayrı veri, ring-categories.js). */
    "hasPhotos": true,
    "products": [
      {
        "id": "mobilya-kapak",
        "src": "assets/koleksiyon-web/mobilya/mobilya-takimi-01.webp"
      }
    ]
  },
  {
    "id": "aydinlatma",
    "tr": "Aydınlatma",
    "en": "Lighting",
    "de": "Beleuchtung",
    "slug": "aydinlatma",
    /* Foto Paketi 2 — Aydınlatma (2026-12-12): gerçek kapak fotoğrafı geldi
       (00_KAPAK_avize-mekanda-065.jpg). hasPhotos:true + TEK kayıt — bu SADECE
       initCollectionHome()'un Koleksiyon ana sayfasındaki (koleksiyon/index.html)
       "Aydınlatma" kart kapağını doldurması için kullanılıyor. aydinlatma.html'in
       KENDİ ızgarası (265 görsel, filtre/sayfalama) bu dizeden değil, ayrı
       js/aydinlatma-data.js (CORNICHE_AYDINLATMA) dosyasından besleniyor —
       initProductGrid() aydinlatma için artık çağrılmıyor (bkz. aydinlatma.html,
       eski data-product-grid="aydinlatma" hook'u kaldırıldı). */
    "hasPhotos": true,
    "products": [
      {
        "id": "aydinlatma-kapak",
        "src": "assets/koleksiyon-web/aydinlatma/avize-mekanda-065.webp"
      }
    ]
  },
  {
    "id": "tekstil",
    "tr": "Tekstil",
    "en": "Textiles",
    "de": "Textilien",
    "slug": "tekstil",
    /* Foto Paketi 4 — Tekstil (2026-12-12): gerçek kapak fotoğrafı geldi
       (2_Halo/00_KAPAK_halo-01.jpg). hasPhotos:true + TEK kayıt — Aydınlatma/
       Aksesuar'daki AYNI desen: bu SADECE initCollectionHome()'un Koleksiyon
       ana sayfasındaki (koleksiyon/index.html) "Tekstil" kart kapağını
       doldurması için kullanılıyor. tekstil.html'in KENDİ sayfası (7 koleksiyon
       kartı + kapalı galeri/lightbox, filtre yok) bu diziden değil, ayrı
       js/tekstil-data.js (CORNICHE_TEKSTIL) dosyasından besleniyor —
       initProductGrid() tekstil için hiç çağrılmadı (data-product-grid
       hook'u tekstil.html'den tamamen kaldırıldı). */
    "hasPhotos": true,
    "products": [
      {
        "id": "tekstil-kapak",
        "src": "assets/koleksiyon-web/tekstil/halo-01.webp"
      }
    ]
  },
  {
    "id": "aksesuar",
    "tr": "Aksesuar",
    "en": "Accessories",
    "de": "Accessoires",
    "slug": "aksesuar",
    /* Foto Paketi 3 — Aksesuar (2026-12-12): eski 18 ürünlük dizi, bu paketin
       GELMESİYLE YERİNİ aldığı için tamamen kaldırıldı (OKU_BENI talimatı —
       müşteri: yeni paket mevcut içeriğin yerine geçecek, yanına eklenmeyecek).
       hasPhotos:true + TEK kayıt — Aydınlatma'daki kapak deseniyle aynı, ama
       burada KAPAK değil KART görseli kullanılıyor (00_KART_obje-015, OKU_BENI
       net: "Koleksiyon ana sayfasındaki Aksesuar kategori kartı ve halkadaki
       Aksesuar kartı" için KART, küçük çözünürlüklü kapak değil). Bu SADECE
       initCollectionHome()'un Koleksiyon ana sayfasındaki (koleksiyon/index.html)
       "Aksesuar" kart kapağını doldurması için kullanılıyor. aksesuar.html'in
       KENDİ ızgarası (108 görsel, filtre/sayfalama/Showroom bölümü) bu diziden
       değil, ayrı js/aksesuar-data.js (CORNICHE_AKSESUAR) dosyasından besleniyor
       — initProductGrid() aksesuar için artık çağrılmıyor (bkz. aksesuar.html,
       eski data-product-grid="aksesuar" hook'u kaldırıldı). */
    "hasPhotos": true,
    "products": [
      {
        "id": "aksesuar-kart",
        "src": "assets/koleksiyon-web/aksesuar/obje-015.webp"
      }
    ]
  },
  {
    "id": "sanat",
    "tr": "Sanat",
    "en": "Art",
    "de": "Kunst",
    "slug": "sanat",
    "hasPhotos": false,
    "products": []
  }
];
  global.CORNICHE_COLLECTION = COLLECTION;
})(window);
