import React from 'react';
import { Cloud, Code, Database, Brain, Cpu, Check } from 'lucide-react';

const skillGroups = [
  {
    id: 'backend',
    title: 'Backend & Database',
    icon: Database,
    badge: 'API',
    description: 'Thiết kế API, cơ sở dữ liệu và logic nghiệp vụ theo mô hình thực tế.',
    tools: ['Node.js', 'Express', 'MySQL', 'REST API', 'JWT', 'Microservices'],
    highlights: ['3NF', 'Auth', 'Scalable Logic']
  },
  {
    id: 'frontend',
    title: 'Frontend & UX',
    icon: Code,
    badge: 'UI',
    description: 'Tạo giao diện rõ ràng, phản hồi nhanh và thân thiện với người dùng.',
    tools: ['React', 'Tailwind', 'HTML5', 'CSS3', 'Figma', 'Responsive UI'],
    highlights: ['User-first', 'Clean UI', 'Mobile-ready']
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    icon: Cloud,
    badge: 'AWS',
    description: 'Thiết kế hạ tầng an toàn, mở rộng và dễ quản lý trên nền tảng AWS.',
    tools: ['AWS VPC', 'EC2', 'RDS', 'Security Groups', 'Docker', 'Transit Gateway'],
    highlights: ['Multi-VPC', 'Routing', 'Cloud Security']
  },
  {
    id: 'ai',
    title: 'AI & Computer Vision',
    icon: Brain,
    badge: 'ML',
    description: 'Xây dựng mô hình AI cho nhận diện và phân tích hình ảnh thời gian thực.',
    tools: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MTCNN', 'CNN'],
    highlights: ['88.5% Accuracy', 'Image Pipelines', 'Realtime Vision']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="mx-auto max-w-6xl border-t border-[#E3DCCF] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#E3DCCF] bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A88A5A]">
          <Cpu size={14} />
          <span>Kỹ năng</span>
        </div>
        <h2 className="text-3xl font-bold tracking-[-0.04em] text-[#171717] sm:text-4xl">
          Hệ sinh thái kỹ thuật mà tôi đang vận hành
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div
              key={group.id}
              className="rounded-[24px] border border-[#E3DCCF] bg-[#FFFDF9] p-5 shadow-[0_12px_28px_rgba(23,23,23,0.03)] transition-all hover:border-[#A88A5A]"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] text-[#A88A5A]">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-[#171717]">{group.title}</h3>
                </div>
                <span className="rounded-full border border-[#E3DCCF] bg-[#F5F1EA] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D6946]">
                  {group.badge}
                </span>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-[#5F5A52]">{group.description}</p>

              <div className="flex flex-wrap gap-2">
                {group.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-[#E3DCCF] bg-[#F5F1EA] px-2.5 py-1.5 text-[11px] font-medium text-[#171717]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E3DCCF] pt-4 text-[11px]">
                <span className="mr-1 text-[#5F5A52]">Focus:</span>
                {group.highlights.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 rounded-full border border-[#E3DCCF] bg-[#FFFDF9] px-2 py-1 text-[#7D6946]">
                    <Check size={10} className="text-[#A88A5A]" />
                    {item}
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
