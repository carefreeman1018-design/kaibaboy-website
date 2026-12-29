// 海馬博一官網：共用互動（手繪線框另外在 ink.js）
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    // 點選任一連結後收合選單
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); }
    });
    // 標出目前所在頁（只比對不含錨點的頁面連結）
    var path = location.pathname.replace(/index\.html$/, '');
    nav.querySelectorAll('a').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href.indexOf('#') === -1 && href !== '/' && path.indexOf(href) === 0) a.setAttribute('aria-current', 'page');
    });
  }

  // 帶著錨點進來（例如 /support/#faq-photo）：把那一題打開
  var openTarget = function () {
    var el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.tagName === 'DETAILS') el.open = true;
  };
  openTarget();
  window.addEventListener('hashchange', openTarget);

  // 頁尾自動年份
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
