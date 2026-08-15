import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCms } from '../context/CmsContext';
import { Eye, X } from 'lucide-react';
import SacWatermark from '../components/SacWatermark';

export default function GalleryPage() {
  useScrollReveal();
  const { cms } = useCms();
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="page-enter min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 bg-flow-dark overflow-hidden text-white">
        <SacWatermark theme="dark" opacity={0.05} />
        <div className="blob w-96 h-96 bg-cyan-600/20 -top-20 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-5">
          <div className="pill bg-white/5 text-cyan-300 border-white/10 justify-center mx-auto w-fit">
            {cms.pageTitles?.gallery?.tag || "Proje Görselleri"}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black">
            {cms.pageTitles?.gallery?.title?.split(' ')[0] || "Sahadan"} <span className="text-gradient-white">{cms.pageTitles?.gallery?.title?.split(' ').slice(1).join(' ') || "Görseller"}</span>
          </h1>
          <p className="text-cyan-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {cms.pageTitles?.gallery?.desc || "Fabrika kabul testleri, pano montaj atölyemiz ve saha devreye alma çalışmalarımızdan kareler."}
          </p>
        </div>
      </section>

      {/* Gallery Sections */}
      <section className="section-flow bg-slate-50 bg-cad-grid py-14 sm:py-20 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 sm:space-y-24">
          
          {(cms.gallery || []).map((section, sectionIndex) => (
            <div key={sectionIndex} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start reveal">
              
              {/* Left Side: Title and Description */}
              <div className="lg:col-span-4 space-y-4 text-center lg:text-left bg-white/60 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
                <span className="inline-block px-3 py-1 rounded-lg bg-cyan-50 text-cyan-700 text-xs font-bold font-mono uppercase tracking-wider">
                  Albüm #{sectionIndex + 1}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-cyan-800 leading-tight">
                  {section.title}
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {section.description}
                </p>
                <div className="pt-2 text-xs font-bold text-slate-400 font-mono">
                  {section.images?.length || 0} Fotoğraf
                </div>
              </div>

              {/* Right Side: Responsive Masonry on Desktop, Clean Grid on Mobile */}
              <div className="lg:col-span-8">
                {/* Desktop Layout: Original Masonry Columns */}
                <div className="hidden md:block columns-2 lg:columns-3 gap-4">
                  {(section.images || []).map((imgUrl, i) => (
                    <div
                      key={i}
                      onClick={() => setSelectedImage(imgUrl)}
                      className="group cursor-pointer overflow-hidden relative rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 bg-slate-200 border border-slate-200/80 break-inside-avoid mb-4"
                      style={{ transitionDelay: `${i * 0.04}s` }}
                    >
                      <img 
                        src={imgUrl} 
                        alt={`${section.title} - ${i + 1}`} 
                        className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 block" 
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/assets/proses-otomasyonu.png';
                        }}
                      />
                      
                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-cyan-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                        <span className="flex items-center gap-1 text-xs font-bold bg-cyan-600/90 px-4 py-2 rounded-full backdrop-blur-md shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                          <Eye className="w-4 h-4" /> Büyüt
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mobile Layout: Clean Grid with aspect-ratio cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:hidden">
                  {(section.images || []).map((imgUrl, i) => (
                    <div
                      key={i}
                      onClick={() => setSelectedImage(imgUrl)}
                      className="group cursor-pointer overflow-hidden relative rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 bg-slate-200 aspect-[4/3] border border-slate-200/80"
                    >
                      <img 
                        src={imgUrl} 
                        alt={`${section.title} - ${i + 1}`} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/assets/proses-otomasyonu.png';
                        }}
                      />
                      
                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-cyan-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                        <span className="flex items-center gap-1 text-xs font-bold bg-cyan-600/90 px-4 py-2 rounded-full backdrop-blur-md shadow-lg">
                          <Eye className="w-4 h-4" /> Büyüt
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-panel max-w-5xl w-full p-4 bg-transparent shadow-none" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedImage(null)} 
              className="absolute -top-12 right-0 p-2 rounded-xl bg-slate-900/80 text-white hover:bg-slate-800 z-50 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-black">
              <img src={selectedImage} alt="Galeri Görseli" className="w-full h-auto max-h-[85vh] object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
