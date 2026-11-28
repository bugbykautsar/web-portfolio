"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { Github, Linkedin } from "./icons";
import LineReveal from "./LineReveal";
import IconLink from "./IconLink";
import { SOCIAL } from "../lib/data";
import { btnPrimary, btnGhost, press } from "../lib/styles";

// Three.js + Rapier dimuat malas, dan hanya di layar lebar tanpa preferensi reduced motion
const Lanyard = dynamic(() => import("./Lanyard"), { ssr: false });

function LanyardSlot() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setOn(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  if (!on) return null;
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <Lanyard />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative">
      {/* Dot pattern halus (opasitas 4%) yang memudar di tepi atas dan bawah */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,var(--ink)_1px,transparent_1px)] [background-size:22px_22px]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 18%, black 72%, transparent)",
          maskImage:
            "linear-gradient(to bottom, transparent, black 18%, black 72%, transparent)",
        }}
      />
      <LanyardSlot />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="relative flex min-h-[100svh] flex-col items-start justify-center pb-16 pt-28 sm:pt-32 lg:max-w-[58%]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-1.5 text-sm font-medium text-[color:var(--ink)]">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            Available for Full-Stack Projects
          </span>
          <LineReveal
            lines={["Full Stack", "Web Developer"]}
            className="mt-8 max-w-4xl text-5xl font-extrabold leading-[1.08] text-[color:var(--ink)] sm:text-6xl lg:text-7xl"
          />
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[color:var(--muted)]">
            Saya membangun aplikasi web yang cepat dan skalabel, dari antarmuka
            frontend hingga arsitektur database.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <motion.a {...press} href="#proyek" className={btnPrimary}>
              Lihat Proyek <ArrowUpRight size={16} />
            </motion.a>
            <motion.a {...press} href="/cv.pdf" download className={btnGhost}>
              <Download size={16} /> Unduh CV
            </motion.a>
            <div className="flex gap-3 sm:ml-3">
              <IconLink href={SOCIAL.github} label="GitHub">
                <Github />
              </IconLink>
              <IconLink href={SOCIAL.linkedin} label="LinkedIn">
                <Linkedin />
              </IconLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
