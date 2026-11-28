"use client";

import { Github, Linkedin, XIcon } from "./icons";
import IconLink from "./IconLink";
import { NAME, SOCIAL } from "../lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-10 sm:flex-row">
        <p className="text-sm text-[color:var(--muted)]">
          © 2026 {NAME}. Dibuat dengan Next.js & Tailwind CSS. CSS.
        </p>
        <div className="flex gap-3">
          <IconLink href={SOCIAL.github} label="GitHub">
            <Github />
          </IconLink>
          <IconLink href={SOCIAL.linkedin} label="LinkedIn">
            <Linkedin />
          </IconLink>
          <IconLink href={SOCIAL.twitter} label="X (Twitter)">
            <XIcon />
          </IconLink>
        </div>
      </div>
    </footer>
  );
}
