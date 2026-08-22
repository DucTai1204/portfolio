import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';
import { personalInfo } from '../data/projects';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Dự án', href: '#projects' },
    { name: 'Kỹ năng', href: '#skills' },
    { name: 'Học vấn & Kinh nghiệm', href: '#experience' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  const cvUrl = `${import.meta.env.BASE_URL || '/'}CV_LeDucTai.docx`;

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-colors duration-200 ${
        isScrolled ? 'bg-[#FCFBF8]/95 backdrop-blur-md border-b border-[#DDD9D0] py-3.5 shadow-sm' : 'bg-[#F7F5EF]/95 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#171717] hover:text-[#A88A5A] transition-colors">
          <span className="w-8 h-8 rounded-lg bg-[#A88A5A] flex items-center justify-center text-[#FCFBF8] font-black text-sm">
            T
          </span>
          <span>{personalInfo.name}</span>
        </a>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[#6F6B63] hover:text-[#171717] transition-colors text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
          
          <a 
            href={cvUrl} 
            download="CV_LeDucTai.docx"
            className="text-[#171717] hover:text-[#A88A5A] border border-[#DDD9D0] bg-[#FCFBF8] hover:bg-[#ECE8DE] text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Download size={14} />
            <span>Tải CV</span>
          </a>

          <a 
            href="#projects" 
            className="bg-[#A88A5A] hover:bg-[#80683F] text-[#FCFBF8] text-xs font-semibold px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-sm"
          >
            <span>Xem Dự Án</span>
            <ArrowUpRight size={14} />
          </a>
        </nav>

        {/* Mobile menu button */}
        <button 
          aria-label="Toggle navigation"
          className="md:hidden text-[#6F6B63] hover:text-[#171717] p-2 rounded-lg bg-[#FCFBF8] border border-[#DDD9D0]" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FCFBF8] border-b border-[#DDD9D0] p-4 flex flex-col space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[#6F6B63] hover:text-[#171717] hover:bg-[#ECE8DE] px-3 py-2 rounded-lg transition-colors text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex gap-2 pt-2">
            <a 
              href={cvUrl} 
              download="CV_LeDucTai.docx"
              className="flex-1 bg-[#FCFBF8] hover:bg-[#ECE8DE] border border-[#DDD9D0] text-[#171717] text-center text-sm font-semibold px-3 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              <Download size={15} />
              <span>Tải CV</span>
            </a>
            <a 
              href="#projects" 
              className="flex-1 bg-[#A88A5A] hover:bg-[#80683F] text-[#FCFBF8] text-center text-sm font-semibold px-3 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Xem Dự Án</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
