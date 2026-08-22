import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2, ShieldAlert, Cpu, Server, ZoomIn, Image as ImageIcon } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const images = project.gallery || [];
  const currentImage = images[activeImageIndex] || images[0];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      }
      if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveImageIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomed, onClose, images.length]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-[#FCFBF8] border border-[#DDD9D0] rounded-2xl w-full max-w-5xl overflow-hidden relative max-h-[92vh] flex flex-col my-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DDD9D0] bg-[#F7F5EF]">
          <div className="flex items-center gap-2.5 overflow-hidden pr-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A88A5A] shrink-0"></span>
            <h2 className="text-base sm:text-lg font-bold text-[#171717] truncate">
              {project.title}
            </h2>
          </div>

          <button 
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="p-2 bg-[#FCFBF8] hover:bg-[#ECE8DE] border border-[#DDD9D0] text-[#6F6B63] hover:text-[#171717] rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        
        {/* Modal Body */}
        <div className="overflow-y-auto flex-1 p-6 space-y-8">
          {/* Header Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-[#A88A5A]/15 text-[#80683F] border border-[#A88A5A]/30 text-xs font-bold rounded-md uppercase">
                {project.role}
              </span>
              {project.technologies.map((tech) => (
                <span 
                  key={tech} 
                  className="px-2.5 py-0.5 bg-[#F7F5EF] text-[#6F6B63] text-xs font-medium rounded border border-[#DDD9D0]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="text-base sm:text-lg text-[#171717] leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Screenshot Gallery Section */}
          {images.length > 0 && (
            <div className="bg-[#F7F5EF] border border-[#DDD9D0] rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ImageIcon size={16} className="text-[#A88A5A]" />
                  <h3 className="text-sm sm:text-base font-bold text-[#171717]">
                    Hình Ảnh Giao Diện & Kiến Trúc Sản Phẩm
                  </h3>
                </div>
                <span className="text-xs text-[#6F6B63] font-mono">
                  {activeImageIndex + 1} / {images.length} hình ảnh
                </span>
              </div>

              {/* Main Active Viewer */}
              <div className="relative rounded-lg overflow-hidden border border-[#DDD9D0] bg-[#ECE8DE] min-h-[260px] sm:min-h-[380px] flex items-center justify-center group">
                <img 
                  src={currentImage.img} 
                  alt={currentImage.title} 
                  className="max-h-[440px] w-auto max-w-full object-contain cursor-zoom-in transition-transform duration-200"
                  onClick={() => setIsZoomed(true)}
                />
                
                {/* Zoom prompt badge */}
                <button 
                  onClick={() => setIsZoomed(true)}
                  className="absolute top-3 right-3 bg-[#FCFBF8]/95 hover:bg-[#A88A5A] hover:text-[#FCFBF8] text-[#171717] text-xs px-2.5 py-1.5 rounded-md border border-[#DDD9D0] flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <ZoomIn size={14} /> Phóng to
                </button>

                {/* Prev / Next buttons */}
                {images.length > 1 && (
                  <>
                    <button 
                      onClick={() => setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                      aria-label="Hình trước"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#FCFBF8]/95 hover:bg-[#A88A5A] hover:text-[#FCFBF8] text-[#171717] rounded-lg border border-[#DDD9D0] transition-colors cursor-pointer shadow-sm"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      onClick={() => setActiveImageIndex((prev) => (prev + 1) % images.length)}
                      aria-label="Hình tiếp theo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#FCFBF8]/95 hover:bg-[#A88A5A] hover:text-[#FCFBF8] text-[#171717] rounded-lg border border-[#DDD9D0] transition-colors cursor-pointer shadow-sm"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Image Caption */}
              <div className="mt-3 p-3.5 bg-[#FCFBF8] border border-[#DDD9D0] rounded-lg shadow-2xs">
                <div className="text-sm font-bold text-[#171717] mb-1">
                  {currentImage.title}
                </div>
                <div className="text-xs text-[#6F6B63] leading-relaxed">
                  {currentImage.caption}
                </div>
              </div>

              {/* Thumbnail Strip */}
              {images.length > 1 && (
                <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
                  {images.map((imgItem, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`shrink-0 w-20 h-14 rounded-md overflow-hidden border transition-all cursor-pointer bg-[#ECE8DE] ${
                        activeImageIndex === idx 
                          ? 'border-[#A88A5A] ring-2 ring-[#A88A5A]/40' 
                          : 'border-[#DDD9D0] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img 
                        src={imgItem.img} 
                        alt={imgItem.title} 
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Details Grid: Problem, Solution, Role, Results */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Column: Problem & Approach */}
            <div className="space-y-6">
              <div className="bg-[#F7F5EF] border border-[#DDD9D0] p-5 rounded-xl">
                <div className="flex items-center gap-2 text-[#80683F] font-bold text-sm sm:text-base mb-2">
                  <ShieldAlert size={18} className="text-[#A88A5A]" />
                  <span>Bài Toán Đặt Ra</span>
                </div>
                <p className="text-xs sm:text-sm text-[#6F6B63] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="bg-[#F7F5EF] border border-[#DDD9D0] p-5 rounded-xl">
                <div className="flex items-center gap-2 text-[#80683F] font-bold text-sm sm:text-base mb-2">
                  <Cpu size={18} className="text-[#A88A5A]" />
                  <span>Giải Pháp & Kiến Trúc Kỹ Thuật</span>
                </div>
                <p className="text-xs sm:text-sm text-[#6F6B63] leading-relaxed">
                  {project.approach}
                </p>
              </div>
            </div>

            {/* Right Column: Role & Results */}
            <div className="space-y-6">
              <div className="bg-[#F7F5EF] border border-[#DDD9D0] p-5 rounded-xl">
                <div className="flex items-center gap-2 text-[#80683F] font-bold text-sm sm:text-base mb-2">
                  <Server size={18} className="text-[#A88A5A]" />
                  <span>Trách Nhiệm & Đóng Góp Cá Nhân</span>
                </div>
                <p className="text-xs sm:text-sm text-[#6F6B63] leading-relaxed">
                  {project.myRole}
                </p>
              </div>

              <div className="bg-[#F7F5EF] border border-[#DDD9D0] p-5 rounded-xl">
                <div className="flex items-center gap-2 text-[#80683F] font-bold text-sm sm:text-base mb-2">
                  <CheckCircle2 size={18} className="text-[#A88A5A]" />
                  <span>Kết Quả & Bài Học Kinh Nghiệm</span>
                </div>
                <p className="text-xs sm:text-sm text-[#6F6B63] leading-relaxed mb-3">
                  {project.result}
                </p>
                <div className="p-3 bg-[#FCFBF8] border border-[#DDD9D0] rounded-lg">
                  <span className="text-xs font-semibold text-[#A88A5A] block mb-0.5">Điểm đúc kết:</span>
                  <span className="text-xs text-[#6F6B63]">{project.lessons}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-[#F7F5EF] border-t border-[#DDD9D0] flex items-center justify-between text-xs text-[#6F6B63]">
          <span>Lê Đức Tài — Software Engineer</span>
          <button 
            onClick={onClose}
            className="px-4 py-1.5 bg-[#FCFBF8] hover:bg-[#ECE8DE] border border-[#DDD9D0] text-[#171717] rounded-lg transition-colors font-medium cursor-pointer shadow-2xs"
          >
            Đóng
          </button>
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {isZoomed && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <button 
            onClick={() => setIsZoomed(false)}
            aria-label="Đóng phóng to"
            className="absolute top-5 right-5 p-3 bg-[#FCFBF8] border border-[#DDD9D0] text-[#171717] rounded-full hover:bg-[#ECE8DE] transition-colors cursor-pointer shadow-lg"
          >
            <X size={24} />
          </button>

          <img 
            src={currentImage.img} 
            alt={currentImage.title} 
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg border border-[#DDD9D0]"
            onClick={(e) => e.stopPropagation()}
          />
          
          <div 
            className="mt-4 px-6 py-2.5 bg-[#FCFBF8] border border-[#DDD9D0] rounded-xl text-center max-w-2xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm font-bold text-[#171717]">{currentImage.title}</div>
            <div className="text-xs text-[#6F6B63]">{currentImage.caption}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectModal;
