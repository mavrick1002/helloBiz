"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface RotatingTextProps {
    texts: readonly string[];
    interval?: number;
    className?: string;
}

export default function RotatingText({
    texts,
    interval = 3000,
    className = "",
}: RotatingTextProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (texts.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % texts.length);
        }, interval);

        return () => clearInterval(timer);
    }, [texts.length, interval]);

    // Get the longest text to reserve space and prevent layout shift
    const longestText = texts.reduce((a, b) => (a.length > b.length ? a : b), "");

    return (
        <span className={`inline-block relative align-baseline ${className}`} style={{ minHeight: '1.2em' }}>
            {/* Invisible text to reserve space - prevent wrapping */}
            <span className="invisible whitespace-nowrap" aria-hidden="true">
                {longestText}
            </span>

            {/* Animated rotating text */}
            <span className="absolute inset-0 flex items-baseline">
                <AnimatePresence mode="wait">
                    <motion.span
                        key={currentIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{
                            duration: 0.5,
                            ease: "easeInOut",
                        }}
                        className="whitespace-nowrap"
                        aria-live="polite"
                        aria-atomic="true"
                    >
                        {texts[currentIndex]}
                    </motion.span>
                </AnimatePresence>
            </span>
        </span>
    );
}