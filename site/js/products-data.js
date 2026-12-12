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
    "slug": "mobilya",
    /* 2026-12-08 müşteri revizyonu (madde 4) — bu 7 fotoğrafın HEPSİ aslında
       döşenmiş showroom/salon fotoğrafı (mekân fotoğrafı), beyaz/nötr zeminli
       tekil ürün fotoğrafı DEĞİL (görsel olarak doğrulandı) — "Koleksiyon"
       bölümünden çıkarılıp mobilya.html'deki "Uygulamalarımızdan" galerisine
       taşındı (statik HTML, bkz. koleksiyon/mobilya.html). hasPhotos artık
       false, bölüm main.js (initProductGrid) tarafından tamamen gizleniyor. */
    "hasPhotos": false,
    "products": []
  },
  {
    "id": "aydinlatma",
    "tr": "Aydınlatma",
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
    "slug": "tekstil",
    "hasPhotos": false,
    "products": []
  },
  {
    "id": "aksesuar",
    "tr": "Aksesuar",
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
    "slug": "sanat",
    "hasPhotos": false,
    "products": []
  }
];
  global.CORNICHE_COLLECTION = COLLECTION;
})(window);
