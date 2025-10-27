"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  index: number;
};

const fadeFromBottom = {
  hidden: { opacity: 0, y: 24 },
  show: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.08,
      type: "spring",
      stiffness: 120,
      damping: 16
    }
  })
};

export function Section({ eyebrow, title, description, children, index }: SectionProps) {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      custom={index}
      variants={fadeFromBottom}
      className="rounded-3xl bg-storm-800/70 p-10 shadow-glow ring-1 ring-white/10 backdrop-blur"
    >
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-storm-300">
          {eyebrow}
        </span>
        <span className="text-xs text-storm-200/70">
          Phase {index.toString().padStart(2, "0")}
        </span>
      </div>
      <h2 className="mt-4 text-3xl font-semibold leading-tight text-white">{title}</h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-storm-200">{description}</p>
      )}
      {children && <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-200">{children}</div>}
    </motion.section>
  );
}
