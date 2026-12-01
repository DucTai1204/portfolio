import React from 'react';
import { ArrowRight, Mail, Terminal, Download } from 'lucide-react';
import { personalInfo } from '../data/projects';

const Hero = () => {
  const cvUrl = `${import.meta.env.BASE_URL || '/'}CV_LeDucTai.docx`;

  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-36">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E3DCCF] bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A88A5A] shadow-sm">
            <Terminal size={14} />
            <span>Software Engineer · Web & Cloud</span>
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-[-0.05em] text-[#171717] sm:text-5xl lg:text-6xl">
            Xin chào, tôi là <span className="text-[#A88A5A]">{personalInfo.name}</span>
          </h1>

          <div className="mt-5 flex flex-wrap gap-2">
            {personalInfo.subtitles.map((sub, idx) => (
              <span
                key={idx}
                className="rounded-full border border-[#E3DCCF] bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#5F5A52]"
              >
                {sub}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5F5A52] sm:text-lg">
            {personalInfo.bio} Tôi tập trung vào phát triển hệ thống web và backend, kiến trúc cloud, bên cạnh đó ứng dụng AI vào những bài toán cụ thể.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A88A5A] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#7D6946]"
            >
              <span>Khám phá dự án</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={cvUrl}
              download="CV_LeDucTai.docx"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E3DCCF] bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-[#171717] hover:bg-[#F0E9DF]"
            >
              <Download size={16} className="text-[#A88A5A]" />
              <span>Tải CV</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[#5F5A52] hover:bg-[#F0E9DF] hover:text-[#171717]"
            >
              <Mail size={16} />
              <span>Liên hệ</span>
            </a>
          </div>
        </div>

        <div className="rounded-[28px] border border-[#E3DCCF] bg-[#FFFDF9] p-5 shadow-[0_20px_50px_rgba(23,23,23,0.04)] sm:p-6">
          <div className="mb-6 flex items-center justify-between border-b border-[#E3DCCF] pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#A88A5A]">Profile</p>
              <h2 className="mt-1 text-2xl font-bold text-[#171717]">Tài</h2>
            </div>
            <div className="rounded-full bg-[#F5F1EA] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7D6946]">
              Available
            </div>
          </div>

          <div className="space-y-4 text-sm text-[#5F5A52]">
            <div className="flex items-center justify-between rounded-xl bg-[#F5F1EA] px-3 py-2.5">
              <span>Focus</span>
              <span className="font-semibold text-[#171717]">Web + Backend + Cloud</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#F5F1EA] px-3 py-2.5">
              <span>School</span>
              <span className="font-semibold text-[#171717]">BDU</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#F5F1EA] px-3 py-2.5">
              <span>GPA</span>
              <span className="font-semibold text-[#171717]">3.34 / 4.0</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {personalInfo.highlights.slice(0, 4).map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-[#E3DCCF] bg-[#F5F1EA] p-3">
                <div className="text-2xl font-bold tracking-[-0.05em] text-[#171717]">{item.value}</div>
                <div className="mt-1 text-[11px] font-medium text-[#5F5A52]">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
