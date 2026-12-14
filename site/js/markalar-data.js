/* CORNICHE İSTANBUL — Çalıştığımız Markalar sayfa verisi
   Kaynak: Foto Paketi 7 — Markalar (liste.csv, 10 görsel + Intro Lighting
   görselsiz), 2026-12-14. Sıra liste.csv ile BİREBİR aynı. Marka listesi
   Selim Bey tarafından onaylandı. satirTr/satirEn boş olan markalarda
   (Artemide, Italamp, ACB, Intro Lighting) kartta sadece marka adı var —
   bir şey eklenmedi (OKU_BENI talimatı). */
(function (global) {
  var MARKALAR = {
    aydinlatma: [
      { src: "assets/markalar-web/schonbek.webp", marka: "Schonbek", satirTr: "1870'ten beri kristal avizeler", satirEn: "Crystal chandeliers since 1870" },
      { src: "assets/markalar-web/arte-di-murano.webp", marka: "Arte di Murano", satirTr: "Murano camından avizeler", satirEn: "Murano glass chandeliers" },
      { src: "assets/markalar-web/serip.webp", marka: "Serip", satirTr: "1961'den beri Lizbon'da el yapımı", satirEn: "Handmade in Lisbon since 1961" },
      { src: "assets/markalar-web/patrizia-garganti.webp", marka: "Patrizia Garganti", satirTr: "Floransa'da el yapımı", satirEn: "Handmade in Florence" },
      { src: "assets/markalar-web/slamp.webp", marka: "Slamp", satirTr: "1994'ten beri İtalya'da el yapımı", satirEn: "Handmade in Italy since 1994" },
      { src: "assets/markalar-web/carlesso.webp", marka: "Carlesso", satirTr: "İtalyan el işçiliği", satirEn: "Italian craftsmanship" },
      { src: "assets/markalar-web/artemide.webp", marka: "Artemide", satirTr: "", satirEn: "" },
      { src: "assets/markalar-web/axolight.webp", marka: "Axolight", satirTr: "İtalyan aydınlatma", satirEn: "Italian lighting" },
      { src: "assets/markalar-web/italamp.webp", marka: "Italamp", satirTr: "", satirEn: "" },
      { src: "assets/markalar-web/acb.webp", marka: "ACB", satirTr: "", satirEn: "" },
      { src: null, marka: "Intro Lighting", satirTr: "", satirEn: "" }
    ]
  };

  global.CORNICHE_MARKALAR = MARKALAR;
})(window);
