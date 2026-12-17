/* CORNICHE İSTANBUL — gerçek proje verisi
   Kaynak 1: assets/projeler/<klasör>/ (müşteriden gelen 10 proje klasörü, 2026-11-11)
   Kaynak 2 (2026-11-19 revizyon): Emel Hanım'ın gönderdiği "CORNICHE ISTANBUL SUNUM
   Finall.pdf" (39 sayfa, Türkçe) — hem metin (proje başlıkları, şehir) hem de PDF
   içine gömülü GERÇEK görseller pypdf ile birebir çıkarıldı (ekran görüntüsü değil).
   Görseller WebP'ye dönüştürüldü (max 2000px, kalite ~82) -> assets/projeler-web/.

   BAŞLIK KURALI GÜNCELLENDİ (2026-11-22): Eski kural (adres/site/semt adı
   kesinlikle yok, sadece "Daire Projesi" + şehir) altı farklı projenin aynı
   jenerik başlığı paylaşmasına yol açtı — ayırt edilemiyorlardı. Müşteri
   talimatı: TAM ADRES hâlâ yok ama PDF'teki her görselin altında zaten
   basılı duran ÜLKE/ŞEHİR/SEMT bilgisi (örn. "Azerbaycan – Bakü Villa",
   "İstanbul – Sarıyer, Salon-Bar Tasarımı", "Mildon Holding ... İstanbul-
   Ortaköy") artık "name" alanına ayırt edici olarak geri eklendi — bu bilgi
   zaten PDF'te açıkça basılıydı, uydurulmadı. "city" alanı yabancı
   şehirlerde PDF'teki gibi ülke+şehir olarak dolduruldu (örn. "Rusya –
   Moskova"). Sadece ham WhatsApp klasör ismi dışında HİÇBİR konum bilgisi
   bulunmayan (PDF'te sayfası yok, kimliği doğrulanamayan) 3 proje — dragos,
   proje-02, proje-h-a — generic "Daire Projesi" kaldı; bunlar için
   müşteriden kimlik teyidi hâlâ bekleniyor, folder adı veya uydurma bir
   semt adı KULLANILMADI.

   MÜKERRER KAYIT DÜZELTİLDİ: eski "dragos", "proje-a-b" ve "savoy-project" kayıtları
   AYNI 5 fotoğrafı içeriyordu (md5 ile doğrulanmıştı — müşteri tarafı kopyalama
   hatası). Üçü TEK projeye indirildi (slug: dragos), diğer ikisinin asset klasörleri
   silindi. 2026-12-08: müşteri kapak fotoğrafını (Noel ağacı + mavi tablolu duvar)
   tarif edip kimlik teyidi istedi — CDP/görsel karşılaştırmayla "dragos" kaydının
   bu kapağa sahip TEK aday olduğu doğrulandı (diğer iki jenerik "Daire Projesi"
   kaydı — proje-02, proje-h-a — eşleşmiyor), isim "Savoy Dairesi" olarak güncellendi.

   subtitle alanı mümkün olduğunca PDF'teki birebir ifadeyle dolduruldu ("İç Mimari
   Konsept Proje ve Uygulaması" / sadece "...Konsept Proje" / "Perde Uygulaması" vb.
   — PDF sayfası hangisini yazıyorsa o kullanıldı, uydurulmadı). category/city artık
   DOLU (önceki turda "henüz yok" idi). Fotoğrafı/kaynağı sadece ham WhatsApp
   klasöründen gelen (PDF'te metni/sayfası olmayan) projelerde isim bire bir tahmin,
   kimlik teyidi müşteriden bekleniyor — ilgili projede not var. */
