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
    /* 2026-12-08 ikinci tur ek denetim (madde 4) — ilk geçişte sadece 01/08/16/20
       örnek kontrol edilmiş ve "temiz" sanılmıştı; bu turda 24 görselin TAMAMI
       tek tek incelendi. 05, 20, 21, 22, 23, 24 numaralı dosyalar aslında
       döşenmiş showroom/salon fotoğrafı (mekân fotoğrafı) — 20-24'ün
       sourceFile alanları da zaten "Screenshot_X.jpg" / ekran görüntüsü
       izlenimi veriyor, tedarikçi ürün fotoğrafı değil. Bu 6 görsel buradan
       çıkarılıp aksesuar.html'deki yeni "Uygulamalarımızdan" galerisine
       taşındı. Geri kalan 18 görsel (01-04, 06-19 — 07 hariç tutulmadı)
       beyaz/nötr zeminli veya en azından tek ürüne odaklı katalog çekimi,
       Koleksiyon'da kalmaya devam ediyor. */
    "hasPhotos": true,
    "products": [
      {
        "id": "aksesuar-01",
        "src": "assets/koleksiyon-web/aksesuar/01.webp",
        "name": "[Ürün adı · 01]",
        "sourceFile": "105947.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2001%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-02",
        "src": "assets/koleksiyon-web/aksesuar/02.webp",
        "name": "[Ürün adı · 02]",
        "sourceFile": "106131-1.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2002%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-03",
        "src": "assets/koleksiyon-web/aksesuar/03.webp",
        "name": "[Ürün adı · 03]",
        "sourceFile": "106131.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2003%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-04",
        "src": "assets/koleksiyon-web/aksesuar/04.webp",
        "name": "[Ürün adı · 04]",
        "sourceFile": "107542.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2004%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-06",
        "src": "assets/koleksiyon-web/aksesuar/06.webp",
        "name": "[Ürün adı · 06]",
        "sourceFile": "108033-2.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2006%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-07",
        "src": "assets/koleksiyon-web/aksesuar/07.webp",
        "name": "[Ürün adı · 07]",
        "sourceFile": "108033.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2007%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-08",
        "src": "assets/koleksiyon-web/aksesuar/08.webp",
        "name": "[Ürün adı · 08]",
        "sourceFile": "110081.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2008%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-09",
        "src": "assets/koleksiyon-web/aksesuar/09.webp",
        "name": "[Ürün adı · 09]",
        "sourceFile": "110435-1.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2009%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-10",
        "src": "assets/koleksiyon-web/aksesuar/10.webp",
        "name": "[Ürün adı · 10]",
        "sourceFile": "110435-2.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2010%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-11",
        "src": "assets/koleksiyon-web/aksesuar/11.webp",
        "name": "[Ürün adı · 11]",
        "sourceFile": "110435-3.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2011%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-12",
        "src": "assets/koleksiyon-web/aksesuar/12.webp",
        "name": "[Ürün adı · 12]",
        "sourceFile": "110435.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2012%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-13",
        "src": "assets/koleksiyon-web/aksesuar/13.webp",
        "name": "[Ürün adı · 13]",
        "sourceFile": "110637-1.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2013%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-14",
        "src": "assets/koleksiyon-web/aksesuar/14.webp",
        "name": "[Ürün adı · 14]",
        "sourceFile": "110637-2.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2014%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-15",
        "src": "assets/koleksiyon-web/aksesuar/15.webp",
        "name": "[Ürün adı · 15]",
        "sourceFile": "110637.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2015%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-16",
        "src": "assets/koleksiyon-web/aksesuar/16.webp",
        "name": "[Ürün adı · 16]",
        "sourceFile": "eichholtz-candle-holder-lotus-vintage-copper.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2016%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-17",
        "src": "assets/koleksiyon-web/aksesuar/17.webp",
        "name": "[Ürün adı · 17]",
        "sourceFile": "eichholtz-hurricane-datcha-h48cm (1).jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2017%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-18",
        "src": "assets/koleksiyon-web/aksesuar/18.webp",
        "name": "[Ürün adı · 18]",
        "sourceFile": "eichholtz-hurricane-datcha-h48cm.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2018%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      },
      {
        "id": "aksesuar-19",
        "src": "assets/koleksiyon-web/aksesuar/19.webp",
        "name": "[Ürün adı · 19]",
        "sourceFile": "eichholtz-hurricane-morton-s-black-13-x-16cm-h.jpg",
        "whatsapp": "https://wa.me/905452822609?text=Merhaba%2C%20Corniche%20%C4%B0stanbul%20Koleksiyon%20-%20Aksesuar%20kategorisindeki%2019%20numaral%C4%B1%20%C3%BCr%C3%BCn%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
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
