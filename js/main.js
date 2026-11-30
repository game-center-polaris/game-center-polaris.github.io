(function () {
  if (!window.AOS) {
    document.documentElement.classList.add("no-aos");
    return;
  }
  AOS.init({
    once: true,
    disable: () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
  window.addEventListener("load", AOS.refresh);
})();
