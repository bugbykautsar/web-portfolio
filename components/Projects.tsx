"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { Github } from "./icons";
import WordReveal from "./WordReveal";
import Card from "./Card";
import Pill from "./Pill";
import { PROJECTS, type Project } from "../lib/data";
import { btnPrimary, btnGhost, press } from "../lib/styles";

gsap.registerPlugin(ScrollTrigger);

const N = PROJECTS.length;
const pad = (n: number) => String(n).padStart(2, "0");

// Mockup pratinjau berbeda untuk tiap proyek (dibuat dengan CSS, tanpa gambar)
function Mock({ kind }: { kind: Project["kind"] }) {
  const tile = "bg-[color:var(--border)]";
  const acc = "bg-[color:var(--accent)]";
  return (
    <div className="absolute inset-0 grid place-items-center p-6 lg:p-8">
      <div className="w-full max-w-sm rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] p-4 shadow-sm transition-transform duration-500 group-hover:scale-[1.04]">
        <div className="mb-4 flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${tile}`} />
          <span className={`h-2 w-2 rounded-full ${tile}`} />
          <span className={`h-2 w-2 rounded-full ${tile}`} />
          <span className={`ml-2 h-2 flex-1 rounded ${tile}`} />
        </div>

        {kind === "shop" && (
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i}>
                <div
                  className={`h-16 rounded-lg ${tile} transition-transform duration-500 group-hover:-translate-y-1`}
                  style={{ transitionDelay: `${i * 60}ms` }}
                />
                <div className={`mt-2 h-2 w-4/5 rounded ${tile}`} />
                <div
                  className={`mt-1.5 h-2 w-1/3 rounded ${i === 1 ? acc : tile}`}
                />
              </div>
            ))}
          </div>
        )}

        {kind === "chart" && (
          <div className="flex h-28 items-end gap-2">
            {[40, 62, 48, 78, 58, 92, 70].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%`, transitionDelay: `${i * 40}ms` }}
                className={`flex-1 origin-bottom rounded-t ${i === 5 ? acc : tile} transition-transform duration-500 group-hover:scale-y-110`}
              />
            ))}
          </div>
        )}

        {kind === "calendar" && (
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 28 }).map((_, i) => (
              <div
                key={i}
                className={`aspect-square rounded ${[9, 16, 17, 23].includes(i) ? acc : tile} ${i === 12 ? "ring-2 ring-[color:var(--link)]" : ""} ${[9, 16, 17, 23, 12].includes(i) ? "opacity-100" : "opacity-70"}`}
              />
            ))}
          </div>
        )}

        {kind === "chat" && (
          <div className="space-y-2.5">
            <div className={`h-6 w-3/4 rounded-xl rounded-bl-sm ${tile}`} />
            <div
              className={`ml-auto h-6 w-1/2 rounded-xl rounded-br-sm ${acc} transition-transform duration-500 group-hover:-translate-x-1`}
            />
            <div className={`h-6 w-2/3 rounded-xl rounded-bl-sm ${tile}`} />
            <div
              className={`ml-auto h-6 w-2/5 rounded-xl rounded-br-sm ${acc} transition-transform duration-500 group-hover:-translate-x-1`}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Posisi "menempel" tiap kartu dari atas layar (px): kartu berikutnya sedikit lebih rendah,
// sehingga tepi kartu sebelumnya tetap terlihat membentuk tumpukan.
const TOP = 112;
const STEP = 24;

export default function Projects() {
  const list = useRef<HTMLDivElement>(null);

  // Desktop: kartu yang sudah tertimpa mengecil dan meredup mengikuti scroll (GSAP scrub).
  // Mobile / reduced motion: daftar vertikal biasa tanpa tumpukan.
  useEffect(() => {
    const root = list.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack]", root);
        const marks = gsap.utils.toArray<HTMLElement>("[data-mark]", root); // penanda posisi alami tiap kartu
        cards.forEach((el, i) => {
          for (let j = i + 1; j < N; j++) {
            const k = j - i; // kartu ke-j menimpa kartu ke-i; makin dalam, makin kecil & gelap
            gsap.fromTo(
              el,
              {
                scale: 1 - 0.04 * (k - 1),
                filter: `brightness(${1 - 0.08 * (k - 1)})`,
              },
              {
                scale: 1 - 0.04 * k,
                filter: `brightness(${1 - 0.08 * k})`,
                ease: "none",
                immediateRender: false,
                scrollTrigger: {
                  trigger: marks[j],
                  start: "top bottom",
                  end: `top top+=${TOP + j * STEP}`,
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          }
        });
      },
    );

    let cancelled = false;
    document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return (
    <section id="proyek" className="mx-auto max-w-6xl px-6 py-24">
      <WordReveal
        text="Proyek Full-Stack"
        className="mb-12 text-3xl font-bold text-[color:var(--ink)] sm:text-4xl"
      />

      <div ref={list}>
        {PROJECTS.map(
          ({ title, icon: Icon, kind, desc, stack, live, repo, image }, i) => (
            <Fragment key={title}>
              <div data-mark aria-hidden className="hidden h-0 lg:block" />
              <div
                data-stack
                style={{ "--top": `${TOP + i * STEP}px` } as CSSProperties}
                className="mb-6 origin-top last:mb-0 motion-safe:lg:sticky motion-safe:lg:top-[var(--top)] lg:mb-[16vh] lg:last:mb-0"
              >
                <Card
                  spotlight
                  className={`flex flex-col overflow-hidden lg:min-h-[420px] lg:shadow-[0_-12px_32px_-16px_rgba(0,0,0,0.3)] ${
                    i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  {/* Pratinjau */}
                  <div
                    className={`relative h-56 shrink-0 overflow-hidden border-b border-[color:var(--border)] bg-[color:var(--bg)] lg:h-auto lg:w-[48%] lg:border-b-0 ${
                      i % 2 ? "lg:border-l" : "lg:border-r"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="font-head pointer-events-none absolute left-6 top-4 text-6xl font-extrabold text-[color:var(--ink)] opacity-[0.07]"
                    >
                      {pad(i + 1)}
                    </span>
                    {image ? (
                      <Image
                        src={image}
                        alt={`Pratinjau ${title}`}
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <Mock kind={kind} />
                    )}
                  </div>

                  {/* Detail */}
                  <div className="flex flex-1 flex-col p-7 lg:p-12">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="grid h-10 w-10 place-items-center rounded-lg border border-[color:var(--border)] text-[color:var(--accent)]">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[color:var(--muted)]">
                        {pad(i + 1)} / {pad(N)}
                      </span>
                    </div>
                    <h3 className="font-head text-xl font-semibold text-[color:var(--ink)] lg:text-3xl">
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
                    <div className="mt-6 flex flex-wrap gap-3">
                      <motion.a
                        {...press}
                        href={live}
                        className={`${btnPrimary} !px-4 !py-2`}
                      >
                        <ExternalLink size={14} /> Live Demo
                      </motion.a>
                      <motion.a
                        {...press}
                        href={repo}
                        className={`${btnGhost} !px-4 !py-2`}
                      >
                        <Github size={14} /> Source Code
                      </motion.a>
                    </div>
                  </div>
                </Card>
              </div>
            </Fragment>
          ),
        )}
      </div>
    </section>
  );
}
