import { siteConfig } from "@/lib/siteConfig";

export default function LogoStrip() {
  return (
    <section className="border-y border-brand-border dark:border-brand-neon/30 py-8 md:py-12 transition-colors">
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        <p className="mb-6 md:mb-8 text-center text-xs sm:text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-gray-400">
          Trusted by industry leaders
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-12">
          {siteConfig.logos.map((logo) => (
            <div
              key={logo}
              className="text-xl sm:text-2xl font-bold text-slate-400 dark:text-gray-500 transition-colors hover:text-brand-accent dark:hover:text-brand-neon"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
