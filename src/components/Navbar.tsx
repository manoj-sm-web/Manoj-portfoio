import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

const navLinks = [
  { id: 'spotlight', label: 'Spotlight', href: '#spotlight' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'philosophy', label: 'Philosophy', href: '#philosophy' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'lab', label: 'Lab', href: '#lab' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      const offsets = navLinks.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      const closest = offsets.reduce((a, b) => (a.top < b.top ? a : b));
      if (window.scrollY < 260) {
        setActiveId('top');
      } else if (closest) {
        setActiveId(closest.id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'border-black/[0.1] bg-white/90 shadow-[0_12px_36px_-14px_rgba(18,18,17,0.14)] backdrop-blur-xl'
              : 'border-black/[0.07] bg-white/75 backdrop-blur-md'
          }`}
        >
          {/* Left: Monogram + Live Availability */}
          <div className="flex items-center gap-3.5">
            <a
              href="#top"
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.12] bg-[#F3EFE6] font-serif text-xs font-semibold tracking-wider text-[#121211] transition-colors group-hover:border-[#8C6D46] group-hover:bg-[#EAE3D5]">
                MSM
              </span>
              <span className="hidden sm:inline text-sm font-semibold tracking-tight text-[#121211]">
                Manoj S M
              </span>
            </a>

            <div className="hidden xl:flex items-center gap-2 rounded-full border border-[#1E5E44]/20 bg-[#1E5E44]/[0.06] px-3 py-1">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1E5E44] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1E5E44]" />
              </span>
              <span className="font-mono text-[11px] font-medium text-[#1E5E44]">
                Available for 7-Day Builds
              </span>
            </div>
          </div>

          {/* Center/Right: Links + Contact CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-5">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative py-1 text-xs font-medium tracking-wide transition-colors ${
                      isActive ? 'text-[#121211]' : 'text-[#6E6B64] hover:text-[#121211]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#8C6D46]"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            <a
              href="#contact"
              className="text-xs font-medium text-[#6E6B64] transition-colors hover:text-[#121211]"
            >
              Contact
            </a>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#121211] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#2A2927] active:scale-[0.98]"
            >
              <span>Book a 7-Day Build</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full border border-[#1E5E44]/20 bg-[#1E5E44]/[0.06] px-2.5 py-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1E5E44] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#1E5E44]" />
              </span>
              <span className="font-mono text-[10px] font-medium text-[#1E5E44]">
                7-Day Open
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-[#FBF9F5] text-[#121211] transition-colors hover:bg-[#F3EFE6]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-2xl border border-black/[0.08] bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {[...navLinks, { id: 'contact', label: 'Contact', href: '#contact' }].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#3A3936] transition-colors hover:bg-[#F3EFE6] hover:text-[#121211]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#121211] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2A2927]"
                >
                  <span>Book a 7-Day Build</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
