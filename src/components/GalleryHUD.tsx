"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, X, ArrowUpRight, ChevronDown } from "lucide-react";
import type { Project } from "@/data/content";

const MAX_INTERACTIONS = 12;

export default function GalleryHUD({
  withMusic,
  onInteractRef,
  selected,
  onCloseSelected,
}: {
  withMusic: boolean;
  onInteractRef: React.MutableRefObject<() => void>;
  selected: Project | null;
  onCloseSelected: () => void;
}) {
  const [interactions, setInteractions] = useState(0);
  const [muted, setMuted] = useState(!withMusic);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    onInteractRef.current = () => {
      setInteractions((n) => Math.min(MAX_INTERACTIONS, n + 1));
    };
  }, [onInteractRef]);

  useEffect(() => {
    if (audioRef.current) {
      if (muted) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          // autoplay may be blocked until user gesture; toggle button still works
        });
      }
    }
  }, [muted]);

  return (
    <>
      {/* Optional ambient music — add your own royalty-free track at /public/ambient.mp3 */}
      <audio ref={audioRef} src="/ambient.mp3" loop />

      {/* top bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-6">
        <div className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          <span className="text-cyan">shazib&apos;s</span> gallery
        </div>

        <div className="pointer-events-auto flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
            Interactions {interactions}/{MAX_INTERACTIONS}
          </span>
          <button
            onClick={() => setMuted((m) => !m)}
            data-cursor-hover
            aria-label={muted ? "Unmute music" : "Mute music"}
            className="rounded-full border border-line p-2 text-ink-dim transition-colors hover:border-cyan hover:text-cyan"
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </div>

      {/* controls hint */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">
          Left drag rotate · Right drag pan · Scroll zoom · Click a panel to view
        </p>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-ink-faint"
        >
          <ChevronDown size={18} />
        </motion.div>
      </div>

      {/* project detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-void/70 backdrop-blur-sm"
            onClick={onCloseSelected}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glow-border relative w-[90%] max-w-md rounded-2xl border border-line bg-surface p-8"
            >
              <button
                onClick={onCloseSelected}
                aria-label="Close"
                data-cursor-hover
                className="absolute right-4 top-4 text-ink-faint transition-colors hover:text-cyan"
              >
                <X size={18} />
              </button>
              <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                Project
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">{selected.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                {selected.longDescription}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-ink-faint"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="mt-6 inline-flex items-center gap-1 rounded-full bg-cyan px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-void transition-transform hover:scale-105"
              >
                View Live <ArrowUpRight size={14} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
