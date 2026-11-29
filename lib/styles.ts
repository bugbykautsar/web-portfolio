/* ====== Tema (variabel CSS) ====== */
export const THEME_CSS = `
.theme-light{color-scheme:light;--bg:#FDFBF7;--card:#F1EDE4;--ink:#102A43;--muted:#486581;--border:#E0D8C8;--accent:#B45309;--accent-fg:#FFFFFF;--link:#1D4ED8;--nav:rgba(253,251,247,.85);--field:#FFFFFF}
.theme-dark{color-scheme:dark;--bg:#0B1B2B;--card:#112A42;--ink:#F3EEE3;--muted:#A5B8CC;--border:#22405E;--accent:#F59E0B;--accent-fg:#102A43;--link:#8CB4FF;--nav:rgba(11,27,43,.85);--field:#0B1B2B}
.font-head{font-family:var(--font-head),system-ui,sans-serif;letter-spacing:-0.02em}
.marquee-track{animation:marquee 32s linear infinite}
.marquee:hover .marquee-track{animation-play-state:paused}
.marquee-mask{-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
@keyframes marquee{to{transform:translateX(calc(-50% - 0.375rem))}}
@media (prefers-reduced-motion:reduce){.marquee-track{animation:none}}
`;

export const ring =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--link)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg)]";
export const btnBase = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200 ${ring}`;
export const btnPrimary = `${btnBase} bg-[color:var(--accent)] text-[color:var(--accent-fg)] hover:brightness-110`;
export const btnGhost = `${btnBase} border border-[color:var(--border)] text-[color:var(--ink)] hover:border-[color:var(--link)] hover:text-[color:var(--link)]`;
export const press = { whileHover: { y: -2 }, whileTap: { scale: 0.98 } };

export type Theme = "light" | "dark";
