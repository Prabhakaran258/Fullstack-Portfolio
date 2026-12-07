import { Blocks, Cloud, Code2, Database, Server, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

function CategoryIcon({ iconKey }: { iconKey: SkillCategory['iconKey'] }) {
  const className = 'h-5 w-5 text-[#60A5FA]';
  switch (iconKey) {
    case 'frontend':
      return <Code2 className={className} aria-hidden="true" />;
    case 'backend':
      return <Server className={className} aria-hidden="true" />;
    case 'blockchain':
      return <Blocks className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} aria-hidden="true" />;
    case 'tools':
      return <Wrench className={className} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-white/[0.07] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono text-[#60A5FA]">Engineering Stack</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#9CA3AF]">
            Practical experience spanning React and Next.js frontend engineering, Node.js, NestJS, and Express.js backend systems, relational and document databases, cloud observability, and multi-chain Web3 protocols.
          </p>
        </motion.div>

        {/* Categorized Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                delay: (idx % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                category.id === 'blockchain' ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8B93A5]">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                    <CategoryIcon iconKey={category.iconKey} />
                  </div>
                </div>

                {/* Clean Unboxed Technical Grid (Zero Pills, Zero Fake Percentages) */}
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-sm text-[#D1D5DB]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]/80"
                      />
                      <span className="leading-snug">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-3.5 font-mono text-[11px] text-[#6E7585] tabular-nums">
                {category.skills.length} Technologies &amp; Capabilities
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
