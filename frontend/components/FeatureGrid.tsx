"use client";

import { siteConfig } from "@/lib/siteConfig";
import { motion } from "framer-motion";

export default function PricingSection() {
  return (
    <section id="pricing" className="py-16 md:py-20 transition-colors">
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        {/* Header */}
        <div className="mb-10 md:mb-12 text-center">
          <h2 className="mb-4 text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white md:text-4xl transition-colors">
            {siteConfig.pricing.title}
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-600 dark:text-gray-300 transition-colors">
            {siteConfig.pricing.description}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {siteConfig.pricing.plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`group relative rounded-2xl border p-6 sm:p-8 transition-all ${plan.highlighted
                ? "scale-100 lg:scale-105 border-brand-primary/50 dark:border-brand-neon/60 bg-gradient-to-b from-brand-primaryLight/10 to-white dark:from-brand-neon/10 dark:to-zinc-900 shadow-2xl shadow-brand-primary/20 dark:shadow-brand-neon/30 dark:dark-glass dark:inner-glow-neon highlight-glow"
                : "border-brand-border dark:border-zinc-700 bg-white dark:bg-zinc-900 dark:glass-card hover:border-brand-accent/30 dark:hover:border-brand-neon/40 hover:shadow-xl hover:shadow-brand-accent/10 dark:hover:shadow-brand-neon/20 soft-shadow-light dark:soft-shadow inner-glow"
                }`}
            >
              {/* Glow Effect for Highlighted */}
              {plan.highlighted && (
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-primaryLight/30 via-brand-primary/30 to-brand-secondaryLight/30 dark:from-brand-neon/30 dark:via-brand-neon/20 dark:to-brand-neonDark/30 opacity-75 blur" />
              )}

              <div className="relative">
                {/* Badge */}
                <div
                  className={`mb-4 inline-block rounded-full px-3 py-1 text-xs font-semibold ${plan.highlighted
                    ? "bg-gradient-primary dark:bg-gradient-neon text-white dark:text-black glossy inner-glow"
                    : "bg-brand-accentLight/20 dark:bg-brand-neon/20 dark:frosted text-brand-accent dark:text-brand-neon"
                    }`}
                >
                  {plan.badge}
                </div>

                {/* Plan Name */}
                <h3 className="mb-2 text-xl sm:text-2xl font-bold text-brand-dark dark:text-white transition-colors">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-bold text-brand-dark dark:text-white transition-colors">
                    {plan.price}
                  </span>
                  {plan.cadence && (
                    <span className="text-slate-500 dark:text-gray-400">/{plan.cadence}</span>
                  )}
                </div>

                {/* Features */}
                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg
                        className={`mt-0.5 h-5 w-5 flex-shrink-0 ${plan.highlighted ? "text-brand-accent dark:text-brand-neon" : "text-slate-400 dark:text-gray-500"
                          }`}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm sm:text-base text-slate-600 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="/signup"
                  className={`block w-full rounded-lg py-3 text-center font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black ${plan.highlighted
                    ? "bg-gradient-primary dark:bg-gradient-neon text-white dark:text-black hover:scale-105 hover:shadow-lg hover:shadow-brand-primary/50 dark:hover:shadow-brand-neon/60 dark:neon-glow glossy inner-glow"
                    : "border-2 border-brand-accent dark:border-brand-neon text-brand-accent dark:text-brand-neon hover:bg-brand-accent dark:hover:bg-brand-neon hover:text-white dark:hover:text-black dark:glass-button"
                    }`}
                >
                  {plan.price === "Talk to us" ? "Contact sales" : "Get started"}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
