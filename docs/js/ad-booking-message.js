/*
 * Booking links tell the doctor the visitor came from her Google ad.
 *
 * The ad points to /?origen=anuncio. Only that exact value swaps the
 * prewritten WhatsApp text; any other value, no value, or no JS leaves the
 * links exactly as written in the HTML. No tracking: the parameter is only
 * compared with a constant, never copied into the page, and nothing is
 * stored or sent. Google's own parameters (gclid and the like) are never read.
 */
(function () {
  "use strict";

  var ORIGIN_PARAMETER = "origen";
  var AD_ORIGIN = "anuncio";
  var AD_MESSAGE = "Hola, doctora. Vi su anuncio en Google y quisiera hacerle unas preguntas antes de agendar.";
  // The text= part of a wa.me link; the phone number before it stays as written in the HTML.
  var TEXT_PARAMETER = /([?&]text=)[^&#]*/;

  if (!("URLSearchParams" in window)) {
    return;
  }

  if (new URLSearchParams(window.location.search).get(ORIGIN_PARAMETER) !== AD_ORIGIN) {
    return;
  }

  // encodeURIComponent writes spaces as %20; URLSearchParams would write "+",
  // which WhatsApp may show literally.
  var encodedMessage = encodeURIComponent(AD_MESSAGE);

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (link) {
    link.setAttribute("href", link.getAttribute("href").replace(TEXT_PARAMETER, "$1" + encodedMessage));
  });
})();
