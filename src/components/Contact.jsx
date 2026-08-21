import React from 'react';
import { Mail, Github, Linkedin, ArrowRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-surface">
      <div className="bg-surface/30 border border-surface rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-textMain">Let's Work Together</h2>
        <p className="text-lg text-textMuted mb-10 max-w-2xl mx-auto">
          I'm always open to discussing product design work, software engineering roles, or partnership opportunities. Feel free to reach out!
        </p>
        
        <a 
          href="mailto:leductai@example.com" 
          className="inline-flex items-center gap-3 bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all mb-12"
        >
          <Mail size={24} /> Get In Touch
        </a>

        <div className="flex justify-center gap-6">
          <a href="#" className="p-4 bg-background border border-surface rounded-full text-textMuted hover:text-primary hover:border-primary transition-all group">
            <Github size={24} className="group-hover:scale-110 transition-transform" />
          </a>
          <a href="#" className="p-4 bg-background border border-surface rounded-full text-textMuted hover:text-primary hover:border-primary transition-all group">
            <Linkedin size={24} className="group-hover:scale-110 transition-transform" />
          </a>
          <a href="#" className="p-4 bg-background border border-surface rounded-full text-textMuted hover:text-primary hover:border-primary transition-all group flex items-center justify-center font-bold font-display w-[58px] h-[58px]">
            CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
