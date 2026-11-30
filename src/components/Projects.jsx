import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Tất cả', count: projects.length },
    { id: 'web-cloud', label: 'Web & Cloud', count: projects.filter((p) => p.category === 'web-cloud').length },
    { id: 'ai-ml', label: 'AI', count: projects.filter((p) => p.category === 'ai-ml').length },
    { id: 'blockchain', label: 'Blockchain', count: projects.filter((p) => p.category === 'blockchain').length },
    { id: 'ui-ux', label: 'UI/UX', count: projects.filter((p) => p.category === 'ui-ux').length },
  ];

  const filteredProjects = activeCategory === 'all' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl border-t border-[#E3DCCF] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#E3DCCF] bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A88A5A]">
          <Layers size={14} />
          <span>Dự án nổi bật</span>
        </div>
        <h2 className="text-3xl font-bold tracking-[-0.04em] text-[#171717] sm:text-4xl">
          Những dự án đã xây dựng và thực chiến
        </h2>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
              activeCategory === cat.id
                ? 'bg-[#A88A5A] text-white'
                : 'border border-[#E3DCCF] bg-[#FFFDF9] text-[#5F5A52] hover:bg-[#F0E9DF]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-[#E3DCCF] bg-[#FFFDF9] shadow-[0_12px_30px_rgba(23,23,23,0.03)] transition-all hover:-translate-y-1 hover:border-[#A88A5A]"
          >
            <div className="relative h-52 overflow-hidden border-b border-[#E3DCCF] bg-[#F5F1EA]">
              <img
                src={project.coverImage}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = project.gallery[0]?.img || '/images/placeholder.png';
                }}
              />
              <div className="absolute left-3 top-3 rounded-full border border-[#E3DCCF] bg-[#FFFDF9]/90 px-2 py-1 text-[10px] font-semibold text-[#7D6946] backdrop-blur-sm">
                {project.role}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-bold leading-snug text-[#171717] group-hover:text-[#A88A5A]">
                {project.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5F5A52]">
                {project.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#E3DCCF] bg-[#F5F1EA] px-2 py-1 text-[11px] text-[#5F5A52]"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="rounded border border-[#E3DCCF] bg-[#F5F1EA] px-2 py-1 text-[11px] text-[#A88A5A]">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E3DCCF] pt-4">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3DCCF] bg-[#F5F1EA] px-2.5 py-1.5 text-[11px] font-medium text-[#171717]"
                  >
                    <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                ) : (
                  <span className="text-[11px] text-[#5F5A52]">Xem chi tiết</span>
                )}

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#A88A5A]">
                  Chi tiết <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
};

export default Projects;
