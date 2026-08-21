import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-surface">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-textMain">Education & Experience</h2>
      
      <div className="max-w-3xl mx-auto">
        <div className="relative border-l border-surface ml-4 md:ml-0 md:pl-8 space-y-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 md:pl-0"
          >
            <div className="absolute -left-[41px] md:-left-12 bg-background p-2 rounded-full border border-surface text-primary">
              <GraduationCap size={24} />
            </div>
            <div className="bg-surface/30 p-6 rounded-2xl border border-surface">
              <span className="text-primary font-medium text-sm block mb-2">2022 - Present</span>
              <h3 className="text-xl font-bold text-textMain mb-1">Bachelor of IT, Robotics and AI</h3>
              <h4 className="text-lg text-textMuted mb-4">Binh Duong University</h4>
              <p className="text-textMuted">
                Focusing on Software Engineering, Artificial Intelligence, and Systems Architecture. Developed multiple capstone projects including an AI Proctoring E-Learning platform and a Blockchain traceability system.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 md:pl-0"
          >
            <div className="absolute -left-[41px] md:-left-12 bg-background p-2 rounded-full border border-surface text-primary">
              <Briefcase size={24} />
            </div>
            <div className="bg-surface/30 p-6 rounded-2xl border border-surface">
              <span className="text-primary font-medium text-sm block mb-2">2024 - Present</span>
              <h3 className="text-xl font-bold text-textMain mb-1">Freelance Software Engineer</h3>
              <h4 className="text-lg text-textMuted mb-4">Self-Employed</h4>
              <p className="text-textMuted">
                Built and deployed custom web applications for clients, managing the full lifecycle from requirements gathering and UI/UX design in Figma to backend deployment on AWS.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
