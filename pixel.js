/* Meta pixel for skillkit.online. One file, loaded by every page.
   Fires PageView everywhere. On a page whose <body> has data-purchase,
   it also fires Purchase, but only when the URL carries ?paid=1, so a
   visitor who opens the thank-you page by hand does not register a sale.
   No value or currency is sent, because the redirect does not carry one. */
(function () {
  var PIXEL_ID = '2392800444512072';
  try {
    if (!/^\d{8,20}$/.test(PIXEL_ID)) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');

    var wantsPurchase = document.body && document.body.hasAttribute('data-purchase');
    var paid = false;
    try {
      paid = new URLSearchParams(window.location.search).get('paid') === '1';
    } catch (err) { paid = /[?&]paid=1(&|$)/.test(window.location.search); }
    if (wantsPurchase && paid) { fbq('track', 'Purchase'); }
  } catch (e) {}
})();
