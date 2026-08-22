import React, { useState } from 'react';
import { Cloud, Code, Database, Brain, Cpu, Check, Sparkles, Server, Layout, Shield } from 'lucide-react';

const skillGroups = [
  {
    id: 'cloud',
    title: 'Điện Toán Đám Mây & Hạ Tầng AWS',
    icon: Cloud,
    badge: 'AWS & DevOps',
    description: 'Thiết kế mạng phân vùng, định tuyến an toàn và tự động hóa hệ thống máy chủ.',
    tools: [
      { name: 'AWS VPC Multi-VPC', tag: 'Core Network' },
      { name: 'VPC Peering', tag: 'Routing' },
      { name: 'Transit Gateway', tag: 'Inter-VPC' },
      { name: 'AWS EC2', tag: 'Compute' },
      { name: 'AWS RDS MySQL', tag: 'Cloud DB' },
      { name: 'Docker', tag: 'Container' },
      { name: 'Security Groups', tag: 'Firewall' },
      { name: 'IIS Server', tag: 'Web Host' },
      { name: 'PowerShell', tag: 'Scripting' }
    ],
    highlights: ['Multi-VPC Architecture', 'Cross-VPC Peering', 'Cloud Database HA']
  },
  {
    id: 'ai',
    title: 'Trí Tuệ Nhân Tạo & Deep Learning',
    icon: Brain,
    badge: 'AI & Computer Vision',
    description: 'Mô hình mạng nơ-ron tích chập và thị giác máy tính nhận diện thời gian thực.',
    tools: [
      { name: 'Python', tag: 'Language' },
      { name: 'TensorFlow', tag: 'Framework' },
      { name: 'Keras', tag: 'Deep Learning' },
      { name: 'OpenCV', tag: 'Vision' },
      { name: 'MTCNN', tag: 'Face Detection' },
      { name: 'Custom CNN', tag: 'Architecture' },
      { name: 'Data Augmentation', tag: 'Preprocessing' },
      { name: 'AI Proctoring', tag: 'Realtime' },
      { name: 'Matplotlib', tag: 'Analytics' }
    ],
    highlights: ['88.5% Accuracy CNN', 'MTCNN Face Crop Pipeline', 'Anti-Overfitting']
  },
  {
    id: 'backend',
    title: 'Phát Triển Backend & Cơ Sở Dữ Liệu',
    icon: Database,
    badge: 'Backend & SQL',
    description: 'Kiến trúc API tốc độ cao, chuẩn hóa cơ sở dữ liệu và lưu vết chuỗi khối.',
    tools: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'Framework' },
      { name: 'MySQL (3NF)', tag: 'Relational DB' },
      { name: 'RESTful API', tag: 'Protocol' },
      { name: 'Microservices', tag: 'Architecture' },
      { name: 'Smart Contracts', tag: 'Blockchain' },
      { name: 'UUID Generator', tag: 'Security' },
      { name: 'JWT Auth', tag: 'Security' },
      { name: 'QR Code Generator', tag: 'Utility' }
    ],
    highlights: ['3NF Normalization', 'UUID Verification', 'Role-Based Access Control']
  },
  {
    id: 'frontend',
    title: 'Giao Diện & Trải Nghiệm Người Dùng (HCI)',
    icon: Code,
    badge: 'Frontend & UX',
    description: 'Xây dựng giao diện web phản hồi nhanh, tối ưu luồng thao tác và thiết kế phẳng.',
    tools: [
      { name: 'React.js', tag: 'SPA Library' },
      { name: 'JavaScript ES6+', tag: 'Language' },
      { name: 'Tailwind CSS', tag: 'Styling' },
      { name: 'HTML5 / CSS3', tag: 'Markup' },
      { name: 'Figma', tag: 'UI Wireframing' },
      { name: 'HCI Principles', tag: 'User Research' },
      { name: 'User Flow Design', tag: 'UX Flow' },
      { name: 'Responsive Layout', tag: 'Mobile-first' }
    ],
    highlights: ['Component-Driven UI', 'User-Centered Design', 'High Accessibility']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#DDD9D0]">
      {/* Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCFBF8] border border-[#DDD9D0] text-[#A88A5A] text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs">
          <Cpu size={14} /> Năng Lực Chuyên Môn
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#171717]">
          Hệ Sinh Thái Kỹ Năng & Công Nghệ
        </h2>
        <p className="text-[#6F6B63] text-base sm:text-lg max-w-3xl leading-relaxed">
          Tập hợp các công nghệ và giải pháp kỹ thuật tôi sử dụng trực tiếp để xây dựng các sản phẩm phần mềm, mô hình AI và kiến trúc đám mây.
        </p>
      </div>
      
      {/* Visual Bento Grid of Skill Groups */}
      <div className="grid md:grid-cols-2 gap-6">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div 
              key={group.id} 
              className="bg-[#FCFBF8] border border-[#DDD9D0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:border-[#A88A5A]/70 transition-all group"
            >
              <div>
                {/* Card Top Title & Badge */}
                <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-[#DDD9D0]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F7F5EF] border border-[#DDD9D0] text-[#A88A5A] flex items-center justify-center group-hover:bg-[#A88A5A] group-hover:text-[#FCFBF8] transition-colors shadow-2xs">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#171717]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 bg-[#F7F5EF] border border-[#DDD9D0] text-[#80683F] text-[11px] font-semibold rounded-md shrink-0">
                    {group.badge}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#6F6B63] mb-5 leading-relaxed">
                  {group.description}
                </p>

                {/* Visual Tool Pills Grid */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {group.tools.map((tool, idx) => (
                    <div 
                      key={idx}
                      className="inline-flex items-center gap-1.5 bg-[#F7F5EF] hover:bg-[#ECE8DE] border border-[#DDD9D0] px-3 py-1.5 rounded-lg text-xs font-medium text-[#171717] transition-colors shadow-2xs"
                    >
                      <span className="font-semibold text-[#171717]">{tool.name}</span>
                      <span className="text-[10px] text-[#A88A5A] bg-[#FCFBF8] px-1.5 py-0.5 rounded border border-[#DDD9D0]">
                        {tool.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Strengths Highlights Bottom Strip */}
              <div className="pt-4 border-t border-[#DDD9D0] flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[#6F6B63] text-[11px] font-medium">Trọng tâm:</span>
                {group.highlights.map((hl, i) => (
                  <span 
                    key={i} 
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#80683F] bg-[#FCFBF8] px-2 py-0.5 rounded border border-[#DDD9D0]"
                  >
                    <Check size={11} className="text-[#A88A5A]" />
                    {hl}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
