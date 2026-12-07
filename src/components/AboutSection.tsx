import { motion } from 'motion/react';
import { ABOUT_CONTENT } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.07] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading & Engineering Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-mono text-[#60A5FA]">Background &amp; Focus</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-7 max-w-[65ch] space-y-4 text-[15px] leading-[1.75] text-[#B0B7C6] sm:text-base">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'text-[#E5E7EB] font-medium' : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Core Competencies List */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-4">
                <h3 className="font-display text-lg font-semibold text-white">
                  Core Engineering Focus
                </h3>
                <span className="font-mono text-xs text-[#8B93A5] tabular-nums">
                  08 Disciplines
                </span>
              </div>

              <ul className="mt-2 divide-y divide-white/[0.06]">
                {ABOUT_CONTENT.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-4 py-3.5 text-sm text-[#D1D5DB]"
                  >
                    <span className="font-medium text-[#F4F5F7]">{item}</span>
                    <span className="font-mono text-xs text-[#6E7585] tabular-nums">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
