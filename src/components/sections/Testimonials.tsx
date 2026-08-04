"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

export default function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="04 / Testimonials" title="What clients say" />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-line bg-surface p-8"
            >
              <Quote className="text-violet" size={22} />
              <p className="mt-4 text-lg leading-relaxed text-ink-dim">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6">
                <p className="font-display text-sm font-bold">{t.name}</p>
                <p className="font-mono text-xs text-ink-faint">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
