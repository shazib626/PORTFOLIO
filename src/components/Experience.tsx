"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import EnterGate from "@/components/EnterGate";
import GalleryHUD from "@/components/GalleryHUD";
import type { Project } from "@/data/content";

const GalleryScene = dynamic(() => import("@/components/3d/GalleryScene"), {
  ssr: false,
});

export default function Experience({ onExplored }: { onExplored: () => void }) {
  const [entered, setEntered] = useState(false);
  const [withMusic, setWithMusic] = useState(true);
  const [selected, setSelected] = useState<Project | null>(null);
  const interactRef = useRef<() => void>(() => {});

  const handleEnter = (music: boolean) => {
    setWithMusic(music);
    setEntered(true);
  };

  return (
    <section id="top" className="relative h-screen w-full overflow-hidden bg-void">
      <AnimatePresence>
        {!entered && <EnterGate onEnter={handleEnter} />}
      </AnimatePresence>

      {entered && (
        <>
          <GalleryScene
            onInteract={() => interactRef.current()}
            onSelectProject={(p) => setSelected(p)}
          />
          <GalleryHUD
            withMusic={withMusic}
            onInteractRef={interactRef}
            selected={selected}
            onCloseSelected={() => setSelected(null)}
          />

          <button
            onClick={onExplored}
            data-cursor-hover
            className="absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-full border border-line bg-void/60 px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-dim backdrop-blur-sm transition-colors hover:border-cyan hover:text-cyan"
          >
            Scroll to full profile ↓
          </button>
        </>
      )}
    </section>
  );
}
