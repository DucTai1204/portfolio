import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-center min-h-[90vh]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <p className="text-primary font-medium tracking-wide uppercase mb-4">Hi, I am</p>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-textMain leading-tight">
          Lê Đức Tài.
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-textMuted leading-tight">
          Software Engineer. <br /> Web & AI Enthusiast.
        </h2>
        <p className="text-lg md:text-xl text-textMuted mb-10 max-w-2xl leading-relaxed">
          I build scalable web applications, integrate artificial intelligence, and leverage cloud computing to solve real-world problems. Passionate about creating seamless user experiences and robust backend architectures.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <a href="#projects" className="bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2">
            View My Work <ArrowRight size={18} />
          </a>
          <a href="#contact" className="bg-surface hover:bg-surface/80 border border-surface text-textMain px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2">
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
