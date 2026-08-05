"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import * as THREE from "three";
import EnterGate from "@/components/EnterGate";
import KeyboardHUD from "@/components/KeyboardHUD";
import type { SectionId } from "@/data/keyboard";

const KeyboardScene = dynamic(() => import("@/components/3d/KeyboardScene"), {
  ssr: false,
});

export default function KeyboardExperience({ onExplored }: { onExplored: () => void }) {
  const [entered, setEntered] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [focusPos, setFocusPos] = useState<THREE.Vector3 | null>(null);

  const handleActivate = (section: SectionId, worldPos: THREE.Vector3) => {
    setActiveSection(section);
    setFocusPos(worldPos);
  };

  const handleClose = () => {
    setActiveSection(null);
    setFocusPos(null);
  };

  return (
    <section id="top" className="relative h-screen w-full overflow-hidden bg-void">
      <AnimatePresence>{!entered && <EnterGate onEnter={() => setEntered(true)} />}</AnimatePresence>

      {entered && (
        <>
          <KeyboardScene focusPos={focusPos} onActivate={handleActivate} />
          <KeyboardHUD activeSection={activeSection} onClose={handleClose} />

          {!activeSection && (
            <button
              onClick={onExplored}
              data-cursor-hover
              className="absolute bottom-6 right-6 z-20 rounded-full border border-line bg-void/60 px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-dim backdrop-blur-sm transition-colors hover:border-cyan hover:text-cyan"
            >
              Scroll to full profile ↓
            </button>
          )}
        </>
      )}
    </section>
  );
}
