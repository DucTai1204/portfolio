import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2, ShieldAlert, Cpu, Server, ZoomIn, ImageIcon } from 'lucide-react';

const InfoBlock = ({ icon: Icon, title, children }) => (
  <div className="rounded-2xl border border-[#E3DCCF] bg-[#F5F1EA] p-5">
    <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#7D6946] sm:text-base">
      <Icon size={18} className="text-[#A88A5A]" />
      <span>{title}</span>
    </div>
    {children}
  </div>
);

const ProjectModal = ({ project, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const images = project.gallery || [];
  const currentImage = images[activeImageIndex] || images[0];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        isZoomed ? setIsZoomed(false) : onClose();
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
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative my-auto flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[24px] border border-[#E3DCCF] bg-[#FFFDF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E3DCCF] bg-[#F5F1EA] px-5 py-4">
          <div className="flex items-center gap-2.5 overflow-hidden pr-4">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#A88A5A]" />
            <h2 className="truncate text-base font-bold text-[#171717] sm:text-lg">{project.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="shrink-0 rounded-lg border border-[#E3DCCF] bg-[#FFFDF9] p-2 text-[#5F5A52] hover:bg-[#F0E9DF] hover:text-[#171717]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[#E3DCCF] bg-[#F5F1EA] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#7D6946]">
                {project.role}
              </span>
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded border border-[#E3DCCF] bg-[#F5F1EA] px-2 py-0.5 text-xs text-[#5F5A52]">
                  {tech}
                </span>
              ))}
            </div>
            <p className="text-base leading-relaxed text-[#171717] sm:text-lg">{project.shortDescription}</p>
          </div>

          {images.length > 0 && (
            <div className="rounded-2xl border border-[#E3DCCF] bg-[#F5F1EA] p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#171717] sm:text-base">
                  <ImageIcon size={16} className="text-[#A88A5A]" />
                  <span>Hình ảnh dự án</span>
                </div>
                <span className="font-mono text-xs text-[#5F5A52]">
                  {activeImageIndex + 1} / {images.length}
                </span>
              </div>

              <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden rounded-xl border border-[#E3DCCF] bg-[#EFE7DA] sm:min-h-[380px]">
                <img
                  src={currentImage.img}
                  alt={currentImage.title}
                  className="max-h-[440px] w-auto max-w-full cursor-zoom-in object-contain"
                  onClick={() => setIsZoomed(true)}
                />
                <button
                  onClick={() => setIsZoomed(true)}
                  className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md border border-[#E3DCCF] bg-[#FFFDF9]/95 px-2.5 py-1.5 text-xs text-[#171717] hover:bg-[#A88A5A] hover:text-white"
                >
                  <ZoomIn size={14} /> Phóng to
                </button>

                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                      aria-label="Hình trước"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-lg border border-[#E3DCCF] bg-[#FFFDF9]/95 p-2 text-[#171717] hover:bg-[#A88A5A] hover:text-white"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => setActiveImageIndex((prev) => (prev + 1) % images.length)}
                      aria-label="Hình tiếp theo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg border border-[#E3DCCF] bg-[#FFFDF9]/95 p-2 text-[#171717] hover:bg-[#A88A5A] hover:text-white"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-3 rounded-lg border border-[#E3DCCF] bg-[#FFFDF9] p-3.5">
                <div className="mb-1 text-sm font-bold text-[#171717]">{currentImage.title}</div>
                <div className="text-xs leading-relaxed text-[#5F5A52]">{currentImage.caption}</div>
              </div>

              {images.length > 1 && (
                <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                  {images.map((imgItem, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border bg-[#EFE7DA] ${
                        activeImageIndex === idx ? 'border-[#A88A5A] ring-2 ring-[#A88A5A]/40' : 'border-[#E3DCCF] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={imgItem.img} alt={imgItem.title} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-5">
              <InfoBlock icon={ShieldAlert} title="Bài toán đặt ra">
                <p className="text-xs leading-relaxed text-[#5F5A52] sm:text-sm">{project.problem}</p>
              </InfoBlock>
              <InfoBlock icon={Cpu} title="Giải pháp & kiến trúc">
                <p className="text-xs leading-relaxed text-[#5F5A52] sm:text-sm">{project.approach}</p>
              </InfoBlock>
            </div>

            <div className="space-y-5">
              <InfoBlock icon={Server} title="Vai trò của tôi">
                <p className="text-xs leading-relaxed text-[#5F5A52] sm:text-sm">{project.myRole}</p>
              </InfoBlock>
              <InfoBlock icon={CheckCircle2} title="Kết quả & bài học">
                <p className="mb-3 text-xs leading-relaxed text-[#5F5A52] sm:text-sm">{project.result}</p>
                <div className="rounded-lg border border-[#E3DCCF] bg-[#FFFDF9] p-3">
                  <span className="mb-0.5 block text-xs font-semibold text-[#A88A5A]">Đúc kết:</span>
                  <span className="text-xs text-[#5F5A52]">{project.lessons}</span>
                </div>
              </InfoBlock>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#E3DCCF] bg-[#F5F1EA] px-5 py-3.5 text-xs text-[#5F5A52]">
          <span>Lê Đức Tài — Software Engineer</span>
          <button
            onClick={onClose}
            className="rounded-lg border border-[#E3DCCF] bg-[#FFFDF9] px-4 py-1.5 font-medium text-[#171717] hover:bg-[#F0E9DF]"
          >
            Đóng
          </button>
        </div>
      </div>

      {isZoomed && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={() => setIsZoomed(false)}
        >
          <button
            onClick={() => setIsZoomed(false)}
            aria-label="Đóng phóng to"
            className="absolute right-5 top-5 rounded-full border border-[#E3DCCF] bg-[#FFFDF9] p-3 text-[#171717] hover:bg-[#F0E9DF]"
          >
            <X size={24} />
          </button>
          <img
            src={currentImage.img}
            alt={currentImage.title}
            className="max-h-[85vh] max-w-[90vw] rounded-lg border border-[#E3DCCF] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div
            className="mt-4 max-w-2xl rounded-xl border border-[#E3DCCF] bg-[#FFFDF9] px-6 py-2.5 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm font-bold text-[#171717]">{currentImage.title}</div>
            <div className="text-xs text-[#5F5A52]">{currentImage.caption}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectModal;
