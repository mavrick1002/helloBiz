import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-brand-border dark:border-brand-neon/30 bg-white dark:bg-black py-10 md:py-12 transition-colors">
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo/Brand */}
          <div className="text-center md:text-left">
            <div className="mb-2 text-lg sm:text-xl font-bold text-brand-dark dark:text-white transition-colors">
              {siteConfig.productName}
            </div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 transition-colors">
              © {new Date().getFullYear()} {siteConfig.footer.copyrightName}. All
              rights reserved.
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {siteConfig.footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-slate-600 dark:text-gray-400 transition-colors hover:text-brand-accent dark:hover:text-brand-neon focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
