"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

// EDIT ME: add real posts here as you write them.
// Each post can later link to /blog/[slug] once you add
// markdown files under src/content/blog/.
const posts = [
  {
    title: "Building Z21 Store: lessons from a solo e-commerce build",
    excerpt: "What I learned shipping a full e-commerce platform end-to-end on Firebase.",
    date: "Coming soon",
  },
  {
    title: "Why I moved to Next.js + TypeScript for client work",
    excerpt: "The practical reasons this stack now backs every project I ship.",
    date: "Coming soon",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="05 / Blog" title="Notes & writing" />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer rounded-2xl border border-line bg-surface p-8 transition-colors hover:border-cyan/40"
              data-cursor-hover
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                {post.date}
              </p>
              <h3 className="mt-3 font-display text-xl font-bold leading-snug transition-colors group-hover:text-cyan">
                {post.title}
              </h3>
              <p className="mt-3 text-ink-dim">{post.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-violet">
                Read <ArrowRight size={14} />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
