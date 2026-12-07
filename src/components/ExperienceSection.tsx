import { motion } from 'motion/react';
import { EXPERIENCE_COMPANIES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-white/[0.07] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono text-[#60A5FA]">Career Progression</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Professional Experience
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#9CA3AF]">
            Approximately 6 years progressing from smart contract implementation to technical leadership, React, Node.js, NestJS &amp; AWS backend services, and full-stack enterprise platform engineering.
          </p>
        </motion.div>

        {/* LinkedIn-Inspired Company Timeline Cards */}
        <div className="mt-14 space-y-8">
          {EXPERIENCE_COMPANIES.map((company, companyIdx) => {
            const hasMultipleRoles = company.roles.length > 1;

            return (
              <motion.article
                key={company.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: companyIdx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10"
              >
                {/* Company Header Row */}
                <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    {/* Geometric Company Monogram */}
                    <div
                      aria-hidden="true"
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-display text-sm font-semibold tracking-wider ${
                        company.isCurrent
                          ? 'border-[#3B82F6]/40 bg-[#2563EB]/15 text-[#93C5FD]'
                          : 'border-white/12 bg-white/[0.04] text-[#D1D5DB]'
                      }`}
                    >
                      {company.monogram}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-2xl font-semibold text-white">
                          {company.company}
                        </h3>
                        <span className="text-xs font-mono text-[#60A5FA]">
                          {company.isCurrent ? 'Current Employer' : 'Previous Employer'}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#9CA3AF]">
                        <span>{company.employmentType}</span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="font-mono text-xs text-[#C7CDD9] tabular-nums">
                          {company.overallPeriod}
                        </span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span>{company.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#8B93A5] sm:max-w-[260px] sm:text-right">
                    {company.domainSummary}
                  </p>
                </div>

                {/* Role(s) List with Connected Vertical Timeline for Multi-Role Tenures */}
                <div className="mt-8">
                  {hasMultipleRoles ? (
                    <div className="relative pl-7 sm:pl-9">
                      {/* Continuous Vertical Connecting Line */}
                      <div
                        aria-hidden="true"
                        className="absolute top-2 bottom-4 left-[7px] w-px bg-gradient-to-b from-[#3B82F6]/60 via-white/18 to-white/[0.06] sm:left-[9px]"
                      />

                      <div className="space-y-10">
                        {company.roles.map((role, roleIdx) => (
                          <div key={role.id} className="relative">
                            {/* Node Marker on Vertical Spine */}
                            <span
                              aria-hidden="true"
                              className={`absolute -left-7 top-1.5 h-[15px] w-[15px] rounded-full border-2 sm:-left-9 sm:h-[19px] sm:w-[19px] ${
                                roleIdx === 0
                                  ? 'border-[#3B82F6] bg-[#0F1117]'
                                  : 'border-white/30 bg-[#0F1117]'
                              }`}
                            />

                            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                              <h4 className="font-display text-lg font-semibold text-white sm:text-xl">
                                {role.title}
                              </h4>
                              <div className="flex items-center gap-2 text-xs font-mono text-[#9CA3AF] tabular-nums">
                                <span>{role.employmentType}</span>
                                <span aria-hidden="true" className="text-white/25">·</span>
                                <span className="text-[#D1D5DB]">{role.period}</span>
                              </div>
                            </div>

                            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm leading-relaxed text-[#B0B7C6]">
                              {role.responsibilities.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]/80"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    company.roles.map((role) => (
                      <div key={role.id}>
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                          <h4 className="font-display text-lg font-semibold text-white sm:text-xl">
                            {role.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs font-mono text-[#9CA3AF] tabular-nums">
                            <span>{role.employmentType}</span>
                            <span aria-hidden="true" className="text-white/25">·</span>
                            <span className="text-[#D1D5DB]">{role.period}</span>
                          </div>
                        </div>

                        <ul className="mt-5 grid grid-cols-1 gap-3 text-sm leading-relaxed text-[#B0B7C6] md:grid-cols-2 md:gap-x-10">
                          {role.responsibilities.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
