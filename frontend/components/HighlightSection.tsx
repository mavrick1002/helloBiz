"use client";

import { siteConfig } from "@/lib/siteConfig";
import { motion } from "framer-motion";

export default function HighlightSection() {
  return (
    <section
      id={siteConfig.highlightSection.id}
      className="relative overflow-hidden bg-gradient-to-br from-brand-surfaceAlt to-white dark:from-black dark:to-black py-16 md:py-20 transition-colors">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 h-64 w-64 md:h-96 md:w-96 -translate-y-1/2 rounded-full bg-brand-accentSoft/20 dark:bg-brand-neon/15 blur-3xl" />
      </div>

      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Visual */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              {/* 3D Card Illustration */}
              <div className="relative rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white dark:bg-zinc-900 dark:dark-glass p-6 md:p-8 shadow-2xl soft-shadow transition-colors inner-glow highlight-glow">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-primaryLight/20 via-brand-accentSoft/20 to-brand-primaryLight/20 dark:from-brand-neon/20 dark:via-brand-neon/10 dark:to-brand-neon/20 opacity-75 blur" />
                <div className="relative">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accentLight/30 dark:bg-brand-neon/20 dark:frosted glossy inner-glow">
                      <svg
                        className="h-6 w-6 text-brand-accent dark:text-brand-neon"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div className="h-3 w-32 rounded bg-slate-200 dark:bg-zinc-700" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full rounded bg-slate-100 dark:bg-zinc-800" />
                    <div className="h-2 w-5/6 rounded bg-slate-100 dark:bg-zinc-800" />
                    <div className="h-2 w-4/6 rounded bg-slate-100 dark:bg-zinc-800" />
                  </div>
                  <div className="mt-6 flex gap-2">
                    <div className="h-8 flex-1 rounded bg-gradient-primary dark:bg-gradient-neon glossy inner-glow" />
                    <div className="h-8 flex-1 rounded bg-slate-100 dark:bg-zinc-800 dark:glass-card" />
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-brand-primaryLight/20 dark:bg-brand-neon/20 blur-2xl" />
              <div className="absolute -bottom-6 -left-6 h-40 w-40 rounded-full bg-brand-accentSoft/20 dark:bg-brand-neon/15 blur-2xl" />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 inline-block rounded-full bg-brand-accentLight/20 dark:bg-brand-neon/20 dark:frosted px-4 py-1 text-sm font-semibold text-brand-accent dark:text-brand-neon transition-colors inner-glow">
              {siteConfig.highlightSection.eyebrow}
            </div>
            <h2 className="mb-4 text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white md:text-4xl transition-colors">
              {siteConfig.highlightSection.title}
            </h2>
            <p className="mb-6 text-base sm:text-lg text-slate-600 dark:text-gray-300 transition-colors">
              {siteConfig.highlightSection.description}
            </p>
            <a
              href={siteConfig.highlightSection.ctaHref}
              className="inline-flex items-center gap-2 text-brand-accent dark:text-brand-neon transition-colors hover:text-brand-primary dark:hover:text-brand-neonDark focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black font-semibold"
            >
              <span className="font-semibold">
                {siteConfig.highlightSection.ctaLabel}
              </span>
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
