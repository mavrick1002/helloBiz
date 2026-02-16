"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FeatureAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="product" className="py-16 md:py-20 transition-colors">
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* Left Side */}
          <div>
            <h2 className="mb-4 text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white md:text-4xl transition-colors">
              {siteConfig.featureAccordion.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 transition-colors">
              {siteConfig.featureAccordion.description}
            </p>
          </div>

          {/* Right Side - Accordion */}
          <div className="space-y-4">
            {siteConfig.featureAccordion.items.map((item, index) => (
              <div
                key={item.label}
                className={`group rounded-lg border transition-all ${activeIndex === index
                  ? "border-brand-accent/50 dark:border-brand-neon/60 bg-brand-accentLight/10 dark:bg-brand-neon/10 dark:dark-glass shadow-lg shadow-brand-accent/10 dark:shadow-brand-neon/20 inner-glow-neon highlight-glow"
                  : "border-brand-border dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:glass-card hover:border-brand-accent/30 dark:hover:border-brand-neon/40 inner-glow"
                  }`}
              >
                <button
                  className="flex w-full items-center justify-between p-4 sm:p-6 text-left focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-surfaceAlt dark:focus:ring-offset-black"
                  onClick={() => setActiveIndex(index)}
                  aria-expanded={activeIndex === index}
                  aria-controls={`accordion-content-${index}`}
                >
                  <span
                    className={`text-base sm:text-lg font-semibold transition-colors ${activeIndex === index ? "text-brand-accent dark:text-brand-neon" : "text-brand-dark dark:text-white"
                      }`}
                  >
                    {item.label}
                  </span>
                  <svg
                    className={`h-5 w-5 transition-transform ${activeIndex === index
                      ? "rotate-180 text-brand-accent dark:text-brand-neon"
                      : "text-slate-400 dark:text-gray-500"
                      }`}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      id={`accordion-content-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-slate-600 dark:text-gray-300">
                        {item.description}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
