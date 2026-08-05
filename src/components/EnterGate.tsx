"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/content";

export default function EnterGate({
  onEnter,
}: {
  onEnter: (withMusic: boolean) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-void"
    >
      <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="bg-grid-glow absolute inset-0" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative flex flex-col items-center gap-8 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-ink-faint">
          2026
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="max-w-xs text-sm text-ink-dim">
          An interactive 3D portfolio. Drag to look around, scroll to move closer.
        </p>

        <div className="mt-4 flex flex-col items-center gap-4">
          <button
            onClick={() => onEnter(true)}
            data-cursor-hover
            className="rounded-full bg-cyan px-10 py-3 font-mono text-xs uppercase tracking-[0.25em] text-void transition-transform hover:scale-105"
          >
            Enter
          </button>
          <button
            onClick={() => onEnter(false)}
            data-cursor-hover
            className="font-mono text-[11px] uppercase tracking-widest text-ink-faint underline decoration-line underline-offset-4 hover:text-ink-dim"
          >
            enter without music
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
