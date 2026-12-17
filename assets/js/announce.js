/* NDINA Gallery — site-wide announcement bar. Add once per page:
   <script src="/assets/js/announce.js" defer></script>            */
(function () {
  var URL = 'https://shop.ndina.gallery/';
  var OFFER_ENDS = Date.UTC(2026, 11, 30, 17, 0, 0);       // end of 30 Dec 2026, Bangkok time
  if (Date.now() >= OFFER_ENDS) return;                    // offer over: no banner
  var TEXT = '15% off Fine Art Prints with CODE: HOLIDAY26';
  var DELAY = 2000;                                        // ms after page open
  if (document.getElementById('ndina-announce')) return;
  var css = '#ndina-announce{display:block;box-sizing:border-box;width:100%;background:linear-gradient(100deg,#0B3C8C 0%,#1F6FE0 45%,#0B3C8C 100%);color:#fff;' +
    'text-align:center;font:500 14px/1.3 Jost,"Helvetica Neue",Arial,sans-serif;letter-spacing:.04em;' +
    'text-decoration:none;border-bottom:0 solid #0B3C8C;position:relative;z-index:1000;cursor:pointer;' +
    'max-height:0;overflow:hidden;opacity:0;transform:translateY(-100%);' +
    'transition:max-height .8s cubic-bezier(.22,1,.36,1),opacity .6s ease,transform .8s cubic-bezier(.22,1,.36,1)}' +
    '#ndina-announce.show{max-height:120px;opacity:1;transform:none;border-bottom-width:1px}' +
    '#ndina-announce .in{display:block;padding:10px 16px}' +
    '#ndina-announce::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);background-size:250% 100%;background-position:150% 0;animation:ndinaShine 3.2s linear infinite}' +
    '#ndina-announce:hover{filter:brightness(1.08)}' +
    '#ndina-announce .sh{font-weight:600;letter-spacing:.06em;position:relative;z-index:1}' +
    '@keyframes ndinaShine{from{background-position:150% 0}to{background-position:-100% 0}}' +
    '@media(max-width:480px){#ndina-announce{font-size:13px;line-height:1.35}#ndina-announce .in{padding:9px 14px}}' +
    '@media(prefers-reduced-motion:reduce){#ndina-announce{transition:none}#ndina-announce::after{animation:none;opacity:0}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  var a = document.createElement('a'); a.id = 'ndina-announce'; a.href = URL; a.target = '_self';
  a.setAttribute('aria-label', TEXT);
  a.innerHTML = '<span class="in"><span class="sh">' + TEXT + ' &rarr;</span></span>';
  if (location.pathname === '/' || location.pathname === '/index.html') {
    // home page: overlay the bar so it never pushes the full-height hero down (avoids a layout jump)
    var o = document.createElement('style');
    o.textContent = '#ndina-announce{position:absolute;top:0;left:0;right:0;z-index:1000}';
    document.head.appendChild(o);
  }
  document.body.insertBefore(a, document.body.firstChild);
  setTimeout(function () { a.classList.add('show'); }, DELAY);
})();
