"use client";

import { siteConfig } from "@/lib/siteConfig";
import { motion } from "framer-motion";
import RotatingText from "./RotatingText";
import Spinner from "./Spinner";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-surfaceAlt to-brand-accentLight/10 dark:from-black dark:via-black dark:to-black pt-16 pb-12 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24 transition-colors">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 h-64 w-64 md:h-96 md:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primaryLight/20 dark:bg-brand-neon/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-48 w-48 md:h-72 md:w-72 rounded-full bg-brand-accentSoft/20 dark:bg-brand-neon/10 blur-3xl" />
      </div>

      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Pill */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-accent/30 dark:border-brand-neon/50 bg-brand-accentLight/20 dark:bg-brand-neon/10 dark:frosted px-4 py-1.5 text-sm font-medium text-brand-accent dark:text-brand-neon transition-colors inner-glow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-accent dark:bg-brand-neon opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-accent dark:bg-brand-neon" />
              </span>
              {siteConfig.heroPill}
            </div>

            {/* Title */}
            <div className="flex items-center gap-6">
              <h1 className="mb-6 text-3xl font-bold leading-tight text-brand-dark dark:text-white sm:text-4xl md:text-5xl lg:text-6xl transition-colors">
                {siteConfig.hero.staticTextBefore}{" "}
                <RotatingText
                  texts={siteConfig.hero.rotatingTexts}
                  interval={siteConfig.hero.rotatingInterval}
                  className="text-brand-accent dark:text-brand-neon"
                />
              </h1>
              <Spinner />
            </div>

            {/* Description */}
            <p className="mb-8 text-base text-slate-600 dark:text-gray-300 sm:text-lg md:text-xl transition-colors">
              {siteConfig.productSubTagline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href={siteConfig.primaryCTA.href}
                className="group inline-flex items-center justify-center rounded-lg bg-gradient-primary dark:bg-gradient-neon px-6 py-3 font-semibold text-white dark:text-black transition-all hover:scale-105 hover:shadow-xl hover:shadow-brand-primary/40 dark:hover:shadow-brand-neon/60 dark:neon-glow focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black glossy inner-glow"
              >
                {siteConfig.primaryCTA.label}
                <svg
                  className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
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
              <a
                href={siteConfig.secondaryCTA.href}
                className="inline-flex items-center justify-center rounded-lg border-2 border-brand-accent dark:border-brand-neon px-6 py-3 font-semibold text-brand-accent dark:text-brand-neon transition-all hover:bg-brand-accent dark:hover:bg-brand-neon hover:text-white dark:hover:text-black focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black dark:glass-button inner-glow"
              >
                {siteConfig.secondaryCTA.label}
              </a>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative">
              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-brand-primaryLight/30 dark:bg-brand-neon/30 blur-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-brand-accentSoft/30 dark:bg-brand-neon/20 blur-xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
