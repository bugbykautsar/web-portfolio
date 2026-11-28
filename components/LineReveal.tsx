"use client";

import { motion, useReducedMotion } from "motion/react";

// Judul per baris yang naik dari bawah (efek mask). Posisi awal ikut ter-render di server,
// jadi tidak ada kedipan, dan ukuran tidak berubah sehingga tidak ada layout shift.
export default function LineReveal({
  lines,
  className = "",
  delay = 0.1,
}: {
  lines: string[];
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <h1 aria-label={lines.join(" ")} className={`font-head ${className}`}>
      {lines.map((line, i) => (
        <span
          key={i}
          aria-hidden
          className="-mb-[0.2em] block overflow-hidden pb-[0.2em]"
        >
          <motion.span
            className="block"
            initial={reduce ? false : { y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
