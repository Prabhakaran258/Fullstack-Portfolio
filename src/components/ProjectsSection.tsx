import { useState } from 'react';
import { Layers } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PROJECTS,
  type ProjectDomainFilter,
  type ProjectItem,
} from '../data/portfolioData';

const FILTER_OPTIONS: ProjectDomainFilter[] = ['All', 'FinTech', 'Enterprise', 'Web3 & DeFi'];

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0D13]">
      {!imgError ? (
        <img
          src={project.thumbnail}
          alt={`${project.name} visual illustration`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${project.accentTint}22, #0B0D13 72%)`,
          }}
        >
          <Layers className="h-8 w-8 text-[#9CA3AF]" aria-hidden="true" />
          <span className="mt-3 font-display text-sm font-medium text-[#E5E7EB]">
            {project.shortTitle}
          </span>
        </div>
      )}

      {/* Subtle bottom scrim for seamless transition into card surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F1117] via-[#0F1117]/40 to-transparent"
      />
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectDomainFilter>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroups.includes(activeFilter));

  return (
    <section
      id="projects"
      className="relative border-b border-white/[0.07] bg-[#0A0C11] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        {/* Section Header + Interactive Domain Filter */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-mono text-[#60A5FA]">Featured Engineering Showcase</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Real-World Projects &amp; Platforms
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A1A7B5] sm:text-base">
              Selected financial applications, enterprise digital record systems, and blockchain-integrated products built across React, Node.js, NestJS, cloud infrastructure, and multi-chain Web3 layers.
            </p>
          </motion.div>

          {/* Functional Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-white/10 bg-[#0F1117] p-1 lg:self-end"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isSelected
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: (idx % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group surface-card surface-card-hover flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Domain-Specific Artwork */}
              <ProjectThumbnail project={project} />

              {/* Content Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  {/* Quiet Unboxed Metadata Header */}
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#8B93A5]">
                    <span className="truncate">{project.category}</span>
                    <span className="shrink-0 text-[#6E7585] tabular-nums">{project.index}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-white">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A7B5]">
                    {project.shortDescription}
                  </p>

                  {/* Concise Key Highlights */}
                  <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-[#B8BFCE]">
                    {project.keyFeatures.slice(0, 3).map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Technologies */}
                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <p className="font-mono text-xs leading-relaxed text-[#8B93A5]">
                    {project.techStack.join(' · ')}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
