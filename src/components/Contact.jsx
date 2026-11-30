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
    <section id="contact" className="mx-auto max-w-6xl border-t border-[#E3DCCF] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-[28px] border border-[#E3DCCF] bg-[#FFFDF9] p-6 shadow-[0_18px_42px_rgba(23,23,23,0.04)] sm:p-8 lg:p-10">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#E3DCCF] bg-[#F5F1EA] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A88A5A]">
            <Send size={14} />
            <span>Sẵn sàng kết nối</span>
          </div>
          <h2 className="text-3xl font-bold tracking-[-0.04em] text-[#171717] sm:text-4xl">
            Liên hệ và cộng tác kỹ thuật
          </h2>
        </div>

        <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E3DCCF] bg-[#F5F1EA] p-5 sm:flex-row">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E3DCCF] bg-[#FFFDF9] text-[#A88A5A]">
              <Mail size={22} />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.12em] text-[#5F5A52]">Email</div>
              <div className="text-base font-bold text-[#171717]">{personalInfo.contact.email}</div>
            </div>
          </div>

          <div className="flex w-full gap-2 sm:w-auto">
            <button
              onClick={handleCopyEmail}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E3DCCF] bg-[#FFFDF9] px-4 py-2.5 text-sm font-medium text-[#171717] hover:bg-[#F0E9DF]"
            >
              {copied ? <Check size={16} className="text-[#7D6946]" /> : <Copy size={16} />}
              <span>{copied ? 'Đã sao chép' : 'Sao chép'}</span>
            </button>

            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#A88A5A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#7D6946]"
            >
              <Send size={15} />
              <span>Gửi mail</span>
            </a>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="flex items-center justify-center gap-3 rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] p-3.5 text-sm text-[#5F5A52] sm:justify-start">
            <MapPin size={18} className="text-[#A88A5A]" />
            <span>{personalInfo.contact.location}</span>
          </div>

          <a
            href={personalInfo.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] p-3.5 text-sm text-[#5F5A52] transition-colors hover:bg-[#F0E9DF] sm:justify-start"
          >
            <svg className="h-[18px] w-[18px] fill-current text-[#171717]" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <span>GitHub</span>
          </a>

          <div className="flex items-center justify-center gap-3 rounded-xl border border-[#E3DCCF] bg-[#F5F1EA] p-3.5 text-sm text-[#7D6946] sm:justify-start">
            <span className="h-2.5 w-2.5 rounded-full bg-[#A88A5A]" />
            <span>Đang mở nhận dự án mới</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
