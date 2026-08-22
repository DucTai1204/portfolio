import React from 'react';
import { ArrowRight, Mail, Terminal, Download } from 'lucide-react';
import { personalInfo } from '../data/projects';

const Hero = () => {
  const cvUrl = `${import.meta.env.BASE_URL || '/'}CV_LeDucTai.docx`;

  return (
    <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-4xl">
        {/* Clean Engineering Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCFBF8] border border-[#DDD9D0] text-[#A88A5A] text-xs font-semibold uppercase tracking-wider mb-6 shadow-2xs">
          <Terminal size={14} className="text-[#A88A5A]" />
          <span>Software Engineer — Cloud & Artificial Intelligence</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-[#171717] leading-tight tracking-tight">
          Xin chào, tôi là <span className="text-[#A88A5A]">{personalInfo.name}</span>
        </h1>

        {/* Roles & Competencies Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {personalInfo.subtitles.map((sub, idx) => (
            <span 
              key={idx} 
              className="bg-[#FCFBF8] text-[#6F6B63] border border-[#DDD9D0] px-3.5 py-1 rounded-lg text-xs sm:text-sm font-medium shadow-2xs"
            >
              {sub}
            </span>
          ))}
        </div>

        {/* Bio paragraph */}
        <p className="text-base sm:text-lg text-[#6F6B63] mb-10 max-w-3xl leading-relaxed">
          {personalInfo.bio} Dưới đây là các dự án tiêu biểu tôi đã nghiên cứu và phát triển, bao gồm các ứng dụng web full-stack, mô hình trí tuệ nhân tạo và kiến trúc hạ tầng điện toán đám mây.
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3.5 mb-14">
          <a 
            href="#projects" 
            className="inline-flex items-center justify-center gap-2 bg-[#A88A5A] hover:bg-[#80683F] text-[#FCFBF8] px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm cursor-pointer"
          >
            <span>Khám Phá Dự Án</span>
            <ArrowRight size={16} />
          </a>
          <a 
            href={cvUrl}
            download="CV_LeDucTai.docx"
            className="inline-flex items-center justify-center gap-2 bg-[#FCFBF8] hover:bg-[#ECE8DE] border border-[#DDD9D0] text-[#171717] px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-2xs cursor-pointer"
          >
            <Download size={16} className="text-[#A88A5A]" />
            <span>Tải CV (Word)</span>
          </a>
          <a 
            href="#contact" 
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-[#ECE8DE]/60 text-[#6F6B63] hover:text-[#171717] px-5 py-3 rounded-xl font-medium text-sm transition-all cursor-pointer"
          >
            <Mail size={16} />
            <span>Liên Hệ</span>
          </a>
        </div>

        {/* Refined Highlights & Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {personalInfo.highlights.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-[#FCFBF8] border border-[#DDD9D0] p-4 sm:p-5 rounded-xl flex flex-col justify-between shadow-2xs hover:border-[#A88A5A]/60 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight font-display">
                {item.value}
              </div>
              <div className="mt-2">
                <div className="text-xs sm:text-sm font-semibold text-[#171717] leading-snug">
                  {item.label}
                </div>
                <div className="text-[11px] text-[#6F6B63] mt-0.5 leading-tight">
                  {item.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
