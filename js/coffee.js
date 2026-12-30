/* BCN Pass Official: small "buy us a coffee" note after an official link click or itinerary download.
   Shown once per visit, never blocks the link or the download. */
(function () {
  'use strict';
  var KEY = 'bcn_coffee';
  var TXT = {
    en: ['Found this helpful? A small coffee helps our family keep the site running. Totally optional.', 'Buy us a coffee', 'Close'],
    es: ['¿Te ha sido útil? Un café ayuda a nuestra familia a mantener la web. Totalmente opcional.', 'Invítanos a un café', 'Cerrar'],
    fr: ['Ce site vous a aidé ? Un petit café aide notre famille à le faire vivre. Totalement facultatif.', 'Offrez-nous un café', 'Fermer'],
    de: ['Hat dir die Seite geholfen? Ein kleiner Kaffee hilft unserer Familie, sie zu betreiben. Ganz freiwillig.', 'Spendier uns einen Kaffee', 'Schließen'],
    nl: ['Had je hier iets aan? Een kopje koffie helpt ons gezin de site in de lucht te houden. Helemaal vrijblijvend.', 'Trakteer ons op koffie', 'Sluiten'],
    ja: ['お役に立ちましたか？コーヒー1杯分の応援が、家族でのサイト運営の支えになります。もちろん任意です。', 'コーヒーをおごる', '閉じる'],
    it: ['Ti è stato utile? Un piccolo caffè aiuta la nostra famiglia a mantenere il sito. Del tutto facoltativo.', 'Offrici un caffè', 'Chiudi'],
    pt: ['Ajudou você? Um cafezinho ajuda nossa família a manter o site. Totalmente opcional.', 'Pague-nos um café', 'Fechar'],
    zh: ['觉得有帮助吗？请我们喝杯咖啡，支持我们一家继续维护网站。完全自愿。', '请我们喝咖啡', '关闭'],
    ko: ['도움이 되었나요? 커피 한 잔은 저희 가족이 사이트를 운영하는 데 힘이 됩니다. 전적으로 선택 사항입니다.', '커피 한 잔 후원하기', '닫기']
  };
  var t = TXT[(document.documentElement.lang || 'en').slice(0, 2)] || TXT.en;
  var shown = false;

  function show() {
    if (shown) return;
    try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, '1'); } catch (e) {}
    shown = true;
    var box = document.createElement('aside');
    box.className = 'coffee-note';
    var p = document.createElement('p');
    p.textContent = '☕ ' + t[0];
    var a = document.createElement('a');
    a.className = 'btn btn-primary';
    a.href = 'https://paypal.me/bcnpassofficial';
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = t[1];
    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'coffee-close';
    x.setAttribute('aria-label', t[2]);
    x.textContent = '×';
    x.onclick = function () { box.remove(); };
    box.appendChild(x); box.appendChild(p); box.appendChild(a);
    document.body.appendChild(box);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var official = a.matches('a.btn-primary, a.itin-link') && /^https?:/.test(a.getAttribute('href')) &&
      !/paypal\.|google\.[a-z.]+\/maps|getyourguide/.test(a.href);
    if (official || /\.pdf($|\?)/.test(a.getAttribute('href'))) setTimeout(show, 600);
  });
})();