(function (global) {
  var PROJECTS = [
  {
    "id": "berkozan",
    "slug": "berkozan",
    "name": "Berkosan Ofis Projesi",
    "nameEn": "Berkosan Office",
    "nameDe": "Berkosan – Büroprojekt",
    "sourceFolder": "corniche istanbul berkozan — müşterinin kendi verdiği klasör ismi, PDF sayfası yok ama kimlik şüphesi de yok. 2026-12-11 Foto Paketi 1 (Cansu Hanım, 'Berkosan Ofis Projesi'): eski 7 fotoğraf yeni paketteki AYNI 7 karenin kırpılmamış/orijinal hâliyle birebir değiştirildi (eski 06 = yeni 00_KAPAK_06; eskiden yanlışlıkla 'Toplantı odası' etiketliydi, aslında logolu karşılama/bekleme köşesi — render 13-20 ile doğrulandı). designProcess = Tasarim/01-21 (21 sunum sayfası; 01-12 toplantı odası alternatifleri, 13-20 karşılama + moodboard + banko çizimi, 21 raf detayı). 2026-12-12 müşteri revizyonu: kapak logolu karşılama duvarından geniş açı toplantı odasına (06-toplanti-odasi) değiştirildi; logolu karşılama fotoğrafı galeride kaldı. Müşteri 06'nın galeri ızgarasında da (kapaktan ayrı, tekrar) görünmesini istedi — site genelinde kapak fotoğrafı galeri ızgarasında tekrar gösterilmiyor (aynı foto iki kez görünmesin diye), bu projeye özel istisna için 06-toplanti-odasi.webp'nin birebir kopyası 06b-toplanti-odasi.webp adıyla oluşturuldu ve galerinin ilk karesi o oldu.",
    "category": "ticari",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": { "src": "assets/projeler-web/berkozan/06-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
    "gallery": [
      { "src": "assets/projeler-web/berkozan/06b-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/02-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/03-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/04-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/05-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/01-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/07-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" }
    ],
    "designProcess": [
      { "src": "assets/projeler-web/berkozan/08-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/09-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/10-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/11-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/12-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/13-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/14-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/15-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/16-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/17-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/18-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/19-toplanti-odasi.webp", "label": "Toplantı odası", "labelEn": "Meeting room", "labelDe": "Besprechungsraum" },
      { "src": "assets/projeler-web/berkozan/20-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/21-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/22-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/23-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/24-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/25-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/26-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/27-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/berkozan/28-raf-detayi.webp", "label": "" }
    ]
  },
  {
    "id": "dragos",
    "slug": "dragos",
    "name": "Savoy Dairesi",
    "nameEn": "Savoy Apartment",
    "nameDe": "Savoy – Wohnungsprojekt",
    "sourceFolder": "MÜKERRER KAYIT DÜZELTMESİ: eski 'dragos' + 'proje-a-b' + 'savoy-project' aynı 5 fotoğrafı (md5 doğrulandı) taşıyordu, TEK projeye indirildi. 2026-12-08 müşteri revizyonu (madde 8): kapak fotoğrafı (Noel ağacı + mavi tablolu duvar, 02-salon.webp) CDP/görsel olarak doğrulandı — diğer iki 'Daire Projesi' adayından (proje-02, proje-h-a) hiçbiri eşleşmiyor, tek aday bu kayıt + assets klasörü zaten 'corniche istanbul savoy project' olarak duruyor (silinmedi) — isim 'Savoy Dairesi' olarak güncellendi, id/slug (dragos) linkler bozulmasın diye değiştirilmedi. 2026-12-11 Foto Paketi 1 ('Savoy Dairesi'): eski 5 düşük çözünürlüklü fotoğrafın 5'i de yeni pakette birebir aynı kare olarak bulundu ve yenisiyle değiştirildi (eski 01-bebek-odasi = yeni 02.jpg, eski 02-salon = yeni 03.jpg, eski 03-salon = yeni 04.jpg, eski 04-salon = yeni 07.jpg, eski 05-yemek-odasi = yeni 01.jpg). Yeni pakette eski karşılığı olmayan 2 kare eklendi: 00_KAPAK_06 (Noel ağaçsız TV duvarı, yeni kapak) ve 05.jpg (Noel ağaçlı köşe, farklı açı). designProcess = Tasarim/01-12 (12 render).",
    "category": "konut",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": { "src": "assets/projeler-web/dragos/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
    "gallery": [
      { "src": "assets/projeler-web/dragos/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/02-yemek-odasi.webp", "label": "Yemek Odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/dragos/03-bebek-odasi.webp", "label": "Bebek Odası", "labelEn": "Nursery", "labelDe": "Babyzimmer" },
      { "src": "assets/projeler-web/dragos/04-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/05-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/06-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/07-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" }
    ],
    "designProcess": [
      { "src": "assets/projeler-web/dragos/08-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/09-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/10-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/11-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/12-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/13-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/14-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/15-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/16-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/17-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos/18-bebek-odasi.webp", "label": "Bebek Odası", "labelEn": "Nursery", "labelDe": "Babyzimmer" },
      { "src": "assets/projeler-web/dragos/19-bebek-odasi.webp", "label": "Bebek Odası", "labelEn": "Nursery", "labelDe": "Babyzimmer" }
    ]
  },
  {
    "id": "grel-maya-project",
    "slug": "grel-maya-project",
    "name": "Etiler Maya Sitesi Dairesi",
    "nameEn": "Maya Residences Apartment, Etiler",
    "nameDe": "Wohnanlage Maya (Etiler) – Wohnungsprojekt",
    "sourceFolder": "corniche istanbul grel maya project — PDF s.17-23 ile eşleşiyor (İstanbul Etiler Maya Sitesi Daire Projesi), PDF'teki semt+site adı geri eklendi",
    "category": "konut",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": {
      "src": "assets/projeler-web/grel-maya-project/01-corniche-salon.webp",
      "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer"
    },
    "gallery": [
      { "src": "assets/projeler-web/grel-maya-project/01-corniche-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/grel-maya-project/06-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/grel-maya-project/07-teras.webp", "label": "Teras", "labelEn": "Terrace", "labelDe": "Terrasse" },
      { "src": "assets/projeler-web/grel-maya-project/02-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/grel-maya-project/03-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/grel-maya-project/04-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/grel-maya-project/08-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/grel-maya-project/05-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/grel-maya-project/09-salon-uygulama.webp", "label": "Salon uygulama detayı", "labelEn": "Living room, detail", "labelDe": "Wohnzimmer, Detail" },
      { "src": "assets/projeler-web/grel-maya-project/10-yatak-odasi-uygulama.webp", "label": "Yatak odası uygulama detayı", "labelEn": "Bedroom, detail", "labelDe": "Schlafzimmer, Detail" }
    ]
  },
  {
    "id": "kemer-prive",
    "slug": "kemer-prive",
    "name": "Kemer Privé",
    "nameEn": "Kemer Privé",
    "nameDe": "Kemer Privé",
    "sourceFolder": "corniche istanbul kemer prive — müşterinin kendi verdiği klasör ismi, PDF sayfası yok ama kimlik şüphesi yok. 2026-12-11 Foto Paketi 1 ('Kemer Prive - Sosyal Alanlar'): isim 'Kemer Privé Daire Projesi' -> 'Kemer Privé' ve alt satır 'Sosyal Alanlar: Spa & Gym' (müşteri talimatı). Mevcut 3 merdiven fotoğrafı gallery'de aynen kaldı. Kapak: Spa Kati/00_KAPAK_13 (havuz). designProcess: Spa Kati 27 render (group 'Spa Katı') + Tasarim Detay 2 dalgalı tavan detayı (Spa havuz tavanıyla — render 16/17 — aynı form olduğu için 'Spa Katı' grubunun sonuna eklendi) + Gym Kati 28 render (group 'Gym Katı'). Kat planları, ChatGPT kafe görselleri, internet referansları pakete hiç girmedi (OKU_BENI). 2026-12-12 müşteri revizyonu: tepeden/izometrik render olup pratikte kat düzenini gösteren 4 kare kaldırıldı — eski Spa Kati/08.jpg (11-ust-gorunum), Gym Kati/02.jpg (34-ust-gorunum), Gym Kati/05.jpg (37-ust-gorunum), Gym Kati/08.jpg (40-ust-gorunum); dosyalar diskten de silindi.",
    "category": "konut",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "Sosyal Alanlar: Spa & Gym",
    "subtitleEn": "Social Areas: Spa & Gym",
    "subtitleDe": "Gemeinschaftsbereiche: Spa & Fitness",
    "cover": { "src": "assets/projeler-web/kemer-prive/16-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool" },
    "gallery": [
      { "src": "assets/projeler-web/kemer-prive/01-merdiven-alti.webp", "label": "Merdiven altı", "labelEn": "Under-stair area", "labelDe": "Bereich unter der Treppe" },
      { "src": "assets/projeler-web/kemer-prive/02-merdiven-alti.webp", "label": "Merdiven altı", "labelEn": "Under-stair area", "labelDe": "Bereich unter der Treppe" },
      { "src": "assets/projeler-web/kemer-prive/03-merdiven-alti.webp", "label": "Merdiven altı", "labelEn": "Under-stair area", "labelDe": "Bereich unter der Treppe" }
    ],
    "designProcess": [
      { "src": "assets/projeler-web/kemer-prive/04-koridor.webp", "label": "Koridor", "labelEn": "Hallway", "labelDe": "Flur", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/05-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/06-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/07-lavabo-alani.webp", "label": "Lavabo alanı", "labelEn": "Washbasin area", "labelDe": "Waschtischbereich", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/08-lavabo-alani.webp", "label": "Lavabo alanı", "labelEn": "Washbasin area", "labelDe": "Waschtischbereich", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/09-soyunma-odasi.webp", "label": "Soyunma odası", "labelEn": "Changing room", "labelDe": "Umkleide", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/10-soyunma-odasi.webp", "label": "Soyunma odası", "labelEn": "Changing room", "labelDe": "Umkleide", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/12-genel-gorunum.webp", "label": "", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/13-genel-gorunum.webp", "label": "", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/14-koridor.webp", "label": "Koridor", "labelEn": "Hallway", "labelDe": "Flur", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/15-koridor.webp", "label": "Koridor", "labelEn": "Hallway", "labelDe": "Flur", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/16-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/17-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/18-dis-gorunum.webp", "label": "", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/19-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/20-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/21-masaj-odasi.webp", "label": "Masaj odası", "labelEn": "Massage room", "labelDe": "Massageraum", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/22-masaj-odasi.webp", "label": "Masaj odası", "labelEn": "Massage room", "labelDe": "Massageraum", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/23-masaj-odasi.webp", "label": "Masaj odası", "labelEn": "Massage room", "labelDe": "Massageraum", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/24-resepsiyon.webp", "label": "Resepsiyon", "labelEn": "Reception", "labelDe": "Rezeption", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/25-resepsiyon.webp", "label": "Resepsiyon", "labelEn": "Reception", "labelDe": "Rezeption", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/26-dinlenme-alani.webp", "label": "Dinlenme alanı", "labelEn": "Relaxation area", "labelDe": "Ruhebereich", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/27-lobi.webp", "label": "Lobi", "labelEn": "Lobby", "labelDe": "Lobby", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/28-bekleme-alani.webp", "label": "Bekleme alanı", "labelEn": "Waiting area", "labelDe": "Wartebereich", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/29-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/30-havuz.webp", "label": "Havuz", "labelEn": "Pool", "labelDe": "Pool", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/31-tavan-detayi.webp", "label": "Tavan detayı", "labelEn": "Ceiling detail", "labelDe": "Deckendetail", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/32-tavan-detayi.webp", "label": "Tavan detayı", "labelEn": "Ceiling detail", "labelDe": "Deckendetail", "group": "Spa Katı" },
      { "src": "assets/projeler-web/kemer-prive/33-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/35-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/36-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/38-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/39-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/41-genel-gorunum.webp", "label": "", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/42-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/43-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/44-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/45-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/46-genel-gorunum.webp", "label": "", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/47-genel-gorunum.webp", "label": "", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/48-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/49-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/50-spor-salonu.webp", "label": "Spor salonu", "labelEn": "Gym", "labelDe": "Fitnessraum", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/51-spor-salonu.webp", "label": "Spor salonu", "labelEn": "Gym", "labelDe": "Fitnessraum", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/52-spor-salonu.webp", "label": "Spor salonu", "labelEn": "Gym", "labelDe": "Fitnessraum", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/53-spor-salonu.webp", "label": "Spor salonu", "labelEn": "Gym", "labelDe": "Fitnessraum", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/54-spor-salonu.webp", "label": "Spor salonu", "labelEn": "Gym", "labelDe": "Fitnessraum", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/55-genel-gorunum.webp", "label": "", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/56-genel-gorunum.webp", "label": "", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/57-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/58-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/59-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" },
      { "src": "assets/projeler-web/kemer-prive/60-kafe.webp", "label": "Kafe", "labelEn": "Café", "labelDe": "Café", "group": "Gym Katı" }
    ]
  },
  {
    "id": "kozan",
    "slug": "kozan",
    "name": "Kozan Daire Projesi",
    "nameEn": "Kozan Apartment",
    "nameDe": "Kozan – Wohnungsprojekt",
    "sourceFolder": "corniche istanbul kozan — müşterinin kendi verdiği klasör ismi, PDF sayfası yok ama kimlik şüphesi yok. Çocuk odası fotoğrafları BU projede kalıyor — Emel Hanım'ın ayrı 'Çocuk Odaları' talimatı sadece Etiler/Maya ve Arnavutköy içindi. 2026-12-13 Renk/Işık Düzeltmeleri paketi: tüm gerçek fotoğraflar renk/ışık düzeltildi, 21-26 numaralı görsellerdeki siyah bantlar kırpıldı. 06-cocuk-odasi.webp kaldırıldı (05 ile neredeyse aynı kare, müşteri talimatı). 04-cocuk-odasi, 05-cocuk-odasi, 16-giyinme-odasi (uygulama sırasında çekilmiş, işçi var) ve 20-salon (boş, şantiye hâli) ana galeriden Süreç bölümüne taşındı — bunlar tamamlanmış mekân fotoğrafı değil, GERÇEK uygulama/şantiye fotoğrafı. 19-salon galeride kaldı, kapak yapılmadı (müşteri talimatı).",
    "category": "konut",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": {
      "src": "assets/projeler-web/kozan/18-salon.webp",
      "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer"
    },
    "gallery": [
      { "src": "assets/projeler-web/kozan/01-calisma-odasi.webp", "label": "Çalışma odası", "labelEn": "Study", "labelDe": "Arbeitszimmer" },
      { "src": "assets/projeler-web/kozan/02-calisma-odasi.webp", "label": "Çalışma odası", "labelEn": "Study", "labelDe": "Arbeitszimmer" },
      { "src": "assets/projeler-web/kozan/03-camasir-odasi.webp", "label": "Çamaşır odası", "labelEn": "Laundry room", "labelDe": "Hauswirtschaftsraum" },
      { "src": "assets/projeler-web/kozan/07-cocuk-odasi.webp", "label": "Çocuk odası", "labelEn": "Children's room", "labelDe": "Kinderzimmer" },
      { "src": "assets/projeler-web/kozan/08-ginme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/09-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/kozan/10-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/11-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/12-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/13-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/14-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/15-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/17-mutfak.webp", "label": "Mutfak", "labelEn": "Kitchen", "labelDe": "Küche" },
      { "src": "assets/projeler-web/kozan/18-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/kozan/19-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/kozan/21-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/kozan/22-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/23-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/24-mutfak.webp", "label": "Mutfak", "labelEn": "Kitchen", "labelDe": "Küche" },
      { "src": "assets/projeler-web/kozan/25-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/kozan/26-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" }
    ],
    "surecPhotos": [
      { "src": "assets/projeler-web/kozan/04-cocuk-odasi.webp", "label": "Çocuk odası", "labelEn": "Children's room", "labelDe": "Kinderzimmer" },
      { "src": "assets/projeler-web/kozan/05-cocuk-odasi.webp", "label": "Çocuk odası", "labelEn": "Children's room", "labelDe": "Kinderzimmer" },
      { "src": "assets/projeler-web/kozan/16-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/kozan/20-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" }
    ]
  },
  {
    "id": "yenikoy-project",
    "slug": "yenikoy-project",
    "name": "Yeniköy Yalı Dairesi",
    "nameEn": "Yeniköy Waterfront Apartment",
    "nameDe": "Yeniköy – Bosporus-Residenz",
    "sourceFolder": "corniche istanbul0 yeniköy project — PDF s.12-16 ile eşleşiyor (İstanbul Yeniköy Yalı Dairesi), PDF'teki semt adı geri eklendi. 2026-12-13 Renk/Işık Düzeltmeleri paketi: tüm 14 fotoğraf renk/ışık düzeltildi, 03 ve 14'teki siyah bantlar kırpıldı. 03-giris (merdivende işçi), 07-mutfak (iki işçi) ve 14-yatak-odasi (merdiven) ana galeriden Süreç bölümüne taşındı — GERÇEK uygulama/şantiye fotoğrafı, tamamlanmış mekân değil.",
    "category": "konut",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": {
      "src": "assets/projeler-web/yenikoy-project/08-salon.webp",
      "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer"
    },
    "gallery": [
      { "src": "assets/projeler-web/yenikoy-project/01-banyo.webp", "label": "Banyo", "labelEn": "Bathroom", "labelDe": "Badezimmer" },
      { "src": "assets/projeler-web/yenikoy-project/02-cati-kati-oturma-alani.webp", "label": "Çatı katı oturma alanı", "labelEn": "Attic sitting area", "labelDe": "Sitzbereich im Dachgeschoss" },
      { "src": "assets/projeler-web/yenikoy-project/04-merdiven-alti.webp", "label": "Merdiven altı", "labelEn": "Under-stair area", "labelDe": "Bereich unter der Treppe" },
      { "src": "assets/projeler-web/yenikoy-project/05-mutfak.webp", "label": "Mutfak", "labelEn": "Kitchen", "labelDe": "Küche" },
      { "src": "assets/projeler-web/yenikoy-project/06-mutfak.webp", "label": "Mutfak", "labelEn": "Kitchen", "labelDe": "Küche" },
      { "src": "assets/projeler-web/yenikoy-project/08-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/yenikoy-project/09-soyunma-odasi.webp", "label": "Soyunma odası", "labelEn": "Changing room", "labelDe": "Umkleide" },
      { "src": "assets/projeler-web/yenikoy-project/10-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/yenikoy-project/11-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/yenikoy-project/12-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/yenikoy-project/13-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" }
    ],
    "surecPhotos": [
      { "src": "assets/projeler-web/yenikoy-project/03-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/yenikoy-project/07-mutfak.webp", "label": "Mutfak", "labelEn": "Kitchen", "labelDe": "Küche" },
      { "src": "assets/projeler-web/yenikoy-project/14-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" }
    ]
  },

  /* ============ 2026-11-19 eklenen yeni projeler (PDF kaynaklı) ============ */
  {
    "id": "baku-villa",
    "slug": "baku-villa",
    "name": "Bakü Villa Projesi",
    "nameEn": "Baku Villa",
    "nameDe": "Baku – Villenprojekt",
    "sourceFolder": "PDF s.6-7 — 'Azerbaycan – Bakü Villa', PDF'teki ülke+şehir bilgisi geri eklendi",
    "category": "villa",
    "city": "Azerbaycan – Bakü",
    "cityEn": "Azerbaijan – Baku",
    "cityDe": "Aserbaidschan – Baku",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": { "src": "assets/projeler-web/baku-villa/01-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
    "gallery": [
      { "src": "assets/projeler-web/baku-villa/01-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/baku-villa/02-yemek-salonu.webp", "label": "Yemek salonu", "labelEn": "Dining hall", "labelDe": "Speisesaal" },
      { "src": "assets/projeler-web/baku-villa/03-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/baku-villa/04-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/baku-villa/05-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" }
    ]
  },
  {
    "id": "mildon-holding",
    "slug": "mildon-holding",
    "name": "Mildon Holding Yönetim Binası (Ortaköy)",
    "nameEn": "Mildon Holding Head Office (Ortaköy)",
    "nameDe": "Mildon Holding – Verwaltungsgebäude (Ortaköy)",
    "sourceFolder": "PDF s.8-10 — 'Mildon Holding Yönetim Binası İstanbul-Ortaköy' (3B konsept render), PDF'teki şirket adı+semt geri eklendi",
    "category": "ticari",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": { "src": "assets/projeler-web/mildon-holding/01-lobi.webp", "label": "Lobi", "labelEn": "Lobby", "labelDe": "Lobby" },
    "gallery": [
      { "src": "assets/projeler-web/mildon-holding/01-lobi.webp", "label": "Lobi", "labelEn": "Lobby", "labelDe": "Lobby" },
      { "src": "assets/projeler-web/mildon-holding/02-karsilama.webp", "label": "Karşılama", "labelEn": "Reception area", "labelDe": "Empfangsbereich" },
      { "src": "assets/projeler-web/mildon-holding/03-yonetim-odasi.webp", "label": "Yönetim odası", "labelEn": "Executive office", "labelDe": "Direktionsbüro" },
      { "src": "assets/projeler-web/mildon-holding/04-ozel-ofis.webp", "label": "Özel ofis", "labelEn": "Private office", "labelDe": "Privatbüro" },
      { "src": "assets/projeler-web/mildon-holding/05-ofis-alani.webp", "label": "Ofis alanı", "labelEn": "Office area", "labelDe": "Bürobereich" },
      { "src": "assets/projeler-web/mildon-holding/06-ofis-kosesi.webp", "label": "Ofis köşesi", "labelEn": "Office corner", "labelDe": "Arbeitsecke" }
    ]
  },
  {
    "id": "rumelihisari-evi",
    "slug": "rumelihisari-evi",
    "name": "Rumelihisarı Evi",
    "nameEn": "Rumelihisarı House",
    "nameDe": "Rumelihisarı – Wohnhaus",
    "sourceFolder": "PDF s.11 — 'Rumelihisarı Evi, Renovasyon', PDF'teki semt adı geri eklendi",
    "category": "yenileme",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "Renovasyon, İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Renovation, Interior Concept Design and Delivery",
    "subtitleDe": "Renovierung, innenarchitektonisches Konzept und Umsetzung",
    "cover": { "src": "assets/projeler-web/rumelihisari-evi/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
    "gallery": [
      { "src": "assets/projeler-web/rumelihisari-evi/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/rumelihisari-evi/02-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/rumelihisari-evi/03-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" }
    ]
  },
  {
    "id": "moskova-malikanesi",
    "slug": "moskova-malikanesi",
    "name": "Moskova Malikânesi",
    "nameEn": "Moscow Mansion",
    "nameDe": "Moskauer Anwesen",
    "isConcept": true,
    "sourceFolder": "PDF s.25-27 — 'Rusya – Moskova Malikane Tasarım' (s.25 'Salon' başlığı konum tekrarlamıyor ama sayfa sırasına göre aynı projeye bağlandı — teyit bekliyor). PDF'teki ülke+şehir bilgisi geri eklendi.",
    "category": "konut",
    "city": "Rusya – Moskova",
    "cityEn": "Russia – Moscow",
    "cityDe": "Russland – Moskau",
    "subtitle": "İç Mimari Konsept Proje",
    "subtitleEn": "Interior Concept Design",
    "subtitleDe": "Innenarchitektur – Konzeptplanung",
    "cover": { "src": "assets/projeler-web/moskova-malikanesi/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
    "gallery": [
      { "src": "assets/projeler-web/moskova-malikanesi/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/moskova-malikanesi/02-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/moskova-malikanesi/03-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/moskova-malikanesi/04-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/moskova-malikanesi/05-misafir-yatak-odasi.webp", "label": "Misafir yatak odası", "labelEn": "Guest bedroom", "labelDe": "Gästezimmer" },
      { "src": "assets/projeler-web/moskova-malikanesi/06-banyo.webp", "label": "Banyo", "labelEn": "Bathroom", "labelDe": "Badezimmer" }
    ]
  },
  {
    "id": "sariyer-salon-bar",
    "slug": "sariyer-salon-bar",
    "name": "Sarıyer Dairesi",
    "nameEn": "Sarıyer Apartment",
    "nameDe": "Sarıyer – Wohnungsprojekt",
    "isConcept": true,
    "sourceFolder": "PDF s.28 — 'İstanbul – Sarıyer, Salon-Bar Tasarımı', PDF'teki semt adı geri eklendi",
    "category": "konut",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje",
    "subtitleEn": "Interior Concept Design",
    "subtitleDe": "Innenarchitektur – Konzeptplanung",
    "cover": { "src": "assets/projeler-web/sariyer-salon-bar/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
    "gallery": [
      { "src": "assets/projeler-web/sariyer-salon-bar/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/sariyer-salon-bar/02-bar-dolabi.webp", "label": "Bar dolabı", "labelEn": "Bar cabinet", "labelDe": "Barschrank" },
      { "src": "assets/projeler-web/sariyer-salon-bar/03-bar-dolabi.webp", "label": "Bar dolabı", "labelEn": "Bar cabinet", "labelDe": "Barschrank" }
    ]
  },
  {
    "id": "bursa-bademli",
    "slug": "bursa-bademli",
    "name": "Bademli Dairesi",
    "nameEn": "Bademli Apartment",
    "nameDe": "Bademli – Wohnungsprojekt",
    "isConcept": true,
    "sourceFolder": "PDF s.29 — 'Bursa – Bademli, Salon-Mutfak Tasarımı', PDF'teki semt adı geri eklendi",
    "category": "konut",
    "city": "Bursa",
    "cityEn": "Bursa",
    "cityDe": "Bursa",
    "subtitle": "İç Mimari Konsept Proje",
    "subtitleEn": "Interior Concept Design",
    "subtitleDe": "Innenarchitektur – Konzeptplanung",
    "cover": { "src": "assets/projeler-web/bursa-bademli/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
    "gallery": [
      { "src": "assets/projeler-web/bursa-bademli/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/bursa-bademli/02-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/bursa-bademli/03-mutfak.webp", "label": "Mutfak", "labelEn": "Kitchen", "labelDe": "Küche" }
    ]
  },
  {
    "id": "bilfen-genel-mudurluk",
    "slug": "bilfen-genel-mudurluk",
    "name": "Bilfen Genel Müdürlük Binası",
    "nameEn": "Bilfen Headquarters",
    "nameDe": "Bilfen – Hauptverwaltungsgebäude",
    "sourceFolder": "PDF s.32 — 'Bilfen Şirketler Topluluğu Genel Müdürlük Binası, Perde Uygulama' (ayrıca Referanslar listesinde), PDF'teki şirket adı geri eklendi",
    "category": "ticari",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "Perde Uygulaması",
    "subtitleEn": "Curtain Application",
    "subtitleDe": "Vorhanginstallation",
    "cover": { "src": "assets/projeler-web/bilfen-genel-mudurluk/01-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" },
    "gallery": [
      { "src": "assets/projeler-web/bilfen-genel-mudurluk/01-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" }
    ]
  },
  {
    "id": "tekirdag-corlu-evi",
    "slug": "tekirdag-corlu-evi",
    "name": "Çorlu Evi",
    "nameEn": "Çorlu House",
    "nameDe": "Çorlu – Wohnhaus",
    "sourceFolder": "PDF s.33 — 'Tekirdağ - Çorlu Evi, Perde Uygulama', PDF'teki semt adı geri eklendi",
    "category": "konut",
    "city": "Tekirdağ",
    "cityEn": "Tekirdağ",
    "cityDe": "Tekirdağ",
    "subtitle": "Perde Uygulaması",
    "subtitleEn": "Curtain Application",
    "subtitleDe": "Vorhanginstallation",
    "cover": { "src": "assets/projeler-web/tekirdag-corlu-evi/01-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" },
    "gallery": [
      { "src": "assets/projeler-web/tekirdag-corlu-evi/01-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" },
      { "src": "assets/projeler-web/tekirdag-corlu-evi/02-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" },
      { "src": "assets/projeler-web/tekirdag-corlu-evi/03-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" }
    ]
  },
  {
    "id": "kalender-kasri",
    "slug": "kalender-kasri",
    "name": "Kalender Kasrı",
    "nameEn": "Kalender Pavilion",
    "nameDe": "Kalender-Pavillon",
    "sourceFolder": "PDF s.34 — 'İstanbul – Kalender Orduevi Kalender Kasrı, Perde Uygulama' (ayrıca Referanslar listesinde), PDF'teki özel adı geri eklendi",
    "category": "yenileme",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "Perde Uygulaması",
    "subtitleEn": "Curtain Application",
    "subtitleDe": "Vorhanginstallation",
    "cover": { "src": "assets/projeler-web/kalender-kasri/02-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" },
    "gallery": [
      { "src": "assets/projeler-web/kalender-kasri/01-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" },
      { "src": "assets/projeler-web/kalender-kasri/02-perde-uygulamasi.webp", "label": "Perde uygulaması", "labelEn": "Curtains", "labelDe": "Vorhänge" }
    ]
  },
  {
    "id": "fethiye-gocek-tekne",
    "slug": "fethiye-gocek-tekne",
    "name": "Göcek Tekne Projesi",
    "nameEn": "Göcek Yacht",
    "nameDe": "Göcek – Yachtprojekt",
    "sourceFolder": "PDF s.35 — 'Fethiye – Göcek Tekne, İç Mimari Konsept Tasarım ve Uygulama', PDF'teki semt adı geri eklendi. subtitle PAKET 2 madde 3 (2026-12-11) ile diğer projelerle aynı standart ifadeye (İç Mimari Konsept Proje ve Uygulaması) güncellendi.",
    "category": "yat",
    "city": "Fethiye",
    "cityEn": "Fethiye",
    "cityDe": "Fethiye",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": { "src": "assets/projeler-web/fethiye-gocek-tekne/01-ic-mekan.webp", "label": "İç mekân", "labelEn": "Interior", "labelDe": "Innenraum" },
    "gallery": [
      { "src": "assets/projeler-web/fethiye-gocek-tekne/01-ic-mekan.webp", "label": "İç mekân", "labelEn": "Interior", "labelDe": "Innenraum" },
      { "src": "assets/projeler-web/fethiye-gocek-tekne/02-ic-mekan.webp", "label": "İç mekân", "labelEn": "Interior", "labelDe": "Innenraum" }
    ]
  },
  {
    "id": "abant-kosk-otel",
    "slug": "abant-kosk-otel",
    "name": "Abant Köşk Otel",
    "nameEn": "Abant Köşk Hotel",
    "nameDe": "Abant Köşk Hotel",
    "sourceFolder": "PDF s.30-31 — 'Abant Köşk Otel' + 'Otel İç Mekan Konseptleri' (s.31 konum tekrarlamıyor, aynı spreade bağlı kabul edildi — teyit bekliyor). Ayrıca Referanslar listesinde 'Abant Köşk Otel' olarak geçiyor, PDF'teki özel adı geri eklendi. 2026-12-12 müşteri düzeltmesi: eski 03/04-oda-konsepti fotoğrafları (iki yatak odası) Abant'a ait değilmiş, başka bir otelin konseptinden karışmış — kaldırıldı, dosyalar diskten silindi. Hangi otele ait olduğu teyit edilince doğru projeye eklenecek.",
    "category": "otel",
    "city": "Bolu",
    "cityEn": "Bolu",
    "cityDe": "Bolu",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": { "src": "assets/projeler-web/abant-kosk-otel/01-lounge.webp", "label": "Lounge", "labelEn": "Lounge", "labelDe": "Lounge" },
    "gallery": [
      { "src": "assets/projeler-web/abant-kosk-otel/01-lounge.webp", "label": "Lounge", "labelEn": "Lounge", "labelDe": "Lounge" },
      { "src": "assets/projeler-web/abant-kosk-otel/02-lounge.webp", "label": "Lounge", "labelEn": "Lounge", "labelDe": "Lounge" }
    ]
  },
  {
    "id": "hazal-aslan-hukuk-burosu",
    "slug": "hazal-aslan-hukuk-burosu",
    "name": "Hazal Aslan Hukuk Bürosu",
    "nameEn": "Hazal Aslan Law Office",
    "nameDe": "Anwaltskanzlei Hazal Aslan",
    "sourceFolder": "'08_HAZAL ASLAN HUKUK BÜROSU' ham klasörü — PDF'te sayfası yok, sadece müşteri WhatsApp fotoğrafları. Şirket adı klasör isminden geri eklendi (bu bir site/semt adı değil, müşterinin kendi verdiği gerçek firma adı). Kategori/şehir tahmini hâlâ teyit bekliyor.",
    "category": "ticari",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/01-bekleme-alani.webp", "label": "Bekleme alanı", "labelEn": "Waiting area", "labelDe": "Wartebereich" },
    "gallery": [
      { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/01-bekleme-alani.webp", "label": "Bekleme alanı", "labelEn": "Waiting area", "labelDe": "Wartebereich" },
      { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/02-oturma-kosesi.webp", "label": "Oturma köşesi", "labelEn": "Seating nook", "labelDe": "Sitzecke" },
      { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/03-ofis.webp", "label": "Ofis", "labelEn": "Office", "labelDe": "Büro" },
      { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/04-calisma-odasi.webp", "label": "Çalışma odası", "labelEn": "Study", "labelDe": "Arbeitszimmer" },
      { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/05-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" }
    ],
    /* 2026-12-11 Foto Paketi 1 — 'Hazal Aslan Hukuk Burosu/Surec' 3 uygulama
       fotoğrafı (yüzü görünen işçi olmayanlar). Telefon ekran görüntüsü
       oldukları için üst/alt siyah bantlar kırpıldı. Mekân adı kesin
       belli olmadığı için label boş. */
    "surecPhotos": [
      { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/06-surec.webp", "label": "" },
      { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/07-surec.webp", "label": "" },
      { "src": "assets/projeler-web/hazal-aslan-hukuk-burosu/08-surec.webp", "label": "" }
    ]
  },

  /* ============ 2026-12-11 Foto Paketi 1 — yeni projeler ============
     Kategori sayfasında sıralama: önce uygulanmış projeler, sonra
     isConcept:true olanlar (main.js render() içinde stabil sıralama). */
  {
    "id": "dragos-evi",
    "slug": "dragos-evi",
    "name": "Dragos Evi",
    "nameEn": "Dragos House",
    "nameDe": "Dragos – Wohnhaus",
    "sourceFolder": "2026-12-11 Foto Paketi 1 — 'Dragos Evi (YENI)'. id/slug 'dragos-evi' (DİKKAT: 'dragos' id'si Savoy Dairesi'ne ait, çakışmasın diye farklı). Fotograflar 11 kare (00_KAPAK_01 kapak). 04.jpg'nin altında WhatsApp yıldız işaretinin ucu hâlâ görünüyordu, alttan 45px daha kırpıldı; 07-11 telefon ekran görüntüsü olduğu için üst/alt siyah bantlar kırpıldı (içeriğe dokunulmadı). designProcess = Tasarim 6 sayfa (02.jpg, 01.jpg ile piksel düzeyinde aynı olduğu için eklenmedi; banyo panolarında müşteri adı yok, gözle doğrulandı). 2026-12-13 Renk/Işık Düzeltmeleri paketi: 02-salon.webp kaldırıldı (01 ile neredeyse aynı kare, müşteri talimatı — pakete 02 konmadı, dosya da silindi). Kalan gerçek fotoğraflar (01, 03-11) renk/ışık düzeltilmiş hâlleriyle değiştirildi.",
    "category": "konut",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje ve Uygulaması",
    "subtitleEn": "Interior Concept Design and Delivery",
    "subtitleDe": "Innenarchitektur – Konzeptplanung und Umsetzung",
    "cover": { "src": "assets/projeler-web/dragos-evi/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
    "gallery": [
      { "src": "assets/projeler-web/dragos-evi/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos-evi/03-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos-evi/04-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos-evi/05-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos-evi/06-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos-evi/07-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos-evi/08-detay.webp", "label": "" },
      { "src": "assets/projeler-web/dragos-evi/09-oturma-kosesi.webp", "label": "" },
      { "src": "assets/projeler-web/dragos-evi/10-detay.webp", "label": "" },
      { "src": "assets/projeler-web/dragos-evi/11-detay.webp", "label": "" }
    ],
    "designProcess": [
      { "src": "assets/projeler-web/dragos-evi/12-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos-evi/13-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/dragos-evi/14-banyo.webp", "label": "Banyo", "labelEn": "Bathroom", "labelDe": "Badezimmer" },
      { "src": "assets/projeler-web/dragos-evi/15-banyo.webp", "label": "Banyo", "labelEn": "Bathroom", "labelDe": "Badezimmer" },
      { "src": "assets/projeler-web/dragos-evi/16-banyo.webp", "label": "Banyo", "labelEn": "Bathroom", "labelDe": "Badezimmer" },
      { "src": "assets/projeler-web/dragos-evi/17-banyo.webp", "label": "Banyo", "labelEn": "Bathroom", "labelDe": "Badezimmer" }
    ]
  },
  {
    "id": "buyukhanli-etiler-evi",
    "slug": "buyukhanli-etiler-evi",
    "name": "Büyükhanlı Etiler Evi",
    "nameEn": "Büyükhanlı House, Etiler",
    "nameDe": "Büyükhanlı Etiler – Wohnhaus",
    "isConcept": true,
    "sourceFolder": "2026-12-11 Foto Paketi 1 — 'Buyukhanli Etiler Evi (YENI - Konsept)'. Sadece render'dan oluşan proje: tümü gallery'de, ayrı Tasarım Süreci başlığı yok (OKU_BENI). 28 render'dan 27'si eklendi — 05.jpg, 04.jpg'nin daha küçük kopyası (fark ~0) olduğu için atlandı. Kapak 00_KAPAK_01.",
    "category": "konut",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje",
    "subtitleEn": "Interior Concept Design",
    "subtitleDe": "Innenarchitektur – Konzeptplanung",
    "cover": { "src": "assets/projeler-web/buyukhanli-etiler-evi/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
    "gallery": [
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/01-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/02-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/03-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/04-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/05-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/06-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/07-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/08-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/09-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/10-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/11-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/12-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/13-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/14-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/15-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/16-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/17-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/18-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/19-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/20-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/21-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/22-dolap.webp", "label": "" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/23-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/24-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/25-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/26-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" },
      { "src": "assets/projeler-web/buyukhanli-etiler-evi/27-giris.webp", "label": "Giriş", "labelEn": "Entrance", "labelDe": "Eingang" }
    ]
  },
  {
    "id": "acarkent-villa",
    "slug": "acarkent-villa",
    "name": "Acarkent Villa",
    "nameEn": "Acarkent Villa",
    "nameDe": "Acarkent – Villenprojekt",
    "isConcept": true,
    "sourceFolder": "2026-12-11 Foto Paketi 1 — 'Acarkent Villa (YENI - Konsept)'. Sadece render'dan oluşan proje: 23 render'ın tümü gallery'de, ayrı Tasarım Süreci başlığı yok. Kapak 00_KAPAK_06 (yemek odası, gözle doğrulandı). 19-23'ün sağındaki gri sunum-sayfası şeridi kırpıldı (içeriğe dokunulmadı).",
    "category": "villa",
    "city": "İstanbul",
    "cityEn": "Istanbul",
    "cityDe": "Istanbul",
    "subtitle": "İç Mimari Konsept Proje",
    "subtitleEn": "Interior Concept Design",
    "subtitleDe": "Innenarchitektur – Konzeptplanung",
    "cover": { "src": "assets/projeler-web/acarkent-villa/01-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
    "gallery": [
      { "src": "assets/projeler-web/acarkent-villa/01-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/acarkent-villa/02-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/03-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/04-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/05-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/06-salon.webp", "label": "Salon", "labelEn": "Living room", "labelDe": "Wohnzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/07-yemek-odasi.webp", "label": "Yemek odası", "labelEn": "Dining room", "labelDe": "Esszimmer" },
      { "src": "assets/projeler-web/acarkent-villa/08-bar.webp", "label": "Bar", "labelEn": "Bar", "labelDe": "Bar" },
      { "src": "assets/projeler-web/acarkent-villa/09-bar.webp", "label": "Bar", "labelEn": "Bar", "labelDe": "Bar" },
      { "src": "assets/projeler-web/acarkent-villa/10-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/11-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/12-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/13-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/14-oturma-alani.webp", "label": "Oturma alanı", "labelEn": "Seating area", "labelDe": "Sitzbereich" },
      { "src": "assets/projeler-web/acarkent-villa/15-oturma-alani.webp", "label": "Oturma alanı", "labelEn": "Seating area", "labelDe": "Sitzbereich" },
      { "src": "assets/projeler-web/acarkent-villa/16-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/acarkent-villa/17-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/acarkent-villa/18-giyinme-odasi.webp", "label": "Giyinme odası", "labelEn": "Dressing room", "labelDe": "Ankleidezimmer" },
      { "src": "assets/projeler-web/acarkent-villa/19-cocuk-odasi.webp", "label": "Çocuk odası", "labelEn": "Children's room", "labelDe": "Kinderzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/20-cocuk-odasi.webp", "label": "Çocuk odası", "labelEn": "Children's room", "labelDe": "Kinderzimmer" },
      { "src": "assets/projeler-web/acarkent-villa/21-dolap.webp", "label": "" },
      { "src": "assets/projeler-web/acarkent-villa/22-sifonyer.webp", "label": "" },
      { "src": "assets/projeler-web/acarkent-villa/23-cocuk-odasi.webp", "label": "Çocuk odası", "labelEn": "Children's room", "labelDe": "Kinderzimmer" }
    ]
  },
  {
    "id": "veluna-hotel-bodrum",
    "slug": "veluna-hotel-bodrum",
    "name": "Veluna Hotel",
    "nameEn": "Veluna Hotel",
    "nameDe": "Veluna Hotel",
    "isConcept": true,
    "sourceFolder": "2026-12-11 Foto Paketi 1 — 'Veluna Hotel Bodrum (YENI - Konsept)'. Renderlar/ 7 render -> gallery (kapak 00_KAPAK_01). Tasarim/ 4 sunum panosu (kesit gündüz/gece, malzemeler, asma kat render, 'Loft Collection' genel konsept panosu) yazılı/oklu sunum sayfaları olduğu için galeriye karıştırılmadı, designProcess (Tasarım Süreci) bölümüne ayrıldı.",
    "category": "otel",
    "city": "Bodrum",
    "cityEn": "Bodrum",
    "cityDe": "Bodrum",
    "subtitle": "İç Mimari Konsept Proje",
    "subtitleEn": "Interior Concept Design",
    "subtitleDe": "Innenarchitektur – Konzeptplanung",
    "cover": { "src": "assets/projeler-web/veluna-hotel-bodrum/01-oturma-alani.webp", "label": "Oturma alanı", "labelEn": "Seating area", "labelDe": "Sitzbereich" },
    "gallery": [
      { "src": "assets/projeler-web/veluna-hotel-bodrum/01-oturma-alani.webp", "label": "Oturma alanı", "labelEn": "Seating area", "labelDe": "Sitzbereich" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/02-oturma-alani.webp", "label": "Oturma alanı", "labelEn": "Seating area", "labelDe": "Sitzbereich" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/03-oturma-alani.webp", "label": "Oturma alanı", "labelEn": "Seating area", "labelDe": "Sitzbereich" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/04-oturma-alani.webp", "label": "Oturma alanı", "labelEn": "Seating area", "labelDe": "Sitzbereich" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/05-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/06-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/07-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" }
    ],
    "designProcess": [
      { "src": "assets/projeler-web/veluna-hotel-bodrum/08-kesit.webp", "label": "" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/09-malzemeler.webp", "label": "" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/10-yatak-odasi.webp", "label": "Yatak odası", "labelEn": "Bedroom", "labelDe": "Schlafzimmer" },
      { "src": "assets/projeler-web/veluna-hotel-bodrum/11-genel-konsept.webp", "label": "" }
    ]
  }
];
  global.CORNICHE_PROJECTS = PROJECTS;
})(window);
