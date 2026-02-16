"use client";

import { siteConfig } from "@/lib/siteConfig";
import { motion } from "framer-motion";

export default function StatsCards() {
    return (
        <section className="relative py-12 md:py-16 transition-colors border-b border-brand-border dark:border-brand-neon/20">
            <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                    {siteConfig.stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-2xl aspect-[4/3] transition-all hover:-translate-y-1"
                        >
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                style={{
                                    backgroundImage: `url(${stat.image})`,
                                }}
                            />

                            {/* Glassmorphism Overlay - Reduced opacity for clearer images */}
                            <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/40 dark:from-black/50 dark:via-black/40 dark:to-black/50 transition-all group-hover:from-black/30 group-hover:via-black/20 group-hover:to-black/30 dark:group-hover:from-black/40 dark:group-hover:via-black/30 dark:group-hover:to-black/40" />

                            {/* Glass Border & Inner Glow */}
                            <div className="absolute inset-0 rounded-2xl border border-white/10 dark:border-brand-neon/20 group-hover:border-white/20 dark:group-hover:border-brand-neon/40 transition-colors inner-glow dark:inner-glow-neon" />

                            {/* Content */}
                            <div className="relative h-full flex flex-col items-center justify-center p-4 text-center">
                                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white dark:text-white mb-2 group-hover:scale-110 transition-transform drop-shadow-lg">
                                    {stat.value}
                                </div>
                                <div className="text-xs md:text-sm font-medium text-gray-100 dark:text-gray-200 uppercase tracking-wide drop-shadow-md">
                                    {stat.label}
                                </div>
                            </div>

                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 dark:neon-glow rounded-2xl pointer-events-none" />

                            {/* Soft Shadow */}
                            <div className="absolute -inset-1 -z-10 rounded-2xl soft-shadow dark:shadow-brand-neon/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
