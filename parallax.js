const capas = document.querySelectorAll(".capa");
const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let animando = false;

function actualizarParallax() {
  const scroll = window.scrollY;

  if (!reducirMovimiento) {
    capas.forEach(function (capa) {
      const velocidad = parseFloat(capa.dataset.velocidad);
      const desplazamiento = scroll * velocidad;
      capa.style.transform = "translate3d(0," + desplazamiento + "px,0)";
    });
  }

  animando = false;
}

window.addEventListener("scroll", function () {
  if (!animando) {
    window.requestAnimationFrame(actualizarParallax);
    animando = true;
  }
}, { passive: true });

actualizarParallax();
