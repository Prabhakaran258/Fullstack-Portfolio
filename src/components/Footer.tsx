import { Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#08090C] py-12">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            {PROFILE.titleLine}
          </p>
          <p className="mt-1.5 text-xs text-[#6E7585] tabular-nums">
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-[#D1D5DB] transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        >
          <Linkedin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
      </div>
    </footer>
  );
}
