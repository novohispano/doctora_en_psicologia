/*
 * Mobile booking bar: step aside while another booking button is on screen.
 *
 * - Hidden while the hero CTA is visible, so two identical buttons never stack.
 * - Hidden from the #agenda section down, so it never covers CTA 3.
 *
 * Progressive enhancement: without JS (or without IntersectionObserver)
 * the bar simply stays visible, and the page reserves room for it in CSS.
 */
(function () {
  "use strict";

  var bar = document.querySelector("[data-booking-bar]");
  var heroBooking = document.querySelector("[data-booking-hero]");
  var agenda = document.getElementById("agenda");

  if (!bar || !heroBooking || !agenda || !("IntersectionObserver" in window)) {
    return;
  }

  var heroBookingInView = false;
  var agendaReached = false;

  function render() {
    bar.classList.toggle("is-hidden", heroBookingInView || agendaReached);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.target === heroBooking) {
        heroBookingInView = entry.isIntersecting;
      } else {
        // Reached = on screen now, or already scrolled past it (footer).
        agendaReached = entry.isIntersecting || entry.boundingClientRect.top < 0;
      }
    });
    render();

    // Animate only changes caused by scrolling, never the initial state.
    if (!bar.classList.contains("is-animated")) {
      window.requestAnimationFrame(function () {
        bar.classList.add("is-animated");
      });
    }
  });

  observer.observe(heroBooking);
  observer.observe(agenda);
})();
