import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Artificial Intelligence',
  'Digital Media',
  'Social Platform',
];

export default function ProjectsSection() {
  const { projects } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF37] tabular-nums">03. My Projects</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4F1EA]">
              My Digital Projects
            </h2>
            <p className="text-base text-[#A39E93] leading-relaxed">
              Platforms and creative initiatives spanning Ethiopian-language AI, digital media
              storytelling, video publishing, and community connection.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0D0D10] border border-white/[0.08] rounded-xl self-start"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  selectedCategory === cat
                    ? 'bg-[#D4AF37] text-[#050505]'
                    : 'text-[#A39E93] hover:text-[#F4F1EA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl bg-[#0D0D10] border border-white/[0.08] hover:border-[#D4AF37]/40 transition-colors duration-200 overflow-hidden flex flex-col"
            >
              {/* Image Container */}
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Inspect project ${project.title}`}
                className="relative w-full aspect-[16/10] overflow-hidden bg-[#141418] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#141418] to-[#050505]">
                    <span className="font-display text-2xl text-[#D4AF37]">{project.index}.</span>
                    <span className="mt-1 text-sm text-[#A39E93]">{project.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10]/70 via-transparent to-transparent pointer-events-none" />
              </button>

              {/* Card Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  {/* Unboxed Metadata */}
                  <div className="flex items-center gap-2 text-xs text-[#A39E93] tabular-nums">
                    <span className="text-[#D4AF37] font-medium">{project.index}.</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[#A39E93]">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A39E93]">
                    {project.deliverables.map((item, i) => (
                      <span key={item} className="inline-flex items-center gap-2.5">
                        {i > 0 && (
                          <span aria-hidden="true" className="text-white/25">
                            /
                          </span>
                        )}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C967]"
                      >
                        <span>{project.urlLabel || 'Visit Website'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#F4F1EA] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Case Study Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/85 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/30 p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-[#A39E93] tabular-nums">
                  <span className="text-[#D4AF37] font-medium">{activeProject.index}.</span>
                  {' · '}
                  {activeProject.category}
                  {' · '}
                  {activeProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-4xl font-semibold text-[#F4F1EA]"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-[#A39E93] hover:text-[#F4F1EA] hover:border-[#D4AF37]/50 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#141418] border border-white/[0.08]">
              {!failedImages[activeProject.id] ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#A39E93] text-sm">
                  {activeProject.title}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <p className="text-base leading-relaxed text-[#F4F1EA]/90">
                {activeProject.description}
              </p>

              <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-[#D4AF37] mb-1">Key Focus</p>
                  <p className="text-sm text-[#A39E93]">
                    {activeProject.deliverables.join(' · ')}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#D4AF37] mb-1">Vision &amp; Impact</p>
                  <p className="text-sm text-[#A39E93]">{activeProject.impact}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              {activeProject.url ? (
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors"
                >
                  <span>{activeProject.urlLabel || 'Open Project'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors"
                >
                  <span>Inquire About This Concept</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-4 py-2.5 text-xs font-medium text-[#A39E93] hover:text-[#F4F1EA] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
