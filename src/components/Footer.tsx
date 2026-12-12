import { ArrowUpRight } from 'lucide-react';
import siteData from '../data/site.json';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080D1A] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]">
            {siteData.person.name}
          </div>
          <p className="mt-1 text-xs text-[#64748B]">
            {siteData.person.title} · {siteData.person.location} · © {year}
          </p>
        </div>

        <a
          href={siteData.driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00D4FF] hover:underline"
        >
          Full Portfolio on Google Drive
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
