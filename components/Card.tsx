"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

// Kartu dengan animasi masuk dan hover (Motion)
export default function Card({
  children,
  className = "",
  delay = 0,
  spotlight = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  spotlight?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      whileHover={reduce ? undefined : { y: -4 }}
      onPointerMove={
        spotlight
          ? (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--mx",
                `${e.clientX - r.left}px`,
              );
              e.currentTarget.style.setProperty(
                "--my",
                `${e.clientY - r.top}px`,
              );
            }
          : undefined
      }
      className={`${spotlight ? "group isolate relative " : ""}rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] transition-colors duration-300 hover:border-[color:var(--link)]/50 ${className}`}
    >
      {spotlight && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--link) 13%, transparent), transparent 70%)",
          }}
        />
      )}
      {children}
    </motion.article>
  );
}
