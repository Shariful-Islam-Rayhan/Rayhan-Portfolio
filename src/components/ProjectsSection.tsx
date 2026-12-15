import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Globe, 
  Layers, 
  Cpu, 
  ShoppingCart, 
  Building, 
  Terminal,
  Activity,
  Sparkles
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = ['All', 'Enterprise & IT', 'E-Commerce', 'AI & Innovation', 'Global Trade'];

  const filteredProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  // Fallback curated tech images if any image fails to load
  const getProjectImage = (project: ProjectItem) => {
    if (failedImages[project.id]) {
      if (project.category === 'AI & Innovation') {
        return 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop';
      }
      if (project.category === 'E-Commerce') {
        return 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop';
      }
      return 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop';
    }
    return project.image || 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop';
  };

  // Helper to render authentic website preview picture with sleek browser frame
  const renderProjectVisual = (project: ProjectItem) => {
    const imageUrl = getProjectImage(project);

    return (
      <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#0F0914] border-b border-[#372547]/80 group">
        {/* Top Browser Chrome Bar */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-3 sm:px-3.5 py-2 bg-[#0F0914]/90 backdrop-blur-md border-b border-[#372547]/80">
          <div className="flex items-center gap-1.5">
            <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#45B98B]/80" />
          </div>

          <span className="font-mono text-[10px] sm:text-[11px] text-[#E2D8EC] bg-[#191022]/90 px-2 sm:px-2.5 py-0.5 rounded-md border border-[#372547] flex items-center gap-1.5 max-w-[170px] sm:max-w-[210px] truncate">
            <Globe className="w-3 h-3 text-[#FF4DB8] shrink-0" />
            <span className="truncate">{new URL(project.url).hostname}</span>
          </span>

          <span className="w-8 sm:w-10 flex justify-end">
            <span className="w-1.5 h-1.5 rounded-full bg-[#45B98B] animate-pulse" title="Live Online" />
          </span>
        </div>

        {/* Website Screenshot / Picture */}
        <div className="w-full h-full pt-8 overflow-hidden relative">
          <img
            src={imageUrl}
            alt={`${project.title} live website screenshot`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => {
              if (!failedImages[project.id]) {
                setFailedImages(prev => ({ ...prev, [project.id]: true }));
              }
            }}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-95 contrast-105 group-hover:brightness-105"
          />
          {/* Subtle Gradient Shade at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0914] via-[#0F0914]/20 to-transparent opacity-85" />
        </div>

        {/* Floating Category Tag on the image */}
        <div className="absolute bottom-2.5 left-3 sm:left-3.5 z-20 flex items-center gap-2">
          <span className="px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-mono uppercase font-bold tracking-wider rounded-md bg-[#0F0914]/90 text-[#FF4DB8] border border-[#FF4DB8]/40 backdrop-blur-md shadow-md">
            {project.badge || project.category}
          </span>
        </div>

        {/* Live Site link indicator */}
        <div className="absolute bottom-2.5 right-3 sm:right-3.5 z-20">
          <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-md bg-[#0F0914]/90 border border-[#372547] text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#E2D8EC] group-hover:text-[#FF4DB8] group-hover:border-[#FF4DB8]/50 backdrop-blur-md transition-all shadow-md font-semibold">
            <span>VISIT SITE</span>
            <ArrowUpRight className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#FF4DB8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="relative py-24 border-b border-[#372547]/80 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-grid-blue-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-[#8F1265]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="text-xs uppercase tracking-widest font-semibold text-[#FF4DB8] mb-2 font-mono">
              // Engineering Portfolio
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
              Featured Works &amp; <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4DB8] to-[#FF7ACA]">
                Live Deployments
              </span>
            </h2>
          </div>
          <p className="max-w-md text-[#CBBBD9] text-sm sm:text-base leading-relaxed">
            Explore live production systems, corporate portals, e-commerce stores, and high-performance engineering implementations. Click any card to launch the live site.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-8 sm:mb-10 pb-4 sm:pb-5 border-b border-[#372547]/80">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeFilter === cat
                  ? 'bg-[#8F1265] text-white shadow-[0_0_20px_rgba(59,130,246,0.35)] border border-[#FF4DB8]'
                  : 'bg-[#191022]/60 text-[#CBBBD9] hover:text-white hover:border-[#4F3666] border border-[#372547]/80'
              }`}
            >
              {cat}
              {cat === 'All' ? ` (${PROJECTS.length})` : ` (${PROJECTS.filter(p => p.category === cat).length})`}
            </button>
          ))}
        </div>

        {/* Projects Grid: EACH CARD IS A CLICKABLE LINK */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((project) => (
            <a
              key={project.id}
              id={`project-card-${project.id}`}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block bg-[#191022]/60 border border-[#372547]/80 hover:border-[#FF4DB8]/50 hover:bg-[#191022]/90 rounded-2xl backdrop-blur-md transition-all flex flex-col justify-between overflow-hidden cursor-pointer"
            >
              {/* Card Visual Graphic */}
              {renderProjectVisual(project)}

              {/* Card Body */}
              <div className="p-4 sm:p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#FF7ACA] transition-colors flex items-center gap-2">
                      <span>{project.title}</span>
                    </h3>
                    <ExternalLink className="w-4 h-4 text-[#CBBBD9] group-hover:text-[#FF4DB8] shrink-0 transition-colors" />
                  </div>

                  <p className="text-[#CBBBD9] text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-5">
                    {project.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="text-xs text-[#E2D8EC] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E04CB0] shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Chips & Role */}
                <div className="pt-4 border-t border-[#372547]/80">
                  <div className="text-xs font-mono text-[#CBBBD9] uppercase tracking-wider mb-2.5">
                    Role: <span className="text-[#FF4DB8] font-semibold">{project.role}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 text-xs font-mono rounded-lg bg-[#0F0914]/80 border border-[#372547] text-[#E2D8EC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
