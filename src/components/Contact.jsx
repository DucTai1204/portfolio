import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send } from 'lucide-react';
import { personalInfo } from '../data/projects';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#DDD9D0]">
      <div className="bg-[#FCFBF8] border border-[#DDD9D0] rounded-2xl p-8 sm:p-12 max-w-4xl mx-auto shadow-xs">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F7F5EF] border border-[#DDD9D0] text-[#A88A5A] text-xs font-semibold uppercase tracking-wider mb-4 shadow-2xs">
            <Send size={14} className="text-[#A88A5A]" /> Sẵn Sàng Kết Nối
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#171717]">
            Liên Hệ & Hợp Tác Kỹ Thuật
          </h2>
          <p className="text-base text-[#6F6B63] leading-relaxed">
            Tôi luôn hào hứng trao đổi về các cơ hội phát triển phần mềm, kiến trúc đám mây AWS hoặc triển khai các giải pháp AI thực tế.
          </p>
        </div>

        {/* Contact Action Box */}
        <div className="bg-[#F7F5EF] border border-[#DDD9D0] rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-lg bg-[#FCFBF8] border border-[#DDD9D0] text-[#A88A5A] flex items-center justify-center shrink-0 shadow-2xs">
              <Mail size={22} />
            </div>
            <div>
              <div className="text-xs text-[#6F6B63]">Địa chỉ Email chính thức:</div>
              <div className="text-base sm:text-lg font-bold text-[#171717] font-mono">{personalInfo.contact.email}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleCopyEmail}
              className="flex-1 sm:flex-none px-4 py-2.5 bg-[#FCFBF8] hover:bg-[#ECE8DE] border border-[#DDD9D0] text-[#171717] text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-[#80683F]" />
                  <span className="text-[#80683F]">Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>Sao chép Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="flex-1 sm:flex-none px-5 py-2.5 bg-[#A88A5A] hover:bg-[#80683F] text-[#FCFBF8] text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Send size={15} /> Gửi Mail
            </a>
          </div>
        </div>

        {/* Additional Links & Location */}
        <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-[#DDD9D0] text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3 bg-[#F7F5EF] p-3.5 rounded-lg border border-[#DDD9D0]">
            <MapPin size={18} className="text-[#A88A5A] shrink-0" />
            <span className="text-xs text-[#6F6B63]">{personalInfo.contact.location}</span>
          </div>

          <a 
            href={personalInfo.contact.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center sm:justify-start gap-3 bg-[#F7F5EF] hover:bg-[#ECE8DE] p-3.5 rounded-lg border border-[#DDD9D0] transition-colors group"
          >
            <svg className="w-[18px] h-[18px] text-[#171717] group-hover:text-[#A88A5A] shrink-0 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <span className="text-xs text-[#6F6B63] group-hover:text-[#171717] font-mono">GitHub / DucTai1204</span>
          </a>

          <div className="flex items-center justify-center sm:justify-start gap-3 bg-[#F7F5EF] p-3.5 rounded-lg border border-[#DDD9D0]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A88A5A] shrink-0"></span>
            <span className="text-xs text-[#80683F] font-medium">Sẵn sàng nhận dự án mới</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
