"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Sun, Moon, Maximize2, Minimize2 } from "lucide-react";
import { NAME, NAV, LOGO } from "../lib/data";
import { ring, btnPrimary, press, type Theme } from "../lib/styles";

// Membuka/menutup lebar elemen dengan halus (tanpa JS layout), mengikuti reduced motion.
function Reveal({
  show,
  children,
  className = "",
}: {
  show: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden={!show}
      className={`grid transition-[grid-template-columns,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
        show
          ? "visible grid-cols-[1fr] opacity-100"
          : "invisible grid-cols-[0fr] opacity-0"
      }`}
    >
      {/* padding negatif-positif menjaga focus ring & efek hover tidak terpotong overflow */}
      <div className="-m-1.5 min-w-0 overflow-hidden p-1.5">
        <div className={`whitespace-nowrap ${className}`}>{children}</div>
      </div>
    </div>
  );
}

// Logo dari public/ dengan fallback monogram bila file tidak ada
function Logo() {
  const [failed, setFailed] = useState(false);
  const box = { width: LOGO.size, height: LOGO.size };
  if (failed) {
    return (
      <span
        aria-hidden
        style={box}
        className="font-head grid shrink-0 place-items-center rounded-lg bg-[color:var(--accent)] text-sm font-bold text-[color:var(--accent-fg)]"
      >
        {NAME.charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <Image
      src={LOGO.src}
      alt=""
      {...box}
      priority
      onError={() => setFailed(true)}
      className="shrink-0 rounded-lg object-contain"
    />
  );
}

export default function Navbar({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  const dark = theme === "dark";
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false); // hanya mouse
  const [focused, setFocused] = useState(false); // fokus keyboard
  const [open, setOpen] = useState(false); // tombol expand (perangkat sentuh)

  const expanded = !scrolled || hovered || focused || open;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Navbar yang dibuka lewat tombol akan menciut lagi jika halaman di-scroll cukup jauh
  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 80) setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Navigasi utama"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null))
            setFocused(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            (document.activeElement as HTMLElement | null)?.blur();
          }
        }}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("ul a")) setOpen(false);
        }}
        className={`pointer-events-auto flex max-w-full flex-wrap items-center border border-[color:var(--border)] bg-[color:var(--nav)] p-1.5 backdrop-blur-lg transition-[border-radius,box-shadow] duration-300 motion-reduce:transition-none ${
          expanded
            ? "rounded-3xl shadow-sm md:rounded-full"
            : "rounded-full shadow-md"
        }`}
      >
        <Reveal show={expanded} className="pr-2">
          <a
            href="#"
            className={`font-head flex items-center gap-2 rounded-full py-1 pl-1 pr-2 text-sm font-bold text-[color:var(--ink)] md:text-base ${ring}`}
          >
            <Logo />
            <span>&lt;{NAME} /&gt;</span>
          </a>
        </Reveal>

        <ul
          id="primary-nav"
          className={`flex flex-wrap items-center justify-center gap-0.5 ${
            expanded ? "max-md:order-last max-md:basis-full max-md:pt-1" : ""
          }`}
        >
          {NAV.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                aria-label={label}
                title={label}
                className={`flex h-10 items-center justify-center rounded-full px-[11px] text-[13px] font-medium text-[color:var(--muted)] transition-colors hover:bg-[color:var(--card)] hover:text-[color:var(--ink)] md:text-sm ${ring}`}
              >
                <Icon size={18} aria-hidden="true" className="shrink-0" />
                <Reveal show={expanded} className="pl-2">
                  {label}
                </Reveal>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center pl-1 max-md:ml-auto">
          <Reveal show={expanded} className="pr-1">
            <motion.a
              {...press}
              href="#kontak"
              className={`${btnPrimary} !rounded-full !px-4 !py-2`}
            >
              Hire Me
            </motion.a>
          </Reveal>
          <button
            type="button"
            onClick={onToggle}
            aria-label={dark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
            className={`grid h-10 w-10 place-items-center rounded-full border border-[color:var(--border)] text-[color:var(--muted)] transition-colors hover:text-[color:var(--ink)] ${ring}`}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {/* Tombol expand/collapse: hanya untuk perangkat tanpa hover, dan hanya saat halaman sudah di-scroll */}
          <button
            type="button"
            onClick={() => setOpen(!expanded)}
            aria-expanded={expanded}
            aria-controls="primary-nav"
            aria-label={expanded ? "Ciutkan navigasi" : "Perluas navigasi"}
            className={`ml-1 h-11 w-11 place-items-center rounded-full border border-[color:var(--border)] text-[color:var(--muted)] transition-colors hover:text-[color:var(--ink)] ${ring} ${
              scrolled ? "hidden [@media(hover:none)]:grid" : "hidden"
            }`}
          >
            {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
