import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench, ArrowRight } from 'lucide-react';
import SacWatermark from '../components/SacWatermark';

const iconMap = { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench };
const gradients = [
  'from-cyan-500 to-teal-500','from-sky-500 to-blue-500',
  'from-emerald-500 to-teal-500','from-teal-500 to-cyan-500',
  'from-sky-500 to-cyan-500','from-emerald-500 to-green-500','from-cyan-500 to-sky-500'
];
const lightBgs = [
  'bg-cyan-50 border-cyan-200','bg-sky-50 border-sky-200',
  'bg-emerald-50 border-emerald-200','bg-teal-50 border-teal-200',
  'bg-sky-50 border-sky-200','bg-emerald-50 border-emerald-200','bg-cyan-50 border-cyan-200'
];

export default function ServicesPage() {
  useScrollReveal();
  const { cms } = useCms();

  return (
    <div className="page-enter min-h-screen">
      {/* Hero with Parallax Background */}
      <section 
        className="relative py-32 bg-slate-900 overflow-hidden bg-fixed bg-cover bg-center"
        style={{ backgroundImage: 'url("/assets/leonardo_diffusion_xl_automation_systems_031012024-163444.jpg")' }}
      >
        <div className="absolute inset-0 bg-slate-900/85 backdrop-blur-[2px]" />
        
        {/* Centered SAC Watermark */}
        <SacWatermark theme="dark" opacity={0.05} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="pill bg-white/10 text-cyan-300 border border-white/20 justify-center mx-auto w-fit shadow-2xl backdrop-blur-md">
            {cms.pageTitles?.services?.tag || "Mühendislik & Saha Hizmetleri"}
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-black text-white drop-shadow-lg">
            {cms.pageTitles?.services?.title || "Uçtan Uca Otomasyon Çözümleri"}
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto font-light drop-shadow-md">
            {cms.pageTitles?.services?.desc || "Tasarımdan devreye almaya, PLC yazılımından saha kablajına kadar tüm adımlar tek çatı altında."}
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-flow section-flow-2 bg-slate-50 bg-cad-grid py-20 pb-32">
        <div className="blob w-80 h-80 bg-cyan-100/60 -top-20 -right-10" />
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
                  <h2 className="font-display text-xl font-bold text-slate-900 mb-3 group-hover:text-cyan-700 transition-colors">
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
                  <div className="flex items-center gap-2 text-sm font-bold text-cyan-600 group-hover:gap-3 transition-all">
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
