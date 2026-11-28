"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { Github, Linkedin } from "./icons";
import WordReveal from "./WordReveal";
import IconLink from "./IconLink";
import { SOCIAL } from "../lib/data";
import { btnPrimary, btnGhost, press } from "../lib/styles";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[100svh] max-w-6xl flex-col items-start justify-center px-6 pb-16 pt-28 sm:pt-32">
      <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-1.5 text-sm font-medium text-[color:var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-emerald-600" />
        Available for Full-Stack Projects
      </span>
      <WordReveal
        as="h1"
        text="Full Stack Web Developer"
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
    </section>
  );
}
