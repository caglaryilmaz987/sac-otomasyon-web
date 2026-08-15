import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench, Check, ArrowLeft, ArrowRight, Calculator } from 'lucide-react';
import SacWatermark from '../components/SacWatermark';

const iconMap = { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench };
const gradients = [
  'from-cyan-500 to-teal-500','from-sky-500 to-blue-500',
  'from-emerald-500 to-teal-500','from-teal-500 to-cyan-500',
  'from-sky-500 to-cyan-500','from-emerald-500 to-green-500','from-cyan-500 to-sky-500'
];

export default function ServiceDetailPage({ onOpenQuote }) {
  useScrollReveal();
  const { id } = useParams();
  const { cms } = useCms();
  const idx = cms.services.findIndex(s => s.id === id);
  const service = cms.services[idx];

  if (!service) return <Navigate to="/hizmetler" />;

  const Icon = iconMap[service.icon] || Cpu;
  const grad = gradients[idx % gradients.length];
  const relatedServices = cms.services.filter(s => s.id !== id).slice(0, 3);

  return (
    <div className="page-enter min-h-screen">
      {/* Hero */}
      <section className={`relative py-28 bg-gradient-to-br ${grad} overflow-hidden`}>
        <SacWatermark theme="dark" opacity={0.06} />
        <div className="blob w-96 h-96 bg-white/10 -top-20 right-0" />
        <div className="blob w-64 h-64 bg-white/10 bottom-0 left-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link to="/hizmetler" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-semibold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Tüm Hizmetler
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="pill bg-white/20 text-white border border-white/30">{service.badge}</div>
              <h1 className="font-display text-5xl font-black text-white leading-tight">{service.title}</h1>
              <p className="text-white/80 text-lg leading-relaxed">{service.shortDesc}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button onClick={onOpenQuote} className="btn btn-glass text-base px-7 py-4 rounded-2xl">
                  <Calculator className="w-5 h-5" /> Teklif Al
                </button>
                <Link to="/iletisim" className="btn text-white border-2 border-white/30 bg-white/10 hover:bg-white/20 text-base px-7 py-4 rounded-2xl">
                  İletişim
                </Link>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl hidden lg:block">
              <img src={service.image} alt={service.title} className="w-full h-80 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-flow section-flow-2 bg-slate-50 bg-cad-grid py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="reveal">
                <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">Hizmet Detayları</h2>
                <p className="text-slate-600 text-base leading-relaxed">{service.fullDesc}</p>
              </div>

              <div className="reveal" style={{transitionDelay:'0.1s'}}>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-4">Teknik Kapsamımız</h3>
                <div className="space-y-3">
                  {service.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 glass-card">
                      <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${grad} flex items-center justify-center flex-shrink-0 shadow`}>
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-slate-700 font-medium text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reveal" style={{transitionDelay:'0.2s'}}>
                <img src={service.image} alt={service.title} className="rounded-2xl w-full h-64 object-cover shadow-lg" />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5 reveal" style={{transitionDelay:'0.15s'}}>
              <div className="glass-card p-6">
                <h3 className="font-display font-bold text-slate-900 mb-4">Hızlı Teklif Al</h3>
                <p className="text-slate-500 text-sm mb-4">Bu hizmet için özel fiyat teklifi almak için formumuzu doldurun.</p>
                <button onClick={onOpenQuote} className="btn btn-primary w-full justify-center">
                  <Calculator className="w-4 h-4" /> Teklif Hesapla
                </button>
              </div>

              <div className="glass-card p-6">
                <h3 className="font-display font-bold text-slate-900 mb-4">Diğer Hizmetlerimiz</h3>
                <div className="space-y-2">
                  {relatedServices.map(rs => (
                    <Link
                      key={rs.id}
                      to={`/hizmetler/${rs.id}`}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-cyan-50 transition-colors group"
                    >
                      <span className="text-sm font-semibold text-slate-700 group-hover:text-cyan-700">{rs.title}</span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-500" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-cyan-600 to-sky-700 p-6 text-white">
                <div className="text-2xl mb-2">📞</div>
                <h3 className="font-display font-bold mb-2">Uzman Desteği</h3>
                <p className="text-cyan-100 text-sm mb-4">Teknik ekibimiz sorularınız için hazır.</p>
                <a href={`tel:${cms.company.phone}`} className="btn bg-white text-cyan-700 font-bold btn-sm w-full justify-center rounded-xl">
                  {cms.company.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
