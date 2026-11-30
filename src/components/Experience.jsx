import React from 'react';
import { GraduationCap, Briefcase, Award, Calendar } from 'lucide-react';

const timelineData = [
  {
    icon: GraduationCap,
    period: '2022 - 2026',
    title: 'Sinh viên ngành CNTT, Robot & AI',
    organization: 'Trường Đại học Bình Dương',
    description: 'Học tập chuyên sâu về phần mềm, AI, thị giác máy tính và kiến trúc cloud, đồng thời tham gia nhiều dự án thực tiễn.',
    tags: ['Software Engineering', 'AI', 'Cloud']
  },
  {
    icon: Award,
    period: '2024 - 2025',
    title: 'Trưởng nhóm & kỹ sư phát triển dự án trọng điểm',
    organization: 'Khoa CNTT - BDU',
    description: 'Lên kế hoạch, thiết kế kiến trúc và hoàn thiện các dự án lớn về web, AI, cloud và blockchain.',
    tags: ['Microservices', 'AWS', 'Deep Learning', 'Blockchain']
  },
  {
    icon: Briefcase,
    period: '2024 - hiện tại',
    title: 'Freelance Software & Cloud Engineer',
    organization: 'Dự án độc lập',
    description: 'Tư vấn và phát triển sản phẩm theo yêu cầu, đồng thời xây dựng hạ tầng và giải pháp kỹ thuật hiệu quả.',
    tags: ['Full-stack', 'Cloud', 'Database']
  }
];

const Experience = () => {
  return (
    <section id="experience" className="mx-auto max-w-6xl border-t border-[#E3DCCF] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#E3DCCF] bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A88A5A]">
          <Calendar size={14} />
          <span>Hành trình</span>
        </div>
        <h2 className="text-3xl font-bold tracking-[-0.04em] text-[#171717] sm:text-4xl">
          Học vấn và quá trình thực chiến
        </h2>
      </div>

      <div className="max-w-4xl space-y-5">
        {timelineData.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="rounded-[24px] border border-[#E3DCCF] bg-[#FFFDF9] p-5 shadow-[0_12px_28px_rgba(23,23,23,0.03)] sm:p-6"
            >
              <div className="flex gap-4 sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] text-[#A88A5A]">
                  <Icon size={20} />
                </div>

                <div className="flex-1">
                  <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-lg font-bold text-[#171717]">{item.title}</h3>
                    <span className="rounded-full border border-[#E3DCCF] bg-[#F5F1EA] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D6946]">
                      {item.period}
                    </span>
                  </div>

                  <div className="mb-3 text-sm font-medium text-[#A88A5A]">{item.organization}</div>
                  <p className="text-sm leading-relaxed text-[#5F5A52]">{item.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="rounded-full border border-[#E3DCCF] bg-[#F5F1EA] px-2.5 py-1 text-[11px] text-[#5F5A52]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;
