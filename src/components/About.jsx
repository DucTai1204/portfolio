import React from 'react';
import { BookOpen, Terminal, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/projects';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#DDD9D0]">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Text & Philosophy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCFBF8] border border-[#DDD9D0] text-[#A88A5A] text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs">
            <BookOpen size={14} /> Giới Thiệu Bản Thân
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-[#171717]">
            Kỹ Sư Phần Mềm Đam Mê Đám Mây & AI
          </h2>

          <div className="space-y-4 text-[#6F6B63] text-base leading-relaxed">
            <p>
              Tôi là <strong className="text-[#171717]">{personalInfo.name}</strong>, hiện đang theo học chuyên ngành Công nghệ Thông tin tại <strong className="text-[#171717]">{personalInfo.education.school}</strong>, trực thuộc {personalInfo.education.faculty}.
            </p>
            <p>
              Trong suốt quá trình học tập và phát triển, tôi định hướng hoàn thiện kỹ năng toàn diện từ xây dựng giao diện người dùng tối ưu (HCI & Frontend), thiết kế hệ thống backend xử lý dữ liệu chuẩn hóa, đến triển khai hạ tầng mạng trên nền tảng đám mây <strong className="text-[#171717]">AWS (Multi-VPC, Peering, EC2, RDS)</strong> và ứng dụng <strong className="text-[#171717]">Trí tuệ nhân tạo (Computer Vision, CNN, AI Proctoring)</strong>.
            </p>
            <p>
              Tôi luôn đề cao tính thực tiễn và tính kỷ luật trong kỹ thuật: mọi sản phẩm đều có cấu trúc rõ ràng, mã nguồn tối ưu và trải nghiệm người dùng liền mạch.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            <div className="bg-[#FCFBF8] border border-[#DDD9D0] p-4 rounded-xl shadow-xs">
              <div className="flex items-center gap-2 text-[#171717] font-bold text-sm mb-1">
                <CheckCircle2 size={16} className="text-[#A88A5A]" />
                <span>Hạ Tầng Đám Mây AWS</span>
              </div>
              <p className="text-xs text-[#6F6B63]">
                Thiết kế VPC, Peering, Route Tables, Transit Gateway, bảo mật SG & EC2.
              </p>
            </div>

            <div className="bg-[#FCFBF8] border border-[#DDD9D0] p-4 rounded-xl shadow-xs">
              <div className="flex items-center gap-2 text-[#171717] font-bold text-sm mb-1">
                <CheckCircle2 size={16} className="text-[#A88A5A]" />
                <span>Trí Tuệ Nhân Tạo & Deep Learning</span>
              </div>
              <p className="text-xs text-[#6F6B63]">
                Mạng nơ-ron CNN, MTCNN tiền xử lý khuôn mặt, AI Proctoring thời gian thực.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Card */}
        <div className="lg:col-span-5">
          <div className="bg-[#FCFBF8] border border-[#DDD9D0] rounded-2xl p-6 sm:p-8 shadow-xs">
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
              <div className="p-3 bg-[#F7F5EF] rounded-lg border border-[#DDD9D0] flex items-center gap-3">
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
