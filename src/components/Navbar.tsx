import { useEffect, useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import siteData from '../data/site.json';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Reels & Ads', href: '#reels-ads' },
  { label: 'AI Video', href: '#ai-video-animation' },
  { label: 'Automation', href: '#automated-video' },
  { label: 'Design', href: '#graphic-design' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#080D1A]/85 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#080D1A]/90 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-[#F8FAFC] sm:text-lg"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#00D4FF] shadow-[0_0_12px_#00D4FF] transition-transform duration-300 group-hover:scale-125" />
          <span>{siteData.person.name.toUpperCase()}</span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={siteData.resumeUrl}
            download="Praveen_Joel_P_Video_Editor_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/50 bg-[#00D4FF]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#00D4FF] transition-all hover:bg-[#00D4FF] hover:text-[#04101E]"
          >
            <FileDown className="h-3.5 w-3.5" />
            Resume
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F8FAFC] lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-b border-white/10 bg-[#080D1A]/95 px-4 pb-6 pt-2 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#F8FAFC] hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteData.resumeUrl}
              download="Praveen_Joel_P_Video_Editor_Resume.pdf"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#04101E]"
            >
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
