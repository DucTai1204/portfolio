import React from 'react';
import { GraduationCap, Briefcase, Award, Calendar } from 'lucide-react';

const timelineData = [
  {
    type: 'education',
    icon: GraduationCap,
    period: '2022 - 2026',
    title: 'Sinh Viên Ngành CNTT, Robot & Trí Tuệ Nhân Tạo',
    organization: 'Trường Đại Học Bình Dương',
    description: 'Chương trình đào tạo chuyên sâu về Công nghệ phần mềm, Trí tuệ nhân tạo, Thị giác máy tính và Kiến trúc mạng đám mây. Tham gia phát triển các dự án thực tế và đạt thành tích cao trong các học phần chuyên đề.',
    tags: ['Khoa CNTT, Robot & AI', 'Bình Dương University', 'Software Engineering & AI']
  },
  {
    type: 'projects',
    icon: Award,
    period: '2024 - 2025',
    title: 'Trưởng Nhóm & Kỹ Sư Phát Triển Các Dự Án Trọng Điểm',
    organization: 'Khoa Công nghệ Thông tin - BDU',
    description: 'Trực tiếp lên kế hoạch, thiết kế kiến trúc và hoàn thiện 6 hệ thống lớn: Nền tảng học tập & chứng chỉ số AI Edu-Cert, Sàn TMĐT Tech-Cart, Hệ thống nhận diện khuôn mặt MTCNN/CNN, Truy xuất nguồn gốc nông sản Blockchain, Hạ tầng mạng AWS Multi-VPC và Hệ thống quản lý trường học THCS.',
    tags: ['Microservices', 'AWS Cloud', 'Deep Learning', 'Blockchain']
  },
  {
    type: 'work',
    icon: Briefcase,
    period: '2024 - Hiện tại',
    title: 'Freelance Software & Cloud Engineer',
    organization: 'Dự Án Độc Lập & Khách Hàng',
    description: 'Tư vấn giải pháp và phát triển ứng dụng web theo yêu cầu. Thiết lập máy chủ và hạ tầng đám mây an toàn, đảm bảo tính mở rộng và khả năng bảo mật cao.',
    tags: ['Full-stack Web', 'Cloud Infrastructure', 'Database Optimization']
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#DDD9D0]">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FCFBF8] border border-[#DDD9D0] text-[#A88A5A] text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs">
          <Calendar size={14} /> Hành Trình Phát Triển
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#171717]">
          Học Vấn & Quá Trình Thực Chiến
        </h2>
        <p className="text-[#6F6B63] text-base sm:text-lg max-w-3xl leading-relaxed">
          Quá trình trau dồi kiến thức bài bản tại Đại học Bình Dương kết hợp với kinh nghiệm triển khai dự án công nghệ thực tế.
        </p>
      </div>
      
      <div className="max-w-4xl space-y-6">
        {timelineData.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div 
              key={idx} 
              className="bg-[#FCFBF8] border border-[#DDD9D0] rounded-xl p-6 relative flex flex-col sm:flex-row gap-5 shadow-xs"
            >
              <div className="shrink-0">
                <div className="w-12 h-12 rounded-xl bg-[#F7F5EF] border border-[#DDD9D0] text-[#A88A5A] flex items-center justify-center">
                  <Icon size={22} />
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-lg font-bold text-[#171717]">
                    {item.title}
                  </h3>
                  <span className="px-2.5 py-1 bg-[#F7F5EF] text-[#80683F] border border-[#DDD9D0] text-xs font-semibold rounded-md">
                    {item.period}
                  </span>
                </div>

                <div className="text-sm font-medium text-[#A88A5A] mb-3">
                  {item.organization}
                </div>

                <p className="text-sm text-[#6F6B63] leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="text-xs text-[#6F6B63] bg-[#F7F5EF] px-2.5 py-0.5 rounded border border-[#DDD9D0]"
                    >
                      {tag}
                    </span>
                  ))}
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
