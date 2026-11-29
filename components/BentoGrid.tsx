"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import WordReveal from "./WordReveal";
import Card from "./Card";
import Pill from "./Pill";
import CountUp from "./CountUp";
import TerminalCard from "./TerminalCard";
import { STACK, STATS, WORKFLOW } from "../lib/data";

gsap.registerPlugin(ScrollTrigger);

const TECH = STACK.flatMap((g) => g.items);

// Pil muncul berurutan, naik sedikit saat hover
function PillGroup({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="flex flex-wrap gap-2"
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
      }}
    >
      {items.map((i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 10, scale: 0.92 },
            show: { opacity: 1, y: 0, scale: 1 },
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          whileHover={reduce ? undefined : { y: -3 }}
        >
          <Pill>{i}</Pill>
        </motion.span>
      ))}
    </motion.div>
  );
}

// Garis alur kerja terisi mengikuti scroll (GSAP ScrollTrigger scrub)
function Workflow() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 55%",
          scrub: 0.6,
        },
      });
      tl.fromTo(
        "[data-line]",
        { scaleX: 0 },
        { scaleX: 1, duration: WORKFLOW.length - 1, ease: "none" },
        0,
      );
      el.querySelectorAll("[data-step]").forEach((s, i) => {
        tl.fromTo(
          s.querySelector("[data-fill]"),
          { scale: 0 },
          { scale: 1, duration: 0.5, ease: "back.out(2)" },
          i,
        );
        tl.fromTo(
          s.querySelectorAll("[data-text]"),
          { opacity: 0.35, y: 10 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          i,
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="relative grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4"
    >
      <div className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-[color:var(--border)] md:block">
        <div
          data-line
          className="h-full origin-left bg-[color:var(--accent)]"
        />
      </div>
      {WORKFLOW.map(({ title, desc, icon: Icon }, i) => (
        <div
          key={title}
          data-step
          className="relative flex flex-col items-center text-center"
        >
          <div className="relative grid h-12 w-12 place-items-center rounded-full border border-[color:var(--border)] bg-[color:var(--card)]">
            <span
              data-fill
              aria-hidden
              className="absolute inset-0 rounded-full border border-[color:var(--accent)]"
              style={{
                background:
                  "color-mix(in srgb, var(--accent) 16%, transparent)",
              }}
            />
            <Icon
              size={20}
              aria-hidden="true"
              className="relative text-[color:var(--accent)]"
            />
          </div>
          <h4
            data-text
            className="mt-4 text-sm font-semibold text-[color:var(--ink)]"
          >
            0{i + 1}. {title}
          </h4>
          <p
            data-text
            className="mt-1.5 max-w-[16rem] text-[13px] leading-relaxed text-[color:var(--muted)]"
          >
            {desc}
          </p>
        </div>
      ))}
    </div>
  );
}

// Strip teknologi yang berjalan; berhenti saat di-hover atau reduced motion
function Marquee() {
  return (
    <Card delay={0.05} className="marquee overflow-hidden py-5">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max gap-3">
          {[...TECH, ...TECH].map((t, i) => (
            <span
              key={i}
              aria-hidden={i >= TECH.length}
              className="whitespace-nowrap rounded-full border border-[color:var(--border)] bg-[color:var(--bg)] px-4 py-1.5 text-sm font-medium text-[color:var(--ink)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default function BentoGrid() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-6 py-24">
      <WordReveal
        text="Tentang & Tech Stack"
        className="mb-12 text-3xl font-bold text-[color:var(--ink)] sm:text-4xl"
      />
      <div className="grid gap-5 md:grid-cols-12">
        {/* 1. Pendekatan kerja + statistik */}
        <Card spotlight className="p-8 md:col-span-7">
          <h3 className="font-head text-xl font-semibold text-[color:var(--ink)]">
            Membangun sistem dari ujung ke ujung
          </h3>
          <p className="mt-4 max-w-prose leading-relaxed text-[color:var(--muted)]">
            Saya mulai dari masalah pengguna, lalu merancang skema database,
            API, dan antarmuka sebagai satu kesatuan. Setiap fitur dikirim
            dengan tipe data yang aman, performa yang terukur, dan kode yang
            mudah dirawat tim. Hasilnya: produk yang cepat dirilis dan tetap
            stabil saat penggunanya bertambah.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[color:var(--border)] pt-6">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-xs text-[color:var(--muted)]">
                  {s.label}
                </dt>
                <dd className="font-head text-3xl font-bold text-[color:var(--ink)] sm:text-4xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Card>

        {/* 2. Tech stack (tujuan menu "Tech Stack") */}
        <div
          id="tech-stack"
          data-anchor-offset="-100"
          className="scroll-mt-[100px] md:col-span-7"
        >
          <Card spotlight delay={0.05} className="h-full p-8">
            <div className="grid gap-8 sm:grid-cols-3">
              {STACK.map(({ title, icon: Icon, items }) => (
                <div key={title}>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[color:var(--ink)]">
                    <Icon size={16} className="text-[color:var(--accent)]" />{" "}
                    {title}
                  </h3>
                  <PillGroup items={items} />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* 3. Terminal */}
        <TerminalCard className="md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1" />

        {/* 4. Alur kerja end-to-end */}
        <Card spotlight className="p-8 md:col-span-12">
          <h3 className="mb-8 font-head text-lg font-semibold text-[color:var(--ink)]">
            Alur kerja end-to-end
          </h3>
          <Workflow />
        </Card>

        {/* 5. Strip teknologi */}
        <div className="md:col-span-12">
          <Marquee />
        </div>
      </div>
    </section>
  );
}
