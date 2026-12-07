import { motion } from 'motion/react';
import { LEADERSHIP_PILLARS } from '../data/portfolioData';

export function LeadershipSection() {
  return (
    <section className="border-b border-white/[0.07] bg-[#0A0C11] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Lead */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-mono text-[#60A5FA]">Engineering Ownership</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Technical Leadership
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#9CA3AF]">
              Beyond individual implementation, my career includes leading multi-engineer projects, authoring architectural proposals, reviewing smart contracts and backend codebases, and mentoring developers.
            </p>
          </motion.div>

          {/* 9 Leadership Pillars Grid */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {LEADERSHIP_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-white/[0.1] pt-5"
              >
                <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold leading-snug text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
