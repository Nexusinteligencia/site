(function () {
  var KEY = 'nexus_cookies';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  gtag('consent', 'default', {
    analytics_storage: saved === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  if (saved === 'granted' || saved === 'denied') return;

  function escolher(valor) {
    try { localStorage.setItem(KEY, valor); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: valor });
    var b = document.getElementById('aviso-cookies');
    if (b && b.parentNode) b.parentNode.removeChild(b);
  }

  function montar() {
    var css = document.createElement('style');
    css.textContent = '#aviso-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:760px;margin:0 auto;background:#fff;color:#1d2b2a;border:1px solid #b29e84;border-radius:10px;box-shadow:0 8px 28px rgba(23,90,87,.18);padding:16px 18px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:15px;line-height:1.5;font-family:inherit}#aviso-cookies p{margin:0;flex:1 1 280px}#aviso-cookies a{color:#175a57;text-decoration:underline}#aviso-cookies button{cursor:pointer;border-radius:6px;padding:10px 18px;font-family:inherit;font-size:15px;font-weight:600;border:1px solid #175a57}#aviso-cookies .ok{background:#175a57;color:#fff}#aviso-cookies .nao{background:#fff;color:#175a57}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'aviso-cookies';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Aviso de cookies');
    d.innerHTML = '<p>Usamos cookies de medição de audiência (Google Analytics) para melhorar o site. Você pode aceitar ou recusar. Saiba mais na <a href="/politica-de-privacidade/">Política de Privacidade</a>.</p><button type="button" class="nao">Recusar</button><button type="button" class="ok">Aceitar</button>';
    d.querySelector('.ok').onclick = function () { escolher('granted'); };
    d.querySelector('.nao').onclick = function () { escolher('denied'); };
    document.body.appendChild(d);
  }

  if (document.body) { montar(); } else { document.addEventListener('DOMContentLoaded', montar); }
})();
