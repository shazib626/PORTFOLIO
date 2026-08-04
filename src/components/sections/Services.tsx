"use client";

import { motion } from "framer-motion";
import { services } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="03 / Services" title="How I can help" />

        <div className="mt-12 divide-y divide-line border-t border-line">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:gap-8"
              data-cursor-hover
            >
              <span className="font-mono text-sm text-ink-faint sm:w-12">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-xl font-bold sm:w-72 transition-colors group-hover:text-cyan">
                {service.title}
              </h3>
              <p className="text-ink-dim">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
