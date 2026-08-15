import React, { useState, useMemo } from 'react';
import { useCms } from '../context/CmsContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Search, MapPin, Calendar, X, Filter } from 'lucide-react';
import SacWatermark from '../components/SacWatermark';

export default function ProjectsPage() {
  useScrollReveal();
  const { cms } = useCms();
  const { projects, sectors } = cms;

  const [activeSector, setActiveSector] = useState('Tümü');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);

  const cats = useMemo(() => {
    const activeSectorsWithProjects = sectors.filter(s => 
      projects.some(p => p.sector && p.sector.trim().toLowerCase() === s.name.trim().toLowerCase())
    );
    return ['Tümü', ...activeSectorsWithProjects.map(s => s.name)];
  }, [sectors, projects]);

  const filtered = useMemo(() => projects.filter(p => {
    const matchSec = activeSector === 'Tümü' || 
      (p.sector && p.sector.trim().toLowerCase() === activeSector.trim().toLowerCase());
    
    // Turkish case insensitive search helper
    const titleLower = p.title.replace(/I/g, 'ı').replace(/İ/g, 'i').toLowerCase();
    const queryLower = query.replace(/I/g, 'ı').replace(/İ/g, 'i').toLowerCase();
    
    const matchQ = !query || titleLower.includes(queryLower)
      || p.tags.some(t => t.replace(/I/g, 'ı').replace(/İ/g, 'i').toLowerCase().includes(queryLower));
      
    return matchSec && matchQ;
  }), [activeSector, query, projects]);

  return (
    <div className="page-enter min-h-screen">
      {/* Hero */}
      <section className="relative py-28 bg-flow-dark overflow-hidden">
        <SacWatermark theme="dark" opacity={0.05} />
        <div className="blob w-96 h-96 bg-sky-600/20 -top-20 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-5">
          <div className="pill bg-sky-500/20 text-sky-300 border border-sky-500/30 justify-center mx-auto w-fit">
            {cms.pageTitles?.projects?.tag || "Referans Projeler"}
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-black text-white">
            {cms.pageTitles?.projects?.title?.split('Saha')[0] || "Tamamlanan"} <span className="text-gradient-white">Saha Projelerimiz</span>
          </h1>
          <p className="text-sky-200 text-lg max-w-2xl mx-auto">
            {cms.pageTitles?.projects?.desc || "Türkiye genelinde 450+ başarılı saha projesi. Sektöre göre filtreleyin."}
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-flow section-flow-2 bg-slate-50 bg-cad-grid py-16 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-10">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 max-w-full">
              {cats.map(c => (
                <button
                  key={c}
                  onClick={() => setActiveSector(c)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeSector === c
                      ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white shadow-lg shadow-cyan-200'
                      : 'glass text-slate-600 hover:text-cyan-600'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative shrink-0 w-full sm:w-auto mt-4 sm:mt-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Proje veya teknoloji ara..."
                className="pl-11 pr-4 py-2.5 w-full sm:w-64 md:w-72 text-sm bg-white border border-slate-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-slate-700 placeholder-slate-400"
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <div key={activeSector + '_' + query} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p, i) => (
                <div
                  key={p.id}
                  onClick={() => setModal(p)}
                  className="glass-card overflow-hidden cursor-pointer group animate-card-in transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(6,182,212,0.2)] hover:border-cyan-500/30"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    <span className="absolute top-3 left-3 pill bg-white/90 text-cyan-700">{p.sector}</span>
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between text-white text-xs font-semibold">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{p.location}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{p.year}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors line-clamp-2">{p.title}</h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mb-4">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t, ti) => (
                        <span key={ti} className="text-[10px] font-bold bg-cyan-50 text-cyan-600 px-2 py-0.5 rounded-md">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass-card">
              <Filter className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-semibold">Sonuç bulunamadı.</p>
              <button onClick={() => { setActiveSector('Tümü'); setQuery(''); }} className="mt-3 text-sm text-cyan-500 hover:underline cursor-pointer">
                Filtreleri Temizle
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-panel max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
            <button onClick={() => setModal(null)} className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer">
              <X className="w-5 h-5 text-slate-600" />
            </button>
            <div className="rounded-2xl overflow-hidden mb-5 h-56">
              <img src={modal.image} alt={modal.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-2 text-xs text-cyan-500 font-mono mb-2">
              <span>{modal.sector}</span> • <span>{modal.location}</span> • <span>{modal.year}</span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 mb-3">{modal.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">{modal.desc}</p>
            <div className="flex flex-wrap gap-2">
              {modal.tags.map((t, i) => (
                <span key={i} className="text-xs font-semibold bg-cyan-50 text-cyan-600 px-3 py-1 rounded-lg">{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
