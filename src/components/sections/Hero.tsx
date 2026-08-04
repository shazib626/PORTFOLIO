"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/data/content";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="bg-grid-glow absolute inset-0" aria-hidden="true" />

      <HeroScene />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 pt-20 md:grid-cols-2">
        <div>
          <motion.p
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="show"
            className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan"
          >
            {profile.role} · {profile.location}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">{profile.nickname}</span>.
            <br />I build for the web.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-dim"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              data-cursor-hover
              className="rounded-full bg-cyan px-6 py-3 font-mono text-xs uppercase tracking-widest text-void transition-transform hover:scale-105"
            >
              View Work
            </a>
            <a
              href="#contact"
              data-cursor-hover
              className="rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-violet hover:text-violet"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint">
          Drag to rotate · Scroll to zoom
        </p>
        <div className="mx-auto mt-3 h-8 w-px bg-gradient-to-b from-cyan to-transparent animate-pulse-glow" />
      </motion.div>
    </section>
  );
}
