"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Timezone", value: profile.timezone },
  { label: "Speaks", value: profile.languages.join(", ") },
  { label: "Working as", value: profile.role },
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="00 / About" title="Who I am" />

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-5">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 text-xl leading-relaxed text-ink-dim"
          >
            {profile.longBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-2 flex flex-col gap-4 border-l border-line pl-6"
          >
            {facts.map((f) => (
              <div key={f.label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">
                  {f.label}
                </p>
                <p className="mt-1 text-ink">{f.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
