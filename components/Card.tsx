"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

// Kartu dengan animasi masuk dan hover (Motion)
export default function Card({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      whileHover={reduce ? undefined : { y: -4 }}
      className={`rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] transition-colors duration-300 hover:border-[color:var(--link)]/50 ${className}`}
    >
      {children}
    </motion.article>
  );
}
