"use client";

import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { Github } from "./icons";
import WordReveal from "./WordReveal";
import Card from "./Card";
import Pill from "./Pill";
import { PROJECTS } from "../lib/data";
import { btnPrimary, btnGhost, press } from "../lib/styles";

export default function Projects() {
  return (
    <section id="proyek" className="mx-auto max-w-6xl px-6 py-24">
      <WordReveal
        text="Proyek Full-Stack"
        className="mb-12 text-3xl font-bold text-[color:var(--ink)] sm:text-4xl"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map(({ title, icon: Icon, desc, stack }, i) => (
          <Card
            key={title}
            delay={(i % 2) * 0.1}
            className="flex flex-col overflow-hidden"
          >
            {/* Area pratinjau — ganti dengan <Image /> screenshot proyekmu */}
            <div className="relative h-48 border-b border-[color:var(--border)] bg-[color:var(--bg)] p-5">
              <div className="h-full rounded-lg border border-[color:var(--border)] bg-[color:var(--card)] p-3">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[color:var(--border)]" />
                  <span className="h-2 w-2 rounded-full bg-[color:var(--border)]" />
                  <span className="h-2 w-2 rounded-full bg-[color:var(--border)]" />
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-[color:var(--accent)] text-[color:var(--accent-fg)]">
                    <Icon size={24} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="h-2.5 w-3/4 rounded bg-[color:var(--border)]" />
                    <div className="h-2.5 w-1/2 rounded bg-[color:var(--border)]" />
                  </div>
                </div>
                <div className="mt-4 h-2.5 w-full rounded bg-[color:var(--border)]" />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <h3 className="font-head text-lg font-semibold text-[color:var(--ink)]">
                {title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[color:var(--muted)]">
                {desc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {stack.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <motion.a
                  {...press}
                  href="#"
                  className={`${btnPrimary} !px-4 !py-2`}
                >
                  <ExternalLink size={14} /> Live Demo
                </motion.a>
                <motion.a
                  {...press}
                  href="#"
                  className={`${btnGhost} !px-4 !py-2`}
                >
                  <Github size={14} /> Source Code
                </motion.a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
