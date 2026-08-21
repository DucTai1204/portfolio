import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-surface">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-textMain">About Me</h2>
          <div className="space-y-4 text-textMuted text-lg leading-relaxed">
            <p>
              I am a driven Software Engineer with a strong foundation in Web Development, Cloud Infrastructure, and Artificial Intelligence. My journey in tech is fueled by a passion for building systems that are not only functional but also scalable and user-centric.
            </p>
            <p>
              Throughout my academic and professional projects, I have developed a diverse skill set ranging from crafting intuitive frontend interfaces (UI/UX) to architecting robust microservices backends on AWS. I also have a keen interest in integrating AI, having built facial recognition models and AI proctoring systems to solve complex problems.
            </p>
            <p>
              I thrive in collaborative environments where I can research, prototype, and deliver impactful solutions. I'm currently looking for opportunities where I can contribute my technical expertise and continue growing as a well-rounded engineer.
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-2xl bg-surface/50 overflow-hidden border border-surface flex items-center justify-center relative z-10">
            {/* Placeholder for real avatar, using a subtle gradient or icon for now */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
            <img 
              src="/images/placeholder-avatar.jpg" 
              alt="Lê Đức Tài" 
              className="object-cover w-full h-full opacity-80 hover:opacity-100 transition-opacity"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect width='100%25' height='100%25' fill='%231e293b'/%3E%3Ctext x='50%25' y='50%25' font-size='120' font-family='sans-serif' text-anchor='middle' alignment-baseline='middle' fill='%233b82f6'%3ET%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
          <div className="absolute top-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default About;
