import React from 'react';
import { BookOpen, GraduationCap, Award, Terminal } from 'lucide-react';
import { personalInfo } from '../data/projects';

const About = () => {
  return (
    <section id="about" className="mx-auto max-w-6xl border-t border-[#E3DCCF] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#E3DCCF] bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A88A5A]">
          <BookOpen size={14} />
          <span>Giới thiệu</span>
        </div>
        <h2 className="text-3xl font-bold tracking-[-0.04em] text-[#171717] sm:text-4xl">
          Kỹ sư phần mềm với tư duy sản phẩm và kỹ thuật rõ ràng
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 text-base leading-relaxed text-[#5F5A52]">
          <p>
            Tôi là <strong className="text-[#171717]">{personalInfo.name}</strong>, đang học chuyên ngành Công nghệ Thông tin tại <strong className="text-[#171717]">{personalInfo.education.school}</strong>, trong lĩnh vực {personalInfo.education.faculty}.
          </p>
          <p>
            Với GPA <strong className="text-[#171717]">{personalInfo.education.gpa4}</strong> và xếp loại <strong className="text-[#171717]">{personalInfo.education.rank}</strong>, tôi luôn tìm cách kết hợp nền tảng học thuật với thực chiến qua các dự án thực tế.
          </p>
          <p>
            Tôi tập trung vào phát triển hệ thống web, backend và hạ tầng AWS, cùng một số bài toán AI ứng dụng, với mục tiêu xây dựng sản phẩm bền vững, dễ mở rộng và có giá trị thực tiễn.
          </p>

          <div className="rounded-2xl border border-[#E3DCCF] bg-[#FFFDF9] p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] text-[#A88A5A]">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#171717]">{personalInfo.education.school}</h3>
                <p className="text-xs text-[#5F5A52]">{personalInfo.education.faculty}</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] p-3">
                <div className="text-[11px] uppercase tracking-[0.12em] text-[#5F5A52]">GPA</div>
                <div className="mt-1 text-sm font-bold text-[#171717]">{personalInfo.education.gpa4}</div>
              </div>
              <div className="rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] p-3">
                <div className="text-[11px] uppercase tracking-[0.12em] text-[#5F5A52]">Học lực</div>
                <div className="mt-1 flex items-center gap-1 text-sm font-bold text-[#7D6946]">
                  <Award size={14} className="text-[#A88A5A]" />
                  {personalInfo.education.rank}
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="rounded-[28px] border border-[#E3DCCF] bg-[#FFFDF9] p-5 shadow-[0_18px_40px_rgba(23,23,23,0.04)] lg:sticky lg:top-24 lg:h-fit">
          <div className="mb-5 flex items-center gap-4 border-b border-[#E3DCCF] pb-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A88A5A] text-2xl font-black text-white">
              T
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#171717]">{personalInfo.name}</h3>
              <p className="text-xs uppercase tracking-[0.1em] text-[#A88A5A]">{personalInfo.title}</p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-[#5F5A52]">
            <div className="flex items-center justify-between border-b border-[#E3DCCF] pb-2">
              <span>Chuyên ngành</span>
              <span className="font-medium text-[#171717]">CNTT & AI</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#E3DCCF] pb-2">
              <span>GPA</span>
              <span className="font-medium text-[#171717]">{personalInfo.education.gpa4}</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#E3DCCF] pb-2">
              <span>Thời gian</span>
              <span className="font-medium text-[#171717]">{personalInfo.education.period}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Địa điểm</span>
              <span className="font-medium text-[#171717]">{personalInfo.contact.location}</span>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] p-3">
            <div className="flex items-center gap-3 text-sm text-[#5F5A52]">
              <Terminal size={18} className="text-[#A88A5A]" />
              <span>Sẵn sàng cộng tác với các dự án phần mềm, cloud và AI.</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default About;
