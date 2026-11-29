"use client";

import { useEffect, useState } from "react";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BentoGrid from "../components/BentoGrid";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { THEME_CSS, type Theme } from "../lib/styles";

gsap.registerPlugin(ScrollTrigger);

// Lama (detik) perpindahan saat menu navbar diklik. Kecilkan untuk lebih cepat.
const NAV_SCROLL_DURATION = 0.8;

const head = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-head",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export default function Page() {
  const [theme, setTheme] = useState<Theme>("light");

  // Tema: pakai pilihan tersimpan, jika tidak ada ikuti sistem
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return setTheme(saved);
    } catch {}
    if (window.matchMedia("(prefers-color-scheme: dark)").matches)
      setTheme("dark");
  }, []);

  // Lenis smooth scroll yang disinkronkan dengan GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });

    // Navigasi menu: scroll ke bagian tujuan dengan offset yang konsisten.
    // Bagian sudah punya padding atas (py-24) sehingga judul tepat di bawah navbar.
    const onAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!link) return;
      const hash = link.getAttribute("href") || "#";
      const target =
        hash === "#" ? null : document.querySelector<HTMLElement>(hash);
      if (hash !== "#" && !target) return;
      e.preventDefault();
      // Durasi tetap & singkat: jarak jauh (melewati galeri Proyek yang di-pin) tidak jadi lambat
      const jump = {
        duration: NAV_SCROLL_DURATION,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      };
      if (target)
        lenis.scrollTo(target, {
          offset: Number(target.dataset.anchorOffset ?? 0),
          ...jump,
        });
      else lenis.scrollTo(0, jump);
      history.replaceState(null, "", hash === "#" ? location.pathname : hash);
    };
    document.addEventListener("click", onAnchorClick);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <main
      className={`theme-${theme} ${head.variable} ${body.variable} min-h-screen bg-[color:var(--bg)] text-[color:var(--ink)] antialiased transition-colors duration-300`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <style>{THEME_CSS}</style>
      <Navbar theme={theme} onToggle={toggle} />
      <Hero />
      <BentoGrid />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
