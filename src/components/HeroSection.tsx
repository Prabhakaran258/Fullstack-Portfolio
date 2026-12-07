import { ArrowDownRight, ArrowRight, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.07] subtle-grid-bg"
    >
      {/* Subtle ambient depth gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[620px] rounded-full bg-[#2563EB]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-6 pt-16 pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        {/* Split-Screen Hero Row */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Positioning & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Quiet unboxed name and positioning line */}
              <p className="font-display text-base font-semibold tracking-tight text-white">
                {PROFILE.fullName}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#9CA3AF]">
                <span className="font-medium text-[#E5E7EB]">Full-Stack Software Engineer</span>
                <span aria-hidden="true" className="text-white/25">/</span>
                <span>Backend Engineer</span>
                <span aria-hidden="true" className="text-white/25">/</span>
                <span>Web3 &amp; Blockchain Specialist</span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.25rem,4.1vw,3.65rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
                {PROFILE.heroHeading}
              </h1>

              <div className="mt-6 max-w-[62ch] space-y-4 text-[15px] leading-[1.7] text-[#A8AFBE] sm:text-base">
                <p>{PROFILE.heroLeadPrimary}</p>
                <p>{PROFILE.heroLeadSecondary}</p>
              </div>
            </div>

            <div className="mt-10 pt-2">
              {/* Quiet Experience Fact Line */}
              <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#8B93A5] tabular-nums">
                <span className="text-[#E5E7EB]">{PROFILE.experienceSummary}</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>Enterprise Applications, Backend APIs, Cloud &amp; Blockchain</span>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#3B82F6] active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090C]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('experience')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#E5E7EB] transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.06] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <span>Explore Experience</span>
                  <ArrowDownRight className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                </button>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit LinkedIn Profile"
                  className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-lg border border-white/12 bg-white/[0.02] text-[#A8AFBE] transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.06] hover:text-white shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Professional Profile Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-card relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8">
              {/* Architectural fine corner registration guides */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(59,130,246,0.12),transparent_62%)]"
              />

              {/* Top quiet metadata bar inside portrait frame */}
              <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#8B93A5]">
                <span>Profile Portrait</span>
                <span className="tabular-nums">~6 Years</span>
              </div>

              {/* Stylized Minimalist Studio Portrait Silhouette Placeholder */}
              <div className="relative z-10 my-6 flex flex-1 items-center justify-center">
                <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/10 bg-gradient-to-b from-[#171B26] to-[#0C0E14] sm:h-64 sm:w-64">
                  <div
                    aria-hidden="true"
                    className="absolute inset-3 rounded-full border border-dashed border-white/[0.09]"
                  />
                  <svg
                    viewBox="0 0 180 180"
                    className="h-44 w-44 text-[#94A3B8]"
                    role="img"
                    aria-label="Professional profile image placeholder"
                  >
                    <defs>
                      <linearGradient id="portraitGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#64748B" stopOpacity="0.12" />
                      </linearGradient>
                    </defs>
                    {/* Subtle geometric studio backdrop arc */}
                    <circle cx="90" cy="90" r="78" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                    {/* Head silhouette */}
                    <circle cx="90" cy="68" r="24" fill="url(#portraitGrad)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
                    {/* Shoulders silhouette */}
                    <path
                      d="M42 152 C44 118, 63 104, 90 104 C117 104, 136 118, 138 152"
                      fill="url(#portraitGrad)"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Bottom caption */}
              <div className="relative z-10 border-t border-white/[0.08] pt-4">
                <p className="font-display text-base font-semibold text-white">
                  {PROFILE.fullName}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#93C5FD]">
                  Software Development Engineer II
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8B93A5]">
                  Full-Stack Engineering · Backend Systems · Web3 &amp; Enterprise Architecture
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 3-Column Expertise Strip Below the Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 divide-y divide-white/[0.08] border-t border-white/[0.08] pt-10 md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {PROFILE.expertiseAreas.map((area, idx) => (
            <div
              key={area.index}
              className={`py-6 md:py-0 ${
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
              }`}
            >
              <span className="font-mono text-xs text-[#60A5FA] tabular-nums">{area.index}</span>
              <h2 className="mt-2.5 font-display text-lg font-semibold text-white">
                {area.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                {area.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
