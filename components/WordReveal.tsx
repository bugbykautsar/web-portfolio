"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Judul muncul per kata saat di-scroll (GSAP + ScrollTrigger)
export default function WordReveal({
  text,
  as = "h2",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag: any = as;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-w]"), {
        yPercent: 110,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={ref} aria-label={text} className={`font-head ${className}`}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span
            aria-hidden
            className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom"
          >
            <span data-w className="inline-block">
              {w}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}
