import { Link } from "react-router-dom";

export const LogoMark = ({ size = 32, light = false }: { size?: number; light?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <rect width="32" height="32" rx="10" className={`transition-[fill] duration-300 ${light ? "fill-white" : "fill-ink"}`} />
    <circle cx="16" cy="16" r="6" className="fill-orange" />
  </svg>
);

export const Logo = ({ light }: { light?: boolean }) => (
  <Link to="/" aria-label="Fennick home" className="inline-flex min-h-11 items-center gap-2.5">
    <LogoMark light={light} />
    <span className="text-2xl/7 font-semibold tracking-[-0.04em]">fennick</span>
  </Link>
);
