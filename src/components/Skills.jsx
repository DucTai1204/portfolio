import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Technical Skills",
    items: [
      { name: "Frontend Development", desc: "React, HTML, CSS, Tailwind CSS" },
      { name: "Backend Development", desc: "Node.js, Express, Microservices" },
      { name: "Cloud & DevOps", desc: "AWS (EC2, RDS, VPC), Docker" },
      { name: "AI & Machine Learning", desc: "Python, TensorFlow, Keras, OpenCV" },
      { name: "Database Design", desc: "MySQL, Relational Databases" },
      { name: "UI/UX Design", desc: "Figma, HCI Principles" }
    ]
  },
  {
    category: "Professional Skills",
    items: [
      { name: "Problem Solving", desc: "Analyzing complex requirements into technical solutions" },
      { name: "Research", desc: "Deep diving into new tech (e.g. AI Proctoring, Blockchain)" },
      { name: "System Architecture", desc: "Designing scalable platforms and normalized databases" },
      { name: "Teamwork", desc: "Collaborating in Agile groups for full-stack projects" }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-surface">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-textMain">Skills & Expertise</h2>
      
      <div className="grid lg:grid-cols-2 gap-12">
        {skillsData.map((skillGroup, idx) => (
          <div key={idx} className="bg-surface/30 p-8 rounded-2xl border border-surface">
            <h3 className="text-2xl font-bold mb-6 text-primary">{skillGroup.category}</h3>
            <div className="space-y-6">
              {skillGroup.items.map((skill, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <h4 className="text-lg font-medium text-textMain mb-1">{skill.name}</h4>
                  <p className="text-textMuted text-sm">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
