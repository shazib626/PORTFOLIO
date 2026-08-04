"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1600;

    let raf: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 350);
        setTimeout(onDone, 750);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-void"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="grid-lines absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative flex flex-col items-center gap-6">
            <span className="font-mono text-xs tracking-[0.3em] text-ink-dim">
              INITIALIZING PORTFOLIO
            </span>
            <span className="font-display text-6xl font-bold text-gradient tabular-nums">
              {progress}%
            </span>
            <div className="h-px w-48 bg-line overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan to-violet"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
