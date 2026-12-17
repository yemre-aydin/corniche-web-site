/* CORNICHE İSTANBUL — Tekstil koleksiyon kartları verisi
   Kaynak: Foto Paketi 4 — Tekstil (liste.csv, OKU_BENI.txt), 2026-12-12.
   Mimari Aydınlatma/Aksesuar'dan FARKLI: düz ızgara+filtre değil, 7 "koleksiyon
   kartı" (klasör = kart). Her kartın kendi KAPALI galerisi var — tıklanınca
   lightbox o koleksiyonun TÜM görselleriyle açılır, koleksiyonlar arası geçiş
   YOK, filtre YOK (müşteri talimatı).
   collections sırası liste.csv/OKU_BENI sırasıyla BİREBİR aynı — yeniden
   sıralanmadı. Her gallery dizisinde: 00_KAPAK önce, sonra normal görseller,
   en SONDA "Kumas_Detaylari" klasöründekiler (varsa) — kumasCount son N
   elemanın kumaş detayı olduğunu main.js'e söylüyor (lightbox'ta "Kumaş
   detayları / Fabric details" başlığı için). gallery öğeleri bu klasörün
   dosya adları (uzantı .webp) — tam yol main.js'te 'assets/koleksiyon-web/
   tekstil/' + ad olarak kuruluyor. kapak: sayfanın geniş split-hero kapağı
   (müşterinin AYRI talimatı: 2_Halo/00_KAPAK_halo-01, ortadan KIRPMA YOK). */
(function (global) {
  var TEKSTIL = {
    kapak: { src: 'assets/koleksiyon-web/tekstil/halo-01.webp' },
    collections: [
      {
        id: 'alaia',
        name: 'Alaia',
        gallery: [
          'alaia-01.webp', 'alaia-02.webp', 'alaia-03.webp', 'alaia-04.webp',
          'alaia-05.webp', 'alaia-06.webp', 'alaia-07.webp',
          'alaia-kumas-01.webp', 'alaia-kumas-02.webp', 'alaia-kumas-03.webp'
        ],
        kumasCount: 3
      },
      {
        id: 'halo',
        name: 'Halo',
        gallery: [
          'halo-01.webp', 'halo-02.webp', 'halo-03.webp', 'halo-04.webp',
          'halo-05.webp', 'halo-06.webp', 'halo-07.webp',
          'halo-kumas-01.webp', 'halo-kumas-02.webp', 'halo-kumas-03.webp',
          'halo-kumas-04.webp', 'halo-kumas-05.webp', 'halo-kumas-06.webp',
          'halo-kumas-07.webp'
        ],
        kumasCount: 7
      },
      {
        id: 'blaire',
        name: 'Blaire',
        gallery: [
          'blaire-01.webp', 'blaire-02.webp', 'blaire-03.webp',
          'blaire-04.webp', 'blaire-05.webp', 'blaire-06.webp'
        ],
        kumasCount: 0
      },
      {
        id: 'roxanne',
        name: 'Roxanne',
        gallery: [
          'roxanne-01.webp', 'roxanne-02.webp', 'roxanne-03.webp',
          'roxanne-04.webp', 'roxanne-05.webp',
          'roxanne-kumas-01.webp', 'roxanne-kumas-02.webp'
        ],
        kumasCount: 2
      },
      {
        id: 'ravensmoor',
        name: 'Ravensmoor',
        gallery: [
          'ravensmoor-01.webp', 'ravensmoor-02.webp', 'ravensmoor-03.webp',
          'ravensmoor-kumas-01.webp'
        ],
        kumasCount: 1
      },
      {
        id: 'pike-coverlet',
        name: 'Pike Coverlet',
        gallery: [
          'pike-01.webp', 'pike-02.webp', 'pike-03.webp', 'pike-04.webp'
        ],
        kumasCount: 0
      },
      {
        id: 'eastern-accents-seckisi',
        name: 'Eastern Accents Seçkisi',
        nameEn: 'Eastern Accents Selection',
        nameDe: 'Auswahl von Eastern Accents',
        gallery: [
          'eastern-01.webp', 'eastern-02.webp', 'eastern-03.webp', 'eastern-04.webp',
          'eastern-05.webp', 'eastern-06.webp', 'eastern-07.webp', 'eastern-08.webp',
          'eastern-09.webp', 'eastern-10.webp', 'eastern-11.webp', 'eastern-12.webp',
          'eastern-13.webp', 'eastern-14.webp', 'eastern-15.webp', 'eastern-16.webp',
          'eastern-17.webp', 'eastern-18.webp', 'eastern-19.webp', 'eastern-20.webp',
          'eastern-21.webp', 'eastern-22.webp', 'eastern-23.webp', 'eastern-24.webp'
        ],
        kumasCount: 0
      }
    ]
  };

  global.CORNICHE_TEKSTIL = TEKSTIL;
})(window);
