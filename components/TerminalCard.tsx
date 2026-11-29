"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import Card from "./Card";

type Line = { kind: "cmd" | "out" | "ok"; text: string };

const LINES: Line[] = [
  { kind: "cmd", text: "status" },
  { kind: "ok", text: "open to work" },
  { kind: "cmd", text: "cat principles.txt" },
  { kind: "out", text: "ship small, ship often" },
  { kind: "out", text: "type everything" },
  { kind: "out", text: "measure before optimizing" },
  { kind: "out", text: "write code for humans" },
  { kind: "cmd", text: "npm run build" },
  { kind: "ok", text: "compiled successfully" },
  { kind: "cmd", text: "" }, // prompt akhir dengan kursor berkedip
];

const ends = LINES.reduce<number[]>(
  (acc, l) => [...acc, (acc[acc.length - 1] ?? 0) + l.text.length],
  [],
);
const total = ends[ends.length - 1];

// Terminal yang mengetik perintahnya saat kartu masuk layar.
// Teks yang belum diketik tetap memakan ruang (invisible) sehingga tidak ada layout shift.
export default function TerminalCard({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return setCount(total);
    if (count >= total) return;
    // baris yang sedang diketik, dan apakah ini awal baris baru
    const li = ends.findIndex((e) => count < e);
    const startOfLine = li > 0 && count === ends[li - 1];
    const delay =
      count === 0
        ? 400
        : startOfLine
          ? LINES[li - 1].kind === "cmd"
            ? 380
            : 140
          : LINES[li].kind === "cmd"
            ? 55
            : 22;
    const id = setTimeout(() => setCount((c) => c + 1), delay);
    return () => clearTimeout(id);
  }, [inView, count]);

  const done = count >= total;
  const caretLine = done
    ? LINES.length - 1
    : Math.max(
        0,
        ends.findIndex((e) => count <= e),
      );

  return (
    <Card
      delay={0.1}
      className={`flex flex-col overflow-hidden !border-[color:var(--border)] !bg-[#0A1B2E] ${className}`}
    >
      <div
        ref={ref}
        className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="ml-3 font-mono text-xs text-[#7B93AD]">
          ~/portfolio
        </span>
      </div>

      <div
        aria-label="Terminal: status open to work, prinsip kerja, dan build sukses"
        className="flex-1 p-6 font-mono text-[13px] leading-7 text-[#D9E2EC]"
      >
        {LINES.map((line, i) => {
          const start = i === 0 ? 0 : ends[i - 1];
          const shown = Math.max(0, Math.min(line.text.length, count - start));
          const active = shown > 0 || i === caretLine;
          const prompt = line.kind === "cmd" ? "$" : ">";
          return (
            <div
              key={i}
              aria-hidden
              className={`whitespace-pre-wrap ${line.kind === "cmd" && i > 0 ? "mt-3" : ""}`}
            >
              <span
                className={`${active ? "" : "invisible"} ${line.kind === "cmd" ? "text-[#F59E0B]" : "text-[#7B93AD]"}`}
              >
                {prompt}{" "}
              </span>
              <span className={line.kind === "ok" ? "text-emerald-400" : ""}>
                {line.text.slice(0, shown)}
              </span>
              {caretLine === i && (
                <span className="relative">
                  <span className="absolute left-0 top-[0.35em] h-[1.1em] w-[0.5em] bg-[#F59E0B]/80 motion-safe:animate-pulse" />
                </span>
              )}
              <span className="invisible">{line.text.slice(shown)}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3 border-t border-white/10 px-6 py-3 font-mono text-[11px] text-[#7B93AD]">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> main
        </span>
        <span>TypeScript</span>
        <span className="ml-auto">UTF-8</span>
      </div>
    </Card>
  );
}
