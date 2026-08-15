import React, { useState } from 'react';
import { SERVICES } from '../data';
import { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench, ArrowRight, Check, X, ChevronRight } from 'lucide-react';
import sacLogoDark from '../assets/logos/sac-logo-dark.svg';

const iconComponents = { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench };

const gradients = [
  'from-cyan-500 to-sky-600',
  'from-sky-500 to-cyan-600',
  'from-amber-500 to-orange-500',
  'from-emerald-500 to-teal-600',
  'from-purple-500 to-pink-600',
  'from-cyan-500 to-blue-600',
  'from-slate-500 to-slate-700',
];

const lightBgs = [
  'bg-cyan-50 border-cyan-100',
  'bg-sky-50 border-sky-100',
  'bg-amber-50 border-amber-100',
  'bg-emerald-50 border-emerald-100',
  'bg-purple-50 border-purple-100',
  'bg-cyan-50 border-cyan-100',
  'bg-slate-50 border-slate-100',
];

export default function ServicesSection({ onSelectServiceForQuote }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="hizmetler" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="blob w-96 h-96 bg-cyan-100 -top-24 -right-24" />
      <div className="blob w-72 h-72 bg-purple-100 bottom-0 left-0" />

      {/* SAC Brand Watermark */}
      <div className="absolute bottom-0 left-0 pointer-events-none overflow-hidden">
        <img
          src={sacLogoDark}
          alt=""
          className="w-[45vw] max-w-[500px] h-auto object-contain -translate-x-1/4 translate-y-1/4 opacity-10"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="pill bg-cyan-100 text-cyan-700 justify-center mx-auto w-fit">
            Mühendislik & Saha Hizmetleri
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 reveal">
            Uçtan Uca<br />
            <span className="gradient-text">Otomasyon Çözümleri</span>
          </h2>
          <p className="text-slate-500 reveal" style={{transitionDelay:'0.1s'}}>
            Tasarımdan pano imalatına, PLC yazılımından saha devreye almaya kadar her adımda yanınızdayız.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = iconComponents[s.icon] || Cpu;
            return (
              <div
                key={s.id}
                className={`reveal group relative rounded-2xl border-2 p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${lightBgs[i % lightBgs.length]}`}
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                {/* Badge */}
                <span className="absolute top-4 right-4 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/80 text-slate-600">
                  {s.badge}
                </span>

                {/* Icon */}
                <div className={`icon-badge bg-gradient-to-br ${gradients[i % gradients.length]} shadow-lg mb-5`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="font-heading text-xl font-bold text-slate-900 mb-2 group-hover:gradient-text transition-all">
                  {s.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {s.shortDesc}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/70">
                  <button
                    onClick={() => setSelected(s)}
                    className="text-sm font-semibold text-cyan-600 hover:text-cyan-800 flex items-center gap-1 transition-all group-hover:gap-2"
                  >
                    Detaylar <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onSelectServiceForQuote(s)}
                    className="text-xs font-semibold text-slate-400 hover:text-cyan-600 transition-colors"
                  >
                    Teklif Al →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-box max-w-xl w-full p-8 relative" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className={`icon-badge bg-gradient-to-br ${gradients[SERVICES.indexOf(selected) % gradients.length]} shadow-lg mb-5`}>
              {React.createElement(iconComponents[selected.icon] || Cpu, { className: 'w-6 h-6 text-white' })}
            </div>

            <span className="pill bg-cyan-100 text-cyan-700 mb-3 inline-flex">{selected.category}</span>
            <h3 className="font-heading text-2xl font-bold text-slate-900 mb-3">{selected.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">{selected.fullDesc}</p>

            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Teknik Kapsamımız</h4>
            <div className="space-y-2 mb-8">
              {selected.features.map((f, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button onClick={() => setSelected(null)} className="btn-secondary flex-1 justify-center">Kapat</button>
              <button
                onClick={() => { const sv = selected; setSelected(null); onSelectServiceForQuote(sv); }}
                className="btn-primary flex-1 justify-center"
              >
                Teklif Al <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
