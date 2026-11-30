import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';
import { personalInfo } from '../data/projects';

const navLinks = [
  { name: 'Giới thiệu', href: '#about' },
  { name: 'Dự án', href: '#projects' },
  { name: 'Kỹ năng', href: '#skills' },
  { name: 'Kinh nghiệm', href: '#experience' },
  { name: 'Liên hệ', href: '#contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cvUrl = `${import.meta.env.BASE_URL || '/'}CV_LeDucTai.docx`;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? 'border-b border-[#E3DCCF] bg-[#F5F1EA]/90 py-3 shadow-[0_8px_30px_rgba(23,23,23,0.04)] backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#171717] hover:text-[#A88A5A]">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A88A5A] text-sm font-black text-white shadow-sm">
            T
          </span>
          <span>{personalInfo.name}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm text-[#5F5A52] hover:text-[#171717]">
              {link.name}
            </a>
          ))}

          <a
            href={cvUrl}
            download="CV_LeDucTai.docx"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E3DCCF] bg-[#FFFDF9] px-3 py-2 text-xs font-semibold text-[#171717] hover:border-[#A88A5A] hover:bg-[#F0E9DF]"
          >
            <Download size={14} />
            <span>Tải CV</span>
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#A88A5A] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#7D6946]"
          >
            <span>Xem dự án</span>
            <ArrowUpRight size={14} />
          </a>
        </nav>

        <button
          aria-label="Toggle navigation"
          className="rounded-xl border border-[#E3DCCF] bg-[#FFFDF9] p-2 text-[#5F5A52] md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-[#E3DCCF] bg-[#FFFDF9] px-4 py-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm text-[#5F5A52] hover:bg-[#F0E9DF] hover:text-[#171717]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}

            <div className="mt-2 flex gap-2">
              <a
                href={cvUrl}
                download="CV_LeDucTai.docx"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E3DCCF] bg-[#FFFDF9] px-3 py-2.5 text-sm font-medium text-[#171717]"
              >
                <Download size={15} />
                <span>Tải CV</span>
              </a>
              <a
                href="#projects"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#A88A5A] px-3 py-2.5 text-sm font-medium text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Dự án</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
