import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Layout, Database, Server, Cpu } from 'lucide-react';
import { projects } from '../data/projects';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm overflow-y-auto py-10"
        onClick={onClose}
      >
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="bg-surface border border-surface rounded-2xl w-full max-w-5xl overflow-hidden relative max-h-[90vh] flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-background/50 hover:bg-background rounded-full transition-colors z-10"
          >
            <X size={24} className="text-textMain" />
          </button>
          
          <div className="overflow-y-auto flex-1">
            <div className="h-64 sm:h-80 w-full relative bg-background">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover opacity-60"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <span className="text-primary font-medium tracking-wider uppercase text-sm mb-2 block">{project.role}</span>
                <h2 className="text-4xl md:text-5xl font-bold text-textMain">{project.title}</h2>
              </div>
            </div>

            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map(tech => (
                  <span key={tech} className="px-3 py-1 bg-background text-textMuted rounded-full text-sm font-medium border border-surface">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                  <section>
                    <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2"><Layout size={24} /> The Problem</h3>
                    <p className="text-textMuted leading-relaxed text-lg">{project.problem}</p>
                  </section>
                  
                  <section>
                    <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2"><Cpu size={24} /> The Approach</h3>
                    <p className="text-textMuted leading-relaxed text-lg">{project.approach}</p>
                  </section>
                  
                  <section>
                    <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2"><Database size={24} /> Result & Outcome</h3>
                    <p className="text-textMuted leading-relaxed text-lg">{project.result}</p>
                    <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-xl">
                      <p className="text-primary font-medium">Key Takeaway:</p>
                      <p className="text-textMuted mt-1">{project.lessons}</p>
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2"><Server size={24} /> My Role</h3>
                  <p className="text-textMuted leading-relaxed">{project.myRole}</p>
                  
                  {project.evidence && project.evidence.length > 0 && (
                    <div className="mt-8">
                      <h4 className="text-lg font-bold mb-4 text-textMain">Visual Evidence</h4>
                      <div className="space-y-4">
                        {project.evidence.map((ev, idx) => (
                          <div key={idx} className="group relative overflow-hidden rounded-xl border border-surface bg-background">
                            <img src={ev.img} alt={ev.caption} className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                              onError={(e) => { e.target.style.display = 'none'; }}
                            />
                            <div className="p-3 text-sm text-textMuted text-center bg-surface/50 backdrop-blur-sm border-t border-surface">
                              {ev.caption}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectModal;
