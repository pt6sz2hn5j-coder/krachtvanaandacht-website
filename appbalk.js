(function () {
  var balk = document.querySelector(".appbalk");
  if (!balk) return;
  function controleer() {
    if (window.scrollY > 200) {
      balk.classList.add("zichtbaar");
      window.removeEventListener("scroll", controleer);
    }
  }
  window.addEventListener("scroll", controleer, { passive: true });
  controleer();
})();
