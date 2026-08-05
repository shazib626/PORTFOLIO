"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, Mail, Github, MessageCircle } from "lucide-react";
import type { SectionId } from "@/data/keyboard";
import { profile, skills, projects, services } from "@/data/content";

const MAX_INTERACTIONS = 12;

function SectionPanel({
  section,
  onClose,
}: {
  section: SectionId;
  onClose: () => void;
}) {
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    "Hi Shazib! I found your portfolio and I'd like to talk about a project."
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-30 flex items-center justify-center bg-void/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glow-border relative max-h-[80vh] w-[92%] max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          data-cursor-hover
          className="absolute right-4 top-4 text-ink-faint transition-colors hover:text-cyan"
        >
          <X size={18} />
        </button>

        {section === "about" && (
          <>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">About Me</p>
            <h3 className="mt-2 font-display text-2xl font-bold">{profile.displayName}</h3>
            <p className="mt-1 font-mono text-xs text-ink-faint">
              {profile.role} · {profile.location}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim">{profile.longBio}</p>
          </>
        )}

        {section === "projects" && (
          <>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">Projects</p>
            <h3 className="mt-2 font-display text-2xl font-bold">Things I&apos;ve built</h3>
            <div className="mt-5 flex flex-col gap-4">
              {projects.map((p) => (
                <div key={p.slug} className="rounded-xl border border-line p-4">
                  <div className="flex items-start justify-between">
                    <h4 className="font-display text-lg font-bold">{p.name}</h4>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-hover
                      className="text-cyan"
                      aria-label={`Visit ${p.name}`}
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <p className="mt-1 text-sm text-ink-dim">{p.longDescription}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-line px-2 py-0.5 font-mono text-[10px] text-ink-faint"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {section === "skills" && (
          <>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">Skills</p>
            <h3 className="mt-2 font-display text-2xl font-bold">What I work with</h3>
            <div className="mt-5 flex flex-col gap-4">
              {Object.entries(skills).map(([category, list]) => (
                <div key={category}>
                  <p className="font-mono text-xs font-bold text-violet">{category}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {list.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-line px-2 py-0.5 font-mono text-[10px] text-ink-faint"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {section === "contact" && (
          <>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">Contact</p>
            <h3 className="mt-2 font-display text-2xl font-bold">Let&apos;s build something</h3>
            <p className="mt-2 text-sm text-ink-dim">
              Open to freelance projects and full-stack collaborations.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-void"
              >
                <MessageCircle size={15} /> Chat on WhatsApp
              </a>
              <a
                href={`mailto:${profile.email}`}
                data-cursor-hover
                className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-ink"
              >
                <Mail size={15} /> {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-ink"
              >
                <Github size={15} /> GitHub
              </a>
            </div>
          </>
        )}

        {section === "tagline" && (
          <>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">Services</p>
            <h3 className="mt-2 font-display text-2xl font-bold">How I can help</h3>
            <div className="mt-5 flex flex-col gap-3">
              {services.map((s) => (
                <div key={s.title}>
                  <p className="font-display text-sm font-bold">{s.title}</p>
                  <p className="text-xs text-ink-dim">{s.description}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function KeyboardHUD({
  activeSection,
  onClose,
}: {
  activeSection: SectionId | null;
  onClose: () => void;
}) {
  const [interactions, setInteractions] = useState(0);

  useEffect(() => {
    const handler = () => setInteractions((n) => Math.min(MAX_INTERACTIONS, n + 1));
    window.addEventListener("pointerdown", handler);
    window.addEventListener("wheel", handler);
    return () => {
      window.removeEventListener("pointerdown", handler);
      window.removeEventListener("wheel", handler);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            Interactions
          </p>
          <p className="font-mono text-lg text-ink">
            {interactions}/{MAX_INTERACTIONS}
          </p>
        </div>
      </div>

      {!activeSection && (
        <div className="pointer-events-none absolute bottom-6 left-6 z-20 hidden flex-col gap-1 sm:flex">
          <p className="mb-1 font-mono text-xs font-bold uppercase tracking-widest text-ink">
            Navigation
          </p>
          {[
            ["Left drag", "Rotate"],
            ["Right drag", "N/A"],
            ["Scroll", "Zoom"],
            ["Click a key", "Open section"],
          ].map(([k, v]) => (
            <p key={k} className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
              {k} <span className="ml-2 text-ink-dim">{v}</span>
            </p>
          ))}
        </div>
      )}

      {activeSection && (
        <button
          onClick={onClose}
          data-cursor-hover
          className="pointer-events-auto absolute right-6 top-20 z-20 rounded-full border border-line bg-void/60 px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-dim backdrop-blur-sm hover:border-cyan hover:text-cyan"
        >
          ESC to close
        </button>
      )}

      <AnimatePresence>
        {activeSection && <SectionPanel section={activeSection} onClose={onClose} />}
      </AnimatePresence>
    </>
  );
}
