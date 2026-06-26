// Motion stack: Lenis (smooth scroll) + GSAP/ScrollTrigger (reveal, parallax, counter).
// Rispetta prefers-reduced-motion. Idempotente con le View Transitions di Astro.
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis: Lenis | null = null;

function initLenis() {
  if (reduced || lenis) return;
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  // Solo in dev: handle per verifica/anteprima (rimosso dal build di produzione).
  if (import.meta.env.DEV) (window as Window & { __lenis?: Lenis }).__lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function animate() {
  // Reveal morbidi (fade + translate)
  gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
    if (reduced) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power2.out",
      delay: Number(el.dataset.delay ?? 0),
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });

  // Parallax leggero (es. hero) — disattivo se reduced
  if (!reduced) {
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const speed = Number(el.dataset.parallax ?? 0.15);
      gsap.to(el, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  }

  // Counter animati nelle statistiche
  gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count ?? 0);
    if (reduced) {
      el.textContent = String(target);
      return;
    }
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.4,
      ease: "power1.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => (el.textContent = String(Math.round(obj.val))),
    });
  });
}

function start() {
  document.documentElement.classList.add("js");
  // Mostra i contenuti PRIMA di avviare lo smooth scroll: animate() non dipende da
  // Lenis, così un eventuale errore di Lenis non lascia i .reveal invisibili.
  animate();
  try {
    initLenis();
  } catch {
    /* smooth scroll opzionale: in caso di errore il sito resta pienamente usabile */
  }
}

// Init + reinit dopo le View Transitions
start();
document.addEventListener("astro:after-swap", () => {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  lenis?.scrollTo(0, { immediate: true });
  animate();
});
