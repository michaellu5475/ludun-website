/* Ludun Group — shared chrome, language switch, menu, reveal, lightbox */
(function () {
  var page = document.body.dataset.page || '';
  var NAV = [
    ['kaidun', 'kaidun.html', 'Kaidun<span class="loc">China</span>', '凯盾<span class="loc">中国</span>'],
    ['viskai', 'viskai.html', 'VISKAI<span class="loc">Egypt</span>', '维斯凯<span class="loc">埃及</span>'],
    ['quality', 'quality.html', 'Factory', '工厂与品质'],
    ['products', 'products.html', 'Products', '产品目录'],
    ['about', 'about.html', 'About', '关于我们']
  ];
  function t(en, zh) { return '<span data-zh="' + zh.replace(/"/g, '&quot;') + '">' + en + '</span>'; }

  var links = NAV.map(function (n) {
    return '<a href="' + n[1] + '"' + (page === n[0] ? ' class="active" aria-current="page"' : '') + '>' + t(n[2], n[3]) + '</a>';
  }).join('');

  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML =
    '<div class="wrap">' +
      '<a class="brand" href="index.html" aria-label="Ludun Group home"><span class="brand-mark" aria-hidden="true"></span>' +
      '<span class="brand-name">LUDUN<small>' + t('GROUP · SINCE 2000', '陆盾集团 · 始于2000') + '</small></span></a>' +
      '<nav class="nav" aria-label="Main">' + links + '</nav>' +
      '<div class="tools">' +
        '<div class="lang" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="zh">中文</button></div>' +
        '<a class="btn" href="contact.html">' + t('Contact us', '联系我们') + '</a>' +
        '<button class="menu-btn" aria-label="Menu" aria-expanded="false"><span></span></button>' +
      '</div>' +
    '</div>';
  document.body.prepend(header);

  var mnav = document.createElement('nav');
  mnav.className = 'mobile-nav';
  mnav.setAttribute('aria-label', 'Mobile');
  mnav.innerHTML = '<a href="index.html">' + t('Home', '首页') + '</a>' + links +
        '<a class="btn" href="contact.html">' + t('Contact us', '联系我们') + ' <span class="arr">→</span></a>';
  header.after(mnav);

  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML =
    '<div class="wrap"><div class="foot-grid">' +
      '<div><a class="brand" href="index.html"><span class="brand-mark"></span><span class="brand-name">LUDUN<small>' + t('GROUP', '陆盾集团') + '</small></span></a>' +
      '<p class="foot-about">' + t('Garment trims and accessories for apparel brands. Manufactured by Kaidun in Jiashan, China, with VISKAI in development in Egypt.', '为服装品牌提供辅料与配件。由中国嘉善凯盾生产制造，埃及维斯凯工厂正在建设中。') + '</p></div>' +
      '<div><h2>' + t('Group', '集团') + '</h2><ul>' +
        '<li><a href="kaidun.html">' + t('Kaidun · China', '凯盾 · 中国') + '</a></li>' +
        '<li><a href="viskai.html">' + t('VISKAI · Egypt', '维斯凯 · 埃及') + '</a></li>' +
        '<li><a href="quality.html">' + t('Factory & quality', '工厂与品质') + '</a></li>' +
        '<li><a href="about.html">' + t('About us', '关于我们') + '</a></li></ul></div>' +
      '<div><h2>' + t('Products', '产品') + '</h2><ul>' +
        '<li><a href="products.html?cat=tapes">' + t('Tapes & elastics', '织带与松紧带') + '</a></li>' +
        '<li><a href="products.html?cat=cords">' + t('Cords & drawcords', '绳带与抽绳') + '</a></li>' +
        '<li><a href="products.html?cat=buttons">' + t('Buttons', '纽扣') + '</a></li>' +
        '<li><a href="products.html?cat=labels">' + t('Labels & patches', '商标与徽章') + '</a></li>' +
        '<li><a href="products.html?cat=hardware">' + t('Metal & plastic hardware', '金属与塑料配件') + '</a></li></ul></div>' +
      '<div><h2>' + t('Contact', '联系') + '</h2><ul>' +
        '<li><a href="mailto:jana@lu-dun.com">jana@lu-dun.com</a></li>' +
        '<li><a href="tel:+8657384466850">+86 573 8446 6850</a></li>' +
        '<li>' + t('WeChat', '微信') + ' · ludun13857313982</li>' +
        '<li>' + t('No. 155 Kaiyuan Road, Xitang, Jiashan, Zhejiang, China', '浙江省嘉善县西塘镇开元路155号') + '</li></ul></div>' +
    '</div>' +
    '<div class="foot-base"><span>' + t('© 2026 Ludun Group', '© 2026 陆盾集团') + '</span><span>www.lu-dun.com</span></div></div>';
  document.body.append(footer);

  /* page footnotes (e.g. the brand-wall note on the homepage): any .page-note moves to the very bottom of the footer */
  var notes = document.querySelectorAll('.page-note');
  if (notes.length) {
    var fn = document.createElement('div'); fn.className = 'foot-notes';
    Array.prototype.forEach.call(notes, function (n) { fn.appendChild(n); });
    footer.querySelector('.wrap').appendChild(fn);
  }


  /* ---- language ---- */
  /* Chinese has no spaces, so a heading can break inside a word (欧 / 洲). In Chinese mode each word of a
     heading is wrapped in a no-wrap span, so lines break between words only. */
  var seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('zh', { granularity: 'word' }) : null;
  var TERMS = /(辅料|外发|织唛|吊牌|压铸|合金扣|树脂扣|四孔扣|两孔扣|松紧带|鸡眼|撞钉)/;  // trade words the browser's dictionary does not know
  function keepWords() {
    if (!seg) return;
    document.querySelectorAll('h1, h2, h3').forEach(function (h) {
      var tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), list = [], n;
      while ((n = tw.nextNode())) if (/[\u4e00-\u9fff]{2}/.test(n.data) && !n.parentNode.closest('.nw')) list.push(n);
      list.forEach(function (node) {
        var f = document.createDocumentFragment();
        function word(x) { var w = document.createElement('span'); w.className = 'nw'; w.textContent = x; f.append(w); }
        node.data.split(TERMS).forEach(function (part, i) {
          if (i % 2) return word(part);
          Array.from(seg.segment(part)).forEach(function (s) {
            if (s.segment.length > 1 && /[\u4e00-\u9fff]/.test(s.segment)) word(s.segment); else f.append(s.segment);
          });
        });
        node.replaceWith(f);
      });
    });
  }
  function setLang(l) {
    document.documentElement.lang = l === 'zh' ? 'zh' : 'en';
    document.querySelectorAll('[data-zh]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = l === 'zh' ? el.dataset.zh : el.dataset.en;
    });
    document.querySelectorAll('[data-zh-ph]').forEach(function (el) {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder;
      el.placeholder = l === 'zh' ? el.dataset.zhPh : el.dataset.enPh;
    });
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === l); });
    try { localStorage.setItem('ludun-lang', l); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
    if (l === 'zh') keepWords();
  }
  window.LUDUN_LANG = function () { return document.documentElement.lang === 'zh' ? 'zh' : 'en'; };
  var saved = 'en';
  try { saved = localStorage.getItem('ludun-lang') || (location.search.indexOf('lang=zh') > -1 ? 'zh' : 'en'); } catch (e) {}
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  setLang(saved);
  // pages that draw cards later (catalogue, related items) get the same word-safe headings
  if (window.MutationObserver) new MutationObserver(function () { if (document.documentElement.lang === 'zh') keepWords(); }).observe(document.body, { childList: true, subtree: true });

  /* ---- menu ---- */
  var mb = header.querySelector('.menu-btn');
  mb.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    mb.setAttribute('aria-expanded', open);
  });
  mnav.addEventListener('click', function (e) { if (e.target.closest('a')) document.body.classList.remove('menu-open'); });

  /* ---- header on scroll ---- */
  var last = 0;
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    header.classList.toggle('hide', y > 500 && y > last && !document.body.classList.contains('menu-open'));
    last = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- reveal ---- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(function (el) {
      // anything already on screen at load is shown at once; the rest animates in on scroll
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
      else io.observe(el);
    });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- lightbox ---- */
  var lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<img alt=""><div class="lb-cap"></div>';
  document.body.append(lb);
  document.addEventListener('click', function (e) {
    var z = e.target.closest('.zoom');
    if (z) {
      var img = z.querySelector('img') || z;
      lb.querySelector('img').src = img.currentSrc || img.src;
      lb.querySelector('.lb-cap').textContent = img.alt || '';
      lb.classList.add('open');
    } else if (e.target.closest('.lb')) lb.classList.remove('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { lb.classList.remove('open'); document.body.classList.remove('menu-open'); } });

  /* ---- always open the current version of a page ----
     Every link to one of our own pages gets ?v=BUILD when it is clicked, so a browser that stored an
     older copy of that page (before the server sent no-cache) fetches the new one instead.
     Bump BUILD together with the site.js?v= number in the pages. */
  var BUILD = '22';
  function stamp(a) {
    var h = a.getAttribute('href');
    if (!h || !/^[a-z0-9_-]+\.html(?:[?#]|$)/i.test(h) || /[?&]v=/.test(h)) return;
    var i = h.indexOf('#'), path = i < 0 ? h : h.slice(0, i), hash = i < 0 ? '' : h.slice(i);
    a.setAttribute('href', path + (path.indexOf('?') < 0 ? '?' : '&') + 'v=' + BUILD + hash);
  }
  ['click', 'auxclick', 'contextmenu'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) stamp(a); }, true);
  });
})();
