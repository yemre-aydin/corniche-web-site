/* CORNICHE İSTANBUL — main.js (vanilla JS, ES5 uyumlu) */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- header scroll state ---------------- */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function onScroll() {
      if (window.scrollY > 4) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- mobil menü paneli (+ masaüstü hamburger paneli) ----------------
     Aynı hamburger düğmesi, genişliğe göre iki farklı panelden birini açar:
     - .menu-panel          : mevcut mobil panel (tüm sayfalar, <1024px, Koleksiyon
       dahil) — DOKUNULMADI, aynen çalışmaya devam ediyor.
     - .menu-panel-home     : Emel Hanım'ın konsept görseliyle aynı iki dilli panel;
       önce sadece ana sayfadaydı, artık >=1024px'te TÜM sayfalarda kullanılıyor.
     Hangisinin açılacağı tıklama anındaki genişliğe göre seçilir, böylece pencere
     mobil/masaüstü eşiğini geçerse de doğru panel açılır. */
  function initMobileMenu() {
    var burger = document.querySelector('.menu-burger');
    var panel = document.querySelector('.menu-panel');
    var closeBtn = panel && panel.querySelector('.menu-panel-close');
    var homePanel = document.querySelector('.menu-panel-home');
    var homeCloseBtn = homePanel && homePanel.querySelector('.menu-panel-home-close');
    if (!burger) return;

    function isDesktop() {
      return window.matchMedia('(min-width: 1024px)').matches;
    }
    function open(p) {
      if (!p) return;
      p.classList.add('is-open');
      document.body.classList.add('menu-open');
      burger.setAttribute('aria-expanded', 'true');
    }
    function close(p) {
      if (!p) return;
      p.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
    }
    burger.addEventListener('click', function () {
      open(isDesktop() && homePanel ? homePanel : panel);
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { close(panel); });
    if (homeCloseBtn) homeCloseBtn.addEventListener('click', function () { close(homePanel); });

    // [data-toggle-sub] aç/kapa mekaniği hem mobil .menu-panel'deki (Koleksiyon)
    // hem masaüstü .menu-panel-home'daki (Projeler + Koleksiyon) alt menülerde
    // aynı — tek bir fonksiyonla ikisine de bağlanıyor.
    // madde 10 (2026-12-10 müşteri revizyonu) — akordeon davranışı: bir alt
    // menü açılınca AYNI panoda açık olan diğer alt menü(ler) otomatik kapanır
    // (ör. masaüstü panelinde Projeler açıkken Koleksiyon'a tıklanınca Projeler
    // kapanır) — eskiden her toggle bağımsızdı, ikisi aynı anda açık kalabiliyordu.
    function wireCollapsibles(root) {
      if (!root) return;
      var collapsibles = root.querySelectorAll('[data-toggle-sub]');
      var entries = [];
      for (var i = 0; i < collapsibles.length; i++) {
        var btn = collapsibles[i];
        var sub = document.getElementById(btn.getAttribute('data-toggle-sub'));
        if (!sub) continue;
        entries.push({ btn: btn, sub: sub, sign: btn.querySelector('.toggle-sign') });
      }
      function closeEntry(entry) {
        entry.sub.classList.remove('is-open');
        if (entry.sign) entry.sign.textContent = '+';
      }
      entries.forEach(function (entry) {
        entry.btn.addEventListener('click', function () {
          var willOpen = !entry.sub.classList.contains('is-open');
          entries.forEach(function (other) {
            if (other !== entry) closeEntry(other);
          });
          entry.sub.classList.toggle('is-open', willOpen);
          if (entry.sign) entry.sign.textContent = willOpen ? '−' : '+';
        });
      });
    }
    wireCollapsibles(panel);
    wireCollapsibles(homePanel);

    // Projeler alt menüsü (masaüstü hamburger paneli): Projeler sayfasında
    // (hem ızgara hem proje detay — ikisi de data-page="projeler") panel
    // elle açılmadan Projeler alt menüsü zaten açık gelsin — kullanıcı
    // kategori sekmeleri kaldırıldıktan sonra (2026-11-15, Emel Hanım
    // talimatı) filtrelemeyi doğrudan buradan yapıyor. Diğer sayfalarda
    // eski davranış (kapalı, tıklanınca açılır) değişmiyor.
    if (document.body.getAttribute('data-page') === 'projeler' && homePanel) {
      var projelerSub = document.getElementById('sub-projeler-home');
      var projelerToggle = homePanel.querySelector('[data-toggle-sub="sub-projeler-home"]');
      if (projelerSub) projelerSub.classList.add('is-open');
      if (projelerToggle) {
        var projelerSign = projelerToggle.querySelector('.toggle-sign');
        if (projelerSign) projelerSign.textContent = '−';
      }
    }
    // Aynı mantık masaüstü panelindeki yeni Koleksiyon alt menüsü için de
    // (item 10, 2026-12-08) — mobil .menu-panel'de zaten aynı davranış vardı.
    if (document.body.getAttribute('data-page') === 'koleksiyon' && homePanel) {
      var koleksiyonSub = document.getElementById('sub-koleksiyon-home');
      var koleksiyonToggle = homePanel.querySelector('[data-toggle-sub="sub-koleksiyon-home"]');
      if (koleksiyonSub) koleksiyonSub.classList.add('is-open');
      if (koleksiyonToggle) {
        var koleksiyonSign = koleksiyonToggle.querySelector('.toggle-sign');
        if (koleksiyonSign) koleksiyonSign.textContent = '−';
      }
    }
  }

  /* ---------------- aktif menü öğesi ---------------- */
  function initActiveNav() {
    var page = document.body.getAttribute('data-page');
    if (!page) return;
    var links = document.querySelectorAll('[data-nav-page]');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-nav-page') === page) {
        links[i].classList.add('is-active');
      }
    }
  }

  /* ================================================================
     Faz C — DİL (TR/EN/DE) MEKANİZMASI (2026-12-17 müşteri dil paketi)
     Faz B'deki TR/EN ikilisi üçe çıkarıldı (Corniche_Dil_Paketi_TR_EN_DE.xlsx,
     379 satır). Aynı HTML dosyaları kalıyor (ayrı /en/ /de/ route YOK, kural 9
     — "tek merkezden yönet, sonra ayırmak kolay olsun"), metni taşıyan her
     eleman data-tr/data-en/data-de üçlüsüyle işaretleniyor.
     madde 2/3 (2026-12-17) — iki genişletme:
     1) Metin artık el.textContent ile DEĞİL, sadece elemanın İLK Text node'u
        güncellenerek basılıyor (setTranslatedText) — böylece "Projeler
        <span class='toggle-sign'>+</span>" gibi dekoratif alt-eleman içeren
        linkler de data-tr taşıyabiliyor, '+' ikonu silinmiyor.
     2) Görünmeyen metinler de kapsama alındı: data-tr-alt (img alt),
        data-tr-aria (aria-label), data-tr-content (meta content), aynı
        el.textContent yerine ilgili özniteliği güncelliyor. <title> ve görünür
        metin elemanları gibi data-tr/data-en/data-de kullanıyor (title'ın
        "görünür metni" document.title'ın ta kendisi).
     Proje adları/şehirler/foto etiketleri/ürün adları gibi VERİ dosyalarından
     (projects-data.js, products-data.js vb.) gelen içerik ise DOM'a bir kere,
     sayfa yüklenirken basılıyor — bunlar için applyLang() yeniden DOM
     kurmuyor; onun yerine dil değişince setLang() + SAYFA YENİDEN YÜKLENİYOR
     (aşağıda initLangSwitch) ki her satır ilk render'da zaten doğru dilde
     gelsin. Bu, onlarca ayrı render fonksiyonuna "dil değişti" olayı bağlamak
     yerine (kırılgan, gözden kaçma riski yüksek) tek noktadan garanti veren
     daha basit/sağlam bir çözüm — maliyeti dil değiştirince kısa bir sayfa
     yenilemesi (SPA-vari anlık geçiş yerine). */
  var LANG_STORAGE_KEY = 'corniche_lang';
  var VALID_LANGS = ['tr', 'en', 'de'];

  function getLang() {
    try {
      var v = window.localStorage.getItem(LANG_STORAGE_KEY);
      return VALID_LANGS.indexOf(v) !== -1 ? v : 'tr';
    } catch (e) { return 'tr'; }
  }
  function setLang(lang) {
    try { window.localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) { /* no-op: gizli mod vb. */ }
  }

  // data-tr'si olan bir elemandan, seçili dile göre doğru metni döndürür.
  // data-en/data-de yoksa (henüz çevrilmedi) sessizce TR'ye düşer — hata
  // vermez, "kırık" görünmez (müşteri talimatı, Faz B'den beri değişmedi).
  function pickLangText(el, lang, prefix) {
    var trAttr = prefix ? 'data-tr-' + prefix : 'data-tr';
    var enAttr = prefix ? 'data-en-' + prefix : 'data-en';
    var deAttr = prefix ? 'data-de-' + prefix : 'data-de';
    var tr = el.getAttribute(trAttr);
    if (lang === 'de') return el.getAttribute(deAttr) || el.getAttribute(enAttr) || tr;
    if (lang === 'en') return el.getAttribute(enAttr) || tr;
    return tr;
  }

  // categories-data.js / ring-categories.js / projects-data.js vb. veri
  // dosyalarındaki { tr, en, de } nesnelerinden seçili dile göre metin
  // döndürür — pickLangText'in DOM elemanı değil, düz veri nesnesi alan
  // eşdeğeri. en/de alanı girilmemiş kayıtlarda (henüz çevrilmedi) sessizce
  // TR'ye düşer.
  function L(obj, field) {
    if (!obj) return '';
    var lang = getLang();
    var trV = field ? (obj[field + 'Tr'] !== undefined ? obj[field + 'Tr'] : obj[field]) : obj.tr;
    var enV = field ? obj[field + 'En'] : obj.en;
    var deV = field ? obj[field + 'De'] : obj.de;
    if (field === undefined && typeof obj === 'string') return obj;
    if (lang === 'de') return deV || enV || trV;
    if (lang === 'en') return enV || trV;
    return trV;
  }
  // Başlık/etiket metinlerinin büyük harfe çevrilmesi gerektiğinde (CSS
  // yerine JS'te yapılıyor çünkü Türkçe İ/i noktalı/noktasız harf kuralı
  // 'tr-TR' locale'i şart koşuyor) — sadece TR'de bu locale kullanılır,
  // EN/DE'de düz toUpperCase (İngilizce/Almanca'da nokta kuralı yok).
  function upperForLang(text) {
    return getLang() === 'tr' ? (text || '').toLocaleUpperCase('tr-TR') : (text || '').toUpperCase();
  }

  // Proje fotoğrafı alt metni kalıbı — TR'de "Corniche İstanbul X projesi, Y",
  // EN/DE'de "Corniche Istanbul, X, Y" (müşteri geri bildirimi, 2026-12-17).
  // label opsiyonel.
  function projectPhotoAlt(name, label) {
    var lang = getLang();
    if (lang === 'tr') return 'Corniche İstanbul ' + name + ' projesi' + (label ? ', ' + label : '');
    return 'Corniche Istanbul, ' + name + (label ? ', ' + label : '');
  }

  // Kategori görseli henüz gelmemişse gösterilen yer tutucunun aria-label'ı.
  function photoSoonAria(name) {
    var lang = getLang();
    if (lang === 'de') return 'Corniche Istanbul, Foto ' + name + ' (demnächst)';
    if (lang === 'en') return 'Corniche Istanbul, ' + name + ' photo (coming soon)';
    return 'Corniche İstanbul ' + name + ' fotoğrafı (yakında)';
  }

  // el.textContent = text yerine kullanılıyor: sadece İLK Text node'u
  // (nodeType 3) değiştirir, yanındaki dekoratif alt-elemanlara (ör. "+"
  // aç/kapa ikonu, ok işareti) dokunmaz. Elemanın hiç Text node'u yoksa
  // (boşsa) normal textContent ataması yapılır.
  function setTranslatedText(el, text) {
    for (var i = 0; i < el.childNodes.length; i++) {
      if (el.childNodes[i].nodeType === 3) { el.childNodes[i].nodeValue = text; return; }
    }
    el.textContent = text;
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang);

    var nodes = document.querySelectorAll('[data-tr]');
    for (var i = 0; i < nodes.length; i++) {
      setTranslatedText(nodes[i], pickLangText(nodes[i], lang));
    }
    var altNodes = document.querySelectorAll('[data-tr-alt]');
    for (var a = 0; a < altNodes.length; a++) {
      altNodes[a].setAttribute('alt', pickLangText(altNodes[a], lang, 'alt'));
    }
    var ariaNodes = document.querySelectorAll('[data-tr-aria]');
    for (var r = 0; r < ariaNodes.length; r++) {
      ariaNodes[r].setAttribute('aria-label', pickLangText(ariaNodes[r], lang, 'aria'));
    }
    var contentNodes = document.querySelectorAll('[data-tr-content]');
    for (var c = 0; c < contentNodes.length; c++) {
      contentNodes[c].setAttribute('content', pickLangText(contentNodes[c], lang, 'content'));
    }
    var titleNodes = document.querySelectorAll('[data-tr-title]');
    for (var t = 0; t < titleNodes.length; t++) {
      titleNodes[t].setAttribute('title', pickLangText(titleNodes[t], lang, 'title'));
    }

    var buttons = document.querySelectorAll('[data-lang]');
    for (var j = 0; j < buttons.length; j++) {
      var b = buttons[j];
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    }
  }

  function initLangSwitch() {
    applyLang(getLang());
    var buttons = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (e) {
        e.preventDefault();
        var lang = this.getAttribute('data-lang');
        if (lang === getLang()) return;
        setLang(lang);
        // madde Faz C — proje/ürün/galeri verisi (projects-data.js vb.)
        // sayfa yüklenirken BİR KERE basılıyor, applyLang() onu yeniden
        // kurmuyor; sayfa yenilenince her şey ilk andan doğru dilde gelir.
        window.location.reload();
      });
    }
  }

  /* ---------------- breadcrumb (madde 5 ve 11) ----------------
     madde 5 (2026-12-10 müşteri revizyonu) — görsel breadcrumb artık
     header'da, logonun yanında ("Logo | Projeler / Konut") — "Ana Sayfa"
     metni GÖRÜNMÜYOR (logo zaten ana sayfaya gidiyor, tekrar yazmaya gerek
     yok). Google için gerçek BreadcrumbList (Ana Sayfa dahil, tam hiyerarşi)
     ayrı bir <script type="application/ld+json"> olarak <head>'e ekleniyor —
     sayfada görünmez, sadece yapılandırılmış veri. */
  function renderBreadcrumb(mount, crumbs) {
    // madde 3 (2026-12-14, 2. tur müşteri talimatı; 2026-12-17 DE eklendi) —
    // seçili dil TR olmayınca breadcrumb artık c.tr'de sabit kalmıyor; her
    // crumb data-tr/data-en/data-de ile basılıyor, initLangSwitch() bu
    // fonksiyondan SONRA çalıştığı için (bkz. DOMContentLoaded sırası)
    // applyLang() [data-tr]'li her elemanı zaten kapsıyor — ayrıca bir
    // dil-değiştirme kancası eklemeye gerek yok. c.en/c.de verilmemişse
    // (ör. proje adı gibi özel isimler) TR'de kalır.
    var html = crumbs.map(function (c, i) {
      var isLast = i === crumbs.length - 1;
      var en = c.en || c.tr;
      var de = c.de || en;
      if (c.href && !isLast) return '<a href="' + c.href + '" data-tr="' + c.tr + '" data-en="' + en + '" data-de="' + de + '">' + c.tr + '</a>';
      return '<span class="bc-current" data-tr="' + c.tr + '" data-en="' + en + '" data-de="' + de + '">' + c.tr + '</span>';
    }).join('<span class="bc-sep">/</span>');
    mount.innerHTML = html;
  }

  function injectBreadcrumbJsonLd(crumbs) {
    var items = crumbs.map(function (c, i) {
      var a = document.createElement('a');
      a.href = c.href || window.location.href;
      return { '@type': 'ListItem', position: i + 1, name: c.tr, item: a.href };
    });
    var data = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
    var script = document.getElementById('bc-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'bc-jsonld';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  // customCrumbs verilirse (proje-detay, proje yüklendikten sonra kendi
  // kategorisini/adını bildirir) doğrudan onlar kullanılır; verilmezse
  // sayfanın data-page / data-bc-label / ?kategori bilgisinden otomatik
  // kurulur. Ana sayfada [data-breadcrumb] elemanı yok, fonksiyon no-op.
  // "Ana Sayfa" crumb'ı her zaman listenin başında tutulur (JSON-LD/schema
  // için) ama görsel render'a (renderBreadcrumb) verilmeden ÇIKARILIR.
  function initBreadcrumb(customCrumbs) {
    var mount = document.querySelector('[data-breadcrumb]');
    if (!mount) return;
    var crumbs = [{ tr: 'Ana Sayfa', en: 'Home', de: 'Startseite', href: '../index.html' }];
    if (customCrumbs) {
      crumbs = crumbs.concat(customCrumbs);
      renderBreadcrumb(mount, crumbs.slice(1));
      injectBreadcrumbJsonLd(crumbs);
      return;
    }
    // proje-detay kendi breadcrumb'ını initProjectDetail içinde (proje
    // yüklendikten sonra, kategori+ad belliyken) kuruyor — burada atlanır.
    if (document.querySelector('[data-project-detail]')) return;

    var page = document.body.getAttribute('data-page');
    var bcLabel = document.body.getAttribute('data-bc-label');
    var staticMap = {
      hakkimizda: { tr: 'Hakkımızda', en: 'About Us', de: 'Über uns' },
      hizmetlerimiz: { tr: 'Hizmetlerimiz', en: 'Services', de: 'Leistungen' },
      showroom: { tr: 'Showroom', en: 'Showroom', de: 'Showroom' },
      iletisim: { tr: 'İletişim', en: 'Contact', de: 'Kontakt' },
      markalar: { tr: 'Çalıştığımız Markalar', en: 'Our Brands', de: 'Unsere Marken' }
    };
    // bcLabel sadece TR geliyor (data-bc-label) — İngilizce/Almanca karşılığı
    // burada aranıyor. Site genelinde zaten kurulu karşılıklarıyla AYNI
    // (ring-categories.js/hizmetlerimiz h3, dil paketi No 1-24/266-274),
    // yeni çeviri uydurulmadı.
    var BC_LABEL_EN = {
      'Aksesuar': 'Accessories',
      'Aydınlatma': 'Lighting',
      'Özel Tasarım Mobilya': 'Bespoke Furniture',
      'Sanat': 'Art',
      'Tekstil': 'Textiles',
      'Çocuk Odaları': "Kids' Rooms",
      'Yat & Marin': 'Yacht & Marine'
    };
    var BC_LABEL_DE = {
      'Aksesuar': 'Accessoires',
      'Aydınlatma': 'Beleuchtung',
      'Özel Tasarım Mobilya': 'Maßgefertigte Möbel',
      'Sanat': 'Kunst',
      'Tekstil': 'Textilien',
      'Çocuk Odaları': 'Kinderzimmer',
      'Yat & Marin': 'Yachten & Maritimes'
    };

    if (page === 'koleksiyon') {
      crumbs.push({ tr: 'Koleksiyon', en: 'Collection', de: 'Kollektion', href: '../koleksiyon/index.html' });
      if (bcLabel) crumbs.push({ tr: bcLabel, en: BC_LABEL_EN[bcLabel], de: BC_LABEL_DE[bcLabel] });
    } else if (page === 'projeler') {
      if (bcLabel) {
        // ör. Çocuk Odaları — kendi sayfası, Projeler'in altında.
        crumbs.push({ tr: 'Projeler', en: 'Projects', de: 'Projekte', href: '../projeler/index.html' });
        crumbs.push({ tr: bcLabel, en: BC_LABEL_EN[bcLabel], de: BC_LABEL_DE[bcLabel] });
      } else {
        var kat = categoryParam();
        if (kat && kat !== 'tumu') {
          var cat = (window.CORNICHE_CATEGORIES || []).filter(function (c) { return c.id === kat; })[0];
          crumbs.push({ tr: 'Projeler', en: 'Projects', de: 'Projekte', href: '../projeler/index.html' });
          if (cat) crumbs.push({ tr: cat.tr, en: cat.en, de: cat.de });
        } else {
          crumbs.push({ tr: 'Projeler', en: 'Projects', de: 'Projekte' });
        }
      }
    } else if (staticMap[page]) {
      crumbs.push(staticMap[page]);
    } else {
      return; // bilinmeyen sayfa tipi — breadcrumb basılmıyor.
    }
    renderBreadcrumb(mount, crumbs.slice(1));
    injectBreadcrumbJsonLd(crumbs);
  }

  /* ---------------- genel lightbox (madde 9) ----------------
     proje-detay.html ve cocuk-odalari.html kendi .lightbox'ını/JS'ini zaten
     kuruyor (galeri sırası/indeksleri özel) — bu fonksiyon SADECE sayfada
     henüz .lightbox yoksa çalışır, kendi markup'ını oluşturur ve site
     genelinde kalan "gerçek fotoğraf ama lightbox'a bağlı değil" yerleri
     (Hakkımızda showroom/about fotoğrafı, koleksiyon ürün kartları vb.)
     kapsar. Navigasyon linki olan kartlara (proje/koleksiyon önizleme
     kartları, Basında Biz kapakları — <a> içindeler) KASITLI olarak
     dokunmuyor, onlar olduğu gibi ilgili sayfaya/PDF'e gitmeye devam ediyor. */
  function initGenericLightbox() {
    if (document.querySelector('.lightbox')) return; // zaten var (özel sayfa)
    var selector = '.about-photo img, .product-photo-inner img';
    var candidates = Array.prototype.slice.call(document.querySelectorAll(selector)).filter(function (img) {
      return !img.closest('a');
    });
    if (!candidates.length) return;

    var lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.innerHTML = '<button class="lightbox-close" aria-label="' + L({ tr: 'Kapat', en: 'Close', de: 'Schließen' }) + '">×</button>' +
      '<button class="lightbox-nav lightbox-prev" aria-label="' + L({ tr: 'Önceki', en: 'Previous', de: 'Zurück' }) + '">‹</button>' +
      '<img src="" alt="">' +
      '<button class="lightbox-nav lightbox-next" aria-label="' + L({ tr: 'Sonraki', en: 'Next', de: 'Weiter' }) + '">›</button>';
    document.body.appendChild(lightbox);

    var lbImg = lightbox.querySelector('img');
    var cur = 0;
    function show(i) {
      cur = (i + candidates.length) % candidates.length;
      lbImg.src = candidates[cur].src;
      lbImg.alt = candidates[cur].alt || '';
    }
    candidates.forEach(function (img, i) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () { show(i); lightbox.classList.add('is-open'); });
    });
    lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
      lightbox.classList.remove('is-open');
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) lightbox.classList.remove('is-open');
    });
    lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { show(cur - 1); });
    lightbox.querySelector('.lightbox-next').addEventListener('click', function () { show(cur + 1); });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') lightbox.classList.remove('is-open');
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
    (function () {
      var startX = 0, startY = 0, tracking = false;
      lightbox.addEventListener('touchstart', function (e) {
        if (!e.touches || !e.touches.length) return;
        tracking = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      lightbox.addEventListener('touchend', function (e) {
        if (!tracking) return;
        tracking = false;
        var t = e.changedTouches && e.changedTouches[0];
        if (!t) return;
        var dx = t.clientX - startX;
        var dy = t.clientY - startY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          if (dx < 0) show(cur + 1); else show(cur - 1);
        }
      }, { passive: true });
    })();
  }

  /* ================================================================
     ANA SAYFA HALKASI — GSAP tabanlı (bkz. git geçmişi 4150e09, site/script.js
     "Showcase ring" ve "mobile ring" bölümleri; ScrollTrigger pin/scrub
     mekaniği 2026-11-15'te kaldırıldı — müşteri geri bildirimi: dönüş sayfa
     scroll'una bağlıyken bir "limiti" oluyordu ve ikisi birbirine karışıyordu).
     Masaüstü/tablet tarafı kavisli, dilimli kartlardan oluşan bir halka; imleç
     halka alanındayken fare tekerleği halkayı döndürür (initWheelRotate),
     dışarıdayken sayfa normal kayar. Mobil tarafı dokunup sürükleyerek
     döndürülen düz kartlı küçük bir atlıkarınca (dokunulmadı). Masaüstü halka
     ayrıca viewport'a otomatik sığdırılır (fitToViewport) — kartlar+etiketler
     hiçbir ekran yüksekliğinde taşmaz/scroll gerektirmez. İkisi de aynı
     kategori verisini (window.CORNICHE_RING_CATEGORIES, yoksa
     window.CORNICHE_CATEGORIES) kullanır; tıklanan/seçilen kart kendi `link`
     alanına (veya projeler/index.html?kategori=X'e) götürür.
     ================================================================ */

  var RING_DEG = Math.PI / 180;

  // Halka kartı proje mi koleksiyon mu? link'e göre (koleksiyon/ önekiyle
  // başlıyorsa koleksiyon) — masaüstü ve mobil önizleme metni ikisi de bunu
  // kullanıyor (müşteri geri bildirimi, 2026-12-18: "Projeleri incele +"
  // koleksiyon kartlarında da sabit kalıyordu).
  function isRingKoleksiyon(cat) {
    return (cat.link || '').indexOf('koleksiyon/') === 0;
  }
  var RING_EYEBROW_PROJELER = { tr: 'Projeler', en: 'Projects', de: 'Projekte' };
  var RING_EYEBROW_KOLEKSIYON = { tr: 'Koleksiyon', en: 'Collection', de: 'Kollektion' };
  var RING_CTA_PROJELERI_INCELE = { tr: 'Projeleri incele', en: 'Explore projects', de: 'Projekte ansehen' };
  var RING_CTA_KOLEKSIYONU_INCELE = { tr: 'Koleksiyonu incele', en: 'Explore the collection', de: 'Kollektion ansehen' };

  /* ---- masaüstü / tablet: kavisli, dilimli halka (dönüş artık fare tekerleğiyle) ---- */
  function initHeroRingDesktop(ring, categories) {
    if (!window.gsap) return;

    var scene = ring.querySelector('.ring-scene');
    var scaleWrap = ring.querySelector('.ring-scale');
    var gallery = ring.querySelector('.ring-gallery');
    var ellipseLine = ring.querySelector('.ring-ellipse');
    var centerWrap = ring.querySelector('.ring-center');
    var previewCat = ring.querySelector('.ring-preview-cat');
    var previewTitle = ring.querySelector('.ring-preview-title');
    var previewLink = ring.querySelector('.ring-preview-link');
    var previewImg = ring.querySelector('.ring-preview-img');
    if (!scene || !gallery) return;

    // Madde (2026-12-10 müşteri revizyonu — "halkadaki kartlarda fotoğrafın
    // tamamı görünsün, 3B modeli bozma"): SEGMENTS eskiden 8'di — kart
    // fotoğrafı CURVE_R yarıçaplı küçük bir silindire "sarılsın" diye 8 dikim
    // şeride bölünüp her biri ayrı rotateY+translateZ ile fanlanıyordu. Bu
    // fan matematiği (arc-length yaklaşıklığı + güçlü perspective:1600px
    // kombinasyonu) segmentler arasında gerçek boşluklar bırakıyordu — kartın
    // KENDİ elips-üstü rotationY'si sıfır olsa bile (ör. "Villa" kartı),
    // sorun segment fan'ındaydı, kartın 3B dönüşünde değil. SEGMENTS=1 ile
    // fotoğraf artık tek düz kare (dilimsiz) — kartın kendisi elips üzerinde
    // eskisi gibi döner/yer değiştirir (TURN, DEPTH, scale hiçbiri
    // değişmedi), fotoğraf da kartla birlikte doğal şekilde hafif
    // öne/arkaya döner (gerçek bir çerçeveli fotoğrafın eğilmesi gibi) —
    // artık boşluk/şerit yok, kırpılma yok.
    var SEGMENTS = 1;
    var CURVE_R = 620;     // kartın sarıldığı silindirin yarıçapı (SEGMENTS=1 iken etkisiz, zararsız)
    var DEPTH = 330;       // halkanın arka tarafı ne kadar geride durur
    var TURN = 22;         // halkanın yanlarındaki kart dönüş açısı
    var LABEL_GAP = 30;
    // HOVER_SCALE 1.04 = kart hover'da %4 büyür (2026-11-15 ikinci tur,
    // Emel Hanım talimatı — eski değer 1.08'di).
    var HOVER_LIFT = 14, HOVER_SCALE = 1.04;
    var SIBLING_DIM = 0.6; // hover'da diğer kartların ek soluklaşma çarpanı
    var HOVER_TRANSITION = 0.3; // saniye — hover'da kart/çizgi geçiş süresi
    var PARALLAX = 4;
    var ARC_STEPS = 1440;
    // Header altı / köşe linkleri üstü güvenli payları — geometry() (merkezi
    // dengelemek için) ve fitToViewport() (taşmayı önlemek için) AYNI
    // değerleri kullanıyor, bkz. her ikisindeki yorumlar.
    var HEADER_H = 96; // bkz. --header-h (masaüstü, madde 7 2026-12-10: 88->96)
    var TOP_PAD = 24;
    var BOTTOM_PAD = 64; // alt köşe linkleri için pay
    var SIDE_PAD = 32;    // sol/sağ kenar güvenlik payı (yatay taşma kontrolü)

    var isTabletNow = false;
    var showRx = 640, showRy = 190;
    var centerYFrac = 0.55; // geometry() tarafından her yüklemede/resize'da yeniden hesaplanır
    var arcTable = null, arcTotal = 0, arcTop = 0;
    var items = [];
    var hovered = null;
    var ringRot = 0;
    // 2026-12-15 müşteri revizyonu (madde 2b) — halka kendiliğinden döner.
    // Tam tur ~90 saniye (AUTO_ROTATE_DEG_PER_SEC = 360/90). Kaydırmayla
    // ilgisi yok (15 Kasım'da kaldırılan eski scroll-bağlı dönüşten farklı).
    var AUTO_ROTATE_DEG_PER_SEC = 360 / 90;
    var AUTO_ROTATE_RESUME_DELAY = 3000; // ms — fare/dokunma bırakılınca bekleme
    var autoRotatePaused = false;
    var autoRotateResumeTimer = null;

    function buildArcTable() {
      arcTable = new Float64Array(ARC_STEPS + 1);
      var prevX = showRx, prevY = 0, total = 0;
      for (var s = 1; s <= ARC_STEPS; s++) {
        var a = (s / ARC_STEPS) * Math.PI * 2;
        var x = Math.cos(a) * showRx, y = Math.sin(a) * showRy;
        total += Math.hypot(x - prevX, y - prevY);
        arcTable[s] = total;
        prevX = x; prevY = y;
      }
      arcTotal = total;
      arcTop = arcTable[Math.round((270 / 360) * ARC_STEPS)] / arcTotal;
    }

    function angleAtArc(t) {
      if (!arcTable || !arcTotal) return t * 360;
      var want = ((((t % 1) + 1) % 1)) * arcTotal;
      var lo = 0, hi = ARC_STEPS;
      while (lo < hi) {
        var mid = (lo + hi) >> 1;
        if (arcTable[mid] < want) lo = mid + 1; else hi = mid;
      }
      return (lo / ARC_STEPS) * 360;
    }

    function geometry() {
      var vw = window.innerWidth, vh = window.innerHeight;
      // Bölüm artık sabit min/max px'e değil, doğrudan gerçek viewport
      // yüksekliğine eşitleniyor — "1440/1280/1024'te halka sığmıyor" sorunu,
      // eski min-height:760px'in kısa pencerelerde viewport'tan uzun bir
      // section'a zorlamasından kaynaklanıyordu (bkz. fitToViewport, aşağıda).
      var vhSafe = Math.max(vh, 480);
      ring.style.height = vhSafe + 'px';
      isTabletNow = window.matchMedia('(min-width: 768px) and (max-width: 1023px)').matches;
      // Yarıçaplar büyütüldü (eski: vw*.39/700, vh*.27/260) — halka artık
      // viewport'u daha agresif dolduruyor; taşma riski fitToViewport()'un
      // hem dikey hem yatay sınırlara göre küçültmesiyle karşılanıyor (bkz.
      // aşağıda), o yüzden burada büyük tutmak güvenli.
      showRx = Math.min(vw * 0.46, 860);
      var CENTER_HALF_H = 150;  // logo (~220) + boşluk (20) + etiket cümlesi, yaklaşık yarısı
      var CARD_HALF_H = 65;     // en yakın kartın (h=120, ~1.08 ölçek) yaklaşık yarı yüksekliği
      var CENTER_CARD_GAP = 24;
      var showRyMin = CENTER_HALF_H + CARD_HALF_H + CENTER_CARD_GAP;
      showRy = Math.max(showRyMin, Math.min(vh * 0.38, 370));

      // Halkanın düşey merkezi (--ring-cy) artık sabit %55 DEĞİL — header
      // altındaki güvenli alan (HEADER_H+TOP_PAD) ile köşe linklerinin
      // üstündeki güvenli alan (BOTTOM_PAD) arasındaki bandın tam ortası.
      // Sabit %55'te üst pay (112px) alt paydan (64px) büyük olduğu için
      // üstte hep kullanılmayan bir boşluk kalıyordu; ortalama alınca iki
      // taraf da eşit kullanılabilir alana sahip oluyor (fitToViewport bu
      // SIFIR fazlalık ilkesini koruyarak küçültüyor/büyütüyor).
      var topLimitPx = HEADER_H + TOP_PAD;
      var bottomLimitPx = vhSafe - BOTTOM_PAD;
      centerYFrac = ((topLimitPx + bottomLimitPx) / 2) / vhSafe;
      ring.style.setProperty('--ring-cy', (centerYFrac * 100).toFixed(2) + '%');

      if (ellipseLine) {
        ellipseLine.style.width = (showRx * 2) + 'px';
        ellipseLine.style.height = (showRy * 2) + 'px';
      }
      buildArcTable();
    }

    function build() {
      gallery.innerHTML = '';
      items.length = 0;
      categories.forEach(function (cat) {
        var w = cat.w, h = cat.h;
        if (isTabletNow) {
          // 6 kart da aynı boyutta (2026-11-15 ikinci tur, Emel Hanım
          // talimatı) — "Otel Projeleri" dahil kategoriler arasında artık
          // boyut/çerçeve rengi ayrımı yok.
          w = 140;
          h = 93;
        }
        var segW = w / SEGMENTS;
        var step = (segW / CURVE_R) * (180 / Math.PI);

        var el = document.createElement('a');
        el.className = 'ring-item';
        el.href = cat.link || ('projeler/index.html?kategori=' + cat.id);
        el.style.width = w + 'px';
        el.style.height = h + 'px';

        var cardEl = document.createElement('div');
        cardEl.className = 'ring-card3d';

        var face = document.createElement('div');
        face.className = 'ring-face';
        face.style.transform = 'translateZ(' + (-CURVE_R) + 'px)';
        var segs = [];
        for (var s = 0; s < SEGMENTS; s++) {
          var seg = document.createElement('div');
          seg.className = 'ring-seg';
          seg.style.width = (segW + 1) + 'px';
          seg.style.marginLeft = (-(segW + 1) / 2) + 'px';
          seg.style.left = '50%';
          var segAngle = (s - (SEGMENTS - 1) / 2) * step;
          seg.style.transform = 'rotateY(' + segAngle + 'deg) translateZ(' + CURVE_R + 'px)';
          // "shade" dilimin 3B ışık alma değeri (açıya göre); varsayılan/hover
          // soluklaştırma çarpanı bununla çarpılıp place()'te uygulanıyor
          // (bkz. DIM_DEFAULT/DIM_ACTIVE, aşağıda) — ikisi birden tek filter'da.
          var shade = 0.9 + 0.1 * Math.cos(segAngle * RING_DEG);
          segs.push({ el: seg, shade: shade });
          if (cat.img) {
            // Kartın tam fotoğrafı (w x h), her dilimde sadece kendi dikey
            // şeridi görünecek şekilde kaydırılıyor — dilimler silindire
            // sarılınca fotoğraf kavisli kartın üstünde bütün görünür.
            seg.style.backgroundImage = 'url(' + cat.img + ')';
            seg.style.backgroundSize = w + 'px ' + h + 'px';
            seg.style.backgroundPosition = (-(s * segW)) + 'px 0';
            seg.style.backgroundRepeat = 'no-repeat';
          } else {
            // Gerçek fotoğrafı olmayan kategoriler: spec'teki "görsel yer
            // tutucu kutu" rengi (--kart, antrasit), görsel icat edilmedi.
            seg.style.backgroundColor = 'var(--kart)';
          }
          face.appendChild(seg);
        }
        cardEl.appendChild(face);

        var label = document.createElement('span');
        label.className = 'ring-label';
        label.textContent = upperForLang(L(cat));

        el.appendChild(cardEl);
        el.appendChild(label);
        gallery.appendChild(el);

        items.push({ el: el, cardEl: cardEl, label: label, cat: cat, w: w, h: h, segs: segs });
      });
    }

    // Kart görsellerinin parlaklığı: varsayılan hepsi eşit oranda hafif soluk
    // (DIM_DEFAULT), hover/aktifte tam parlaklık (DIM_ACTIVE) — bkz. place().
    // 2026-12-15 müşteri revizyonu (madde 2a) — arkadaki kartlar/başlıkları
    // neredeyse kayboluyordu, eski 0.8 -> 0.9.
    var DIM_DEFAULT = 0.9, SAT_DEFAULT = 0.9;
    var DIM_ACTIVE = 1, SAT_ACTIVE = 1;

    // animate=true (hover değişimi) hareketi 300ms'de yumuşatır (gsap.to);
    // animate olmadan (sürekli tekerlek dönüşü/resize/ilk yerleşim) anlık
    // uygulanır (gsap.set) — performans için dönüş sırasında tween kuyruğu
    // oluşmasın.
    function place(animate) {
      var n = items.length || 1;
      var tween = animate ? gsap.to : gsap.set;
      var dur = animate ? HOVER_TRANSITION : 0;
      items.forEach(function (card, i) {
        var angle = angleAtArc(arcTop + i / n + ringRot / 360);
        var rad = angle * RING_DEG;
        var sin = Math.sin(rad), cos = Math.cos(rad);
        var z = sin * DEPTH;          // elipsin üst yarısı daha geride durur
        var near = (sin + 1) / 2;     // 0 uzak, 1 yakın
        var lifted = card === hovered;
        // Hover'da hovered olmayan kartlar hafifçe ek soluklaşır (2026-11-15
        // ikinci tur, Emel Hanım talimatı: "diğer kartlar hafif soluklaşır").
        // 2026-12-15 müşteri revizyonu (madde 2a) — arka kartlar çok silikti,
        // eski 0.42 + near*0.58 -> 0.7 + near*0.3 (uzak kartlar da görünür).
        var opacity = 0.7 + near * 0.3;
        if (hovered && !lifted) opacity *= SIBLING_DIM;

        tween(card.el, {
          duration: dur,
          xPercent: -50, yPercent: -50,
          x: cos * showRx,
          y: sin * showRy - (lifted ? HOVER_LIFT : 0),
          z: z,
          opacity: opacity
        });
        tween(card.cardEl, {
          duration: dur,
          rotationY: cos * TURN,
          scale: (0.74 + near * 0.34) * (lifted ? HOVER_SCALE : 1)
        });
        card.label.style.top = sin < 0
          ? (-LABEL_GAP) + 'px'
          : (card.h + LABEL_GAP - 14) + 'px';

        var dim = lifted ? DIM_ACTIVE : DIM_DEFAULT;
        var sat = lifted ? SAT_ACTIVE : SAT_DEFAULT;
        if (card.segs) {
          for (var si = 0; si < card.segs.length; si++) {
            var sg = card.segs[si];
            sg.el.style.filter = 'brightness(' + (sg.shade * dim).toFixed(3) + ') saturate(' + sat + ')';
          }
        }
      });
    }

    function setPreview(card) {
      if (!centerWrap) return;
      if (previewCat) previewCat.textContent = upperForLang(L(card.cat));
      if (previewTitle) previewTitle.textContent = L(card.cat);
      if (previewLink) {
        var ringKol = isRingKoleksiyon(card.cat);
        previewLink.textContent = L(ringKol ? RING_CTA_KOLEKSIYONU_INCELE : RING_CTA_PROJELERI_INCELE) + ' +';
        previewLink.setAttribute('href', card.cat.link || ('projeler/index.html?kategori=' + card.cat.id));
      }
      // item 11: cat.img varsa fotoğraf fade/scale ile beliriyor; yoksa
      // (Sanat/Tekstil, img:null) src hiç atanmıyor — CSS'teki [src]
      // seçicisi sayesinde img hiç görünmüyor, sadece metin kalıyor.
      if (previewImg) {
        if (card.cat.img) previewImg.setAttribute('src', card.cat.img);
        else previewImg.removeAttribute('src');
      }
      centerWrap.classList.add('show-preview');
    }
    function clearPreview() {
      if (centerWrap) centerWrap.classList.remove('show-preview');
    }

    scene.addEventListener('pointermove', function (e) {
      var under = document.elementFromPoint(e.clientX, e.clientY);
      var hit = under && under.closest('.ring-item');
      var card = null;
      if (hit) {
        for (var i = 0; i < items.length; i++) {
          if (items[i].el === hit) { card = items[i]; break; }
        }
      }
      if (card === hovered) return;
      if (hovered) hovered.el.classList.remove('is-active');
      hovered = card;
      if (hovered) hovered.el.classList.add('is-active');
      place(true);
      if (card) { setPreview(card); pauseAutoRotate(); } else { clearPreview(); scheduleAutoRotateResume(); }
    });
    scene.addEventListener('pointerleave', function () {
      if (!hovered) return;
      scheduleAutoRotateResume();
      hovered.el.classList.remove('is-active');
      hovered = null;
      place(true);
      clearPreview();
    });

    function initParallax() {
      window.addEventListener('mousemove', function (e) {
        var px = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        var py = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
        gsap.to(gallery, { rotationX: py * PARALLAX, rotationY: -px * PARALLAX, duration: 1, ease: 'power2.out', overwrite: 'auto' });
      });
    }

    /* ---- fare tekerleği ile döndürme ----
       Önceki ScrollTrigger (pin + scrub) dönüşü sayfa scroll pozisyonuna
       bağlıyordu: dönüşün bir "sonu" vardı ve sayfa kaydırma ile halka dönüşü
       birbirine karışıyordu. Artık tamamen bağımsız: imleç halka alanının
       (bu .hero-ring section'ı — ellipse, kartlar, köşe linkleri dahil)
       SINIRLARI İÇİNDEYKEN wheel olayı sayfayı kaydırmaz, halkayı döndürür
       (360° sınırsız, place() zaten % ile sarıyor). İmleç dışarıdayken normal
       sayfa scroll'u hiç etkilenmez — listener sadece ring elemanına bağlı,
       başka hiçbir şeye dokunulmuyor. */
    var WHEEL_SENS = 0.12;
    function initWheelRotate() {
      var pending = 0, raf = null;
      ring.addEventListener('wheel', function (e) {
        e.preventDefault();
        pending += (e.deltaY || e.deltaX);
        if (raf) return;
        raf = requestAnimationFrame(function () {
          ringRot += pending * WHEEL_SENS;
          pending = 0;
          raf = null;
          place();
        });
      }, { passive: false });
    }

    /* ---- viewport'a sığdırma ----
       Halkanın tamamı (en üstteki/alttaki kart + etiketi dahil) her zaman tek
       ekranda, scroll'suz görünmeli. Kartları+etiketleri gerçek konumlarından
       ölçüp (getBoundingClientRect) header ile alt köşe linkleri arasındaki
       kullanılabilir alana sığmıyorsa .ring-scale'i merkezden (%55, CSS
       transform-origin ile aynı nokta) küçültür. Doğal boyutta zaten
       sığıyorsa scale 1'de kalır — büyütme yapılmaz. */
    function fitToViewport() {
      if (!scaleWrap) return;
      scaleWrap.style.transform = 'scale(1)';
      var minTop = Infinity, maxBottom = -Infinity, minLeft = Infinity, maxRight = -Infinity;
      items.forEach(function (card) {
        var r1 = card.el.getBoundingClientRect();
        var r2 = card.label.getBoundingClientRect();
        if (r1.height) {
          minTop = Math.min(minTop, r1.top); maxBottom = Math.max(maxBottom, r1.bottom);
          minLeft = Math.min(minLeft, r1.left); maxRight = Math.max(maxRight, r1.right);
        }
        if (r2.height) {
          minTop = Math.min(minTop, r2.top); maxBottom = Math.max(maxBottom, r2.bottom);
          minLeft = Math.min(minLeft, r2.left); maxRight = Math.max(maxRight, r2.right);
        }
      });
      if (!isFinite(minTop)) return;

      var heroRect = ring.getBoundingClientRect();
      var topLimit = heroRect.top + HEADER_H + TOP_PAD;
      var bottomLimit = heroRect.bottom - BOTTOM_PAD;
      // geometry() ile AYNI dengelenmiş merkez (centerYFrac) kullanılıyor —
      // böylece üstte/altta kullanılabilir pay birbirine eşit, "üstte
      // kullanılmayan fazla boşluk" yapısal olarak oluşmuyor.
      var centerY = heroRect.top + heroRect.height * centerYFrac;

      var neededHalfV = Math.max(centerY - minTop, maxBottom - centerY);
      var availableHalfV = Math.min(centerY - topLimit, bottomLimit - centerY);
      if (availableHalfV <= 20) availableHalfV = 20; // aşırı kısa pencerede son çare
      var scaleV = Math.min(1, availableHalfV / neededHalfV);

      // Yatay taşma kontrolü: showRx büyütüldüğü için (bkz. geometry()) dar
      // pencerelerde kartlar viewport kenarlarını aşabilir — dikey skalaya
      // ek olarak yatay bir skala da hesaplanıp ikisinin küçüğü uygulanıyor.
      var centerX = heroRect.left + heroRect.width / 2;
      var neededHalfH = Math.max(centerX - minLeft, maxRight - centerX);
      var availableHalfH = Math.max(40, heroRect.width / 2 - SIDE_PAD);
      var scaleH = Math.min(1, availableHalfH / neededHalfH);

      var scale = Math.min(scaleV, scaleH);
      scaleWrap.style.transform = 'scale(' + scale.toFixed(4) + ')';
    }

    /* ---- merkez logo bloğuyla çakışmayı çöz ----
       showRy'yi merkezin/kartın yaklaşık yarı yükseklikleriyle sınırlamak
       sadece TAM üstteki/alttaki kartı (sin≈±1, x≈0) merkezden uzak tutuyor;
       kartlar eşit açıyla (360°/n, n=items.length — kategori sayısı değişse
       de otomatik yeniden hesaplanır) dağıldığı için üst/alt komşu kartlar
       hem x hem y'de orta değerler alıyor ve küçük elipslerde (dar viewport)
       merkez kutusunun köşelerine giriyor. Analitik olarak çözmek yerine gerçek konumları
       ölçüp (getBoundingClientRect) merkezle kesişen en küçük eksendeki
       girişim miktarınca elipsi büyüterek birkaç adımda çakışmayı sıfırlıyor
       — büyüyen elips daha sonra fitToViewport() tarafından viewport'a
       orantılı küçültülüyor (çakışmasızlık oran olarak korunuyor). */
    function resolveCenterOverlap() {
      var centerBox = centerWrap && centerWrap.querySelector('.ring-center-default');
      if (!centerBox) return;
      for (var iter = 0; iter < 16; iter++) {
        var c = centerBox.getBoundingClientRect();
        var worst = 0;
        items.forEach(function (card) {
          var r = card.el.getBoundingClientRect();
          var ox = Math.min(r.right, c.right) - Math.max(r.left, c.left);
          var oy = Math.min(r.bottom, c.bottom) - Math.max(r.top, c.top);
          if (ox > 0 && oy > 0) worst = Math.max(worst, Math.min(ox, oy));
        });
        if (worst <= 0.5) break;
        showRx += worst * 0.6;
        showRy += worst * 0.6;
        if (ellipseLine) {
          ellipseLine.style.width = (showRx * 2) + 'px';
          ellipseLine.style.height = (showRy * 2) + 'px';
        }
        buildArcTable();
        place();
      }
    }

    /* ---- kendiliğinden dönüş (madde 2b, 2026-12-18 düzeltmesi) ----
       Fare bir KARTIN üstüne gelince durur, karttan çıkınca 3 saniye sonra
       devam eder (pauseAutoRotate/scheduleAutoRotateResume artık scene'in
       pointermove/pointerleave'inde hovered kart değişimine bağlı — eskiden
       tüm .hero-ring section'ına (neredeyse tüm ekran) bağlıydı, bu yüzden
       fare karttan kenara çekilince pointerleave hiç tetiklenmiyor, dönüş
       sayfa yenilenene kadar kalıcı duruyordu). Tekerlekle döndürme zaten
       sadece fare ringin üstündeyken tetiklendiği için bu durumda da
       otomatik olarak duraklamış oluyor — iki mekanizma çakışmıyor. Sekme
       arka plandayken (document.hidden) ve prefers-reduced-motion'da hiç
       çalışmıyor (bu ikincisi çağıran if bloğunda zaten engelleniyor). */
    function pauseAutoRotate() {
      autoRotatePaused = true;
      if (autoRotateResumeTimer) { clearTimeout(autoRotateResumeTimer); autoRotateResumeTimer = null; }
    }
    function scheduleAutoRotateResume() {
      if (autoRotateResumeTimer) clearTimeout(autoRotateResumeTimer);
      autoRotateResumeTimer = setTimeout(function () {
        autoRotatePaused = false;
        autoRotateResumeTimer = null;
      }, AUTO_ROTATE_RESUME_DELAY);
    }
    function initAutoRotate() {
      var lastTs = null;
      requestAnimationFrame(function tick(ts) {
        if (lastTs == null) lastTs = ts;
        var dt = ts - lastTs;
        lastTs = ts;
        if (!autoRotatePaused && !document.hidden) {
          ringRot += AUTO_ROTATE_DEG_PER_SEC * (dt / 1000);
          place();
        }
        requestAnimationFrame(tick);
      });
    }

    geometry();
    build();
    place();
    resolveCenterOverlap();
    fitToViewport();

    if (!prefersReducedMotion) {
      initWheelRotate();
      initParallax();
      initAutoRotate();
    }

    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        geometry();
        build();
        place();
        resolveCenterOverlap();
        fitToViewport();
      }, 150);
    });
  }

  /* ---- mobil: "yarım ay" dokunup sürükle-döndür carousel ---- */
  function initHeroRingMobile(section, categories) {
    if (!window.gsap) return;

    var wrap = section.querySelector('.mobile-ring-wrap');
    var hitbox = section.querySelector('.mobile-ring-hitbox');
    var cardsWrap = section.querySelector('.mobile-ring');
    var mrpCat = section.querySelector('.mrp-cat');
    var mrpTitle = section.querySelector('.mrp-title');
    var mrpView = section.querySelector('.mrp-view');
    var mrpDots = section.querySelector('[data-mrp-dots]');
    if (!wrap || !hitbox || !cardsWrap) return;

    // 2026-12-15 müşteri revizyonu (2. tur, "gülümseme" düzeni) — kartlar HİÇ
    // eğilmiyor (rotation yok), gerçek bir dairenin (yarıçap RADIUS = ekran
    // genişliğinin %60'ı) ALT yayı üstünde diziliyorlar: öndeki (pos=0) 0°,
    // yanındakiler (pos=±1) ±34°, en uçtakiler (pos=±2) ±54° — trigonometriyle
    // (sin/cos) konumlanıyor, eski pow(absPos,1.15)*RISE yaklaşıklaması değil.
    // Sadece 5 kart ekranda (VISIBLE_RANGE=2: -2,-1,0,1,2). Sürükleme/
    // eylemsizlik/oto-dönüş fiziği (ringRot/currentRotation/targetRotation/
    // velocity lerp) eski koddan aynen taşındı — kanıtlanmış, sadece
    // geometry()/place() içindeki yerleşim formülü değişti.
    var VISIBLE_RANGE = 2;    // bu kadar "pos" biriminden uzak kartlar render edilmez (5 kart)
    var RADIUS = 0;           // geometry()'de ekran genişliğine göre hesaplanır
    var DRAG_SPEED = 0.6;     // geometry()'de stepPx'e göre yeniden hesaplanıyor
    var dotEls = [];

    // Öndeki kart 0°/en büyük/en altta; pos=±1 → ±34°, pos=±2 → ±54° —
    // aradaki değerler (sürükleme sırasında) bu üç nokta arasında lineer
    // enterpole ediliyor. Aynı fonksiyon ölçek (1 / 0.5 / 0.36) ve opaklık
    // (1 / .92 / .75) için de kullanılıyor — müşterinin verdiği üç kademeli
    // ölçüler.
    function falloff(absPos, v0, v1, v2) {
      if (absPos <= 1) return v0 + (v1 - v0) * absPos;
      if (absPos <= 2) return v1 + (v2 - v1) * (absPos - 1);
      return v2;
    }

    var INC = 360 / categories.length;
    var cardW = 0, cardH = 0, stepPx = 0;
    var ringRot = 0, currentRotation = 0, targetRotation = 0, velocity = 0, dragging = false;
    var items = [];
    var selected = null;

    // madde 2 (2026-12-16, telefon revizyonu) — eski oto-dönüş HER KAREDE
    // targetRotation'a küçük bir pay ekleyerek sürekli/yavaşça sürüklüyordu;
    // bu yüzden halka INC'nin (kart aralığı açısı) tam katında neredeyse hiç
    // durmuyordu — "yarım adım kaymış" görünüm ve sol/sağ asimetri (±1/±2
    // kart farklı yükseklikte) buradan geliyordu (angleRad formülü kendisi
    // simetrik — sadece TAM katlarda, ringRot=k*INC iken simetrik sonuç
    // veriyor). Artık "adım + bekle" modeli: her DWELL_MS'de bir TEK kart
    // ileri (goToItem, sürükleme bırakınca kullanılanın AYNISI) — mevcut
    // yumuşak lerp (tick() içindeki currentRotation += ... * 0.18) zaten
    // hedefe güzelce kayıp orada TAM olarak dinleniyor (sonraki adıma kadar).
    // Kart başına bekleme sabit (DWELL_MS) — eskiden toplam tur süresi
    // (~90sn) kategori sayısına bölünerek hesaplanıyordu, 12 kartla bu
    // 7,5sn/kart ediyordu ve gerçek telefonda "dönmüyormuş gibi" hissettirdi
    // (müşteri geri bildirimi, 2026-12-18). Artık sabit ~3,5sn/kart — kart
    // sayısı değişse de bekleme aynı kalır, toplam tur süresi değişir.
    // Dokununca durur, bırakınca VEYA sayfa kaydırılınca 3 saniye sonra
    // devam eder, kalıcı durmaz.
    var AUTO_ROTATE_DWELL_MS = 3500;
    var AUTO_ROTATE_RESUME_DELAY = 3000;
    var autoRotatePaused = false;
    var autoRotateResumeTimer = null;
    var autoRotateInterval = null;
    function stepAutoRotate() {
      if (autoRotatePaused || document.hidden || dragging) return;
      var n = items.length || 1;
      var idx = Math.round(-currentRotation / INC);
      idx = ((idx % n) + n) % n;
      goToItem(items[(idx + 1) % n]);
    }
    function pauseAutoRotate() {
      autoRotatePaused = true;
      if (autoRotateResumeTimer) { clearTimeout(autoRotateResumeTimer); autoRotateResumeTimer = null; }
    }
    function scheduleAutoRotateResume() {
      if (autoRotateResumeTimer) clearTimeout(autoRotateResumeTimer);
      autoRotateResumeTimer = setTimeout(function () {
        autoRotatePaused = false;
        autoRotateResumeTimer = null;
      }, AUTO_ROTATE_RESUME_DELAY);
    }

    function build() {
      cardsWrap.innerHTML = '';
      items.length = 0;
      categories.forEach(function (cat, i) {
        var el = document.createElement('div');
        el.className = 'mr-item';

        var card = document.createElement('div');
        card.className = 'mr-card';

        var a = document.createElement('a');
        a.href = cat.link || ('projeler/index.html?kategori=' + cat.id);
        a.tabIndex = -1; // dokunma/tıklama hitbox üzerinden JS ile yönetiliyor — gerçek href SEO/ekran okuyucu için kalıyor

        if (cat.img) {
          var media = document.createElement('div');
          media.className = 'mr-card-media';
          var img = document.createElement('img');
          img.src = cat.img;
          img.alt = 'Corniche İstanbul ' + L(cat);
          img.loading = 'lazy';
          media.appendChild(img);
          a.appendChild(media);
        } else {
          var ph = document.createElement('div');
          ph.className = 'img-ph mr-card-img';
          ph.setAttribute('role', 'img');
          ph.setAttribute('aria-label', photoSoonAria(L(cat)));
          ph.innerHTML = '<span>' + L(cat) + '</span>';
          a.appendChild(ph);
        }

        card.appendChild(a);
        el.appendChild(card);
        cardsWrap.appendChild(el);

        items.push({ el: el, card: card, cat: cat, index: i });
      });
      buildDots();
    }

    function buildDots() {
      if (!mrpDots) return;
      mrpDots.innerHTML = '';
      dotEls = items.map(function () {
        var d = document.createElement('span');
        d.className = 'mrp-dot';
        mrpDots.appendChild(d);
        return d;
      });
    }

    function geometry() {
      var W = wrap.clientWidth, H = wrap.clientHeight;
      RADIUS = W * 0.6;
      cardW = Math.max(120, W * 0.58); // öndeki kart: ekran genişliğinin %58'i
      cardH = cardW * 0.75;            // 4:3
      stepPx = cardW * 0.62;
      DRAG_SPEED = INC / stepPx;
      // cardsWrap'ın yerel (0,0) orijini dairenin MERKEZİ — öndeki kart
      // merkezden RADIUS kadar aşağıda, kartın alt kenarı wrap altından 26px
      // yukarıda kalsın diye orijin wrap altından (26 + RADIUS + cardH/2) px
      // yukarıya konuluyor.
      var originBottom = 26 + RADIUS + cardH / 2;
      cardsWrap.style.bottom = originBottom + 'px';
      items.forEach(function (it) {
        it.el.style.width = cardW + 'px';
        it.el.style.height = cardH + 'px';
        gsap.set(it.el, { xPercent: -50, yPercent: -50, rotation: 0 });
      });
    }

    function place() {
      items.forEach(function (it) {
        var angle = it.index * INC + ringRot;
        var a = ((angle % 360) + 540) % 360 - 180; // (-180, 180]
        var pos = a / INC;                         // "kart indexi" cinsinden imzalı mesafe
        var absPos = Math.abs(pos);
        // madde 2 (2026-12-16, telefon revizyonu) — kategori sayısı 360'ı tam
        // bölmediğinde (ör. 11 kategori → INC=32.727...) kayan nokta
        // yuvarlaması absPos'u tam ±2 sınırında bazen 2.0000001 yapıyordu;
        // bu da bir uçtaki kartı gizleyip (sol/sağ ASİMETRİK görünüm) diğer
        // uçtakini göstermeye devam ediyordu. Küçük bir tolerans ekliyoruz.
        var visible = absPos <= VISIBLE_RANGE + 1e-6;
        it.el.style.display = visible ? '' : 'none';
        if (!visible) return;
        var sign = pos < 0 ? -1 : 1;
        var angleRad = falloff(absPos, 0, 34, 54) * sign * Math.PI / 180;
        var scale = falloff(absPos, 1, 0.5, 0.36);
        var opacity = falloff(absPos, 1, 0.92, 0.75);
        gsap.set(it.el, {
          x: RADIUS * Math.sin(angleRad),
          y: RADIUS * Math.cos(angleRad),
          scale: scale,
          opacity: opacity,
          zIndex: Math.round(100 - absPos * 10)
        });
      });
    }

    function nearest() {
      var n = items.length || 1;
      var idx = Math.round(-ringRot / INC);
      idx = ((idx % n) + n) % n;
      return items[idx];
    }

    function updatePreview(card) {
      var kol = isRingKoleksiyon(card.cat);
      if (mrpCat) mrpCat.textContent = upperForLang(L(kol ? RING_EYEBROW_KOLEKSIYON : RING_EYEBROW_PROJELER));
      if (mrpTitle) mrpTitle.textContent = L(card.cat);
      if (mrpView) {
        mrpView.textContent = L(kol ? RING_CTA_KOLEKSIYONU_INCELE : RING_CTA_PROJELERI_INCELE) + ' +';
        mrpView.setAttribute('href', card.cat.link || ('projeler/index.html?kategori=' + card.cat.id));
      }
      dotEls.forEach(function (d, i) { d.classList.toggle('is-active', i === card.index); });
    }

    function updateSelection() {
      var card = nearest();
      if (card === selected) return;
      if (selected) selected.card.classList.remove('is-selected');
      selected = card;
      selected.card.classList.add('is-selected');
      updatePreview(card);
    }

    function tick() {
      if (!dragging) {
        targetRotation += velocity;
        velocity *= 0.92;
        if (Math.abs(velocity) < 0.01) velocity = 0;
      }
      currentRotation += (targetRotation - currentRotation) * 0.18;
      ringRot = currentRotation;
      place();
      updateSelection();
      requestAnimationFrame(tick);
    }

    // madde 4 (2026-12-15) — hitbox tüm dokunma/sürükleme olaylarını üstten
    // yakaladığı için (z-index:5, kartların üstünde) kartlardaki <a href>
    // hiçbir zaman gerçek bir tıklama almıyordu — "kartlara dokununca hiçbir
    // sayfa açılmıyor" hatasının kök nedeni buydu. Artık pointerdown anında
    // hitbox'ı GEÇİCİ olarak pointer-events:none yapıp elementFromPoint ile
    // altındaki gerçek .mr-item'ı buluyoruz; pointerup'ta eğer hiç (veya çok
    // az) sürüklenmişse bu tıklama olarak sayılıyor: öndeki karta dokunulduysa
    // sayfaya git, yandaki karta dokunulduysa onu öne getir.
    var TAP_THRESHOLD = 6; // px — bunun altı sürükleme değil dokunma sayılır

    function findItemFromPoint(x, y) {
      var prevPE = hitbox.style.pointerEvents;
      hitbox.style.pointerEvents = 'none';
      var el = document.elementFromPoint(x, y);
      hitbox.style.pointerEvents = prevPE;
      if (!el) return null;
      var itemEl = el.closest ? el.closest('.mr-item') : null;
      if (!itemEl) return null;
      for (var i = 0; i < items.length; i++) {
        if (items[i].el === itemEl) return items[i];
      }
      return null;
    }

    function goToItem(item) {
      var base = -item.index * INC;
      var diff = base - currentRotation;
      diff = ((diff % 360) + 540) % 360 - 180; // en kısa yoldan dön
      targetRotation = currentRotation + diff;
      velocity = 0;
    }

    function initDrag() {
      var lastX = 0, totalMove = 0, downItem = null;
      hitbox.addEventListener('pointerdown', function (e) {
        dragging = true; velocity = 0; lastX = e.clientX;
        totalMove = 0;
        downItem = findItemFromPoint(e.clientX, e.clientY);
        pauseAutoRotate();
        try { hitbox.setPointerCapture(e.pointerId); } catch (err) {}
      });
      hitbox.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        e.preventDefault();
        var dx = e.clientX - lastX; lastX = e.clientX;
        totalMove += Math.abs(dx);
        var delta = dx * DRAG_SPEED;
        targetRotation += delta;
        velocity = delta;
      }, { passive: false });
      function endDrag(e) {
        if (!dragging) return;
        dragging = false;
        if (totalMove < TAP_THRESHOLD && downItem) {
          if (downItem === nearest()) {
            window.location.href = downItem.cat.link || ('projeler/index.html?kategori=' + downItem.cat.id);
          } else {
            goToItem(downItem);
          }
        } else if (totalMove >= TAP_THRESHOLD) {
          // madde 4 (2026-12-16) — serbest sürükleme bıraktığında rotasyon
          // en yakın INC katına hizalanmıyordu, öndeki kart tam ortaya değil
          // rastgele bir kesirli ofsete oturuyordu — bu da sağ/sol kartların
          // asimetrik görünmesine (biri öndekiyle aynı hizada, diğeri yukarı
          // kaymış) yol açan kök nedendi. En yakın karta ayarla.
          goToItem(nearest());
        }
        scheduleAutoRotateResume();
        try { if (hitbox.hasPointerCapture(e.pointerId)) hitbox.releasePointerCapture(e.pointerId); } catch (err) {}
      }
      hitbox.addEventListener('pointerup', endDrag);
      hitbox.addEventListener('pointercancel', endDrag);
    }

    build();
    geometry();
    place();
    initDrag();
    updateSelection();
    autoRotateInterval = setInterval(stepAutoRotate, AUTO_ROTATE_DWELL_MS);
    requestAnimationFrame(tick);
    window.addEventListener('scroll', function () {
      pauseAutoRotate();
      scheduleAutoRotateResume();
    }, { passive: true });

    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { geometry(); place(); }, 150);
    });
  }

  function initHeroRing() {
    // Ana sayfa halkası artık kendi ayrı veri kaynağını kullanıyor (bkz.
    // js/ring-categories.js) — CORNICHE_CATEGORIES'e (projeler sayfası
    // filtrelerini besleyen gerçek taksonomi) dokunulmadı.
    var categories = window.CORNICHE_RING_CATEGORIES || window.CORNICHE_CATEGORIES;
    if (!categories) return;
    var ring = document.querySelector('.hero-ring');
    var mobileSection = document.querySelector('.home-mobile');
    var isMobileNow = window.matchMedia('(max-width: 767px)').matches;

    if (!isMobileNow && ring) {
      initHeroRingDesktop(ring, categories);
    }
    if (isMobileNow && mobileSection && !prefersReducedMotion) {
      initHeroRingMobile(mobileSection, categories);
    }

    // Masaüstü/mobil eşiğini geçen bir pencere boyutu değişikliğinde (nadir,
    // ör. tablet döndürme değil gerçek genişlik sıçraması) sayfayı yeniden
    // yükle — iki ayrı halka motorunu canlı canlı birbirine çevirmek yerine
    // eski koddaki aynı kısayol (location.reload) kullanılıyor.
    var mq = window.matchMedia('(max-width: 767px)');
    var onBreakpointChange = function () { location.reload(); };
    if (mq.addEventListener) mq.addEventListener('change', onBreakpointChange);
    else if (mq.addListener) mq.addListener(onBreakpointChange);
  }

  /* ---------------- madde 12: halka/ızgara görünüm değiştirici ----------------
     Eskiden "Izgara görünümü +" butonu projeler/index.html'e (TÜM ~20 proje)
     gidiyordu — yanlıştı, müşteri bunun halkadaki AYNI kategorilerin düz bir
     ızgara hali olmasını istedi. CORNICHE_RING_CATEGORIES'i main.js'in halka
     geometrisine (initHeroRingDesktop) HİÇ dokunmadan, ayrı bir <section>'a
     dolduruyor — sadece görünürlük ve buton metni değişiyor. "Tüm Projeler"
     davranışı (gerçek ~20 proje listesi) hâlâ SADECE projeler/index.html'de. */
  var RING_TOGGLE_IZGARA = { tr: 'Izgara görünümü', en: 'Grid view', de: 'Rasteransicht' };
  var RING_TOGGLE_HALKA = { tr: 'Halka görünümü', en: 'Ring view', de: 'Ringansicht' };
  function initRingGridToggle() {
    var toggle = document.querySelector('[data-ring-grid-toggle]');
    var gridView = document.querySelector('[data-ring-grid-view]');
    var gridWrap = document.querySelector('[data-ring-grid]');
    var ring = document.querySelector('.hero-ring');
    var categories = window.CORNICHE_RING_CATEGORIES;
    if (!toggle || !gridView || !gridWrap || !ring || !categories) return;

    toggle.textContent = L(RING_TOGGLE_IZGARA) + ' +';

    var built = false;
    function build() {
      if (built) return;
      built = true;
      categories.forEach(function (cat) {
        var a = document.createElement('a');
        a.className = 'ring-grid-card';
        a.href = cat.link || ('projeler/index.html?kategori=' + cat.id);
        var photo = document.createElement('div');
        photo.className = 'ring-grid-photo';
        if (cat.img) {
          var img = document.createElement('img');
          img.src = cat.img;
          img.alt = 'Corniche İstanbul, ' + L(cat);
          img.loading = 'lazy';
          photo.appendChild(img);
        } else {
          var ph = document.createElement('div');
          ph.className = 'img-ph';
          ph.setAttribute('role', 'img');
          ph.setAttribute('aria-label', photoSoonAria(L(cat)));
          photo.appendChild(ph);
        }
        var name = document.createElement('span');
        name.className = 'ring-grid-name';
        name.textContent = L(cat);
        a.appendChild(photo);
        a.appendChild(name);
        gridWrap.appendChild(a);
      });
    }

    // Buton tek bir DOM elemanı — halka görünümündeyken .hero-ring'in,
    // ızgara görünümündeyken .ring-grid-view'ün içine taşınıyor. Böylece
    // "aynı sağ-alt konum" iki ayrı bölümde de otomatik doğru oluyor (ikisi
    // de .ring-corner-right CSS kuralını kullanıyor) ve .hero-ring tamamen
    // gizlenebiliyor (display:none) — scene'i sadece görünmez yapmak,
    // JS'in halkaya verdiği sabit viewport-yüksekliğini boş bırakırdı.
    var showingGrid = false;
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      showingGrid = !showingGrid;
      if (showingGrid) {
        build();
        ring.style.display = 'none';
        gridView.hidden = false;
        gridView.appendChild(toggle);
      } else {
        gridView.hidden = true;
        ring.appendChild(toggle);
        ring.style.display = '';
      }
      toggle.textContent = L(showingGrid ? RING_TOGGLE_HALKA : RING_TOGGLE_IZGARA) + ' +';
    });
  }

  /* ---------------- proje kategori sekmeleri / ızgara ---------------- */
  function categoryParam() {
    var m = /[?&]kategori=([^&]+)/.exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : 'tumu';
  }

  function initProjectGrid() {
    var grid = document.querySelector('[data-project-grid]');
    if (!grid || !window.CORNICHE_PROJECTS) return;

    var tabs = document.querySelector('.cat-tabs');
    var heading = document.querySelector('[data-grid-heading]');
    var intro = document.querySelector('[data-grid-intro]');
    var hotelReflist = document.querySelector('[data-hotel-reflist]');
    var projects = window.CORNICHE_PROJECTS;
    var categories = window.CORNICHE_CATEGORIES || [];

    function catLabel(id) {
      if (id === 'tumu') return L({ tr: 'Tüm Projeler', en: 'All Projects', de: 'Alle Projekte' });
      var c = categories.filter(function (x) { return x.id === id; })[0];
      return c ? L(c) : id;
    }

    // PAKET 2 madde 1/2 (2026-12-11) — kategori tanıtım metni + otel referans
    // listesi, aktif kategoriye göre. data-tr/data-en set edilip textContent
    // TR'ye ayarlanıyor; initLangSwitch() DOMContentLoaded sırasında bu
    // fonksiyondan SONRA çalışıp EN seçiliyse otomatik çeviriyor (main.js'teki
    // yerleşik dil mekanizması, bkz. applyLang).
    function updateCategoryExtras(id) {
      var c = categories.filter(function (x) { return x.id === id; })[0];
      if (intro) {
        if (c && c.introTr) {
          intro.setAttribute('data-tr', c.introTr);
          intro.setAttribute('data-en', c.introEn || c.introTr);
          intro.setAttribute('data-de', c.introDe || c.introEn || c.introTr);
          intro.textContent = L(c, 'intro');
        } else {
          intro.removeAttribute('data-tr');
          intro.removeAttribute('data-en');
          intro.removeAttribute('data-de');
          intro.textContent = '';
        }
      }
      if (hotelReflist) hotelReflist.hidden = id !== 'otel';
    }

    function render(activeCat) {
      grid.innerHTML = '';
      var list = projects.filter(function (p) {
        if (activeCat === 'tumu') return true;
        return p.category === activeCat;
      });
      // Foto Paketi 1 (2026-12-11 müşteri talimatı) — kategori içinde önce
      // uygulanmış projeler, sonra "Konsept Proje"ler. Array.prototype.sort
      // modern tarayıcılarda stabil: veri dosyasındaki mevcut sıra korunur,
      // sadece isConcept:true olanlar sona itilir.
      list.sort(function (a, b) { return (a.isConcept ? 1 : 0) - (b.isConcept ? 1 : 0); });
      if (list.length === 0) {
        var empty = document.createElement('p');
        empty.textContent = activeCat === 'tumu'
          ? 'Henüz proje eklenmedi.'
          : 'Bu kategoriye henüz proje atanmadı. (Kategori bilgisi eklendiğinde burada listelenecek.)';
        grid.appendChild(empty);
        return;
      }
      list.forEach(function (p) {
        var card = document.createElement('article');
        card.className = 'project-card';
        var a = document.createElement('a');
        a.href = 'proje-detay.html?id=' + p.id;

        var photoWrap = document.createElement('div');
        // ratio-4-3 kutu. madde 3 (2026-12-10 4. tur müşteri revizyonu) —
        // eskiden object-fit:contain (dikey fotoğraflar yanlarda boşluklu
        // küçük kalıyordu, müşteri geri bildirimi). Artık CSS'teki
        // .project-card .card-photo img kuralı object-fit:cover — fotoğraf
        // kutuyu tamamen dolduruyor, ortadan kırpılıyor (bkz. style.css).
        photoWrap.className = 'card-photo ratio-4-3';
        var img = document.createElement('img');
        img.src = '../' + p.cover.src;
        img.alt = projectPhotoAlt(L(p, 'name'), L(p.cover, 'label'));
        img.loading = 'lazy';
        img.width = 800; img.height = 600;
        photoWrap.appendChild(img);

        // "[Kategori]" placeholder satırı kaldırıldı (müşteri geri bildirimi) —
        // kategori verisi henüz atanmadığı için her kartta aynı uydurma metin
        // görünüyordu. Proje adı (h3) tek etiket olarak kalıyor.
        var h3 = document.createElement('h3');
        h3.className = 'card-title';
        h3.textContent = L(p, 'name');

        a.appendChild(photoWrap);
        a.appendChild(h3);
        // madde 8 (2026-12-08) — "Konsept Proje" etiketi (3D render projeler:
        // Moskova Malikânesi, Sarıyer Dairesi, Bursa Bademli), isim altında.
        if (p.isConcept) {
          var concept = document.createElement('span');
          concept.className = 'concept-tag';
          concept.textContent = L({ tr: 'Konsept Proje', en: 'Concept Design', de: 'Konzeptentwurf' });
          a.appendChild(concept);
        }
        card.appendChild(a);
        grid.appendChild(card);
      });
    }

    var active = categoryParam();
    if (heading) heading.textContent = catLabel(active);
    updateCategoryExtras(active);

    if (tabs) {
      tabs.querySelectorAll('button').forEach(function (btn) {
        if (btn.getAttribute('data-cat') === active) btn.classList.add('is-active');
        btn.addEventListener('click', function () {
          tabs.querySelectorAll('button').forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          active = btn.getAttribute('data-cat');
          if (heading) heading.textContent = catLabel(active);
          updateCategoryExtras(active);
          render(active);
          var url = new URL(window.location.href);
          url.searchParams.set('kategori', active);
          window.history.replaceState(null, '', url);
        });
      });
    }

    render(active);
  }

  /* ---------------- proje detay sayfası ---------------- */
  // PAKET 2 madde 3 (2026-12-11 müşteri revizyonu) — proje alt satırlarının
  // (subtitle) EN karşılıkları, müşterinin verdiği tek standart sözlük.
  // projects-data.js'teki TÜM subtitle değerleri bu 4 ifadeden biri (artık
  // Göcek Tekne Projesi de standardize edildi) — kapsanmayan bir ifade
  // çıkarsa EN'de TR metne düşülüyor (aşağıda, sessizce).
  // 2026-12-17 müşteri dil paketi: subtitle artık projects-data.js'te
  // kendi subtitleEn/subtitleDe alanlarını taşıyor (bkz. project.subtitleEn/
  // De), bu yüzden ayrı bir sözlük gerekmiyor — eski SUBTITLE_EN kaldırıldı.
  // Foto Paketi 1 (2026-12-11) — "Tasarım Süreci" bölümündeki alt başlık
  // gruplarının (projects-data.js designProcess[].group) EN/DE karşılıkları.
  // Sözlükte olmayan bir grup çıkarsa TR metne düşülür.
  var DESIGN_GROUP_EN = {
    'Spa Katı': 'Spa Floor',
    'Gym Katı': 'Gym Floor'
  };
  var DESIGN_GROUP_DE = {
    'Spa Katı': 'Wellnessbereich',
    'Gym Katı': 'Fitnessbereich'
  };
  function qParam(name) {
    var m = new RegExp('[?&]' + name + '=([^&]+)').exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function initProjectDetail() {
    var root = document.querySelector('[data-project-detail]');
    if (!root || !window.CORNICHE_PROJECTS) return;
    var id = qParam('id');
    var projects = window.CORNICHE_PROJECTS;
    var project = projects.filter(function (p) { return p.id === id; })[0] || projects[0];
    if (!project) return;

    document.title = 'Corniche İstanbul — ' + L(project, 'name');

    // Başlık bandı — madde 4 (2026-12-10, 2. tur) itibariyle SADECE 3 satır:
    // kategori+şehir tek satırda (.detail-meta, " · " ile ayrılmış) / proje
    // adı / alt satır. Eskiden (2026-11-15 ikinci tur) kategori ve şehir ayrı
    // satırdı (4 satır) — artık tek satıra indirildi, kapağa daha fazla dikey
    // alan kalsın diye. subtitle/city veri olmayan projelerde boş bırakılır,
    // CSS (:empty) satırı/ayırıcıyı gizler — sahte içerik yazılmadı. Konum/
    // Yıl/Kapsam (eski info-row) kaldırıldı.
    var catLabelEl = root.querySelector('[data-f-category]');
    var titleEl = root.querySelector('[data-f-title]');
    var subtitleEl = root.querySelector('[data-f-subtitle]');
    var cityEl = root.querySelector('[data-f-city]');
    var heroEl = root.querySelector('[data-f-hero]');
    var categories = window.CORNICHE_CATEGORIES || [];
    var catObj = categories.filter(function (c) { return c.id === project.category; })[0];

    if (catLabelEl) catLabelEl.textContent = catObj ? upperForLang(L(catObj)) : '[Kategori]';
    if (titleEl) titleEl.textContent = L(project, 'name');
    if (subtitleEl) {
      var subTr = project.subtitle || '';
      if (subTr) {
        subtitleEl.setAttribute('data-tr', subTr);
        subtitleEl.setAttribute('data-en', project.subtitleEn || subTr);
        subtitleEl.setAttribute('data-de', project.subtitleDe || project.subtitleEn || subTr);
      } else {
        subtitleEl.removeAttribute('data-tr');
        subtitleEl.removeAttribute('data-en');
        subtitleEl.removeAttribute('data-de');
      }
      subtitleEl.textContent = L(project, 'subtitle');
    }
    if (cityEl) cityEl.textContent = L(project, 'city') || '';

    // madde 8 (2026-12-08) — "Konsept Proje" etiketi, alt satır (subtitle)
    // ile aynı blokta, bandın en altında (appendChild ile .detail-info'nun
    // son elemanı olarak eklenir).
    var detailInfo = root.querySelector('.detail-info');
    if (detailInfo && project.isConcept && !detailInfo.querySelector('.concept-tag')) {
      var detailConcept = document.createElement('span');
      detailConcept.className = 'concept-tag';
      detailConcept.setAttribute('data-tr', 'Konsept Proje');
      detailConcept.setAttribute('data-en', 'Concept Design');
      detailConcept.setAttribute('data-de', 'Konzeptentwurf');
      detailConcept.textContent = L({ tr: 'Konsept Proje', en: 'Concept Design', de: 'Konzeptentwurf' });
      detailInfo.appendChild(detailConcept);
    }

    // madde 11 (2026-12-08) — "← Tüm projeler" artık projenin KENDİ
    // kategorisine dönüyor (ör. "← Konut" -> index.html?kategori=konut).
    // Kategori atanmamışsa eski davranışa (← Tüm projeler) düşülüyor.
    // madde 1 (2026-12-10, 4. tur) — textContent'i DOĞRUDAN yazmak yerine
    // data-tr/data-en set ediliyor: initLangSwitch() bu fonksiyondan SONRA
    // çalışıyor (bkz. DOMContentLoaded sırası) ve applyLang() [data-tr]'li
    // her elemanı kendi mekanizmasıyla kapsıyor — EN seçiliyse kategori
    // adının İngilizcesi (categories-data.js'teki catObj.en, ör. "Konut" ->
    // "Residential") otomatik kullanılıyor, burada metin TEKRAR
    // uydurulmuyor/hardcode edilmiyor.
    var backLink = document.querySelector('.detail-back');
    if (backLink) {
      var backTr, backEn, backDe;
      if (catObj) {
        backTr = '← ' + catObj.tr;
        backEn = '← ' + (catObj.en || catObj.tr);
        backDe = '← ' + (catObj.de || catObj.en || catObj.tr);
        backLink.setAttribute('href', 'index.html?kategori=' + catObj.id);
      } else {
        backTr = '← Tüm projeler';
        backEn = '← All Projects';
        backDe = '← Alle Projekte';
        backLink.setAttribute('href', 'index.html');
      }
      backLink.setAttribute('data-tr', backTr);
      backLink.setAttribute('data-en', backEn);
      backLink.setAttribute('data-de', backDe);
      backLink.textContent = backTr;
    }

    // madde 11 — breadcrumb: Ana Sayfa / Projeler / <Kategori> / <Proje adı>.
    initBreadcrumb([
      { tr: 'Projeler', en: 'Projects', de: 'Projekte', href: '../projeler/index.html' },
      catObj ? { tr: catObj.tr, en: catObj.en, de: catObj.de, href: '../projeler/index.html?kategori=' + catObj.id } : null,
      { tr: project.name, en: project.nameEn, de: project.nameDe }
    ].filter(Boolean));

    if (heroEl) {
      // item 7: inline width/height/object-fit:cover kaldırıldı — artık
      // CSS'teki .detail-hero/.detail-hero img kuralları (max 1100px/70vh,
      // object-fit:contain) kırpmasız boyutlandırmayı yönetiyor.
      heroEl.innerHTML = '<img src="../' + project.cover.src + '" alt="' + projectPhotoAlt(L(project, 'name'), L(project.cover, 'label')) + '" loading="eager" fetchpriority="high">';

      // madde 10 ek düzeltme (2026-12-08, ikinci tur denetim) — sabit 70vh
      // tek başına yetmiyor: başlık bandı (kategori/ad/alt satır/şehir/
      // konsept etiketi) projeye göre farklı yükseklikte olduğundan kapak
      // her zaman "aynı ekranda, scroll'suz" sığmıyordu (1440x900'de CDP ile
      // ölçülünce ~120px taşma bulundu). Çözüm: kapağın GERÇEK üst konumunu
      // (getBoundingClientRect) ölçüp kalan dikey alana göre max-height'ı
      // JS'den ayarlamak — ring'deki fitToViewport() ile aynı mantık. Sadece
      // masaüstünde (>=1024px) uygulanıyor; mobilde doğal akış/scroll zaten
      // bekleniyor, CSS'teki 70vh sabiti orada değişmeden kalıyor.
      //
      // madde 4 (2026-12-10, 2. tur) — dikey (portre) kapak fotoğrafları çok
      // küçük kalıyordu: "available" (header/başlık bandından kalan, scroll'suz
      // sığdırma payı) başlık bandı uzunsa 240px tabanına kadar düşebiliyordu,
      // bu da dikey fotoğrafın object-fit:contain ile yükseklik sınırına
      // takılıp çok dar/küçük render edilmesine yol açıyordu. Artık taban
      // 240px sabiti DEĞİL, viewport yüksekliğinin EN AZ %60'ı (MIN_VH) —
      // "available" bundan düşükse müşterinin onayladığı gibi kapağın altı
      // (galeri vb.) aşağı kayar/sayfa scroll olur, kapak asla %60'ın altına
      // küçülmez. Üst sınır hâlâ %70 (CAP_VH), fazladan büyümüyor.
      var heroImgEl = heroEl.querySelector('img');
      function fitHeroHeight() {
        if (!window.matchMedia('(min-width: 1024px)').matches) {
          heroEl.style.maxHeight = '';
          if (heroImgEl) heroImgEl.style.maxHeight = '';
          return;
        }
        var top = heroEl.getBoundingClientRect().top;
        var cap = window.innerHeight * 0.7;
        var minH = window.innerHeight * 0.6;
        var available = window.innerHeight - top - 40;
        var maxH = Math.min(cap, Math.max(minH, available));
        heroEl.style.maxHeight = maxH + 'px';
        if (heroImgEl) heroImgEl.style.maxHeight = maxH + 'px';
      }
      if (heroImgEl) {
        if (heroImgEl.complete) fitHeroHeight();
        else heroImgEl.addEventListener('load', fitHeroHeight);
      }
      window.addEventListener('resize', fitHeroHeight);
    }

    // galeri (2026-11-15 ikinci tur, Emel Hanım talimatı) — masaüstünde
    // fotoğrafın yönüne göre 3 olası satır düzeni (iki yatay yan yana / dikey
    // + iki yatay / tek güçlü fotoğraf), mobilde hepsi tek sütun (bkz. CSS
    // item 6 (2026-12-08 müşteri revizyonu): yatay/dikey fotoğrafa göre satır
    // şekli seçen eski sistem (gallery-row--two/--single/--portrait-two,
    // Image() ile offscreen yön tespiti) TAMAMEN KALDIRILDI — düz, tek tip
    // bir 3/2/1 sütunlu ızgara isteniyor, yön ayrımına gerek yok. Ayrıca bu
    // eski sistem gerçek bir CSS/Chromium hatasını da tetikliyordu: büyük
    // boyutlu bir <img>'e doğrudan aspect-ratio + flex-basis:<yüzde>
    // uygulanınca tarayıcı flex-basis'i yok sayıp img'i tam genişliğe
    // büyütüyordu (CDP ile doğrulandı). Çözüm hem bu basitleştirme hem de
    // aspect-ratio/flex-basis'i img yerine onu saran .gallery-photo <div>'ine
    // taşımak (bkz. style.css, .gallery-photo/.gallery-photo img).
    var galleryGrid = root.querySelector('[data-f-gallery]');
    // madde 9 (2026-12-08) — kapak fotoğrafı artık lightbox listesinin İLK
    // elemanı (index 0); daha önce kapak hiç lightbox'a bağlı değildi
    // (tıklanınca hiçbir şey olmuyordu). Galeri fotoğrafları index 1'den
    // başlıyor (aşağıda +1 ofsetli).
    var lightboxImgs = ['../' + project.cover.src];
    // Kapak fotoğrafı galeride TEKRAR göstermiyoruz (item 7) — kapak zaten
    // kendi başına, galerinin üstünde gösteriliyor (heroEl). Çoğu projede
    // gallery[0].src === cover.src olduğu için bu filtre olmazsa aynı
    // fotoğraf iki kez görünürdü.
    var galleryPhotos = project.gallery.filter(function (g) {
      return g.src !== project.cover.src;
    });
    // Foto Paketi 1 (2026-12-11) — galeri, Tasarım Süreci ve Süreç
    // bölümlerinin üçü de bu tek yardımcıyı kullanıyor: her fotoğraf TEK
    // lightboxImgs dizisine sırayla (kapak -> galeri -> tasarım süreci ->
    // süreç) ekleniyor ve kendi küresel index'ini data-lightbox-idx olarak
    // alıyor; lightbox'ta ileri/geri bölümler arasında kesintisiz geçiyor.
    // label boşsa (mekân belli değil) alt metne sondaki ", " eklenmiyor.
    function addPhoto(container, g, eager) {
      lightboxImgs.push('../' + g.src);
      var wrap = document.createElement('div');
      wrap.className = 'gallery-photo';
      var img = document.createElement('img');
      img.src = '../' + g.src;
      img.alt = projectPhotoAlt(L(project, 'name'), g.label ? L(g, 'label') : '');
      img.loading = eager ? 'eager' : 'lazy';
      img.decoding = 'async';
      img.setAttribute('data-lightbox-idx', lightboxImgs.length - 1);
      wrap.appendChild(img);
      container.appendChild(wrap);
    }
    function notCover(g) { return g.src !== project.cover.src; }

    if (galleryGrid && galleryPhotos.length) {
      galleryGrid.innerHTML = '';
      galleryPhotos.forEach(function (g, idx) {
        addPhoto(galleryGrid, g, idx < 2);
      });
    }

    // Foto Paketi 1 (2026-12-11) — "Tasarım Süreci / Design Process":
    // 3D render + sunum panoları (projects-data.js designProcess). Opsiyonel
    // "group" alanı varsa (ör. Kemer Privé: Spa Katı / Gym Katı) her grup
    // kendi <h3> alt başlığı + kendi ızgarasıyla çiziliyor. Sadece render'dan
    // oluşan projelerde render'lar zaten gallery'de duruyor, designProcess
    // yok -> bölüm gizleniyor. Kapak bu listedeyse (Kemer Privé: havuz)
    // ikinci kez gösterilmiyor (galeriyle aynı kural).
    var designWrap = root.querySelector('[data-f-design-process]');
    if (designWrap) {
      var designPhotos = (project.designProcess || []).filter(notCover);
      if (!designPhotos.length) {
        designWrap.closest('.detail-design-process').style.display = 'none';
      } else {
        designWrap.innerHTML = '';
        var currentGroup = null, currentGrid = null;
        designPhotos.forEach(function (g) {
          var grp = g.group || '';
          if (!currentGrid || grp !== currentGroup) {
            currentGroup = grp;
            if (grp) {
              var h3 = document.createElement('h3');
              h3.className = 'design-group-title';
              h3.setAttribute('data-tr', grp);
              h3.setAttribute('data-en', DESIGN_GROUP_EN[grp] || grp);
              h3.setAttribute('data-de', DESIGN_GROUP_DE[grp] || DESIGN_GROUP_EN[grp] || grp);
              h3.textContent = L({ tr: grp, en: DESIGN_GROUP_EN[grp], de: DESIGN_GROUP_DE[grp] });
              designWrap.appendChild(h3);
            }
            currentGrid = document.createElement('div');
            currentGrid.className = 'gallery-grid';
            designWrap.appendChild(currentGrid);
          }
          addPhoto(currentGrid, g, false);
        });
      }
    }

    // süreç — Foto Paketi 1 (2026-12-11): artık sadece GERÇEK uygulama
    // fotoğrafı (projects-data.js surecPhotos) varsa gösteriliyor. Eskiden
    // yenileme dışındaki projelerde "[... eklenecek]" placeholder metni
    // görünüyordu; veri yoksa bölüm artık her kategoride sessizce gizleniyor.
    var processWrap = root.querySelector('[data-f-process]');
    if (processWrap) {
      var surecPhotos = (project.surecPhotos || []).filter(notCover);
      if (!surecPhotos.length) {
        processWrap.closest('.detail-process').style.display = 'none';
      } else {
        processWrap.innerHTML = '';
        surecPhotos.forEach(function (g) { addPhoto(processWrap, g, false); });
      }
    }

    // diğer projeler (aynı kategoriden, kategori henüz atanmadıysa boş liste)
    var relatedWrap = root.querySelector('[data-f-related]');
    if (relatedWrap) {
      var related = projects.filter(function (p) {
        return p.id !== project.id && project.category && p.category === project.category;
      }).slice(0, 3);
      if (related.length === 0) {
        relatedWrap.closest('.detail-related').style.display = 'none';
      } else {
        related.forEach(function (p) {
          var card = document.createElement('article');
          card.className = 'project-card';
          // inline cover stili kullanılmıyor — kırpma CSS'teki
          // .detail-related .card-photo img kuralıyla yönetiliyor (madde 3,
          // 2026-12-10 4. tur: object-fit:cover, bkz. style.css), inline
          // style bunu ezerdi.
          card.innerHTML = '<a href="proje-detay.html?id=' + p.id + '">' +
            '<div class="card-photo ratio-4-3"><img src="../' + p.cover.src + '" alt="' + projectPhotoAlt(L(p, 'name')) + '" loading="lazy"></div>' +
            '<span class="small-label">' + (catObj ? L(catObj) : '[Kategori]') + '</span>' +
            '<h3 class="card-title">' + L(p, 'name') + '</h3>' +
            (p.isConcept ? '<span class="concept-tag">' + L({ tr: 'Konsept Proje', en: 'Concept Design', de: 'Konzeptentwurf' }) + '</span>' : '') + '</a>';
          relatedWrap.appendChild(card);
        });
      }
    }

    // lightbox
    var lightbox = document.querySelector('.lightbox');
    if (lightbox && lightboxImgs.length) {
      var lbImg = lightbox.querySelector('img');
      var curIdx = 0;
      function show(i) {
        curIdx = (i + lightboxImgs.length) % lightboxImgs.length;
        lbImg.src = lightboxImgs[curIdx];
      }
      // Foto Paketi 1 (2026-12-11) — galeri + Tasarım Süreci + Süreç
      // ızgaralarının hepsi için tek delegasyon dinleyicisi (root üzerinde);
      // sadece data-lightbox-idx taşıyan görseller lightbox açıyor (kapak
      // aşağıda kendi dinleyicisiyle, "diğer projeler" kartları hiç açmıyor).
      root.addEventListener('click', function (e) {
        var t = e.target;
        if (t.tagName === 'IMG' && t.hasAttribute('data-lightbox-idx')) {
          show(parseInt(t.getAttribute('data-lightbox-idx'), 10));
          lightbox.classList.add('is-open');
        }
      });
      // madde 9 — kapak fotoğrafı da artık tıklanınca lightbox açıyor (index 0).
      if (heroEl) {
        heroEl.addEventListener('click', function (e) {
          if (e.target.tagName === 'IMG') {
            show(0);
            lightbox.classList.add('is-open');
          }
        });
      }
      lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
        lightbox.classList.remove('is-open');
      });
      // madde 9 — zemine (fotoğrafın dışına) tıklamak da kapatmalı; sadece
      // .lightbox'ın kendisine (backdrop) tıklanınca kapanır, img/ok/×
      // butonlarına tıklanınca kapanmaz (onların kendi click listener'ları
      // zaten var, ama yine de event.target === lightbox kontrolü yeterli).
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) lightbox.classList.remove('is-open');
      });
      lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { show(curIdx - 1); });
      lightbox.querySelector('.lightbox-next').addEventListener('click', function () { show(curIdx + 1); });
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') lightbox.classList.remove('is-open');
        if (e.key === 'ArrowLeft') show(curIdx - 1);
        if (e.key === 'ArrowRight') show(curIdx + 1);
      });
      // madde 9 — telefonda parmakla sağa/sola kaydırarak (swipe) fotoğraflar
      // arası geçiş. Eşik 40px; dikey kaydırmayla (sayfa scroll) karışmasın
      // diye yatay fark dikey farktan belirgin şekilde büyük olmalı.
      (function () {
        var startX = 0, startY = 0, tracking = false;
        lightbox.addEventListener('touchstart', function (e) {
          if (!e.touches || !e.touches.length) return;
          tracking = true;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }, { passive: true });
        lightbox.addEventListener('touchend', function (e) {
          if (!tracking) return;
          tracking = false;
          var t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          var dx = t.clientX - startX;
          var dy = t.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0) show(curIdx + 1); else show(curIdx - 1);
          }
        }, { passive: true });
      })();
    }
  }

  /* ---------------- koleksiyon alt sayfa ürün ızgarası ---------------- */
  function initProductGrid() {
    var grid = document.querySelector('[data-product-grid]');
    if (!grid || !window.CORNICHE_COLLECTION) return;
    var catId = grid.getAttribute('data-product-grid');
    var cat = window.CORNICHE_COLLECTION.filter(function (c) { return c.id === catId; })[0];
    if (!cat) return;

    // item 16: ürün adı ("[Ürün adı · 01]") ve "Bilgi al" linki kaldırıldı —
    // bunlar tek tek satılık ürün listesi değil, sayfanın sonunda TEK bir
    // "Showroom'da İnceleyin" CTA'sı var (statik HTML, .collection-cta).
    // Kare (1:1), açık gri zeminli, object-fit:contain kart yapısı:
    // .product-photo (gümüş çerçeve) > .product-photo-inner (#EDEBE8 zemin) > img.
    //
    // madde 4 (2026-12-08 müşteri revizyonu) — fotoğrafı olmayan bölüm ARTIK
    // 6 boş gri placeholder kutusu basmıyor, bölümün TAMAMI gizleniyor
    // (detail-process'teki "fotoğraf yoksa section'ı display:none yap"
    // kalıbıyla aynı mantık). Fotoğraf geldiğinde hasPhotos:true + products
    // doldurulduğunda otomatik geri görünür.
    if (!cat.hasPhotos || cat.products.length === 0) {
      var koleksiyonSection = grid.closest('.collection-koleksiyon-section');
      if (koleksiyonSection) koleksiyonSection.style.display = 'none';
      return;
    }

    cat.products.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'product-card';
      var photo = document.createElement('div');
      photo.className = 'product-photo ratio-1-1';
      var inner = document.createElement('div');
      inner.className = 'product-photo-inner';
      var img = document.createElement('img');
      img.src = '../' + p.src;
      img.alt = (function () {
        var catName = L(cat), lang = getLang();
        if (lang === 'de') return 'Corniche Istanbul Kollektion, ' + catName + '-Produkt';
        if (lang === 'en') return 'Corniche Istanbul Collection, ' + catName + ' product';
        return 'Corniche İstanbul Koleksiyon, ' + catName + ' ürünü';
      })();
      img.loading = 'lazy';
      inner.appendChild(img);
      photo.appendChild(inner);
      card.appendChild(photo);
      grid.appendChild(card);
    });
  }

  function initCollectionHome() {
    var wrap = document.querySelector('[data-collection-home]');
    if (!wrap || !window.CORNICHE_COLLECTION) return;
    window.CORNICHE_COLLECTION.forEach(function (cat) {
      var cardImg = wrap.querySelector('[data-cover="' + cat.id + '"]');
      if (!cardImg) return;
      if (cat.hasPhotos && cat.products.length) {
        var collHomeLang = getLang();
        var collHomeAlt = collHomeLang === 'de' ? ('Corniche Istanbul Kollektion, ' + L(cat))
          : collHomeLang === 'en' ? ('Corniche Istanbul Collection, ' + L(cat))
          : ('Corniche İstanbul Koleksiyon, ' + L(cat));
        cardImg.innerHTML = '<img src="../' + cat.products[0].src + '" alt="' + collHomeAlt + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;">';
      }
    });
  }

  /* ---------------- Aydınlatma ızgarası (Foto Paketi 2, 2026-12-12) ----------------
     koleksiyon/aydinlatma.html'e özel: generic initProductGrid()'in dışında
     tutuldu (müşteri talimatı, OKU_BENI.txt) çünkü bu kategori filtre +
     "Mekânda" ara-kart (8 ürün sonrası 2 sütunluk koyu kart) + sayfalama
     ("Daha fazla göster") + kendi lightbox'ı istiyor; generic sistemde bunların
     hiçbiri yok. Veri: js/aydinlatma-data.js (window.CORNICHE_AYDINLATMA).
     Lightbox deseni initProjectDetail()'daki statik .lightbox + nav/close/
     escape/swipe kopyalanarak alındı (site'de bu desen ortak yardımcıya
     çıkarılmıyor, her sayfa kendi kopyasını tutuyor). */
  function initAydinlatmaGrid() {
    var gridEl = document.querySelector('[data-aydinlatma-grid]');
    var data = window.CORNICHE_AYDINLATMA;
    if (!gridEl || !data) return;

    var PAGE_SIZE = 24;
    var GROUP_SIZE = 8;
    var TUR_SLUG = { 'Avize': 'avize', 'Sarkıt': 'sarkit', 'Plafonyer': 'plafonyer', 'Aplik': 'aplik' };

    // Üst kapak (OKU_BENI madde 1) — "00_KAPAK_" dosyası, sahte veri değil.
    var heroEl = document.querySelector('[data-aydinlatma-hero]');
    if (heroEl && data.kapak) {
      heroEl.innerHTML = '<img src="../' + data.kapak.src + '" alt="' + L(data.kapak, 'tur') + ' ' + L({ tr: "Aydınlatma", en: "Lighting", de: "Beleuchtung" }) + ' – Corniche İstanbul" loading="eager" fetchpriority="high">';
    } else if (heroEl) {
      heroEl.style.display = 'none';
    }

    var filtersWrap = document.querySelector('[data-aydinlatma-filters]');
    var moreWrap = document.querySelector('.aydinlatma-more-wrap');
    var moreBtn = document.querySelector('[data-aydinlatma-more]');
    var lightbox = document.querySelector('.lightbox');
    var lbImg = lightbox ? lightbox.querySelector('img') : null;

    var activeFilter = 'tumu';
    var cards = [];        // { type: 'urun'|'mekanda', item: {...} } — liste.csv sırası korunur
    var lightboxImgs = []; // cards ile paralel, aynı sırada
    var visibleCount = 0;
    var curIdx = 0;

    function buildCards() {
      var filtered = data.items.filter(function (it) {
        if (activeFilter === 'tumu') return true;
        return TUR_SLUG[it.turTr] === activeFilter;
      });
      var urunList = filtered.filter(function (it) { return it.tip === 'urun'; });
      var mekandaList = filtered.filter(function (it) { return it.tip === 'mekanda'; });

      var list = [];
      if (urunList.length === 0 && mekandaList.length > 0) {
        // Aplik özel durumu: hiç "ürün" yok -> ızgara direkt mekânda
        // görselleriyle, art arda başlar (ayrı başlık/bölüm yok).
        mekandaList.forEach(function (m) { list.push({ type: 'mekanda', item: m }); });
      } else {
        var mPos = 0;
        urunList.forEach(function (u, idx) {
          list.push({ type: 'urun', item: u });
          if ((idx + 1) % GROUP_SIZE === 0 && mPos < mekandaList.length) {
            list.push({ type: 'mekanda', item: mekandaList[mPos] });
            mPos++;
          }
        });
        // "8 üründe 1 mekânda" oranı her kategoride havuzun tamamını
        // tüketmiyor (ör. Plafonyer'de 5 ürün hiç tetiklemiyor, Avize'de
        // 117 mekândanın sadece 8'i kullanılıyor) — OKU_BENI'nin akış
        // ritmi bozulmasın diye bu oran korunuyor, ama kalan mekânda
        // fotoğrafları da (gerçek, tedarikçi onaylı çekimler) "daha fazla
        // göster" ile sonunda ulaşılabilir olsun diye ürün listesi
        // bittikten sonra sırayla ekleniyor, hiçbiri kaybolmuyor.
        for (; mPos < mekandaList.length; mPos++) {
          list.push({ type: 'mekanda', item: mekandaList[mPos] });
        }
      }
      cards = list;
      lightboxImgs = cards.map(function (c) { return '../' + c.item.src; });
    }

    function makeCardEl(card, globalIdx) {
      var isUrun = card.type === 'urun';
      var el = document.createElement('article');
      el.className = isUrun ? 'product-card' : 'aydinlatma-mekanda-card';
      var img = document.createElement('img');
      img.src = '../' + card.item.src;
      // madde 6 (OKU_BENI) — görsel altına yazı yok, alt metin tek format:
      // "[Tür] Aydınlatma – Corniche İstanbul", ürün/mekânda ayrımı yapılmıyor.
      img.alt = L(card.item, 'tur') + ' ' + L({ tr: 'Aydınlatma', en: 'Lighting', de: 'Beleuchtung' }) + ' – Corniche İstanbul';
      img.loading = 'lazy';
      img.setAttribute('data-lightbox-idx', globalIdx);
      if (isUrun) {
        var photo = document.createElement('div');
        photo.className = 'product-photo ratio-1-1';
        var inner = document.createElement('div');
        inner.className = 'product-photo-inner';
        inner.appendChild(img);
        photo.appendChild(inner);
        el.appendChild(photo);
      } else {
        el.appendChild(img);
      }
      return el;
    }

    function renderVisible() {
      gridEl.innerHTML = '';
      var upto = Math.min(visibleCount, cards.length);
      for (var i = 0; i < upto; i++) {
        gridEl.appendChild(makeCardEl(cards[i], i));
      }
      if (moreWrap) moreWrap.hidden = upto >= cards.length;
    }

    function resetAndRender() {
      buildCards();
      visibleCount = Math.min(PAGE_SIZE, cards.length);
      renderVisible();
    }

    if (filtersWrap) {
      var btns = filtersWrap.querySelectorAll('button');
      for (var fi = 0; fi < btns.length; fi++) {
        btns[fi].addEventListener('click', function () {
          for (var k = 0; k < btns.length; k++) btns[k].classList.remove('is-active');
          this.classList.add('is-active');
          activeFilter = this.getAttribute('data-tur');
          resetAndRender();
        });
      }
    }

    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        visibleCount = Math.min(visibleCount + PAGE_SIZE, cards.length);
        renderVisible();
      });
    }

    if (lightbox && lbImg) {
      var show = function (i) {
        curIdx = (i + lightboxImgs.length) % lightboxImgs.length;
        lbImg.src = lightboxImgs[curIdx];
      };
      gridEl.addEventListener('click', function (e) {
        var t = e.target;
        if (t.tagName === 'IMG' && t.hasAttribute('data-lightbox-idx')) {
          show(parseInt(t.getAttribute('data-lightbox-idx'), 10));
          lightbox.classList.add('is-open');
        }
      });
      lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
        lightbox.classList.remove('is-open');
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) lightbox.classList.remove('is-open');
      });
      lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { show(curIdx - 1); });
      lightbox.querySelector('.lightbox-next').addEventListener('click', function () { show(curIdx + 1); });
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') lightbox.classList.remove('is-open');
        if (e.key === 'ArrowLeft') show(curIdx - 1);
        if (e.key === 'ArrowRight') show(curIdx + 1);
      });
      (function () {
        var startX = 0, startY = 0, tracking = false;
        lightbox.addEventListener('touchstart', function (e) {
          if (!e.touches || !e.touches.length) return;
          tracking = true;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }, { passive: true });
        lightbox.addEventListener('touchend', function (e) {
          if (!tracking) return;
          tracking = false;
          var t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          var dx = t.clientX - startX;
          var dy = t.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0) show(curIdx + 1); else show(curIdx - 1);
          }
        }, { passive: true });
      })();
    }

    resetAndRender();
  }

  /* ---------------- Aksesuar ızgarası (Foto Paketi 3, 2026-12-12) ----------------
     initAydinlatmaGrid() ile BİREBİR aynı mimari (OKU_BENI talimatı: "aynı
     mantık") — filtre + "Mekânda" ara-kartı + sayfalama + lightbox. Tek fark:
     ızgaranın ALTINDA kendi "daha fazla göster"i olan ayrı bir "Showroom'umuzdan"
     bölümü var (58 fotoğraf, filtre düğmelerinden etkilenmiyor). Lightbox HER
     İKİ bölüm için TEK dizi/TEK delegated listener — ana ızgara önce, Showroom
     sonra, global index. Veri: js/aksesuar-data.js (window.CORNICHE_AKSESUAR). */
  function initAksesuarGrid() {
    var gridEl = document.querySelector('[data-aksesuar-grid]');
    var data = window.CORNICHE_AKSESUAR;
    if (!gridEl || !data) return;

    var PAGE_SIZE = 24;
    var SHOWROOM_PAGE_SIZE = 12;
    var GROUP_SIZE = 8;
    var TUR_SLUG = { 'Vazo & Çiçeklik': 'vazo', 'Mumluk': 'mumluk', 'Dekoratif Obje': 'dekoratif' };

    // Üst kapak (OKU_BENI KAPAK maddesi) — "00_KAPAK_" dosyası, sahte veri değil.
    var heroEl = document.querySelector('[data-aksesuar-hero]');
    if (heroEl && data.kapak) {
      heroEl.innerHTML = '<img src="../' + data.kapak.src + '" alt="' + L(data.kapak, 'grup') + ' – Corniche İstanbul" loading="eager" fetchpriority="high">';
    } else if (heroEl) {
      heroEl.style.display = 'none';
    }

    var filtersWrap = document.querySelector('[data-aksesuar-filters]');
    var moreWrap = document.querySelector('.aksesuar-more-wrap');
    var moreBtn = document.querySelector('[data-aksesuar-more]');

    var showroomGridEl = document.querySelector('[data-aksesuar-showroom-grid]');
    var showroomMoreWrap = document.querySelector('.aksesuar-showroom-more-wrap');
    var showroomMoreBtn = document.querySelector('[data-aksesuar-showroom-more]');
    var showroomItems = data.showroom || [];

    var lightbox = document.querySelector('.lightbox');
    var lbImg = lightbox ? lightbox.querySelector('img') : null;

    var activeFilter = 'tumu';
    var mainCards = [];     // { type: 'urun'|'mekanda', item: {...} } — liste.csv sırası korunur
    var lightboxImgs = [];  // mainCards + showroomItems, bu sırayla, TEK dizi
    var mainVisible = 0;
    var showroomVisible = 0;
    var curIdx = 0;

    function buildMainCards() {
      var filtered = data.items.filter(function (it) {
        if (activeFilter === 'tumu') return true;
        return TUR_SLUG[it.grupTr] === activeFilter;
      });
      var urunList = filtered.filter(function (it) { return it.tip === 'urun'; });
      var mekandaList = filtered.filter(function (it) { return it.tip === 'mekanda'; });

      var list = [];
      if (urunList.length === 0 && mekandaList.length > 0) {
        mekandaList.forEach(function (m) { list.push({ type: 'mekanda', item: m }); });
      } else {
        var mPos = 0;
        urunList.forEach(function (u, idx) {
          list.push({ type: 'urun', item: u });
          if ((idx + 1) % GROUP_SIZE === 0 && mPos < mekandaList.length) {
            list.push({ type: 'mekanda', item: mekandaList[mPos] });
            mPos++;
          }
        });
        // Ürün listesi tükendiğinde kalan mekânda fotoğrafları (hepsi gerçek)
        // sona ekleniyor, hiçbiri kaybolmuyor — initAydinlatmaGrid ile aynı kural.
        for (; mPos < mekandaList.length; mPos++) {
          list.push({ type: 'mekanda', item: mekandaList[mPos] });
        }
      }
      mainCards = list;
    }

    function rebuildLightboxImgs() {
      // Mekânda kartları aktif filtrede hiç yoksa (örn. "vazo") TUR_SLUG
      // eşleşmediği için zaten mainCards'a hiç girmiyor — CDP ile doğrulanmalı.
      lightboxImgs = mainCards.map(function (c) { return '../' + c.item.src; })
        .concat(showroomItems.map(function (it) { return '../' + it.src; }));
    }

    function makeCardEl(card, globalIdx) {
      var isUrun = card.type === 'urun';
      var el = document.createElement('article');
      el.className = isUrun ? 'product-card' : 'aksesuar-mekanda-card';
      var img = document.createElement('img');
      img.src = '../' + card.item.src;
      // OKU_BENI madde 5 — görsel altına yazı yok, alt metin tek format:
      // "[Grup] – Corniche İstanbul".
      img.alt = L(card.item, 'grup') + ' – Corniche İstanbul';
      img.loading = 'lazy';
      img.setAttribute('data-lightbox-idx', globalIdx);
      if (isUrun) {
        var photo = document.createElement('div');
        photo.className = 'product-photo ratio-1-1';
        var inner = document.createElement('div');
        inner.className = 'product-photo-inner';
        inner.appendChild(img);
        photo.appendChild(inner);
        el.appendChild(photo);
      } else {
        el.appendChild(img);
      }
      return el;
    }

    function makeShowroomCardEl(item, globalIdx) {
      var el = document.createElement('article');
      el.className = 'aksesuar-showroom-card';
      var img = document.createElement('img');
      img.src = '../' + item.src;
      img.alt = L(item, 'grup') + ' – Corniche İstanbul';
      img.loading = 'lazy';
      img.setAttribute('data-lightbox-idx', globalIdx);
      el.appendChild(img);
      return el;
    }

    function renderMain() {
      gridEl.innerHTML = '';
      var upto = Math.min(mainVisible, mainCards.length);
      for (var i = 0; i < upto; i++) {
        gridEl.appendChild(makeCardEl(mainCards[i], i));
      }
      if (moreWrap) moreWrap.hidden = upto >= mainCards.length;
    }

    function renderShowroom() {
      if (!showroomGridEl) return;
      showroomGridEl.innerHTML = '';
      var offset = mainCards.length;
      var upto = Math.min(showroomVisible, showroomItems.length);
      for (var i = 0; i < upto; i++) {
        showroomGridEl.appendChild(makeShowroomCardEl(showroomItems[i], offset + i));
      }
      if (showroomMoreWrap) showroomMoreWrap.hidden = upto >= showroomItems.length;
    }

    function renderAll() {
      // Ana ızgara her render edildiğinde (filtre değişse de) mainCards.length
      // değişebilir -> Showroom kartlarının global index offset'i de değişir,
      // bu yüzden ikisi birlikte yeniden çizilip lightboxImgs TEK seferde
      // yeniden kuruluyor (madde: "data-lightbox-idx değerleri her zaman
      // güncel/doğru kalsın").
      renderMain();
      renderShowroom();
      rebuildLightboxImgs();
    }

    function resetAndRenderMain() {
      buildMainCards();
      mainVisible = Math.min(PAGE_SIZE, mainCards.length);
      renderAll();
    }

    resetAndRenderMain();
    showroomVisible = Math.min(SHOWROOM_PAGE_SIZE, showroomItems.length);
    renderAll();

    if (filtersWrap) {
      var btns = filtersWrap.querySelectorAll('button');
      for (var fi = 0; fi < btns.length; fi++) {
        btns[fi].addEventListener('click', function () {
          for (var k = 0; k < btns.length; k++) btns[k].classList.remove('is-active');
          this.classList.add('is-active');
          activeFilter = this.getAttribute('data-tur');
          resetAndRenderMain();
        });
      }
    }

    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        mainVisible = Math.min(mainVisible + PAGE_SIZE, mainCards.length);
        renderAll();
      });
    }

    if (showroomMoreBtn) {
      showroomMoreBtn.addEventListener('click', function () {
        showroomVisible = Math.min(showroomVisible + SHOWROOM_PAGE_SIZE, showroomItems.length);
        renderAll();
      });
    }

    if (lightbox && lbImg) {
      var show = function (i) {
        curIdx = (i + lightboxImgs.length) % lightboxImgs.length;
        lbImg.src = lightboxImgs[curIdx];
      };
      var onGridClick = function (e) {
        var t = e.target;
        if (t.tagName === 'IMG' && t.hasAttribute('data-lightbox-idx')) {
          show(parseInt(t.getAttribute('data-lightbox-idx'), 10));
          lightbox.classList.add('is-open');
        }
      };
      gridEl.addEventListener('click', onGridClick);
      if (showroomGridEl) showroomGridEl.addEventListener('click', onGridClick);
      lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
        lightbox.classList.remove('is-open');
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) lightbox.classList.remove('is-open');
      });
      lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { show(curIdx - 1); });
      lightbox.querySelector('.lightbox-next').addEventListener('click', function () { show(curIdx + 1); });
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') lightbox.classList.remove('is-open');
        if (e.key === 'ArrowLeft') show(curIdx - 1);
        if (e.key === 'ArrowRight') show(curIdx + 1);
      });
      (function () {
        var startX = 0, startY = 0, tracking = false;
        lightbox.addEventListener('touchstart', function (e) {
          if (!e.touches || !e.touches.length) return;
          tracking = true;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }, { passive: true });
        lightbox.addEventListener('touchend', function (e) {
          if (!tracking) return;
          tracking = false;
          var t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          var dx = t.clientX - startX;
          var dy = t.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0) show(curIdx + 1); else show(curIdx - 1);
          }
        }, { passive: true });
      })();
    }
  }

  /* ---------------- Yat & Marin ızgarası (Foto Paketi 6, 2026-12-14;
     "Tümü" bölümlere ayrıldı — Foto Paketi 7 ekiyle gelen 2. tur müşteri
     talimatı, 2026-12-14) ----------------
     projeler/yat-marin.html'e özel. "Mekânda" ara-kartı yok, sayfalama
     ("Daha fazla göster") yok. "Tümü" görünümü artık TEK düz ızgara değil,
     dört ayrı BÖLÜM (section): her bölümün kendi başlığı+tanıtım metni+
     (varsa) ara başlıkları var. Sıra: Yat İç Mekânı (en başta, masaüstünde
     2 sütun — "büyük") → Nevresim & Havlu → Sofra → Aksesuar (4 sütun).
     Bir filtre seçilince sadece o bölüm (aynı başlık/metin/ara başlıklarla)
     görünüyor. Ara başlıklar liste.csv'deki etiketTr/etiketEn alanına göre
     (üç bölümde ardışık aynı etiket = tek grup) — bu yüzden kartların
     altındaki eski küçük etiket (.product-card-label) kaldırıldı, bilgi artık
     ara başlıkta. Nevresim & Havlu'nun grup adları (Laverno, Bari, ...)
     etiketTr ile birebir aynı; Sofra/Aksesuar'da müşteri ara başlık için
     ayrıca ÇOĞUL başlık verdi (ör. "Tepsi" etiketi → "Tepsiler" başlığı) —
     SUBGROUP_LABEL_OVERRIDE eşlemesi bunun için. Veri: js/yat-marin-data.js
     (window.CORNICHE_YAT_MARIN). */
  function initYatMarinGrid() {
    var sectionsEl = document.querySelector('[data-yat-marin-sections]');
    var data = window.CORNICHE_YAT_MARIN;
    if (!sectionsEl || !data) return;

    var heroEl = document.querySelector('[data-yat-marin-hero]');
    if (heroEl && data.kapak) {
      heroEl.innerHTML = '<img src="../' + data.kapak.src + '" alt="Corniche Mare – Corniche İstanbul" loading="eager" fetchpriority="high">';
    } else if (heroEl) {
      heroEl.style.display = 'none';
    }

    var filtersWrap = document.querySelector('[data-yat-marin-filters]');
    var lightbox = document.querySelector('.lightbox');
    var lbImg = lightbox ? lightbox.querySelector('img') : null;

    // Metinler müşterinin kendi verdiği metin (OKU_BENI talimatı), birebir —
    // uydurulmadı. "yat-ic-mekani" filtresinin görünen adı ("Yat İç Mekânı")
    // ile bölüm başlığı FARKLI (müşteri talimatı): filtre düğmesi "Yat İç
    // Mekânı", başlık "Duvar Kağıdı, Perde, Halı ve Mobilya".
    var SECTION_ORDER = ['yat-ic-mekani', 'nevresim-havlu', 'sofra', 'aksesuar'];
    var SECTION_META = {
      'nevresim-havlu': {
        tr: 'Nevresim & Havlu', en: 'Bed & Bath', de: 'Bett & Bad',
        textTr: "Laverno'nun zincir nakışından Bari'nin ince çizgilerine, her koleksiyon denizin sakin zarafetini kabine taşıyor. Nevresim takımları çift kişilik ve king size, havlu setleri mini, yüz, vücut ve paspas olarak hazırlanıyor. Güverte için plaj havlusu ve peştemal de koleksiyonda.",
        textEn: "From Laverno's chain embroidery to Bari's fine lines, each collection brings the calm elegance of the sea into the cabin. Bed linen sets come in double and king size; towel sets include mini, face, bath and bath mat. Beach towels and peshtemals complete the collection for the deck.",
        textDe: 'Von der Kettenstickerei der Linie Laverno bis zu den feinen Streifen von Bari bringt jede Kollektion die ruhige Eleganz des Meeres in die Kabine. Bettwäsche gibt es in Doppelbett- und Kingsize-Größe, Handtuchsets als Gäste-, Hand- und Duschtuch sowie Badvorleger. Strand- und Hamamtücher für das Deck ergänzen die Kollektion.'
      },
      'sofra': {
        tr: 'Sofra', en: 'Table', de: 'Tisch',
        textTr: 'Denizde kurulan sofra, karada kurulandan daha özenli olmayı hak eder. Zincir nakışlı masa örtüsü takımlarımız ve mercandan deniz kabuğuna uzanan motifleriyle Amerikan servislerimiz, her öğünü bir davete dönüştürüyor.',
        textEn: 'A table set at sea deserves even more care than one on land. Our chain-embroidered table linen sets and placemats with motifs from coral to seashells turn every meal into an occasion.',
        textDe: 'Ein Tisch auf See verdient noch mehr Sorgfalt als einer an Land. Unsere Tischwäsche mit Kettenstickerei und unsere Platzsets mit Motiven von Korallen bis Muscheln machen jede Mahlzeit zu einem besonderen Anlass.'
      },
      'aksesuar': {
        tr: 'Aksesuar', en: 'Accessories', de: 'Accessoires',
        textTr: 'Tepsilerden termoslara, buz kovalarından mumlara kadar her parça hem şık hem kullanışlı. Deri dokulu yüzeyler ve metal detaylar teknenin karakterine eşlik ederken, deniz motifli kırlentler güverteye renk katıyor.',
        textEn: 'From trays and thermoses to ice buckets and candles, every piece is both refined and practical. Leather-textured surfaces and metal details suit the character of the yacht, while sea-inspired cushions bring colour to the deck.',
        textDe: 'Von Tabletts und Isolierkannen bis zu Eiskübeln und Kerzen ist jedes Stück elegant und praktisch zugleich. Oberflächen in Lederoptik und Metalldetails passen zum Charakter der Yacht, während Kissen mit maritimen Motiven Farbe an Deck bringen.'
      },
      'yat-ic-mekani': {
        tr: 'Duvar Kağıdı, Perde, Halı ve Mobilya', en: 'Wallpaper, Curtains, Rugs and Furniture', de: 'Tapeten, Vorhänge, Teppiche und Möbel',
        textTr: "Bir teknenin iç mekânı, evdeki kadar konforlu ama denizin koşullarına uygun olmalı. Duvar kağıdından perdeye, halıdan mobilyaya kadar yatınızın iç mekânını bütüncül bir tasarımla ele alıyoruz.",
        textEn: "A yacht's interior should be as comfortable as a home, yet suited to life at sea. From wallpaper and curtains to rugs and furniture, we approach your yacht's interior as one complete design.",
        textDe: 'Das Interieur einer Yacht sollte so komfortabel sein wie ein Zuhause und zugleich den Bedingungen auf See standhalten. Von Tapeten und Vorhängen bis zu Teppichen und Möbeln gestalten wir das Interieur Ihrer Yacht als stimmiges Ganzes.'
      }
    };
    // Ara başlık ÇOĞUL eşlemesi (müşteri talimatı) — anahtar etiketTr (tekil).
    // Burada olmayan etiketler (Nevresim & Havlu'nun hepsi) kendi etiketTr/
    // etiketEn'i aynen ara başlık olarak kullanır.
    var SUBGROUP_LABEL_OVERRIDE = {
      'Masa Örtüsü Takımı': { tr: 'Masa Örtüsü Takımları', en: 'Table Linen Sets', de: 'Tischwäsche-Sets' },
      'Amerikan Servis': { tr: 'Amerikan Servisler', en: 'Placemat Sets', de: 'Platzsets' },
      'Tepsi': { tr: 'Tepsiler', en: 'Trays', de: 'Tabletts' },
      'Set': { tr: 'Setler', en: 'Sets', de: 'Sets' },
      'Termos': { tr: 'Termoslar', en: 'Thermoses', de: 'Isolierkannen' },
      'Buz Kovası': { tr: 'Buz Kovaları', en: 'Ice Buckets', de: 'Eiskübel' },
      'Mum': { tr: 'Mumlar', en: 'Candles', de: 'Kerzen' },
      'Dekoratif Aksesuar': { tr: 'Dekoratif Aksesuarlar', en: 'Decorative Accessories', de: 'Dekorative Accessoires' },
      'Kırlent': { tr: 'Kırlentler', en: 'Cushions', de: 'Kissen' }
    };

    var activeFilter = 'tumu';
    var lightboxImgs = []; // o an görünen TÜM kartlar, görüntülenme sırasında
    var curIdx = 0;

    function makeCardEl(item, globalIdx, isLarge) {
      var el = document.createElement('article');
      el.className = 'product-card';
      var photo = document.createElement('div');
      photo.className = 'product-photo ' + (isLarge ? 'ratio-4-3' : 'ratio-1-1');
      var inner = document.createElement('div');
      inner.className = 'product-photo-inner';
      var img = document.createElement('img');
      img.src = '../' + item.src;
      img.alt = (item.etiketEn && getLang() !== 'tr' ? item.etiketEn : item.etiketTr) + ' – Corniche Mare – Corniche İstanbul';
      img.loading = 'lazy';
      img.setAttribute('data-lightbox-idx', globalIdx);
      inner.appendChild(img);
      photo.appendChild(inner);
      el.appendChild(photo);
      return el;
    }

    function makeSubheadingEl(item) {
      var override = SUBGROUP_LABEL_OVERRIDE[item.etiketTr];
      var tr = override ? override.tr : item.etiketTr;
      var en = override ? override.en : (item.etiketEn || item.etiketTr);
      var de = override ? override.de : (item.etiketDe || en);
      var el = document.createElement('div');
      el.className = 'yat-marin-subheading';
      el.setAttribute('data-tr', tr);
      el.setAttribute('data-en', en);
      el.setAttribute('data-de', de);
      el.textContent = L({ tr: tr, en: en, de: de });
      return el;
    }

    function makeSectionEl(slug, items, startIdx) {
      var meta = SECTION_META[slug];
      var section = document.createElement('section');
      section.className = 'yat-marin-section';
      var h2 = document.createElement('h2');
      h2.setAttribute('data-tr', meta.tr);
      h2.setAttribute('data-en', meta.en);
      h2.setAttribute('data-de', meta.de);
      h2.textContent = L(meta);
      var p = document.createElement('p');
      p.setAttribute('data-tr', meta.textTr);
      p.setAttribute('data-en', meta.textEn);
      p.setAttribute('data-de', meta.textDe);
      p.textContent = L(meta, 'text');
      section.appendChild(h2);
      section.appendChild(p);

      var grid = document.createElement('div');
      grid.className = 'yat-marin-grid' + (slug === 'yat-ic-mekani' ? ' yat-marin-grid-large' : '');
      // Yat İç Mekânı'nda tek grup var (zaten bölüm başlığı onu anlatıyor) —
      // ara başlık yok. Diğer üç bölümde ardışık aynı etiketTr = tek grup.
      var useSubheadings = slug !== 'yat-ic-mekani';
      var prevLabel = null;
      for (var i = 0; i < items.length; i++) {
        if (useSubheadings && items[i].etiketTr !== prevLabel) {
          grid.appendChild(makeSubheadingEl(items[i]));
          prevLabel = items[i].etiketTr;
        }
        grid.appendChild(makeCardEl(items[i], startIdx + i, slug === 'yat-ic-mekani'));
      }
      section.appendChild(grid);
      return section;
    }

    function render() {
      sectionsEl.innerHTML = '';
      var slugs = activeFilter === 'tumu' ? SECTION_ORDER : [activeFilter];
      lightboxImgs = [];
      for (var s = 0; s < slugs.length; s++) {
        var slug = slugs[s];
        var items = data.items.filter(function (it) { return it.slug === slug; });
        var startIdx = lightboxImgs.length;
        sectionsEl.appendChild(makeSectionEl(slug, items, startIdx));
        for (var i = 0; i < items.length; i++) lightboxImgs.push('../' + items[i].src);
      }
    }

    if (filtersWrap) {
      var btns = filtersWrap.querySelectorAll('button');
      for (var fi = 0; fi < btns.length; fi++) {
        btns[fi].addEventListener('click', function () {
          for (var k = 0; k < btns.length; k++) btns[k].classList.remove('is-active');
          this.classList.add('is-active');
          activeFilter = this.getAttribute('data-tur');
          render();
        });
      }
    }

    if (lightbox && lbImg) {
      var show = function (i) {
        curIdx = (i + lightboxImgs.length) % lightboxImgs.length;
        lbImg.src = lightboxImgs[curIdx];
      };
      sectionsEl.addEventListener('click', function (e) {
        var t = e.target;
        if (t.tagName === 'IMG' && t.hasAttribute('data-lightbox-idx')) {
          show(parseInt(t.getAttribute('data-lightbox-idx'), 10));
          lightbox.classList.add('is-open');
        }
      });
      lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
        lightbox.classList.remove('is-open');
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) lightbox.classList.remove('is-open');
      });
      lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { show(curIdx - 1); });
      lightbox.querySelector('.lightbox-next').addEventListener('click', function () { show(curIdx + 1); });
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') lightbox.classList.remove('is-open');
        if (e.key === 'ArrowLeft') show(curIdx - 1);
        if (e.key === 'ArrowRight') show(curIdx + 1);
      });
      (function () {
        var startX = 0, startY = 0, tracking = false;
        lightbox.addEventListener('touchstart', function (e) {
          if (!e.touches || !e.touches.length) return;
          tracking = true;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }, { passive: true });
        lightbox.addEventListener('touchend', function (e) {
          if (!tracking) return;
          tracking = false;
          var t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          var dx = t.clientX - startX;
          var dy = t.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0) show(curIdx + 1); else show(curIdx - 1);
          }
        }, { passive: true });
      })();
    }

    render();
  }

  /* ---------------- Çalıştığımız Markalar (Foto Paketi 7, 2026-12-14) ----------------
     markalar/index.html'e özel: filtre/lightbox YOK (OKU_BENI istemedi), tek
     bölüm ("Aydınlatma") + 11 marka kartı. Kart: 4:5 ürün görseli
     (.product-photo/.product-photo-inner yeniden kullanılıyor) + marka adı
     (h3) + varsa küçük gri satır (satirTr boşsa eklenmiyor — OKU_BENI net:
     "boş olanlara bir şey eklenmesin"). Intro Lighting'in (src:null) görseli
     yok — koyu zeminli, ortasında sadece adı yazan ayrı kart türü. Veri:
     js/markalar-data.js (window.CORNICHE_MARKALAR). */
  function initMarkalarGrid() {
    var grids = document.querySelectorAll('[data-markalar-grid]');
    var data = window.CORNICHE_MARKALAR;
    if (!grids.length || !data) return;

    function makeCardEl(item) {
      var el = document.createElement('article');
      el.className = 'brand-card';
      if (item.src) {
        var photo = document.createElement('div');
        photo.className = 'product-photo ratio-4-5';
        var inner = document.createElement('div');
        inner.className = 'product-photo-inner';
        var img = document.createElement('img');
        img.src = '../' + item.src;
        img.alt = item.marka + ' – Corniche İstanbul';
        img.loading = 'lazy';
        inner.appendChild(img);
        photo.appendChild(inner);
        el.appendChild(photo);
        var h3 = document.createElement('h3');
        h3.className = 'brand-card-title';
        h3.textContent = item.marka;
        el.appendChild(h3);
        if (item.satirTr) {
          var p = document.createElement('p');
          p.className = 'brand-card-line';
          p.setAttribute('data-tr', item.satirTr);
          p.setAttribute('data-en', item.satirEn || item.satirTr);
          p.setAttribute('data-de', item.satirDe || item.satirEn || item.satirTr);
          p.textContent = L(item, 'satir');
          el.appendChild(p);
        }
      } else {
        // Görseli yok (Intro Lighting) — koyu zeminli, sadece adı yazan kart.
        el.classList.add('brand-card-noimage');
        var photoDark = document.createElement('div');
        photoDark.className = 'product-photo ratio-4-5';
        var innerDark = document.createElement('div');
        innerDark.className = 'product-photo-inner brand-card-noimage-inner';
        var name = document.createElement('span');
        name.className = 'brand-card-noimage-name';
        name.textContent = item.marka;
        innerDark.appendChild(name);
        photoDark.appendChild(innerDark);
        el.appendChild(photoDark);
      }
      return el;
    }

    for (var g = 0; g < grids.length; g++) {
      var section = grids[g].getAttribute('data-markalar-grid');
      var items = data[section] || [];
      for (var i = 0; i < items.length; i++) {
        grids[g].appendChild(makeCardEl(items[i]));
      }
    }
  }

  /* ---------------- Tekstil koleksiyon kartları (Foto Paketi 4, 2026-12-12) ----------------
     Aydınlatma/Aksesuar'dan MİMARİ OLARAK FARKLI: düz ızgara+filtre değil,
     7 "koleksiyon kartı" (klasör = kart, sıra liste.csv/OKU_BENI sırası).
     Karta tıklanınca o koleksiyonun TÜM görselleri lightbox'ta açılıyor;
     ok tuşları/swipe ile SADECE o koleksiyon İÇİNDE gezinilir (koleksiyonlar
     arası geçiş YOK, filtre YOK, "daha fazla göster" YOK — müşteri talimatı).
     Kumas_Detaylari aralığındaki görsellerde lightbox'ta "Kumaş detayları /
     Fabric details" başlığı (.lightbox-caption) gösterilir, diğerlerinde
     gizli. Veri: js/tekstil-data.js (window.CORNICHE_TEKSTIL). */
  function initTekstilGrid() {
    var gridEl = document.querySelector('[data-tekstil-grid]');
    var data = window.CORNICHE_TEKSTIL;
    if (!gridEl || !data) return;

    // Üst split-hero kapak (müşterinin ek talimatı, OKU_BENI'nin "ortadan
    // kırp" talimatının YERİNE geçiyor) — "00_KAPAK_" dosyası, sahte veri
    // değil. Aydınlatma/Aksesuar'daki AYNI veri-güdümlü desen.
    var heroEl = document.querySelector('[data-tekstil-hero]');
    if (heroEl && data.kapak) {
      heroEl.innerHTML = '<img src="../' + data.kapak.src + '" alt="' + L({ tr: 'Tekstil – Corniche İstanbul', en: 'Textiles – Corniche Istanbul', de: 'Textilien – Corniche Istanbul' }) + '" loading="eager" fetchpriority="high">';
    } else if (heroEl) {
      heroEl.style.display = 'none';
    }

    var collections = data.collections || [];

    // Düz dizi: TÜM koleksiyonların TÜM görselleri, liste.csv sırası
    // korunarak art arda ekleniyor (data-lightbox-idx bu diziye işaret
    // ediyor). flatRangeStart/End ve collectionStart paralel diziler —
    // lightbox'ta ok/swipe gezinmesi sadece kendi koleksiyonunun
    // [start, end) aralığında wrap ediyor, komşu koleksiyona sızmıyor.
    var flatImgs = [];
    var flatIsKumas = [];
    var flatRangeStart = [];
    var flatRangeEnd = [];
    var collectionStart = []; // collections ile paralel, aynı sırada

    collections.forEach(function (col) {
      var start = flatImgs.length;
      var kumasCount = col.kumasCount || 0;
      var kumasStartIdx = col.gallery.length - kumasCount;
      col.gallery.forEach(function (fname, idx) {
        flatImgs.push('../assets/koleksiyon-web/tekstil/' + fname);
        flatIsKumas.push(kumasCount > 0 && idx >= kumasStartIdx);
      });
      var end = flatImgs.length;
      for (var i = start; i < end; i++) {
        flatRangeStart.push(start);
        flatRangeEnd.push(end);
      }
      collectionStart.push(start);
    });

    function makeCardEl(col, idx) {
      var el = document.createElement('article');
      el.className = 'tekstil-card';
      var photo = document.createElement('div');
      photo.className = 'tekstil-card-photo';
      var img = document.createElement('img');
      img.src = '../assets/koleksiyon-web/tekstil/' + col.gallery[0];
      img.alt = L(col, 'name') + ' – Corniche İstanbul';
      img.loading = 'lazy';
      img.setAttribute('data-lightbox-idx', collectionStart[idx]);
      photo.appendChild(img);
      el.appendChild(photo);
      // OKU_BENI açık talimatı — "Kart adı: klasör adı". Sitenin genel
      // "görsel altına yazı yok" kuralının BİLİNÇLİ istisnası.
      var name = document.createElement('p');
      name.className = 'tekstil-card-name';
      name.textContent = L(col, 'name');
      el.appendChild(name);
      return el;
    }

    gridEl.innerHTML = '';
    collections.forEach(function (col, idx) {
      gridEl.appendChild(makeCardEl(col, idx));
    });

    var lightbox = document.querySelector('.lightbox');
    var lbImg = lightbox ? lightbox.querySelector('img') : null;
    var lbCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
    var curIdx = 0;

    if (lightbox && lbImg) {
      var show = function (i) {
        curIdx = i;
        lbImg.src = flatImgs[curIdx];
        if (lbCaption) {
          if (flatIsKumas[curIdx]) {
            lbCaption.setAttribute('data-tr', 'Kumaş detayları');
            lbCaption.setAttribute('data-en', 'Fabric details');
            lbCaption.setAttribute('data-de', 'Stoffdetails');
            lbCaption.textContent = L({ tr: 'Kumaş detayları', en: 'Fabric details', de: 'Stoffdetails' });
            lbCaption.style.display = '';
          } else {
            lbCaption.setAttribute('data-tr', '');
            lbCaption.setAttribute('data-en', '');
            lbCaption.setAttribute('data-de', '');
            lbCaption.textContent = '';
            lbCaption.style.display = 'none';
          }
        }
      };
      var showPrev = function () {
        var start = flatRangeStart[curIdx];
        var end = flatRangeEnd[curIdx];
        var next = curIdx - 1;
        if (next < start) next = end - 1;
        show(next);
      };
      var showNext = function () {
        var start = flatRangeStart[curIdx];
        var end = flatRangeEnd[curIdx];
        var next = curIdx + 1;
        if (next >= end) next = start;
        show(next);
      };
      gridEl.addEventListener('click', function (e) {
        var t = e.target;
        if (t.tagName === 'IMG' && t.hasAttribute('data-lightbox-idx')) {
          show(parseInt(t.getAttribute('data-lightbox-idx'), 10));
          lightbox.classList.add('is-open');
        }
      });
      lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
        lightbox.classList.remove('is-open');
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) lightbox.classList.remove('is-open');
      });
      lightbox.querySelector('.lightbox-prev').addEventListener('click', showPrev);
      lightbox.querySelector('.lightbox-next').addEventListener('click', showNext);
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') lightbox.classList.remove('is-open');
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
      });
      (function () {
        var startX = 0, startY = 0, tracking = false;
        lightbox.addEventListener('touchstart', function (e) {
          if (!e.touches || !e.touches.length) return;
          tracking = true;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }, { passive: true });
        lightbox.addEventListener('touchend', function (e) {
          if (!tracking) return;
          tracking = false;
          var t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          var dx = t.clientX - startX;
          var dy = t.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0) showNext(); else showPrev();
          }
        }, { passive: true });
      })();
    }
  }

  /* ---------------- Mobilya "Koleksiyondan" ızgarası (Foto Paketi 5,
     2026-12-13; 2026-12-14 müşteri revizyonu madde 1) ----------------
     koleksiyon/mobilya.html'e özel: Tekstil'deki lightbox desenini KOPYALAR
     ama tek koleksiyon (9 görsel) olduğu için flatten/aralık mantığı yok —
     lightbox prev/next tüm dizi içinde wrap ediyor. Altına yazı KONMUYOR
     (müşteri talimatı), caption elemanı da yok. Kartlar artık
     Uygulamalarımızdan ile AYNI .gallery-photo deseni (16:9, object-fit:
     cover, çerçeve stili aynı) — görseller yatay olduğu için eski dikey 4:5
     kutudaki büyük boşluklar kalktı. Veri: js/mobilya-data.js
     (window.CORNICHE_MOBILYA). */
  function initMobilyaKoleksiyonGrid() {
    var heroEl = document.querySelector('[data-mobilya-hero]');
    var gridEl = document.querySelector('[data-mobilya-koleksiyon-grid]');
    var data = window.CORNICHE_MOBILYA;
    if (!data) return;

    if (heroEl && data.kapak) {
      heroEl.innerHTML = '<img src="../' + data.kapak.src + '" alt="' + L({ tr: 'Özel Tasarım Mobilya – Corniche İstanbul', en: 'Bespoke Furniture – Corniche Istanbul', de: 'Maßgefertigte Möbel – Corniche Istanbul' }) + '" loading="eager" fetchpriority="high">';
    } else if (heroEl) {
      heroEl.style.display = 'none';
    }

    if (!gridEl) return;
    var items = data.koleksiyon || [];
    var imgs = items.map(function (fname) { return '../assets/koleksiyon-web/mobilya/' + fname; });

    gridEl.innerHTML = '';
    items.forEach(function (fname, idx) {
      var photo = document.createElement('div');
      photo.className = 'gallery-photo';
      var img = document.createElement('img');
      img.src = '../assets/koleksiyon-web/mobilya/' + fname;
      img.alt = L({ tr: 'Mobilya takımı – Corniche İstanbul', en: 'Furniture set – Corniche Istanbul', de: 'Möbelset – Corniche Istanbul' });
      img.loading = 'lazy';
      img.setAttribute('data-lightbox-idx', idx);
      photo.appendChild(img);
      gridEl.appendChild(photo);
    });

    var lightbox = document.querySelector('.lightbox');
    var lbImg = lightbox ? lightbox.querySelector('img') : null;
    var curIdx = 0;

    if (lightbox && lbImg) {
      var show = function (i) {
        curIdx = i;
        lbImg.src = imgs[curIdx];
      };
      var showPrev = function () {
        var next = curIdx - 1;
        if (next < 0) next = imgs.length - 1;
        show(next);
      };
      var showNext = function () {
        var next = curIdx + 1;
        if (next >= imgs.length) next = 0;
        show(next);
      };
      gridEl.addEventListener('click', function (e) {
        var t = e.target;
        if (t.tagName === 'IMG' && t.hasAttribute('data-lightbox-idx')) {
          show(parseInt(t.getAttribute('data-lightbox-idx'), 10));
          lightbox.classList.add('is-open');
        }
      });
      lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
        lightbox.classList.remove('is-open');
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) lightbox.classList.remove('is-open');
      });
      lightbox.querySelector('.lightbox-prev').addEventListener('click', showPrev);
      lightbox.querySelector('.lightbox-next').addEventListener('click', showNext);
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') lightbox.classList.remove('is-open');
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
      });
      (function () {
        var startX = 0, startY = 0, tracking = false;
        lightbox.addEventListener('touchstart', function (e) {
          if (!e.touches || !e.touches.length) return;
          tracking = true;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }, { passive: true });
        lightbox.addEventListener('touchend', function (e) {
          if (!tracking) return;
          tracking = false;
          var t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          var dx = t.clientX - startX;
          var dy = t.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0) showNext(); else showPrev();
          }
        }, { passive: true });
      })();
    }
  }

  /* ---------------- Showroom "Showroom'dan" galerisi (2026-12-14 müşteri
     revizyonu, madde 3) ----------------
     showroom/index.html'e özel: statik HTML'deki 6 .gallery-photo img'inin
     (vitrin, kumaş, + 4 aksesuar showroom fotoğrafı) data-lightbox-idx
     değerlerini kullanıp paylaşılan .lightbox'ı açıyor — initMobilyaKoleksiyonGrid
     ile AYNI basit wrap mantığı (tek düz dizi, flatten/aralık yok). Görseller
     JS'te yeniden ÜRETİLMİYOR (statik HTML'de zaten var), sadece lightbox
     tıklama/gezinme eklendi. */
  function initShowroomGallery() {
    var gridEl = document.querySelector('[data-showroom-gallery]');
    if (!gridEl) return;
    var imgEls = Array.prototype.slice.call(gridEl.querySelectorAll('img[data-lightbox-idx]'));
    var imgs = imgEls.map(function (img) { return img.getAttribute('src'); });

    var lightbox = document.querySelector('.lightbox');
    var lbImg = lightbox ? lightbox.querySelector('img') : null;
    var curIdx = 0;

    if (lightbox && lbImg && imgs.length) {
      var show = function (i) {
        curIdx = i;
        lbImg.src = imgs[curIdx];
      };
      var showPrev = function () {
        var next = curIdx - 1;
        if (next < 0) next = imgs.length - 1;
        show(next);
      };
      var showNext = function () {
        var next = curIdx + 1;
        if (next >= imgs.length) next = 0;
        show(next);
      };
      gridEl.addEventListener('click', function (e) {
        var t = e.target;
        if (t.tagName === 'IMG' && t.hasAttribute('data-lightbox-idx')) {
          show(parseInt(t.getAttribute('data-lightbox-idx'), 10));
          lightbox.classList.add('is-open');
        }
      });
      lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
        lightbox.classList.remove('is-open');
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) lightbox.classList.remove('is-open');
      });
      lightbox.querySelector('.lightbox-prev').addEventListener('click', showPrev);
      lightbox.querySelector('.lightbox-next').addEventListener('click', showNext);
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') lightbox.classList.remove('is-open');
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
      });
      (function () {
        var startX = 0, startY = 0, tracking = false;
        lightbox.addEventListener('touchstart', function (e) {
          if (!e.touches || !e.touches.length) return;
          tracking = true;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }, { passive: true });
        lightbox.addEventListener('touchend', function (e) {
          if (!tracking) return;
          tracking = false;
          var t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          var dx = t.clientX - startX;
          var dy = t.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0) showNext(); else showPrev();
          }
        }, { passive: true });
      })();
    }
  }

  /* ---------------- dünya haritası (Hakkımızda, madde 4) ----------------
     PDF s.5-6 "Faaliyet Gösterdiğimiz Ülke & Şehirler" + Azerbaycan/Bakü.
     href değerleri sadece gerçekten var olan proje sayfalarına gidiyor
     (Bakü Villa, Moskova Malikanesi) — diğerlerinde proje galerisi yok,
     sahte proje/link uydurulmadı, sadece ülke adı (+ varsa referans adı)
     gösteriliyor. */
  var WORLD_MAP_DATA = {
    tr: {
      name: 'Türkiye', nameEn: 'Türkiye', nameDe: 'Türkei',
      note: 'Merkez ofisimiz — İstanbul', noteEn: 'Our head office — Istanbul', noteDe: 'Unser Hauptsitz — Istanbul',
      cities: [
        { key: 'istanbul', label: 'İstanbul (14 proje)', labelEn: 'Istanbul (14 projects)', labelDe: 'Istanbul (14 Projekte)', href: '../projeler/index.html' },
        { key: 'bursa', label: 'Bursa — Bademli Projesi', labelEn: 'Bursa — Bademli Project', labelDe: 'Bursa — Projekt Bademli', href: '../projeler/proje-detay.html?id=bursa-bademli' },
        { key: 'corlu', label: 'Tekirdağ — Çorlu Evi', labelEn: 'Tekirdağ — Çorlu House', labelDe: 'Tekirdağ — Haus in Çorlu', href: '../projeler/proje-detay.html?id=tekirdag-corlu-evi' },
        { key: 'gocek', label: 'Fethiye — Göcek Tekne Projesi', labelEn: 'Fethiye — Göcek Yacht Project', labelDe: 'Fethiye — Yachtprojekt Göcek', href: '../projeler/proje-detay.html?id=fethiye-gocek-tekne' },
        { key: 'abant', label: 'Bolu — Abant Köşk Otel', labelEn: 'Bolu — Abant Köşk Hotel', labelDe: 'Bolu — Abant Köşk Hotel', href: '../projeler/proje-detay.html?id=abant-kosk-otel' }
      ]
    },
    us: { name: 'ABD', nameEn: 'USA', nameDe: 'USA', note: null },
    gb: { name: 'Birleşik Krallık', nameEn: 'United Kingdom', nameDe: 'Vereinigtes Königreich', note: null },
    ae: { name: 'Birleşik Arap Emirlikleri', nameEn: 'United Arab Emirates', nameDe: 'Vereinigte Arabische Emirate', note: null },
    qa: {
      name: 'Katar', nameEn: 'Qatar', nameDe: 'Katar',
      note: 'Doha — Khalid Fakhroo Residence (referans)', noteEn: 'Doha — Khalid Fakhroo Residence (reference)', noteDe: 'Doha — Residenz Khalid Fakhroo (Referenz)'
    },
    es: { name: 'İspanya', nameEn: 'Spain', nameDe: 'Spanien', note: null },
    tz: { name: 'Tanzanya', nameEn: 'Tanzania', nameDe: 'Tansania', note: null },
    ru: {
      name: 'Rusya', nameEn: 'Russia', nameDe: 'Russland', note: null,
      cities: [{ label: 'Moskova — Malikâne Projesi', labelEn: 'Moscow — Mansion Project', labelDe: 'Moskau — Anwesen', href: '../projeler/proje-detay.html?id=moskova-malikanesi' }]
    },
    dz: { name: 'Cezayir', nameEn: 'Algeria', nameDe: 'Algerien', note: null },
    iq: { name: 'Irak', nameEn: 'Iraq', nameDe: 'Irak', note: null },
    rs: {
      name: 'Sırbistan', nameEn: 'Serbia', nameDe: 'Serbien',
      note: 'Hotel Vranje (referans)', noteEn: 'Hotel Vranje (reference)', noteDe: 'Hotel Vranje (Referenz)'
    },
    /* madde (Faz B, 2026-12-08) — müşteri "Azerbaycan için teyit bekliyorum,
       şimdilik listeden/haritadan çıkar" dedi. Veri SİLİNMEDİ (gerçek Bakü
       villa proje linki dahil), sadece aşağıdaki initWorldMap() haritanın
       "aktif/vurgulu" ülke setini oluştururken bu kaydı `active:false`
       bayrağına göre atlıyor — ülkenin SVG şekli hâlâ haritada duruyor,
       sadece sönük/vurgusuz (diğer ~300 ülke gibi) kalıyor, listede ve
       haritada tıklanamaz oluyor. Onay gelince TEK satır (active:false ->
       active:true, aşağıdaki initWorldMap filtre satırı) ile geri açılır. */
    az: {
      name: 'Azerbaycan', nameEn: 'Azerbaijan', nameDe: 'Aserbaidschan', note: null, active: false,
      cities: [{ label: 'Bakü — Villa Projesi', labelEn: 'Baku — Villa Project', labelDe: 'Baku — Villa', href: '../projeler/proje-detay.html?id=baku-villa' }]
    }
  };

  function initWorldMap() {
    var svg = document.getElementById('dunya-haritasi-svg');
    var infoBox = document.querySelector('[data-wm-info]');
    if (!svg || !infoBox) return;
    var eyebrowEl = infoBox.querySelector('[data-wm-info-eyebrow]');
    var nameEl = infoBox.querySelector('[data-wm-info-title]');
    var noteEl = infoBox.querySelector('[data-wm-info-body]');
    var listBtns = Array.prototype.slice.call(document.querySelectorAll('.wm-list-btn'));
    var hoverLabel = svg.querySelector('[data-wm-hover-label]');
    var hoverLabelBg = svg.querySelector('[data-wm-hover-label-bg]');
    var shapeEls = {};
    var dotGroups = {};
    var hoveredIso = null;

    svg.querySelectorAll('[data-wm-dot]').forEach(function (d) {
      var dotIso = d.getAttribute('data-wm-dot');
      // active:false (şimdilik sadece Azerbaycan) ülkenin noktası da
      // devre dışı — bu ülkede zaten yok ama ileride eklenirse diye.
      if (WORLD_MAP_DATA[dotIso] && WORLD_MAP_DATA[dotIso].active === false) {
        d.style.display = 'none';
        return;
      }
      (dotGroups[dotIso] = dotGroups[dotIso] || []).push(d);
    });

    Object.keys(WORLD_MAP_DATA).forEach(function (iso) {
      // active:false (şimdilik sadece Azerbaycan) — şekil haritada kalır ama
      // vurgulanmaz/tıklanamaz, diğer ~300 sönük ülke gibi davranır.
      if (WORLD_MAP_DATA[iso].active === false) return;
      var el = svg.querySelector('[id="' + iso + '"]');
      if (el) {
        // Bazı ülkeler <path id="xx">, bazıları (ada/takımadalı — us/gb/es/ru
        // gibi) <g id="xx"><path/>...</g>. Class'ı sadece üst elemana eklemek
        // yetmiyor — generic ".wm-svg path" kuralı iç path'leri ezip koyu
        // bırakıyor (fill doğrudan hedeflenen elemanda kazanıyor, inherit
        // değil). Bu yüzden class'ı kendisine VE tüm iç path'lerine ekliyoruz.
        el.classList.add('wm-active');
        el.querySelectorAll('path').forEach(function (p) { p.classList.add('wm-active'); });
        shapeEls[iso] = el;
      }
    });

    // Işık bandı (madde 1) — maske içeriğini, her aktif ülkenin şekline
    // <use> ile referans vererek JS'den bir kere kuruyoruz (sadece gümüş
    // ülkelerin üstünden geçsin diye). Animasyon (sweep) SADECE hareket
    // izinliyse ekleniyor — prefers-reduced-motion'da band tamamen sabit/
    // görünmez kalır (telefonda "ilk açılışta bir kere geçen ışık" da zaten
    // bu döngünün ilk 3 saniyesi, ayrı bir mekanizmaya gerek yok).
    var maskG = svg.querySelector('[data-wm-shimmer-mask-g]');
    if (maskG) {
      Object.keys(shapeEls).forEach(function (iso) {
        var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttribute('href', '#' + iso);
        use.setAttribute('fill', '#fff');
        maskG.appendChild(use);
      });
    }
    if (!prefersReducedMotion) {
      var shimmerGrad = svg.querySelector('#wm-shimmer-grad');
      if (shimmerGrad) {
        [['x1', '-200;1000;1000'], ['x2', '-120;1080;1080']].forEach(function (pair) {
          var anim = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
          anim.setAttribute('attributeName', pair[0]);
          anim.setAttribute('values', pair[1]);
          anim.setAttribute('keyTimes', '0;0.333;1');
          anim.setAttribute('calcMode', 'linear');
          anim.setAttribute('dur', '9s');
          anim.setAttribute('repeatCount', 'indefinite');
          shimmerGrad.appendChild(anim);
        });
      }
    }

    function bringToFront(el) { el.parentNode.appendChild(el); }

    function positionHoverLabel(iso, el) {
      if (!hoverLabel || !WORLD_MAP_DATA[iso]) return;
      var bbox = el.getBBox();
      var vb = svg.viewBox.baseVal;
      var x = bbox.x + bbox.width / 2;
      var y = Math.max(vb.y + 14, bbox.y - 6);
      hoverLabel.setAttribute('x', x);
      hoverLabel.setAttribute('y', y);
      hoverLabel.textContent = L(WORLD_MAP_DATA[iso], 'name');
      hoverLabel.classList.add('is-visible');
      // madde 1 (2026-12-16, 3. tur) — koyu rozet arka planı, metnin kendi
      // getBBox()'ına göre (x/y/textContent ayarlandıktan SONRA) ölçülüyor.
      if (hoverLabelBg) {
        var tb = hoverLabel.getBBox();
        var padX = 7, padY = 4;
        hoverLabelBg.setAttribute('x', tb.x - padX);
        hoverLabelBg.setAttribute('y', tb.y - padY);
        hoverLabelBg.setAttribute('width', tb.width + padX * 2);
        hoverLabelBg.setAttribute('height', tb.height + padY * 2);
        hoverLabelBg.classList.add('is-visible');
      }
    }
    function hideHoverLabel() {
      if (hoverLabel) hoverLabel.classList.remove('is-visible');
      if (hoverLabelBg) hoverLabelBg.classList.remove('is-visible');
    }
    function liftCountry(iso, on) {
      if (dotGroups[iso]) dotGroups[iso].forEach(function (d) { d.classList.toggle('is-lifted', on); });
    }

    // madde 2 — hover (fare) / tap (telefon): ülke öne alınır (DOM sırası),
    // adı üstünde görünür, kendi kırmızı noktaları (varsa) onunla kalkar.
    function hover(iso) {
      // Fare Türkiye'nin üstünde hareketsizken bringToFront (appendChild)
      // DOM'u mutasyona uğratıyor, tarayıcı bunu "imlecin altındaki eleman
      // değişti" sayıp mouseenter'ı yeniden gönderiyordu — sonsuz döngü,
      // click hiç oluşmuyordu (mousedown/mouseup var, click yok). Zaten
      // hoveredIso === iso ise öne alma/etiketleme tekrar gerekmiyor.
      if (hoveredIso === iso) return;
      hoveredIso = iso;
      var el = shapeEls[iso];
      if (el) { bringToFront(el); positionHoverLabel(iso, el); }
      liftCountry(iso, true);
      // madde 1 (2026-12-16, masaüstü revizyonu) — ülkenin üstüne her
      // gelişte (haritada veya listede) İstanbul'dan oraya bir "fişek" atılır;
      // hoveredIso koruması sayesinde fare hareketsizken tekrar tekrar
      // tetiklenmiyor (zaten yukarıdaki erken return bunu engelliyor).
      fireFirework(iso);
    }
    function clearHover() {
      if (!hoveredIso) return;
      hideHoverLabel();
      liftCountry(hoveredIso, false);
      hoveredIso = null;
    }

    function select(iso) {
      var data = WORLD_MAP_DATA[iso];
      if (!data) return;
      // madde 2d (2026-12-16, masaüstü revizyonu) — Türkiye yakınlaşması
      // açıkken listeden/haritadan başka bir ülke seçilince yakınlaşma
      // kendiliğinden kapanıp dünya haritasına dönülsün.
      if (iso !== 'tr' && turkeyZoom && turkeyZoom.classList.contains('is-open')) closeTurkeyZoom();
      if (eyebrowEl) {
        eyebrowEl.textContent = iso === 'tr'
          ? upperForLang(L(data, 'name')) + ' · ' + upperForLang(L({ tr: 'Merkez Ofisimiz', en: 'Our Head Office', de: 'Unser Hauptsitz' }))
          : upperForLang(L(data, 'name'));
      }
      nameEl.textContent = L(data, 'name');
      var html = '';
      // madde 1 (2026-12-16, 4. tur) — taslak (Harita_Son_Duzen.png) birebir:
      // Türkiye'de eyebrow zaten "merkez ofisimiz" diyor, ayrı not satırı
      // tekrar olurdu — sadece Türkiye'de not gizleniyor. 5 şehir düz bilgi
      // metni (link değil, gerçek linkler Türkiye yakınlaşmasında); tek
      // projeli ülkelerde (ör. Rusya) iş açıklaması düz metin + ayrı
      // "Projeyi incele →" linki.
      if (data.note && iso !== 'tr') { html += '<p class="wm-info-note-text">' + L(data, 'note') + '</p>'; }
      if (iso === 'tr') {
        if (data.cities && data.cities.length) {
          html += '<ul class="wm-info-cities">' + data.cities.map(function (c) {
            return '<li data-wm-tr-city="' + c.key + '">' + L(c, 'label') + '</li>';
          }).join('') + '</ul>';
        }
        // madde 1 (2026-12-16, 3. tur) — Türkiye seçiliyken panelde ayrıca
        // doğrudan yakınlaşmayı açan bir buton var (haritada Türkiye'ye
        // tıklamanın yanında); openTurkeyZoom aşağıda tanımlı ama function
        // declaration olduğu için hoisting sayesinde burada erişilebilir.
        html += '<button type="button" class="wm-info-zoom-btn" data-wm-info-zoom-btn>' + L({ tr: 'Türkiye\'ye yaklaş', en: 'Zoom in on Türkiye', de: 'Türkei heranzoomen' }) + ' +</button>';
      } else if (data.cities && data.cities.length) {
        html += '<p class="wm-info-note-text">' + L(data.cities[0], 'label') + '</p>';
        html += '<a class="wm-info-project-link" href="' + data.cities[0].href + '">' + L({ tr: 'Projeyi incele', en: 'View project', de: 'Projekt ansehen' }) + ' →</a>';
      }
      noteEl.innerHTML = html;
      // madde 2c (2026-12-16, masaüstü revizyonu) — buton yeniden oluşturulduğu
      // için (innerHTML) metnini yakınlaşmanın GÜNCEL açık/kapalı durumuna göre
      // şimdi senkronluyoruz (bkz. aşağıdaki syncZoomBtnLabel).
      if (iso === 'tr') syncZoomBtnLabel();
      Object.keys(shapeEls).forEach(function (k) {
        var isSel = k === iso;
        shapeEls[k].classList.toggle('is-selected', isSel);
        shapeEls[k].querySelectorAll('path').forEach(function (p) { p.classList.toggle('is-selected', isSel); });
      });
      listBtns.forEach(function (b) {
        b.classList.toggle('is-selected', b.getAttribute('data-wm') === iso);
      });
    }

    // madde 4 — Türkiye'ye tıklayınca aynı çerçevede detaylı yakınlaşma
    // görünümü açılıyor (bkz. index.html .wm-turkey-zoom). Sadece TIKLAMA
    // açıyor (hover değil) — hover/select mantığı değişmiyor.
    var turkeyZoom = document.querySelector('[data-wm-turkey-zoom]');
    var turkeyBack = document.querySelector('[data-wm-tr-back]');
    // madde 2c (2026-12-16, masaüstü revizyonu) — panelin "Türkiye'ye yaklaş +"
    // butonu, yakınlaşma açıkken "← Dünya haritası"na dönüşüp kapatıyor.
    function syncZoomBtnLabel() {
      var btn = infoBox.querySelector('[data-wm-info-zoom-btn]');
      if (!btn) return;
      var open = turkeyZoom && turkeyZoom.classList.contains('is-open');
      btn.textContent = open
        ? L({ tr: '← Dünya haritası', en: '← World map', de: '← Weltkarte' })
        : L({ tr: 'Türkiye\'ye yaklaş', en: 'Zoom in on Türkiye', de: 'Türkei heranzoomen' }) + ' +';
    }
    function openTurkeyZoom() { if (turkeyZoom) turkeyZoom.classList.add('is-open'); syncZoomBtnLabel(); }
    function closeTurkeyZoom() { if (turkeyZoom) turkeyZoom.classList.remove('is-open'); hideTrPopup(); syncZoomBtnLabel(); }
    if (turkeyBack) turkeyBack.addEventListener('click', closeTurkeyZoom);
    // madde 1 (2026-12-16, 3. tur) — panelde Türkiye seçiliyken görünen
    // "Türkiye'ye yaklaş +" butonu (select() içinde innerHTML ile ekleniyor,
    // bu yüzden doğrudan değil infoBox üzerinden delege edilmiş dinleyici).
    infoBox.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-wm-info-zoom-btn]')) {
        if (turkeyZoom && turkeyZoom.classList.contains('is-open')) closeTurkeyZoom(); else openTurkeyZoom();
      }
    });

    // madde 2b (2026-12-16, masaüstü revizyonu) — Türkiye yakınlaşmasındaki
    // şehir noktasının üstüne gelince/dokununca koyu etiket (proje adı +
    // "Projeyi incele →") açılıyor, sağ paneldeki aynı satır vurgulanıyor.
    var trSvg = document.querySelector('.wm-tr-svg');
    var trPopup = trSvg && trSvg.querySelector('[data-wm-tr-popup]');
    var trPopupBg = trPopup && trPopup.querySelector('[data-wm-tr-popup-bg]');
    var trPopupName = trPopup && trPopup.querySelector('[data-wm-tr-popup-name]');
    var trPopupLink = trPopup && trPopup.querySelector('[data-wm-tr-popup-link]');
    function trCityByKey(key) {
      var list = (WORLD_MAP_DATA.tr && WORLD_MAP_DATA.tr.cities) || [];
      for (var i = 0; i < list.length; i++) { if (list[i].key === key) return list[i]; }
      return null;
    }
    function showTrPopup(key, anchorEl) {
      var city = trCityByKey(key);
      if (!city || !trPopup) return;
      var dotG = anchorEl.querySelector('.wm-dot');
      var m = dotG && dotG.transform.baseVal.consolidate() ? dotG.transform.baseVal.consolidate().matrix : null;
      var x = m ? m.e : 0, y = m ? m.f : 0;
      trPopupName.textContent = L(city, 'label');
      trPopupName.setAttribute('x', x + 16);
      trPopupName.setAttribute('y', y - 18);
      trPopupLink.setAttribute('x', x + 16);
      trPopupLink.setAttribute('y', y - 2);
      var b1 = trPopupName.getBBox(), b2 = trPopupLink.getBBox();
      var padX = 8, minX = Math.min(b1.x, b2.x) - padX, maxX = Math.max(b1.x + b1.width, b2.x + b2.width) + padX;
      var minY = b1.y - 6, maxY = b2.y + b2.height + 6;
      trPopupBg.setAttribute('x', minX);
      trPopupBg.setAttribute('y', minY);
      trPopupBg.setAttribute('width', maxX - minX);
      trPopupBg.setAttribute('height', maxY - minY);
      trPopup.classList.add('is-visible');
      trPopup.setAttribute('data-active-key', key);
      document.querySelectorAll('li[data-wm-tr-city]').forEach(function (li) {
        li.classList.toggle('is-highlighted', li.getAttribute('data-wm-tr-city') === key);
      });
    }
    function hideTrPopup() {
      if (trPopup) trPopup.classList.remove('is-visible');
      document.querySelectorAll('li[data-wm-tr-city]').forEach(function (li) { li.classList.remove('is-highlighted'); });
    }
    if (trSvg) {
      trSvg.querySelectorAll('a[data-wm-tr-city]').forEach(function (a) {
        var key = a.getAttribute('data-wm-tr-city');
        a.addEventListener('mouseenter', function () { showTrPopup(key, a); });
        a.addEventListener('mouseleave', hideTrPopup);
        a.addEventListener('focus', function () { showTrPopup(key, a); });
        a.addEventListener('blur', hideTrPopup);
      });
    }
    if (trPopup) {
      trPopup.addEventListener('click', function () {
        var city = trCityByKey(trPopup.getAttribute('data-active-key'));
        if (city) window.location.href = city.href;
      });
    }

    // madde 1 (2026-12-16, telefon revizyonu) — nokta/hâle r'si (ve
    // viewBox'a bağlı her SVG geometri özelliği) viewBox ölçeğiyle küçüldüğü
    // için dar telefon ekranında noktalar neredeyse görünmez kalıyordu (bu,
    // font-size'ın AKSİNE — CSS font-size viewBox ölçeğinden etkilenmiyor,
    // bkz. yukarıdaki .wm-tr-label kuralı — r bir geometri özelliği, CSS'ten
    // bile verilse hâlâ ölçekleniyor, ampirik doğrulandı). Telefonda
    // noktaların EKRANDAKİ boyutu sabit kalsın diye o anki gerçek ölçüme
    // (render genişliği / viewBox genişliği) göre r her seferinde yeniden
    // hesaplanıyor; masaüstünde/tablette özgün HTML değerlerine dönülüyor.
    var trDotOriginalR = null;
    function syncTrMobileDotSize() {
      if (!trSvg) return;
      var groups = trSvg.querySelectorAll('.wm-tr-cities .wm-dot');
      if (!trDotOriginalR) {
        trDotOriginalR = [];
        groups.forEach(function (g) {
          ['wm-dot-halo', 'wm-dot-core', 'wm-dot-hit'].forEach(function (cls) {
            var c = g.querySelector('.' + cls);
            if (c) trDotOriginalR.push([c, parseFloat(c.getAttribute('r'))]);
          });
        });
      }
      if (!window.matchMedia('(max-width: 767px)').matches) {
        trDotOriginalR.forEach(function (pair) { pair[0].setAttribute('r', pair[1]); });
        return;
      }
      var rect = trSvg.getBoundingClientRect();
      var vb = trSvg.viewBox.baseVal;
      if (!rect.width || !vb.width) return;
      var scale = rect.width / vb.width;
      groups.forEach(function (g) {
        var t = g.classList.contains('wm-dot-home') ? { halo: 10, core: 5.5, hit: 16 } : { halo: 8, core: 4.5, hit: 14 };
        var halo = g.querySelector('.wm-dot-halo'); if (halo) halo.setAttribute('r', t.halo / scale);
        var core = g.querySelector('.wm-dot-core'); if (core) core.setAttribute('r', t.core / scale);
        var hit = g.querySelector('.wm-dot-hit'); if (hit) hit.setAttribute('r', t.hit / scale);
      });
    }
    // madde 1b düzeltme (2026-12-16, mobil doğrulama turu) — yukarıdaki
    // yorumun aksine, CSS font-size de r gibi viewBox ölçeğiyle küçülüyor
    // (ampirik ölçüm: font-size:12px verilen etiket ekranda sadece ~5px
    // render oluyordu, CSS'in bildirdiği "12px" sadece YEREL birim).
    // r ile aynı teknik: hedef ekran pikseli / ölçek = yerel birim cinsinden
    // ayarlanacak font-size.
    var trLabelOriginalXY = null;
    function syncTrMobileLabelSize() {
      if (!trSvg) return;
      var labels = trSvg.querySelectorAll('.wm-tr-label');
      if (!trLabelOriginalXY) {
        trLabelOriginalXY = [];
        labels.forEach(function (t) { trLabelOriginalXY.push([t, parseFloat(t.getAttribute('x')), parseFloat(t.getAttribute('y'))]); });
      }
      if (!window.matchMedia('(max-width: 767px)').matches) {
        labels.forEach(function (t) { t.style.fontSize = ''; });
        trLabelOriginalXY.forEach(function (tr) { tr[0].setAttribute('x', tr[1]); tr[0].setAttribute('y', tr[2]); });
        return;
      }
      var rect = trSvg.getBoundingClientRect();
      var vb = trSvg.viewBox.baseVal;
      if (!rect.width || !vb.width) return;
      var scale = rect.width / vb.width;
      trLabelOriginalXY.forEach(function (tr) {
        var t = tr[0];
        t.style.fontSize = (12 / scale) + 'px';
        var dx = parseFloat(t.getAttribute('data-mobile-dx')) || 0;
        var dy = parseFloat(t.getAttribute('data-mobile-dy')) || 0;
        t.setAttribute('x', tr[1] + dx);
        t.setAttribute('y', tr[2] + dy);
      });
    }
    syncTrMobileDotSize();
    syncTrMobileLabelSize();
    (function () {
      var resizeT = null;
      window.addEventListener('resize', function () {
        if (resizeT) clearTimeout(resizeT);
        resizeT = setTimeout(function () { syncTrMobileDotSize(); syncTrMobileLabelSize(); }, 150);
      });
    })();

    Object.keys(shapeEls).forEach(function (iso) {
      // <g> üzerine değil, her zaman tek tek path'lere dinleyici bağlanıyor —
      // SVG'de mouseenter bir <g>'ye güvenilir biçimde bubble/yayılmıyor.
      // click burada BİLEREK bağlanmıyor (bkz. aşağıdaki svg-level delegeli
      // click) — hover kaldırma (translateY) + bringToFront, mousedown ile
      // mouseup arasında imlecin altındaki elemanı id'siz bir komşu <g>'ye
      // kaydırabiliyor, bu da bu path'lere bağlı click'in hiç tetiklenmemesine
      // yol açıyordu.
      var targets = shapeEls[iso].matches('path') ? [shapeEls[iso]] : Array.prototype.slice.call(shapeEls[iso].querySelectorAll('path'));
      targets.forEach(function (t) {
        t.addEventListener('mouseenter', function () { hover(iso); select(iso); });
        t.addEventListener('mouseleave', function () { if (hoveredIso === iso) clearHover(); });
      });
    });
    // Kırmızı noktalar (madde 3) dünya görünümünde ülkenin kendisiyle aynı
    // şekilde tıklanabilir/hover'lanabilir olsun — küçük ülkelerde (örn.
    // Türkiye'nin İstanbul kümesi) nokta, altındaki ülke şeklinin tamamını
    // kapatabiliyor, aksi halde oraya tıklamak hiçbir şey yapmaz.
    Object.keys(dotGroups).forEach(function (iso) {
      dotGroups[iso].forEach(function (d) {
        d.addEventListener('mouseenter', function () { hover(iso); select(iso); });
        d.addEventListener('mouseleave', function () { if (hoveredIso === iso) clearHover(); });
      });
    });
    listBtns.forEach(function (btn) {
      var iso = btn.getAttribute('data-wm');
      btn.addEventListener('click', function () { if (shapeEls[iso]) hover(iso); select(iso); if (iso === 'tr') openTurkeyZoom(); });
      // madde 3 (2026-12-16, masaüstü revizyonu) — listede bir ülkenin üstüne
      // gelmek, haritada o ülkenin üstüne gelmekle BİREBİR aynı sonucu
      // versin: hover() zaten yükseltip etiket/fişek atıyor, select() de
      // (haritadaki mouseenter'da olduğu gibi) ülkeyi aydınlatıp paneli
      // güncelliyor — önceden sadece click'te çağrılıyordu.
      btn.addEventListener('mouseenter', function () { if (shapeEls[iso]) hover(iso); select(iso); });
      btn.addEventListener('mouseleave', function () { if (hoveredIso === iso) clearHover(); });
    });

    // Tıklama/dokunma tek noktadan, svg üzerinde delege ediliyor: hover
    // sırasındaki translateY + bringToFront, click'in path/nokta üzerinde
    // hiç tetiklenmemesine yol açabiliyordu (mousedown/mouseup farklı
    // elemanlara denk geliyordu). Burada click'in gerçek hedefi haritadaki
    // bilinen bir ülke/nokta değilse, o an hover'da olan ülke (hoveredIso)
    // esas alınıyor — hover zaten mouseenter'da doğru ülkeyi yakalamıştı.
    function findIsoFromTarget(target) {
      var dotEl = target.closest && target.closest('[data-wm-dot]');
      if (dotEl) return dotEl.getAttribute('data-wm-dot');
      var el = target;
      while (el && el !== svg) {
        if (el.id && shapeEls[el.id]) return el.id;
        el = el.parentNode;
      }
      return null;
    }
    svg.addEventListener('click', function (e) {
      var iso = findIsoFromTarget(e.target) || hoveredIso;
      if (!iso) { clearHover(); return; }
      e.stopPropagation();
      hover(iso);
      select(iso);
      if (iso === 'tr') openTurkeyZoom();
    });

    // Telefon: boş yere (haritanın dışına veya harita zemine) dokununca
    // büyümüş/etiketli görünüm kapansın — seçili ülke (sağ panel) kalır.
    document.addEventListener('click', function (e) {
      if (hoveredIso && !svg.contains(e.target) && !infoBox.contains(e.target)) clearHover();
    });

    // madde 1 (2026-12-16 müşteri revizyonu, 3. tur) — açılış animasyonu:
    // harita ekrana girince İstanbul'dan her aktif ülkeye (Türkiye hariç —
    // kendisi zaten köken) sırayla ince bir ışık yayı uçuyor, toplamda ~2-3
    // saniye. Bilinen şehir noktası olan ülkelerde (Rusya/Katar/Sırbistan)
    // yay varınca o nokta kısa bir "kalkış" (is-lifted) ile vurgulanıyor.
    // prefers-reduced-motion'da bu fonksiyon HİÇ çağrılmıyor (bkz. aşağıdaki
    // IntersectionObserver kurulumu) — yaylar hiç eklenmiyor, harita direkt
    // nihai/sabit haliyle görünüyor, kırmızı noktalar zaten (CSS'teki
    // reduced-motion kuralı sayesinde) baştan beri sabit opaklıkla görünür.
    // madde 1 (2026-12-16, masaüstü revizyonu) — yay/fişek motoru. Her ülke
    // için İstanbul'dan oraya giden <path> SADECE BİR KERE oluşturulur
    // (arcPaths[iso] içinde saklanır) ve hem açılış animasyonunda hem her
    // "fişek"te (hover/seçim/idle) yeniden kullanılır — çizilip varınca
    // .is-settled ile soluklaşır, silinmez.
    var SVGNS = 'http://www.w3.org/2000/svg';
    var arcsG = svg.querySelector('[data-wm-arcs]');
    var arcPaths = {};
    var originPoint = null;
    var activeFireworks = 0;
    function getOriginPoint() {
      if (originPoint) return originPoint;
      var originDot = svg.querySelector('[data-wm-city="istanbul"]');
      if (!originDot || !originDot.transform.baseVal.consolidate()) return null;
      var m = originDot.transform.baseVal.consolidate().matrix;
      originPoint = { x: m.e, y: m.f };
      return originPoint;
    }
    // madde 1b — ABD'nin bbox merkezi Alaska yüzünden anakaradan uzağa
    // (Alaska-Kanada arası) düşüyordu; <g id="us"> içindeki ".mainland" alt
    // path'i (anakara, ayrı çizildi) varsa onun bbox merkezi kullanılıyor.
    function destPointFor(iso) {
      var dotEl = dotGroups[iso] && dotGroups[iso][0];
      if (dotEl && dotEl.transform.baseVal.consolidate()) {
        var dm = dotEl.transform.baseVal.consolidate().matrix;
        return { x: dm.e, y: dm.f };
      }
      var el = shapeEls[iso];
      var mainland = el.querySelector('.mainland');
      var b = (mainland || el).getBBox();
      return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    }
    function getOrCreateArc(iso) {
      if (arcPaths[iso]) return arcPaths[iso];
      var origin = getOriginPoint();
      if (!arcsG || !origin || !shapeEls[iso]) return null;
      var dest = destPointFor(iso);
      var mx = (origin.x + dest.x) / 2, my = (origin.y + dest.y) / 2;
      var dx = dest.x - origin.x, dy = dest.y - origin.y;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / len, ny = dx / len;
      var bow = Math.min(len * 0.18, 40);
      var cx = mx + nx * bow, cy = my + ny * bow;
      var d = 'M ' + origin.x + ' ' + origin.y + ' Q ' + cx + ' ' + cy + ' ' + dest.x + ' ' + dest.y;

      var path = document.createElementNS(SVGNS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', 'wm-arc-path');
      path.setAttribute('data-wm-arc', iso);
      arcsG.appendChild(path);
      var pathLen = path.getTotalLength();

      var tip = document.createElementNS(SVGNS, 'circle');
      tip.setAttribute('class', 'wm-arc-tip');
      tip.setAttribute('r', '3');
      tip.setAttribute('opacity', '0');
      var motion = document.createElementNS(SVGNS, 'animateMotion');
      motion.setAttribute('path', d);
      motion.setAttribute('begin', 'indefinite');
      motion.setAttribute('fill', 'freeze');
      tip.appendChild(motion);
      arcsG.appendChild(tip);

      arcPaths[iso] = { path: path, tip: tip, motion: motion, pathLen: pathLen };
      return arcPaths[iso];
    }
    // Yayı baştan sona "çizip" uçtaki noktayı aynı sürede yolun üstünde
    // uçurur; süre bitince onArrive(iso) çağrılır (varış vurgusu/soluma oraya
    // bağlı, burada tekrar etmiyoruz — açılış ve fişek farklı davranıyor).
    function flyArc(iso, durMs, onArrive) {
      var arc = getOrCreateArc(iso);
      if (!arc) return;
      var path = arc.path, tip = arc.tip, motion = arc.motion;
      path.classList.remove('is-settled');
      path.style.transition = 'none';
      path.style.strokeDasharray = arc.pathLen;
      path.style.strokeDashoffset = arc.pathLen;
      path.getBoundingClientRect();
      path.style.transition = 'stroke-dashoffset ' + durMs + 'ms ease-out';
      requestAnimationFrame(function () { path.style.strokeDashoffset = 0; });
      tip.setAttribute('opacity', '1');
      motion.setAttribute('dur', durMs + 'ms');
      try { motion.beginElement(); } catch (err) {}
      setTimeout(function () {
        tip.setAttribute('opacity', '0');
        if (onArrive) onArrive(iso);
      }, durMs);
    }
    function settleArc(iso, delayMs) {
      var arc = arcPaths[iso];
      if (!arc) return;
      setTimeout(function () {
        arc.path.style.transition = 'opacity 1500ms ease';
        arc.path.classList.add('is-settled');
      }, delayMs || 0);
    }
    // Varış vurgusu — bilinen nokta varsa kısa bir nabız (wm-pulse, hover'ın
    // kalıcı is-lifted'ını BOZMADAN), ülke şeklinde kısa bir "flash".
    function flashDestination(iso) {
      if (dotGroups[iso]) {
        dotGroups[iso].forEach(function (d) { d.classList.add('wm-pulse'); });
        setTimeout(function () { dotGroups[iso].forEach(function (d) { d.classList.remove('wm-pulse'); }); }, 700);
      }
      if (shapeEls[iso]) {
        var flashEls = [shapeEls[iso]].concat(Array.prototype.slice.call(shapeEls[iso].querySelectorAll('path')));
        flashEls.forEach(function (p) { p.classList.add('wm-flash'); });
        setTimeout(function () { flashEls.forEach(function (p) { p.classList.remove('wm-flash'); }); }, 500);
      }
    }
    // madde 1 — "fişek": bir ülkenin üstüne gelince/seçilince İstanbul'dan
    // oraya ~1sn'de parlak bir ışık tanesi atılır, varınca hedef bir kez
    // parlar. prefers-reduced-motion'da hiç çalışmaz (yaylar sabit kalır).
    function fireFirework(iso) {
      if (prefersReducedMotion || iso === 'tr' || !shapeEls[iso] || activeFireworks >= 2) return;
      activeFireworks++;
      flyArc(iso, 900, function (arrivedIso) {
        flashDestination(arrivedIso);
        settleArc(arrivedIso, 150);
        activeFireworks--;
      });
    }

    // madde 1c (2026-12-16, masaüstü revizyonu) — açılış animasyonu: harita
    // ekrana girince İstanbul'dan her aktif ülkeye (Türkiye hariç) sırayla
    // yay uçuyor, toplamda ~2-3 saniye; varış vurgusu + ~1-2sn'de soluma
    // (settleArc) ile hiçbir yay donup kalmıyor. prefers-reduced-motion'da
    // bu fonksiyon hiç çağrılmıyor — aşağıdaki else dalı tüm yayları doğrudan
    // soluk/sabit oluşturuyor.
    function playOpeningAnimation() {
      if (!arcsG) return;
      var targets = Object.keys(shapeEls).filter(function (iso) { return iso !== 'tr'; });
      var STEP = 170, DUR = 700;
      targets.forEach(function (iso, i) {
        setTimeout(function () {
          flyArc(iso, DUR, function (arrivedIso) {
            flashDestination(arrivedIso);
            settleArc(arrivedIso, 400);
          });
        }, i * STEP);
      });
    }
    if (prefersReducedMotion) {
      Object.keys(shapeEls).forEach(function (iso) {
        if (iso === 'tr') return;
        var arc = getOrCreateArc(iso);
        if (arc) { arc.path.style.transition = 'none'; arc.path.classList.add('is-settled'); }
      });
    } else if ('IntersectionObserver' in window) {
      var openingPlayed = false;
      var mapSection = document.querySelector('.world-map-section');
      if (mapSection) {
        var openingObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !openingPlayed) {
              openingPlayed = true;
              playOpeningAnimation();
              openingObserver.disconnect();
            }
          });
        }, { threshold: 0.3 });
        openingObserver.observe(mapSection);

        // madde 1 — "boşta sakin hareket": kimse etkileşimde değilken her
        // ~4sn'de bir rastgele ülkeye aynı fişek atılır; sekme gizliyken
        // veya harita görünür değilken (mapVisible) durur.
        var mapVisible = false;
        var visObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) { mapVisible = entry.isIntersecting; });
        }, { threshold: 0.2 });
        visObserver.observe(mapSection);
        (function scheduleIdleFirework() {
          var delay = 3400 + Math.random() * 1600;
          setTimeout(function () {
            if (!document.hidden && mapVisible && !hoveredIso && activeFireworks < 2) {
              var targets2 = Object.keys(shapeEls).filter(function (iso) { return iso !== 'tr'; });
              if (targets2.length) fireFirework(targets2[Math.floor(Math.random() * targets2.length)]);
            }
            scheduleIdleFirework();
          }, delay);
        })();
      }
    }
  }

  /* ---------------- iletişim formu ---------------- */
  function initContactForm() {
    var form = document.querySelector('[data-contact-form]');
    if (!form) return;
    // PAKET 4 madde 3 (2026-12-11 müşteri revizyonu) — KVKK onay kutusu
    // kaldırıldığı için o kontrol de kaldırıldı. Gönderim sonrası mesaj artık
    // müşterinin verdiği tek standart ifade, dil anahtarına göre TR/EN
    // (getLang() aynı dosyada yukarıda tanımlı). Form hâlâ gerçek bir
    // sunucuya göndermiyor (müşteri talimatı: "sadece görünüm").
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var isEn = getLang() === 'en';
      alert(isEn ? "Thank you. We'll get back to you shortly." : 'Teşekkür ederiz. En kısa sürede size dönüş yapacağız.');
      form.reset();
    });
  }

  /* ---------------- madde 1 (2026-12-10, 2. tur) ----------------
     Eski initHistoryBackLinks()/[data-back-history] (history.back() ile geri
     dönen geri linkleri) TAMAMEN KALDIRILDI — müşteri geri bildirimi:
     Google'dan doğrudan bir listeleme sayfasına girilince history.back()
     geçmişte sitenin dışına (ör. arama sonuçlarına) çıkıyordu. Artık tüm
     listeleme/kategori/koleksiyon geri linkleri düz statik <a href="...">
     (bkz. ilgili HTML dosyaları) — her zaman aynı sabit üst sayfaya gider,
     hiçbir JS mekanizmasına ihtiyaç yok. */

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMobileMenu();
    initActiveNav();
    initBreadcrumb();
    initHeroRing();
    initRingGridToggle();
    initCollectionHome();
    initProductGrid();
    initAydinlatmaGrid();
    initAksesuarGrid();
    initYatMarinGrid();
    initMarkalarGrid();
    initTekstilGrid();
    initMobilyaKoleksiyonGrid();
    initShowroomGallery();
    initProjectGrid();
    initProjectDetail();
    initWorldMap();
    initContactForm();
    initGenericLightbox();
    // dil anahtarı EN SON çalışır — yukarıdaki fonksiyonlar dinamik olarak
    // data-tr/data-en'li içerik ekleyebilir (ör. Konsept Proje etiketi,
    // breadcrumb), applyLang() o DOM'u da kapsasın diye.
    initLangSwitch();
  });
})();
