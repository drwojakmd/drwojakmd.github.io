// Digby family pages: the nav turns solid once the hero is mostly scrolled past (as on the Compressor and Downloader).
(function () {
  var nav = document.querySelector("nav.top"), hero = document.querySelector(".hero");
  if (!nav || !hero) return;
  var update = function () { nav.classList.toggle("solid", hero.getBoundingClientRect().bottom < 90) };
  addEventListener("scroll", update, { passive: true }); addEventListener("resize", update); update();
})();
