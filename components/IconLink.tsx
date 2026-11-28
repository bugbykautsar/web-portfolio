"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { ring, press } from "../lib/styles";

export default function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <motion.a
      {...press}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`grid h-11 w-11 place-items-center rounded-lg border border-[color:var(--border)] text-[color:var(--muted)] transition-colors hover:border-[color:var(--link)] hover:text-[color:var(--link)] ${ring}`}
    >
      {children}
    </motion.a>
  );
}
