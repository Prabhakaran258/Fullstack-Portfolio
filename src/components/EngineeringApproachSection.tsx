import { motion } from 'motion/react';
import { ENGINEERING_APPROACH } from '../data/portfolioData';

export function EngineeringApproachSection() {
  return (
    <section className="border-b border-white/[0.07] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono text-[#60A5FA]">Delivery Lifecycle</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Engineering Approach
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#9CA3AF]">
            A structured six-stage development workflow focused on clear requirements, sound architecture, clean integration, and reliable production delivery.
          </p>
        </motion.div>

        {/* Visual 6-Stage Workflow Grid */}
        <div className="relative mt-14">
          {/* Desktop Horizontal Connecting Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[26px] right-10 left-10 hidden h-px bg-gradient-to-r from-[#3B82F6]/40 via-white/15 to-[#3B82F6]/40 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {ENGINEERING_APPROACH.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col"
              >
                {/* Step Number Marker */}
                <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-xl border border-white/15 bg-[#0F1117] font-mono text-sm font-medium text-[#60A5FA] tabular-nums">
                  {step.number}
                </div>

                {/* Step Content */}
                <div className="mt-5 flex-1">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#D1D5DB]">
                    {step.summary}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#8B93A5]">
                    {step.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
