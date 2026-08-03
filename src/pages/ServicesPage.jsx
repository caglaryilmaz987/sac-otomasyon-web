import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench, ArrowRight } from 'lucide-react';

const iconMap = { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench };
const gradients = [
  'from-indigo-500 to-violet-600','from-sky-500 to-indigo-500',
  'from-amber-500 to-orange-500','from-emerald-500 to-teal-500',
  'from-purple-500 to-pink-500','from-cyan-500 to-blue-500','from-rose-500 to-pink-600'
];
const lightBgs = [
  'bg-indigo-50 border-indigo-200','bg-sky-50 border-sky-200',
  'bg-amber-50 border-amber-200','bg-emerald-50 border-emerald-200',
  'bg-purple-50 border-purple-200','bg-cyan-50 border-cyan-200','bg-rose-50 border-rose-200'
];

export default function ServicesPage() {
  useScrollReveal();
  const { cms } = useCms();

  return (
    <div className="page-enter min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-flow-dark overflow-hidden">
        <div className="blob w-96 h-96 bg-indigo-600/30 -top-20 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-5">
          <div className="pill bg-white/10 text-indigo-200 border border-white/20 justify-center mx-auto w-fit">
            Mühendislik & Saha Hizmetleri
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-black text-white">
            Uçtan Uca <span className="text-gradient-white">Otomasyon</span> Çözümleri
          </h1>
          <p className="text-indigo-200 text-lg max-w-2xl mx-auto">
            Tasarımdan devreye almaya, PLC yazılımından saha kablajına kadar tüm adımlar tek çatı altında.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-flow section-flow-2 bg-white py-20 pb-32">
        <div className="blob w-80 h-80 bg-indigo-100/60 -top-20 -right-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {cms.services.map((s, i) => {
              const Icon = iconMap[s.icon] || Cpu;
              return (
                <Link
                  key={s.id}
                  to={`/hizmetler/${s.id}`}
                  className={`reveal group block rounded-3xl border-2 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${lightBgs[i % lightBgs.length]}`}
                  style={{ transitionDelay: `${i * 0.07}s` }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`icon-badge bg-gradient-to-br ${gradients[i % gradients.length]} shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="pill bg-white/80 text-slate-600 text-[11px]">{s.badge}</span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-700 transition-colors">
                    {s.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{s.shortDesc}</p>
                  <ul className="space-y-1.5 mb-6">
                    {s.features.slice(0, 3).map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="mt-1 w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-2 text-sm font-bold text-indigo-600 group-hover:gap-3 transition-all">
                    Detaylı İncele <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
