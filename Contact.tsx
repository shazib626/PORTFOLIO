"use client";

import { motion } from "framer-motion";
import { Github, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/content";

export default function Contact() {
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    "Hi Shazib! I found your portfolio and I'd like to talk about a project."
  )}`;

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-line bg-surface px-8 py-16 text-center sm:px-16"
        >
          <div className="bg-grid-glow absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">06 / Contact</p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s build something
              <br />
              <span className="text-gradient">worth shipping.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-ink-dim">
              Open to freelance projects and full-stack collaborations. Reach out and let&apos;s talk.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-mono text-xs uppercase tracking-widest text-void transition-transform hover:scale-105"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${profile.email}`}
                data-cursor-hover
                className="flex items-center gap-2 rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-cyan hover:text-cyan"
              >
                <Mail size={16} />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="flex items-center gap-2 rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-violet hover:text-violet"
              >
                <Github size={16} />
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
