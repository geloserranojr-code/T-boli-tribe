import { useEffect, useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';

interface TopBarProps {
  onOpenGlossary: () => void;
}

const NAV_LINKS = [
  { href: '#history', label: 'History' },
  { href: '#society', label: 'Society' },
  { href: '#economy', label: 'Economy' },
  { href: '#culture', label: 'Culture & Faith' },
  { href: '#issues', label: 'Current Issues' },
];

export function TopBar({ onOpenGlossary }: TopBarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(next);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF7]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D]"
        >
          T’boli Monograph
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary sections" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-stone-600 hover:text-stone-950 hover:underline underline-offset-4 decoration-stone-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenGlossary}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide bg-stone-900 text-stone-50 hover:bg-[#7F1D1D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D] focus-visible:ring-offset-2"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Field Glossary</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close section navigation' : 'Open section navigation'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-stone-700 hover:text-stone-950 border border-stone-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile sections"
          className="md:hidden border-t border-stone-200 bg-[#FAFAF7] px-4 py-4 flex flex-col gap-3"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-sm font-medium text-stone-700 hover:text-stone-950 border-b border-stone-100 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* Subtle reading progress hairline */}
      <div className="h-[2px] w-full bg-stone-200/70" aria-hidden="true">
        <div
          className="h-full bg-[#7F1D1D] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
    </header>
  );
}
