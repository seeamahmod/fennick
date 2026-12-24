import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainNav, menuExtras } from "../data/nav";
import { useLenis } from "../lib/motion";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { Button } from "./ui";

/* These pages open on an ink section, so the header starts out light there. */
const inkPages = ["/tax-pot", "/security", "/download"];

/** Hides while reading down the page and comes back as soon as the visitor scrolls up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setState({ hidden: y > last && y > 160, raised: y > 40 });
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const light = !raised && inkPages.includes(pathname.replace(/\/+$/, ""));

  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [pathname, close]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,color] duration-500 ease-out-soft ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""} ${raised ? "bg-sand" : ""} ${light ? "text-white" : ""}`}
      >
        <div className={`wrap flex items-center justify-between transition-[padding] duration-500 ease-out-soft ${raised ? "py-3" : "py-4 lg:py-6"}`}>
          <Logo light={light} />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-6 xl:gap-9">
              {mainNav.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    className="relative block py-2.5 font-medium after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-500 after:ease-out-soft hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden items-center gap-6 lg:flex">
            <Link to="/log-in" className="py-2.5 font-medium">
              Log in
            </Link>
            <Button to="/open-account" tone={light ? "white" : "primary"}>Open an account</Button>
          </div>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className={`grid size-11 place-items-center rounded-full lg:hidden ${light ? "bg-white text-ink" : "bg-ink text-white"}`}
          >
            <MenuIcon />
          </button>
        </div>
      </header>
      {open && <MobileMenu onClose={close} />}
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    const items = () => Array.from(panel.current!.querySelectorAll<HTMLElement>("a,button"));
    items()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const all = items();
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? all[all.length - 1] : all[0]).focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      lenis?.start();
      opener?.focus?.();
    };
  }, [lenis, onClose]);

  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex animate-[menu-in_.45s_var(--ease-out-soft)] flex-col overflow-y-auto bg-ink text-white lg:hidden">
      <div className="wrap flex items-center justify-between py-4">
        <span className="text-2xl/7 font-semibold tracking-[-0.04em]">fennick</span>
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-11 place-items-center rounded-full bg-white text-ink">
          <CloseIcon />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between gap-10 pt-6 pb-8">
        <ul>
          {mainNav.map((l) => (
            <li key={l.to} className="border-b border-coal-line">
              <NavLink to={l.to} onClick={onClose} className="block py-3 text-4xl/12 font-semibold tracking-[-0.03em] aria-[current=page]:text-orange">
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-4">
          {menuExtras.map((l) => (
            <li key={l.to}>
              <Link to={l.to} onClick={onClose} className="flex min-h-11 items-center text-stone">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3">
          <Button to="/open-account" tone="white" onClick={onClose}>
            Open an account
          </Button>
          <Link to="/log-in" onClick={onClose} className="flex min-h-11 items-center justify-center font-medium">
            Log in
          </Link>
        </div>
      </nav>
    </div>
  );
}
