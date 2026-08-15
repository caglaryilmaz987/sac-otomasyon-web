import React, { useState } from 'react';
import { useCms } from '../context/CmsContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CheckCircle2, Users, Award, Lightbulb, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SacWatermark from '../components/SacWatermark';

const reasons = [
  { title: 'Ekip', desc: 'Alanında uzman, deneyimli mühendis ve teknisyen kadrosu ile kaliteli hizmet.', icon: Users, color: 'from-cyan-500 to-sky-500' },
  { title: 'Tecrübe', desc: 'Sektörde yılların birikimi ve tamamlanmış yüzlerce başarılı proje.', icon: Award, color: 'from-sky-400 to-cyan-500' },
  { title: 'İnovasyon', desc: 'Son teknolojiye dayalı, verimliliği artıran ve ihtiyaçlara uygun çözümler.', icon: Lightbulb, color: 'from-emerald-500 to-teal-500' },
  { title: 'Güvenilirlik', desc: 'Proje süreçlerinde şeffaflık ve zamanında teslim garantisi.', icon: ShieldCheck, color: 'from-sky-500 to-blue-600' },
];

export default function AboutPage() {
  useScrollReveal();
  const { cms } = useCms();
  const { about } = cms;

  return (
    <div className="page-enter min-h-screen">
      {/* Hero */}
      <section className="relative py-28 bg-flow-dark overflow-hidden">
        <SacWatermark theme="dark" opacity={0.05} />
        <div className="blob w-96 h-96 bg-sky-600/25 top-0 right-0" />
        <div className="blob w-64 h-64 bg-cyan-600/20 bottom-0 left-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="pill bg-white/10 text-cyan-200 border border-white/20 w-fit">
              {cms.pageTitles?.about?.tag || "Kurumsal Kimlik & Vizyon"}
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-black text-white leading-tight">
              {cms.pageTitles?.about?.title || "Sağlam Adımlar, Çözüm Odaklı Hizmet"}
            </h1>
            <p className="text-cyan-200 text-lg leading-relaxed">
              {cms.pageTitles?.about?.desc || about.body}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/iletisim" className="btn btn-primary text-base px-7 py-4 rounded-2xl">
                İletişime Geç <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/hizmetler" className="btn btn-glass text-base px-7 py-4 rounded-2xl">
                Hizmetlerimiz
              </Link>
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-2 gap-4">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <div key={i} className="glass-dark rounded-2xl p-5">
                  <div className={`icon-badge bg-gradient-to-br ${r.color} mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="font-display font-bold text-white text-sm">{r.title}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-flow section-flow-2 bg-slate-50 bg-cad-grid py-24">
        <div className="blob w-80 h-80 bg-cyan-50 -top-20 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5 reveal-left">
              <h2 className="font-display text-3xl font-black text-slate-900">
                {cms.sectionTitles?.aboutFeatures?.tag || "Neden SAC Otomasyon?"}
              </h2>
              <p className="text-slate-500 leading-relaxed">
                {cms.sectionTitles?.aboutFeatures?.desc || "Sanayi tesislerinin elektrik ve otomasyon altyapısında yenilikçi ve güvenilir çözümler sunuyoruz. Kalite, iş güvenliği ve verimliliği bir arada getiriyoruz."}
              </p>
              <div className="grid grid-cols-1 gap-3">
                {(about?.features || []).map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    </div>
                    {f.title}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 reveal-right">
              {reasons.map((r, i) => {
                const Icon = r.icon;
                return (
                  <div key={i} className="glass-card p-6" style={{ transitionDelay: `${i * 0.1}s` }}>
                    <div className={`icon-badge bg-gradient-to-br ${r.color} shadow-lg mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-display font-bold text-slate-900 mb-1.5">{r.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{r.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-flow section-flow-3 bg-flow-dark py-20">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-display text-4xl font-black text-white reveal">Projeniz İçin Hazırız</h2>
          <p className="text-cyan-200 reveal" style={{ transitionDelay: '0.1s' }}>
            Uzman mühendis ekibimizle projenizi değerlendirin.
          </p>
          <div className="flex flex-wrap justify-center gap-4 reveal" style={{ transitionDelay: '0.2s' }}>
            <Link to="/iletisim" className="btn btn-primary text-base px-8 py-4 rounded-2xl">
              İletişime Geç <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/projeler" className="btn btn-glass text-base px-8 py-4 rounded-2xl">
              Referanslarımız
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
