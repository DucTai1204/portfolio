import React from 'react';
import { BookOpen, Terminal, CheckCircle2, GraduationCap, Award } from 'lucide-react';
import { personalInfo } from '../data/projects';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#DDD9D0]">
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Text & Philosophy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCFBF8] border border-[#DDD9D0] text-[#A88A5A] text-xs font-semibold uppercase tracking-wider shadow-xs">
            <BookOpen size={14} /> Giới Thiệu Bản Thân
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-[#171717]">
            Kỹ Sư Phần Mềm Đam Mê Đám Mây & AI
          </h2>

          <div className="space-y-4 text-[#6F6B63] text-base leading-relaxed">
            <p>
              Tôi là <strong className="text-[#171717]">{personalInfo.name}</strong>, hiện đang theo học chuyên ngành Công nghệ Thông tin tại <strong className="text-[#171717]">{personalInfo.education.school}</strong>, trực thuộc {personalInfo.education.faculty}.
            </p>
            <p>
              Với điểm học tập tích lũy <strong className="text-[#171717]">GPA {personalInfo.education.gpa4} (Thang 10: {personalInfo.education.gpa10} - {personalInfo.education.rank})</strong>, tôi luôn duy trì tinh thần học tập nghiêm túc, kết hợp lý thuyết nền tảng vững chắc với việc trực tiếp nghiên cứu, lập trình và xây dựng các dự án công nghệ thực tế.
            </p>
            <p>
              Định hướng chuyên môn của tôi tập trung vào việc phát triển hệ thống web mở rộng, kiến trúc hạ tầng đám mây <strong className="text-[#171717]">AWS (Multi-VPC, Peering, EC2, RDS)</strong> và ứng dụng <strong className="text-[#171717]">Trí tuệ nhân tạo (Computer Vision, Deep Learning CNN, AI Proctoring)</strong>.
            </p>
          </div>

          {/* Education Highlight Card */}
          <div className="bg-[#FCFBF8] border border-[#DDD9D0] p-5 rounded-2xl shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#F7F5EF] border border-[#DDD9D0] text-[#A88A5A] flex items-center justify-center">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#171717]">{personalInfo.education.school}</h3>
                <p className="text-xs text-[#6F6B63]">{personalInfo.education.faculty} ({personalInfo.education.period})</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-[#DDD9D0]">
              <div className="bg-[#F7F5EF] p-3 rounded-lg border border-[#DDD9D0]">
                <span className="text-xs text-[#6F6B63] block">Điểm tích lũy GPA:</span>
                <span className="text-sm font-bold text-[#171717]">{personalInfo.education.gpa4} <span className="text-xs font-normal text-[#6F6B63]">({personalInfo.education.gpa10})</span></span>
              </div>
              <div className="bg-[#F7F5EF] p-3 rounded-lg border border-[#DDD9D0]">
                <span className="text-xs text-[#6F6B63] block">Xếp loại học lực:</span>
                <span className="text-sm font-bold text-[#80683F] flex items-center gap-1">
                  <Award size={15} className="text-[#A88A5A]" /> {personalInfo.education.rank}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Card */}
        <div className="lg:col-span-5">
          <div className="bg-[#FCFBF8] border border-[#DDD9D0] rounded-2xl p-6 sm:p-8 shadow-xs sticky top-24">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#DDD9D0]">
              <div className="w-16 h-16 rounded-xl bg-[#A88A5A] flex items-center justify-center text-[#FCFBF8] font-black text-2xl shadow-sm">
                T
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#171717]">{personalInfo.name}</h3>
                <p className="text-xs text-[#80683F] font-medium mt-0.5">{personalInfo.title}</p>
                <p className="text-xs text-[#6F6B63] mt-0.5">{personalInfo.education.school}</p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex justify-between py-1.5 border-b border-[#DDD9D0]">
                <span className="text-[#6F6B63]">Chuyên ngành:</span>
                <span className="text-[#171717] font-medium">CNTT, Robot & Trí tuệ Nhân tạo</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#DDD9D0]">
                <span className="text-[#6F6B63]">Điểm số GPA:</span>
                <span className="text-[#171717] font-bold">{personalInfo.education.gpa4} ({personalInfo.education.gpa10})</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#DDD9D0]">
                <span className="text-[#6F6B63]">Thời gian đào tạo:</span>
                <span className="text-[#171717] font-medium">{personalInfo.education.period}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#DDD9D0]">
                <span className="text-[#6F6B63]">Địa điểm:</span>
                <span className="text-[#171717] font-medium">{personalInfo.contact.location}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#6F6B63]">Email liên hệ:</span>
                <span className="text-[#80683F] font-mono font-medium">{personalInfo.contact.email}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#DDD9D0]">
              <div className="p-3.5 bg-[#F7F5EF] rounded-lg border border-[#DDD9D0] flex items-center gap-3">
                <Terminal size={18} className="text-[#A88A5A] shrink-0" />
                <span className="text-xs text-[#6F6B63]">
                  Sẵn sàng tham gia các dự án phát triển phần mềm, kiến trúc đám mây và ứng dụng AI.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
