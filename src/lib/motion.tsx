import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Layout effects do nothing on the server, so pick the quiet variant there. */
export const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ---- Smooth scroll: Lenis driven by the GSAP ticker ---------------------- */

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* ---- Scroll effects set with data attributes ----------------------------- */
/*  data-words="scroll"      heading words settle down into place (CSS)       */
/*  data-reveal              fade and rise on enter (CSS)                     */
/*  data-stagger             children drop in one after another (CSS)         */
/*  data-line                divider draws left to right (CSS)                */
/*  data-parallax-img="0.9"  photo zooms out slowly in its frame              */
/*  data-parallax="1.1"      the element itself drifts                        */

const ENTER = "[data-words='scroll'],[data-reveal],[data-stagger],[data-line]";

function watchEntrances(root: HTMLElement) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        // Anything already above the fold line when the page jumps down counts as seen.
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  );
  root.querySelectorAll(ENTER).forEach((el) => io.observe(el));
  return () => io.disconnect();
}

const factor = (value: string | undefined, fallback: number) => (value ? parseFloat(value) : fallback);

function parallaxImages(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-parallax-img]").forEach((frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    // Zooms out from the top edge instead of sliding, so a head near the top is never pushed out of the frame.
    gsap.fromTo(
      img,
      { scale: 1 + (1 - factor(frame.dataset.parallaxImg, 0.92)) * 1.4, transformOrigin: "50% 0%" },
      { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom 40%", scrub: true } },
    );
  });
}

function parallaxElements(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const travel = (factor(el.dataset.parallax, 1.08) - 1) * 220;
    gsap.fromTo(
      el,
      { y: travel },
      { y: -travel, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
}

/** Wires every data-attribute effect inside `root`, and again after each route change. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const stopWatching = watchEntrances(root);
    const ctx = gsap.context(() => {
      parallaxImages(root);
      parallaxElements(root);
    }, root);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      stopWatching();
      ctx.revert();
    };
  }, [rootRef, key]);
}

/** True once the element has scrolled into view. Starts true when motion is off. */
export function useSeen<T extends HTMLElement>(ref: RefObject<T | null>, threshold = 0.6) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return setSeen(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
}
