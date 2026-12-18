import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  catalogProjects,
  enrichedProjects,
  featuredProjects,
  person,
  projectCategories,
  violetAssets,
} from '../../data/socPortfolioAdapter';
import CaseStudyModal from './CaseStudyModal';

function ProjectCard({ project, featured = false, coverMode = 'photo', onOpen }) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (shouldReduceMotion || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ rx: -ny * 4, ry: nx * 5 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  const evidenceLabel =
    project.title === 'SafeLine + Wazuh'
      ? 'Case study · 21 shots'
      : project.screenshots.length
      ? `${project.screenshots.length} ${
          project.screenshots.length === 1 ? 'screenshot' : 'screenshots'
        }`
      : 'Workflow diagram';

  const usePhotoCover = coverMode === 'photo' && project.photoCropStyle && project.photoBoardUrl;

  return (
    <article
      data-project={project.slug}
      data-featured={featured ? 'true' : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 0.3s ease-out, border-color 0.25s ease, box-shadow 0.25s ease'
            : 'transform 0.08s linear',
      }}
      className={`w-full h-full group rounded-2xl overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#191325] to-[#0e0c18] border ${
        featured ? 'border-[#8B5CF6]/55 shadow-purple-soft' : 'border-[#725493]/45'
      } hover:border-[#cba1ff] hover:shadow-[0_12px_36px_rgba(125,69,173,0.22)]`}
    >
      <div>
        {/* Clickable 16:9 Project Cover (Photo cover default or Lab preview) */}
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Open ${project.title} case study`}
          className="relative block w-full aspect-[16/9] overflow-hidden bg-[#0c0816] border-b border-[#352649] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
        >
          {usePhotoCover ? (
            <img
              src={project.photoBoardUrl}
              alt=""
              width={1024}
              height={1536}
              loading="lazy"
              decoding="async"
              style={project.photoCropStyle}
              className="absolute transition-transform duration-500 ease-out group-hover:scale-[1.065]"
            />
          ) : (
            <img
              src={project.labCoverUrl}
              alt=""
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.065]"
            />
          )}

          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-[#050508]/85 text-[#C4B5FD] border border-[#8B5CF6]/35 backdrop-blur-sm">
            {project.category}
          </span>
          {featured && (
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-[#8B5CF6]/25 text-white border border-[#A855F7]/60 backdrop-blur-sm">
              <Sparkles className="w-3 h-3 text-[#C4B5FD]" /> Featured
            </span>
          )}
        </button>

        {/* Compact Caption & Summary */}
        <div className="p-5 space-y-2.5">
          <h3 className="font-display text-lg font-bold text-white tracking-tight leading-snug">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="w-full text-left flex items-baseline gap-2.5 hover:text-[#C4B5FD] transition-colors focus:outline-none"
            >
              <span
                aria-hidden="true"
                className="font-mono text-sm font-bold text-[#cfabfe] tabular-nums shrink-0"
              >
                {project.number}
              </span>
              <span>{project.title}</span>
            </button>
          </h3>

          <div className="flex flex-wrap gap-1.5">
            {project.toolsList.map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#120e1e] text-[#cca8ff] border border-[#30273e]"
              >
                {tool}
              </span>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-[#bcb5ce] leading-relaxed line-clamp-3">
            {project.summary}
          </p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-4 py-3 border-t border-[#30283f] flex items-center justify-between gap-2 text-xs">
        <span className="font-mono text-[11px] text-[#A1A1AA] whitespace-nowrap">
          {evidenceLabel}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#C4B5FD] bg-[#15111f] border border-[#554569] hover:border-[#A855F7] hover:text-white transition-colors whitespace-nowrap"
            >
              GitHub <ExternalLink className="w-3 h-3" />
            </a>
          )}
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#050508] bg-[#C4B5FD] hover:bg-white transition-colors whitespace-nowrap"
          >
            View <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection({ externalProject, onClearExternalProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [coverMode, setCoverMode] = useState('photo');
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const shieldUrl = violetAssets['sr-shield.webp'] || '';

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Sync deep-link ?project=<slug>
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get('project');
      if (slug) {
        const match = enrichedProjects.find((p) => p.slug === slug);
        if (match) setActiveProject(match);
      }
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const openProject = (proj) => {
    setActiveProject(proj);
    const url = new URL(window.location.href);
    url.searchParams.set('project', proj.slug);
    window.history.replaceState({}, '', url);
  };

  useEffect(() => {
    if (externalProject) {
      openProject(externalProject);
      onClearExternalProject?.();
    }
  }, [externalProject, onClearExternalProject]);

  const closeProject = () => {
    setActiveProject(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState({}, '', url);
  };

  const matchesFilter = (p, q) => {
    const matchesCat =
      selectedCategory === 'All' || p.category === selectedCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    const relatedText = (p.relatedRepos || [])
      .map((r) => `${r.title} ${r.method} ${r.lesson}`)
      .join(' ');
    return `${p.title} ${p.tools} ${p.summary} ${p.work} ${p.category} ${relatedText}`
      .toLowerCase()
      .includes(q);
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogProjects.filter((p) => matchesFilter(p, q));
  }, [selectedCategory, searchQuery]);

  const featuredMatchesQuery = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q && selectedCategory === 'All') return 0;
    return featuredProjects.filter((p) => matchesFilter(p, q)).length;
  }, [selectedCategory, searchQuery]);

  const isFiltering = selectedCategory !== 'All' || searchQuery.trim() !== '';
  const initialCatalogLimit = isMobile ? 0 : 4;
  const visibleProjects =
    showAll || isFiltering
      ? filteredProjects
      : filteredProjects.slice(0, initialCatalogLimit);

  const showContactSignatureTile =
    showAll && !isFiltering && visibleProjects.length === catalogProjects.length;

  const stepProject = (delta) => {
    if (!activeProject) return;
    const nextIdx =
      (activeProject.index + delta + enrichedProjects.length) %
      enrichedProjects.length;
    openProject(enrichedProjects[nextIdx]);
  };

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4B5FD]">
              // 01 &nbsp; PROJECTS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Featured Labs &amp; Full Catalog
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
              Hands-on labs in detection, log analysis and web defence.
            </p>
          </div>

          {/* Photo covers vs Lab previews toggle */}
          <div
            role="group"
            aria-label="Project cover style"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#110e17] border border-[#42374f] self-start md:self-auto"
          >
            <button
              type="button"
              aria-pressed={coverMode === 'photo'}
              onClick={() => setCoverMode('photo')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                coverMode === 'photo'
                  ? 'bg-[#34234c] text-[#f1e9ff]'
                  : 'text-[#c4bed3] hover:text-white'
              }`}
            >
              Photo covers
            </button>
            <button
              type="button"
              aria-pressed={coverMode === 'lab'}
              onClick={() => setCoverMode('lab')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                coverMode === 'lab'
                  ? 'bg-[#34234c] text-[#f1e9ff]'
                  : 'text-[#c4bed3] hover:text-white'
              }`}
            >
              Lab previews
            </button>
          </div>
        </div>

        {/* Featured 4 Projects Row */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#C4B5FD]">
              Featured SOC Investigations (4)
            </h3>
          </div>
          <div className="grid grid-cols-1 min-[631px]:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProjects.map((proj, idx) => (
              <motion.div
                key={proj.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: 'easeOut',
                }}
                className="h-full flex flex-col"
              >
                <ProjectCard
                  project={proj}
                  featured
                  coverMode={coverMode}
                  onOpen={openProject}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Catalog Projects Filter & Search Bar */}
        <div className="space-y-6 pt-4 border-t border-white/[0.07]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Project category filters"
            >
              {projectCategories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#C4B5FD] text-[#050508]'
                        : 'bg-[#15111f] text-[#A1A1AA] hover:text-white border border-[#554569]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, Splunk, Wazuh..."
                aria-label="Search projects"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#0D0B16] border border-[#554569] focus:border-[#A855F7] focus:outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <p role="status" className="font-mono text-xs text-[#A1A1AA]">
            {isFiltering
              ? `Showing ${visibleProjects.length} additional matching lab${
                  visibleProjects.length === 1 ? '' : 's'
                }${
                  featuredMatchesQuery > 0
                    ? ` (+ ${featuredMatchesQuery} featured above)`
                    : ''
                }.`
              : `Showing ${featuredProjects.length + visibleProjects.length} of ${
                  enrichedProjects.length
                } projects (${featuredProjects.length} featured above, ${
                  visibleProjects.length
                } of ${catalogProjects.length} more below).`}
          </p>

          {/* Catalog Grid (3 cols >=1024px, 2 cols >=631px, 1 col <=630px) */}
          {visibleProjects.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 min-[631px]:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {visibleProjects.map((proj, idx) => (
                <motion.div
                  key={proj.slug}
                  layout="position"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min((idx % 3) * 0.06, 0.18),
                    ease: 'easeOut',
                  }}
                  className="h-full flex flex-col"
                >
                  <ProjectCard
                    project={proj}
                    coverMode={coverMode}
                    onOpen={openProject}
                  />
                </motion.div>
              ))}

              {showContactSignatureTile && (
                <a
                  href="#contact"
                  aria-label="Contact S. Raja Sekhar Reddy"
                  className="rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-2 border border-[#725493]/55 hover:border-[#cba1ff] hover:shadow-[0_12px_36px_rgba(125,69,173,0.22)] transition-all"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 53%, #261738 0%, #120f1b 80%)',
                  }}
                >
                  {shieldUrl && (
                    <img
                      src={shieldUrl}
                      alt=""
                      width={82}
                      height={82}
                      loading="lazy"
                      decoding="async"
                      className="w-20 h-20 object-contain mb-1"
                    />
                  )}
                  <strong className="font-display text-lg font-bold text-white tracking-tight">
                    {person.name}
                  </strong>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#C4B5FD]">
                    {person.role}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#A1A1AA] pt-1">
                    Get in touch <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              )}
            </motion.div>
          ) : isFiltering ? (
            <div className="soc-glass rounded-2xl p-8 text-center space-y-2">
              <p className="text-white font-semibold">
                {featuredMatchesQuery > 0
                  ? `Matching results for "${searchQuery}" are shown in Featured above.`
                  : `No additional catalog projects matched "${searchQuery}".`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-xs font-mono text-[#C4B5FD] underline"
              >
                Reset filters
              </button>
            </div>
          ) : null}

          {/* Show All / Show Fewer Button */}
          {filteredProjects.length > initialCatalogLimit && !isFiltering && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                aria-expanded={showAll}
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#15111f] border border-[#554569] hover:border-[#C4B5FD] transition-colors"
              >
                {showAll ? (
                  <>
                    Show fewer projects <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Show all {enrichedProjects.length} projects{' '}
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Case-Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <CaseStudyModal
            project={activeProject}
            totalProjects={enrichedProjects.length}
            onClose={closeProject}
            onPrevProject={() => stepProject(-1)}
            onNextProject={() => stepProject(1)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
