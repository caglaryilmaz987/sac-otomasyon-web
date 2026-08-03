import React, { useState, useMemo } from 'react';
import { PROJECTS, SECTORS } from '../data';
import { Search, MapPin, Calendar, X, Filter } from 'lucide-react';

export default function ProjectGallery() {
  const [sector, setSector] = useState('Tümü');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);

  const cats = ['Tümü', ...SECTORS.map(s => s.name)];

  const filtered = useMemo(() => PROJECTS.filter(p => {
    const matchSec = sector === 'Tümü' || p.sector === sector;
    const matchQ = !query || p.title.toLowerCase().includes(query.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));
    return matchSec && matchQ;
  }), [sector, query]);

  return (
    <section id="projeler" className="py-24 bg-gradient-to-b from-slate-50 to-indigo-50 relative overflow-hidden">
      <div className="blob w-80 h-80 bg-violet-100 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="pill bg-amber-100 text-amber-700 justify-center mx-auto w-fit">
            Referans Projeler
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 reveal">
            Tamamlanan <span className="gradient-text-amber">Saha Projelerimiz</span>
          </h2>
          <p className="text-slate-500 reveal" style={{transitionDelay:'0.1s'}}>
            Türkiye genelinde 450+ başarılı saha projesi. Sektöre göre filtreleyerek inceleyin.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 max-w-full">
            {cats.map(c => (
              <button
                key={c}
                onClick={() => setSector(c)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  sector === c
                    ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-200'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Proje ara..."
              className="input-field pl-9 w-56 text-xs"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <div
                key={p.id}
                onClick={() => setModal(p)}
                className="reveal group glass-card overflow-hidden cursor-pointer"
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                  <span className="absolute top-3 left-3 pill bg-white/90 text-indigo-700">
                    {p.sector}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between text-white text-xs font-medium">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{p.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{p.year}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-heading font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {p.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t, ti) => (
                      <span key={ti} className="text-[10px] font-semibold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 glass-card">
            <Filter className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-slate-400">Sonuç bulunamadı.</p>
            <button onClick={() => { setSector('Tümü'); setQuery(''); }} className="mt-2 text-sm text-indigo-500 hover:underline cursor-pointer">
              Filtreleri Temizle
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal-box max-w-lg w-full p-6 relative" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setModal(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="rounded-xl overflow-hidden mb-5 h-52">
              <img src={modal.image} alt={modal.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-2 text-xs text-indigo-500 font-mono mb-2">
              <span>{modal.sector}</span> • <span>{modal.location}</span> • <span>{modal.year}</span>
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-900 mb-3">{modal.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">{modal.desc}</p>
            <div className="flex flex-wrap gap-2">
              {modal.tags.map((t, i) => (
                <span key={i} className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg">{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
