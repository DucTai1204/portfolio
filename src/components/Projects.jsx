import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-surface">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-textMain">Featured Projects</h2>
        <p className="text-textMuted text-lg max-w-2xl">A selection of my best work, demonstrating my ability to build complex systems from architecture to deployment.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group rounded-2xl border border-surface bg-surface/30 overflow-hidden hover:bg-surface/50 transition-all cursor-pointer flex flex-col h-full"
            onClick={() => setSelectedProject(project)}
          >
            <div className="h-64 overflow-hidden relative bg-background">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-80"></div>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-background/80 backdrop-blur-sm text-primary text-xs font-bold uppercase tracking-wider rounded-full">
                  {project.role}
                </span>
              </div>
            </div>
            
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-bold mb-3 text-textMain group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-textMuted mb-6 flex-1 line-clamp-3">{project.shortDescription}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.slice(0, 4).map(tech => (
                  <span key={tech} className="text-xs text-textMuted bg-background px-2 py-1 rounded-md border border-surface">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="text-xs text-textMuted bg-background px-2 py-1 rounded-md border border-surface">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
              
              <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform mt-auto">
                View Case Study <ArrowRight size={18} className="ml-2" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};

export default Projects;
