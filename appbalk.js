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

(function(){
var s = document.createElement('script');
s.async = true;
s.setAttribute('data-goatcounter', 'https://krachtvanaandacht.goatcounter.com/count');
s.src = 'https://gc.zgo.at/count.js';
document.head.appendChild(s);
})();
