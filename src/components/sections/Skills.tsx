"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="01 / Skills" title="What I work with" />

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(([category, list], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-surface p-6"
            >
              <h3 className="font-display text-sm font-bold text-violet">{category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {list.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-line bg-surface-raised px-2.5 py-1 font-mono text-[11px] text-ink-dim"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
