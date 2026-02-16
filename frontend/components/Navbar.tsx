"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useState } from "react";
import { useTheme } from "@/app/ThemeProvider";
import ThemeSwitch from "./ThemeSwitch";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      className="sticky top-0 z-50 border-b border-brand-border dark:border-brand-neon/30 bg-white/95 dark:bg-black/95 dark:glass-navbar backdrop-blur-lg shadow-sm dark:shadow-brand-neon/10 transition-colors inner-glow"
      aria-label="Main navigation"
    >
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <a
              href="/"
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <img
                src="/logo.png"
                alt={siteConfig.productName}
                className="h-8 w-auto sm:h-10"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-4 md:flex lg:gap-8">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors hover:text-brand-accent dark:hover:text-brand-neon focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black"
              >
                {link.label}
              </a>
            ))}

            {/* Theme Toggle Button */}
            <ThemeSwitch
              checked={theme === "dark"}
              onChange={toggleTheme}
            />

            <a
              href="/login"
              className="text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:text-brand-accent dark:hover:text-brand-neon focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black"
            >
              Login
            </a>

            <a
              href="/register"
              className="rounded-lg bg-gradient-primary dark:bg-gradient-neon px-4 py-2 text-sm font-semibold text-white dark:text-black transition-all hover:scale-105 hover:shadow-lg hover:shadow-brand-primary/30 dark:hover:shadow-brand-neon/50 dark:neon-glow focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black whitespace-nowrap glossy inner-glow"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg
              className="h-6 w-6 text-slate-700 dark:text-slate-300"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-brand-border dark:border-brand-neon/30 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors hover:text-brand-accent dark:hover:text-brand-neon px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}

              {/* Mobile Theme Toggle */}
              <div className="px-2 py-1">
                <ThemeSwitch
                  checked={theme === "dark"}
                  onChange={toggleTheme}
                />
              </div>

              <a
                href={siteConfig.primaryCTA.href}
                className="mt-2 rounded-lg bg-gradient-primary dark:bg-gradient-neon px-4 py-2 text-center text-sm font-semibold text-white dark:text-black transition-all hover:shadow-lg dark:neon-glow"
              >
                {siteConfig.primaryCTA.label}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
