import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { FIVERR_URL } from '../data/portfolioData';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-full border border-black/[0.08] bg-white/85 px-4 py-2.5 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(17,17,19,0.12)]"
        >
          {/* Left: Monogram + Live Availability Badge */}
          <div className="flex items-center gap-3.5">
            <a
              href="#top"
              className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#111113] focus:outline-none"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.1] bg-[#FAF9F6] font-mono text-[11px] font-semibold tracking-wider text-[#111113] transition-colors group-hover:border-indigo-500/40 group-hover:bg-indigo-50">
                MSM
              </span>
              <span className="hidden sm:inline font-semibold tracking-tight text-[#111113]">
                Manoj S M
              </span>
            </a>

            <div className="hidden md:flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-emerald-800">
                Available for 7-Day Builds
              </span>
            </div>
          </div>

          {/* Right: Links + Primary Pill CTA */}
          <div className="hidden md:flex items-center gap-7">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-zinc-600 transition-colors hover:text-[#111113]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111113] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-zinc-800 active:scale-[0.98]"
            >
              <span>Book a 7-Day Build</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-2.5 py-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600" />
              </span>
              <span className="font-mono text-[10px] font-medium text-emerald-800">
                7-Day Open
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-[#FAF9F6] text-[#111113] transition-colors hover:bg-zinc-100"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-black/[0.08] bg-white/95 p-4 backdrop-blur-xl shadow-lg md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-[#FAF9F6] hover:text-[#111113]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111113] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                <span>Book a 7-Day Build</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
