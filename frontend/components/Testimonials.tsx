"use client";

import { siteConfig } from "@/lib/siteConfig";
import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="bg-brand-surfaceAlt dark:bg-black py-16 md:py-20 transition-colors">
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        {/* Header */}
        <h2 className="mb-10 md:mb-12 text-center text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white md:text-4xl transition-colors">
          {siteConfig.testimonials.title}
        </h2>

        {/* Testimonial Grid */}
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {siteConfig.testimonials.items.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative rounded-xl border border-brand-border dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:glass-card p-6 sm:p-8 transition-all hover:border-brand-accent/30 dark:hover:border-brand-neon/40 hover:shadow-xl hover:shadow-brand-accent/5 dark:hover:shadow-brand-neon/10 soft-shadow-light dark:soft-shadow inner-glow"
            >
              {/* Quote Mark */}
              <div className="mb-4 text-brand-accent dark:text-brand-neon opacity-50">
                <svg
                  className="h-8 w-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote */}
              <p className="mb-6 text-base sm:text-lg text-slate-700 dark:text-gray-200 transition-colors">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-primaryLight/30 to-brand-accentSoft/30 dark:from-brand-neon/30 dark:to-brand-neonDark/30 dark:frosted text-brand-accent dark:text-brand-neon font-semibold transition-colors glossy inner-glow">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-semibold text-brand-dark dark:text-white transition-colors">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-gray-400 transition-colors">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
