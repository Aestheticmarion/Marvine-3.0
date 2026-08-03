// Marvine — reveal-on-scroll for elements marked .fade-up
// Elements fade + rise into view as they enter the viewport.
// Degrades gracefully: if IntersectionObserver isn't supported,
// everything is just shown immediately.

(function () {
  var elements = document.querySelectorAll('.fade-up');

  if (!('IntersectionObserver' in window)) {
    elements.forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(function (el, i) {
    // small stagger so grouped elements (e.g. hero) don't all pop at once
    el.style.transitionDelay = (i % 6) * 0.08 + 's';
    observer.observe(el);
  });
})();