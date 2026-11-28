"use client";

import WordReveal from "./WordReveal";
import Card from "./Card";
import Pill from "./Pill";
import { STACK } from "../lib/data";

export default function BentoGrid() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-6 py-24">
      <WordReveal
        text="Tentang & Tech Stack"
        className="mb-12 text-3xl font-bold text-[color:var(--ink)] sm:text-4xl"
      />
      <div className="grid gap-5 md:grid-cols-3">
        <Card className="p-8 md:col-span-2">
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
        </Card>

        <Card
          delay={0.1}
          className="overflow-hidden !border-transparent !bg-[#102A43] md:row-span-2"
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-[#D9E2EC]">
            <div>
              {"$ status"}
              <br />
              {"> "}
              <span className="text-emerald-400">open to work</span>
            </div>
            <div className="mt-4">
              {"$ cat principles.txt"}
              <br />
              {"> ship small, ship often"}
              <br />
              {"> type everything"}
              <br />
              {"> measure before optimizing"}
              <br />
              {"> write code for humans"}
            </div>
          </pre>
        </Card>

        <div
          id="tech-stack"
          data-anchor-offset="-100"
          className="scroll-mt-[100px] md:col-span-2"
        >
          <Card delay={0.05} className="h-full p-8">
            <div className="grid gap-8 sm:grid-cols-3">
              {STACK.map(({ title, icon: Icon, items }) => (
                <div key={title}>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[color:var(--ink)]">
                    <Icon size={16} className="text-[color:var(--accent)]" />{" "}
                    {title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((i) => (
                      <Pill key={i}>{i}</Pill>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
