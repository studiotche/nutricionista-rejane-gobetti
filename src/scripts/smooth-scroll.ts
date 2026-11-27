/**
 * Scroll suave (Lenis) — paridade exata com o plugin WordPress "Scroll Suave"
 * (C:\Users\Roger\Plugins - Roger\scroll-suave\assets\js\bootstrap.js).
 *
 * Corrige o travamento no Safari:
 * 1. Injeta 'html { scroll-behavior: auto !important; }' e adiciona as classes
 *    'lenis lenis-smooth' ao <html>. Sem isso, o Safari entra em conflito a cada
 *    frame do RAF tentando aplicar a interpolação smooth nativa sobre o Lenis.
 * 2. Previne reinicializações duplicadas via guard global __SSLenisLiteBootstrapped.
 * 3. Só inicializa no desktop (viewport >= 1025px), mantendo o mobile com rolagem nativa fluida.
 *
 * Usa o pacote `lenis` (1.x) com interpolação contínua (lerp). A versão antiga
 * (@studio-freight/lenis 0.2.x, descontinuada) reiniciava uma animação de 1,2s a
 * cada evento da rodinha, fazendo a velocidade "pulsar" e o scroll parecer tremido.
 */
import type Lenis from "lenis";

const MIN_WIDTH = 1025;
const HEADER_OFFSET = -88; // compensa o header fixo de 88px ao rolar para âncoras (fallback nativo)
// O Lenis 1.x já desconta o `scroll-padding-top: 88px` do <html> (global.css),
// então não somamos o offset de novo, senão a âncora para 88px abaixo do lugar.
const LENIS_OFFSET = 0;

interface WindowWithLenisGuard extends Window {
  __SSLenisLiteBootstrapped?: boolean;
}

function getViewportWidth(): number {
  return window.innerWidth || document.documentElement.clientWidth || 0;
}

function injectLenisCSS(): void {
  if (document.getElementById("sslenisl-css")) return;
  const css = `
html {
    scroll-behavior: auto !important;
}
html.lenis {
    height: auto !important;
}
.lenis.lenis-smooth {
    scroll-behavior: auto !important;
}
.lenis.lenis-smooth [data-lenis-prevent] {
    overscroll-behavior: contain !important;
}
.lenis.lenis-stopped {
    overflow: hidden !important;
}
.lenis.lenis-scrolling iframe {
    pointer-events: none;
}`;
  const styleEl = document.createElement("style");
  styleEl.id = "sslenisl-css";
  styleEl.appendChild(document.createTextNode(css));
  document.head.appendChild(styleEl);

  document.documentElement.classList.add("lenis", "lenis-smooth");
}

function resolveTarget(hash: string): HTMLElement | null {
  let target: HTMLElement | null = null;
  try {
    target = document.querySelector<HTMLElement>(hash);
  } catch {
    // hash inválido como seletor CSS puro — tenta por id abaixo
  }
  if (!target && hash.length > 1) {
    target = document.getElementById(hash.replace(/^#/, ""));
  }
  return target;
}

function fallbackSmoothTo(target: HTMLElement): void {
  const top =
    target.getBoundingClientRect().top + window.pageYOffset + HEADER_OFFSET;
  try {
    window.scrollTo({ top, behavior: "smooth" });
  } catch {
    window.scrollTo(0, top);
  }
}

function wireAnchors(lenis: Lenis): void {
  document.addEventListener(
    "click",
    (event) => {
      const el = event.target as HTMLElement | null;
      const anchor = el?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (!href || href === "#" || href === "#0") return;

      const hash =
        anchor.hash ||
        (href.includes("#") ? href.slice(href.indexOf("#")) : "");
      if (!hash || hash === "#") return;

      const target = resolveTarget(hash);
      if (!target) return;

      event.preventDefault();

      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(target, { offset: LENIS_OFFSET });
      } else {
        fallbackSmoothTo(target);
      }

      if (history.pushState) {
        history.pushState(null, "", hash);
      } else {
        location.hash = hash;
      }

      // Acessibilidade: transfere o foco no skip-link
      if (hash === "#conteudo" && !target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    },
    { passive: false }
  );
}

function scrollToHashOnLoad(lenis: Lenis): void {
  if (!location.hash) return;
  window.setTimeout(() => {
    const target = resolveTarget(location.hash);
    if (!target) return;
    try {
      lenis.scrollTo(target, { offset: LENIS_OFFSET });
    } catch {
      fallbackSmoothTo(target);
    }
  }, 30);
}

async function initSmoothScroll(): Promise<void> {
  const win = typeof window !== "undefined" ? (window as WindowWithLenisGuard) : null;
  if (!win || win.__SSLenisLiteBootstrapped) return;
  win.__SSLenisLiteBootstrapped = true;

  if (getViewportWidth() < MIN_WIDTH) return;

  let lenis: Lenis;
  try {
    const { default: LenisCtor } = await import("lenis");

    // Injeta CSS necessário do Lenis antes de iniciar o loop de RAF
    injectLenisCSS();

    lenis = new LenisCtor({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      touchMultiplier: 2,
      orientation: "vertical",
      gestureOrientation: "vertical",
      infinite: false,
      autoRaf: false,
    });
  } catch {
    return;
  }

  function raf(time: number): void {
    try {
      lenis.raf(time);
    } catch {
      // ignora frame individual em caso de interrupção
    }
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  wireAnchors(lenis);

  if (document.readyState === "complete") {
    scrollToHashOnLoad(lenis);
  } else {
    window.addEventListener("load", () => scrollToHashOnLoad(lenis), { once: true });
  }
}

void initSmoothScroll();
