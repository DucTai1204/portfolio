import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Tất Cả Dự Án', count: projects.length },
    { id: 'web-cloud', label: 'Web & Đám Mây AWS', count: projects.filter(p => p.category === 'web-cloud').length },
    { id: 'ai-ml', label: 'Trí Tuệ Nhân Tạo', count: projects.filter(p => p.category === 'ai-ml').length },
    { id: 'blockchain', label: 'Blockchain', count: projects.filter(p => p.category === 'blockchain').length },
    { id: 'ui-ux', label: 'Giao Diện UI/UX', count: projects.filter(p => p.category === 'ui-ux').length },
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#DDD9D0]">
      {/* Header section */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCFBF8] border border-[#DDD9D0] text-[#A88A5A] text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs">
          <Layers size={14} /> Danh Mục Dự Án Nổi Bật
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#171717]">
          Dự Án & Sản Phẩm Đã Thực Hiện
        </h2>
        <p className="text-[#6F6B63] text-base sm:text-lg max-w-3xl leading-relaxed">
          Tập hợp các sản phẩm phần mềm, mô hình AI và kiến trúc hạ tầng đám mây tôi đã xây dựng. Mỗi dự án đều đi kèm mã nguồn tham khảo trên GitHub và hình ảnh thực tế.
        </p>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-[#A88A5A] text-[#FCFBF8] shadow-sm'
                : 'bg-[#FCFBF8] text-[#6F6B63] hover:text-[#171717] hover:bg-[#ECE8DE] border border-[#DDD9D0]'
            }`}
          >
            <span>{cat.label}</span>
            <span className={`px-1.5 py-0.5 rounded text-[11px] ${
              activeCategory === cat.id ? 'bg-[#80683F] text-[#FCFBF8]' : 'bg-[#ECE8DE] text-[#6F6B63]'
            }`}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div 
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group rounded-xl border border-[#DDD9D0] bg-[#FCFBF8] overflow-hidden hover:border-[#A88A5A] hover:bg-[#ECE8DE]/40 transition-all cursor-pointer flex flex-col h-full shadow-xs"
          >
            {/* Image Preview Box */}
            <div className="h-52 overflow-hidden relative bg-[#ECE8DE] border-b border-[#DDD9D0]">
              <img 
                src={project.coverImage} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = project.gallery[0]?.img || '/images/placeholder.png';
                }}
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 bg-[#FCFBF8]/95 border border-[#DDD9D0] text-[#A88A5A] text-xs font-semibold rounded-md shadow-xs">
                  {project.role}
                </span>
              </div>
            </div>
            
            {/* Card Content */}
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-lg font-bold mb-2.5 text-[#171717] group-hover:text-[#A88A5A] transition-colors leading-snug">
                {project.title}
              </h3>
              
              <p className="text-[#6F6B63] text-sm mb-5 flex-1 line-clamp-3 leading-relaxed">
                {project.shortDescription}
              </p>
              
              {/* Tech stack tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span 
                    key={tech} 
                    className="text-xs text-[#6F6B63] bg-[#F7F5EF] px-2 py-1 rounded border border-[#DDD9D0]"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="text-xs text-[#A88A5A] bg-[#F7F5EF] px-1.5 py-1 rounded border border-[#DDD9D0]">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
              
              {/* Bottom Action & GitHub reference */}
              <div className="flex items-center justify-between pt-4 border-t border-[#DDD9D0] mt-auto">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs text-[#6F6B63] hover:text-[#171717] bg-[#F7F5EF] px-2.5 py-1 rounded border border-[#DDD9D0] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    <span>GitHub</span>
                  </a>
                ) : (
                  <span className="text-xs text-[#6F6B63]">Bấm xem chi tiết</span>
                )}
                
                <span className="text-xs font-semibold text-[#A88A5A] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Chi Tiết Dự Án <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Modal & Gallery */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

export default Projects;
