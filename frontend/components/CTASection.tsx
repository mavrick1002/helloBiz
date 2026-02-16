"use client";

import { siteConfig } from "@/lib/siteConfig";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-20 transition-colors">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 h-64 w-64 md:h-96 md:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primaryLight/20 dark:bg-brand-neon/20 blur-3xl" />
      </div>

      <motion.div
        className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative rounded-2xl border border-brand-primary/30 dark:border-brand-neon/40 bg-gradient-to-br from-white to-brand-surfaceAlt dark:from-zinc-900 dark:to-black dark:dark-glass p-8 sm:p-12 md:p-16 shadow-2xl soft-shadow backdrop-blur-sm transition-colors dark:neon-glow highlight-glow inner-glow">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-primaryLight/30 via-brand-accentSoft/30 to-brand-primaryLight/30 dark:from-brand-neon/30 dark:via-brand-neon/20 dark:to-brand-neon/30 opacity-75 blur" />

          <div className="relative">
            <h2 className="mb-4 text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white md:text-4xl transition-colors">
              {siteConfig.cta.title}
            </h2>
            <p className="mb-8 text-base sm:text-lg text-slate-600 dark:text-gray-300 transition-colors">
              {siteConfig.cta.description}
            </p>
            <a
              href={siteConfig.cta.ctaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-primary dark:bg-gradient-neon px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white dark:text-black transition-all hover:scale-105 hover:shadow-2xl hover:shadow-brand-primary/50 dark:hover:shadow-brand-neon/70 dark:neon-glow focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black glossy inner-glow"
            >
              {siteConfig.cta.ctaLabel}
              <svg
                className="h-5 w-5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
