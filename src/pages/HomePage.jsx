import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ScrollPipeline from '../components/ScrollPipeline';
import SacWatermark from '../components/SacWatermark';
import {
  ArrowRight, CheckCircle2, Award, Users, Clock,
  ChevronDown, Shield, Zap, Cpu, Activity, Bot,
  RefreshCw, Box, Wrench, Star, ArrowUpRight, Gauge
} from 'lucide-react';

const iconMap = { Cpu, Activity, Bot, Zap, RefreshCw, Box, Wrench, CheckCircle2, Award, Users, Clock, Shield };

function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const num = parseInt(String(target).replace(/\D/g, '')) || 0;
        const steps = 60;
        const duration = 1500;
        let cur = 0;
        const timer = setInterval(() => {
          cur += num / steps;
          if (cur >= num) {
            setCount(num);
            clearInterval(timer);
          } else {
            setCount(Math.floor(cur));
          }
        }, duration / steps);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Live Animated SCADA Panel for WOW factor ──────────────────
function LiveScadaPanel() {
  const [cpuTemp, setCpuTemp] = useState(42.5);
  const [flowRate, setFlowRate] = useState(120);
  const [oee, setOee] = useState(98.4);
  const [uptime, setUptime] = useState(99.85);
  const [activeNodes, setActiveNodes] = useState([true, true, false, true]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuTemp(prev => +(prev + (Math.random() - 0.5) * 1.5).toFixed(1));
      setFlowRate(prev => Math.floor(prev + (Math.random() - 0.5) * 8));
      setOee(prev => +(98.0 + Math.random() * 1.8).toFixed(1));
      setUptime(prev => +(99.8 + Math.random() * 0.15).toFixed(2));
      setActiveNodes(prev => prev.map((val, idx) => Math.random() > 0.15));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-dark rounded-3xl p-6 border border-white/10 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -right-16 -top-16 w-36 h-36 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-36 h-36 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />

      {/* Screen Header */}
      <div className="flex items-center justify-between mb-5 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          {/* Mini SAC Emblem */}
          <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center">
            <span className="text-[10px] font-black text-cyan-300 font-mono">SAC</span>
          </div>
          <span className="text-[11px] text-white font-mono font-bold tracking-wider">SAC-SCADA_OS v4.2</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-md border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> AKTİF HAT
        </div>
      </div>

      {/* Grid Status Layout */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        {/* Metric 1 */}
        <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] text-cyan-200/50 font-semibold">SICAKLIK</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl font-bold font-mono text-cyan-400">{cpuTemp}</span>
            <span className="text-xs text-cyan-300">°C</span>
          </div>
          {/* Sparkline simulation */}
          <div className="h-6 flex items-end gap-0.5 mt-2 overflow-hidden">
            {Array.from({ length: 15 }).map((_, i) => (
              <div 
                key={i} 
                className="bg-cyan-400/30 w-full rounded-t-sm transition-all duration-300"
                style={{ height: `${20 + Math.random() * 80}%` }}
              />
            ))}
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] text-cyan-200/50 font-semibold">DEBİ HIZI</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl font-bold font-mono text-emerald-400">{flowRate}</span>
            <span className="text-xs text-cyan-300">m³/s</span>
          </div>
          {/* Sparkline simulation */}
          <div className="h-6 flex items-end gap-0.5 mt-2 overflow-hidden">
            {Array.from({ length: 15 }).map((_, i) => (
              <div 
                key={i} 
                className="bg-emerald-400/30 w-full rounded-t-sm transition-all duration-300"
                style={{ height: `${30 + Math.random() * 70}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Animated Flow Diagram */}
      <div className="bg-white/5 border border-white/5 rounded-xl p-4 mb-4 font-mono text-[9px] text-cyan-200/80 space-y-3">
        <div className="flex items-center justify-between text-cyan-200/40 border-b border-white/5 pb-1 text-[8px] font-bold">
          <span>SAHA HATLARI</span>
          <span>DURUM</span>
        </div>
        <div className="space-y-2">
          {['HAT A: Konveyör Grubu', 'HAT B: Paketleme Hücresi', 'HAT C: Robotik Paletleme', 'HAT D: Dozajlama Tankı'].map((label, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${activeNodes[idx] ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                {label}
              </span>
              <span className={activeNodes[idx] ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                {activeNodes[idx] ? 'RUN' : 'STOP'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Production stats footer */}
      <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-4 text-center">
        <div>
          <div className="text-xs font-bold text-white font-mono">{oee}%</div>
          <div className="text-[8px] text-cyan-200/40">OEE ORANI</div>
        </div>
        <div>
          <div className="text-xs font-bold text-cyan-400 font-mono">{uptime}%</div>
          <div className="text-[8px] text-cyan-200/40">UPTIME</div>
        </div>
        <div>
          <div className="text-xs font-bold text-emerald-400 font-mono">0</div>
          <div className="text-[8px] text-cyan-200/40">KRİTİK HATA</div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage({ onOpenQuote }) {
  useScrollReveal();

  const { cms } = useCms();
  const { hero, stats, services, projects, sectors, about } = cms;

  return (
    <div className="page-enter relative">

      {/* ================================================
          HERO — Sleek high-tech dark background with glowing dashboard
         ================================================ */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-flow-dark text-white">
        {/* Ambient background animations */}
        <div className="blob w-[600px] h-[600px] bg-cyan-600/20 top-[-10%] left-[-10%] float" />
        <div className="blob w-[500px] h-[500px] bg-emerald-600/15 bottom-[-10%] right-[-10%] float" style={{ animationDelay: '2s' }} />

        {/* Hero Background Image from CMS */}
        {hero.heroImage && (
          <div className="absolute inset-0 z-0 opacity-20 overflow-hidden pointer-events-none">
            <img src={hero.heroImage} alt="SAC Automation Hero" className="w-full h-full object-cover mix-blend-luminosity" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/60" />
          </div>
        )}

        {/* Tech Grid Background overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />

        {/* Hero Watermark Logo - Perfectly Centered, Proportional & Subtle */}
        <SacWatermark theme="dark" opacity={0.05} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-32 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-8">
            <div className="pill bg-cyan-500/10 text-cyan-300 border-cyan-500/30 w-fit backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              SAC Endüstriyel Otomasyon Mühendisliği
            </div>
            
            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.08] tracking-tight">
              {hero.headline.split(' ').map((word, i) => (
                <span key={i} className={word.includes('&') || word.includes('Akıllı') ? 'text-gradient-white block sm:inline' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
              {hero.subheadline}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onOpenQuote()}
                className="btn btn-primary text-base px-8 py-4 rounded-2xl shadow-xl shadow-cyan-900/40"
              >
                {hero.ctaLabel} <ArrowRight className="w-5 h-5" />
              </button>
              <Link to="/projeler" className="btn btn-glass text-white border-white/10 hover:bg-white/10 text-base px-8 py-4 rounded-2xl">
                Saha Projeleri
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 pt-4 border-t border-white/5">
              {hero.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold">{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SCADA Live Dashboard Widget */}
          <div className="lg:col-span-5 hidden lg:block">
            <LiveScadaPanel />
          </div>
        </div>

        {/* Floating scroll down cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
          <span className="text-[10px] tracking-widest uppercase font-mono">Kaydırın</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* Relative container holding page pipeline line */}
      <div className="relative">
        {/* Dynamic Industrial Flow Connection Line */}
        <ScrollPipeline />

        {/* ================================================
            STATS — Elegant glass floating row
           ================================================ */}
        <section id="stats-section" className="section-flow bg-white bg-cad-grid py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 flex flex-col items-center gap-3">
              <span className="inline-block text-xs font-mono tracking-widest uppercase text-cyan-500 font-bold bg-cyan-500/10 px-4 py-1.5 rounded-full border border-cyan-500/20">
                {cms.sectionTitles?.stats?.tag || "Gücümüz"}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 leading-tight">
                {cms.sectionTitles?.stats?.title || "Rakamlarla Biz"}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat, i) => {
                const Icon = iconMap[stat.icon] || Award;
                const colors = [
                  'bg-cyan-50 border-cyan-100 text-cyan-600',
                  'bg-sky-50 border-sky-100 text-sky-600',
                  'bg-emerald-50 border-emerald-100 text-emerald-600',
                  'bg-teal-50 border-teal-100 text-teal-600'
                ];
                return (
                  <div 
                    key={stat.id} 
                    className="glass-card p-6 border border-slate-100 flex flex-col items-center text-center reveal"
                    style={{ transitionDelay: `${i * 0.1}s` }}
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 border ${colors[i % colors.length]}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="font-display font-black text-4xl text-gradient mb-1">
                      {stat.suffix ? <CountUp target={stat.value} suffix={stat.suffix} /> : stat.value}
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================
            BRANDS / PARTNERS — Modern tech logos grid
           ================================================ */}
        <section className="relative z-20 bg-slate-900 pb-20 pt-16 border-y border-slate-800 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16 flex flex-col items-center gap-4">
              <span className="inline-block text-xs font-mono tracking-widest uppercase text-cyan-400 font-bold bg-cyan-500/10 px-4 py-1.5 rounded-full border border-cyan-500/20">
                {cms.sectionTitles?.brands?.tag || "Ortak Altyapı Standartları"}
              </span>
              <h3 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
                {cms.sectionTitles?.brands?.title || "Entegre Çalıştığımız Markalar & Ortaklar"}
              </h3>
            </div>
            
            <div className="overflow-hidden w-full relative">
              {/* Fade edges for dark mode */}
              <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
              <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />

              <div className="animate-marquee gap-10">
                {[...Array(2)].map((_, loopIndex) => (
                  <React.Fragment key={loopIndex}>
                    {cms.brands.map((brand, i) => (
                      <div key={i} className="group bg-slate-800/50 backdrop-blur-sm p-8 flex flex-col items-center justify-center border border-slate-700 h-48 w-80 flex-shrink-0 opacity-70 hover:opacity-100 hover:bg-slate-800 hover:-translate-y-2 transition-all shadow-xl rounded-3xl">
                        <img src={brand.image} alt={brand.name} className={`${brand.imgClass || 'h-20'} object-contain brightness-0 invert opacity-80 group-hover:opacity-100 group-hover:brightness-100 group-hover:invert-0 transition-all duration-300`} />
                        <span className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-6 group-hover:text-white transition-colors">{brand.tag}</span>
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================
            SERVICES — Clean minimalist card presentation
           ================================================ */}
        <section id="services-section" className="section-flow bg-slate-50 bg-cad-grid py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <div className="pill bg-cyan-50 text-cyan-700 border-cyan-200 mx-auto">
                Uzmanlık Alanlarımız
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 leading-tight reveal">
                Mühendislik & <span className="text-gradient">Otomasyon</span> Hizmetleri
              </h2>
              <p className="text-slate-500 reveal" style={{ transitionDelay: '0.1s' }}>
                Endüstriyel süreçlerinizin verimliliğini artıran son teknoloji otomasyon çözümleri.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => {
                const Icon = iconMap[s.icon] || Cpu;
                const cardColors = [
                  { gradient: 'from-cyan-500 to-teal-500', bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-100' },
                  { gradient: 'from-sky-500 to-blue-500', bg: 'bg-sky-50', text: 'text-sky-600', border: 'border-sky-100' },
                  { gradient: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100' },
                  { gradient: 'from-teal-500 to-cyan-500', bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-100' },
                  { gradient: 'from-sky-500 to-cyan-500', bg: 'bg-sky-50', text: 'text-sky-600', border: 'border-sky-100' },
                  { gradient: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100' },
                ];
                const c = cardColors[i % cardColors.length];
                return (
                  <Link
                    key={s.id}
                    to={`/hizmetler/${s.id}`}
                    className="reveal glass-card p-6 flex flex-col justify-between h-[360px] border border-white"
                    style={{ transitionDelay: `${i * 0.08}s` }}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white shadow-md`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        {s.badge && (
                          <span className={`pill text-[9px] font-bold py-1 px-3 ${c.bg} ${c.text} ${c.border}`}>
                            {s.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5">
                        {s.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed line-clamp-4">
                        {s.shortDesc}
                      </p>
                    </div>
                    <div className={`flex items-center gap-2 text-xs font-bold ${c.text} mt-4`}>
                      Detaylı İncele <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================
            PROJECTS — Highly polished photo cards
           ================================================ */}
        <section id="projects-section" className="section-flow bg-white bg-cad-grid py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <div className="pill bg-sky-50 text-sky-700 border-sky-200 mx-auto">
                Saha Referansları
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 leading-tight reveal">
                Devreye Alınan <span className="text-gradient">Başarılı Projeler</span>
              </h2>
              <p className="text-slate-500 reveal" style={{ transitionDelay: '0.1s' }}>
                Türkiye genelinde devreye aldığımız endüstriyel mühendislik ve otomasyon referansları.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((p, i) => (
                <div
                  key={p.id}
                  className="reveal glass-card overflow-hidden border border-slate-100 flex flex-col justify-between h-[420px]"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className="relative h-48 w-full overflow-hidden shrink-0">
                    <img 
                      src={p.image} 
                      alt={p.title} 
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 pill bg-white/90 text-cyan-700 border-none font-bold text-[9px] shadow-sm">
                      {p.sector}
                    </span>
                    <span className="absolute bottom-4 right-4 text-white text-xs font-mono font-bold bg-slate-900/60 px-2 py-0.5 rounded">
                      {p.year}
                    </span>
                  </div>

                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-slate-900 text-base line-clamp-2 mb-2 leading-snug">
                        {p.title}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                        {p.desc}
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mt-4">
                      {p.tags.slice(0, 3).map((t, ti) => (
                        <span key={ti} className="text-[10px] font-bold bg-sky-50/80 text-sky-600 px-2 py-1 rounded-md">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12 reveal">
              <Link to="/projeler" className="btn btn-primary">
                Tüm Projeleri İncele <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================
            SECTORS — Grid of activities
           ================================================ */}
        <section id="sectors-section" className="section-flow bg-slate-50 bg-cad-grid py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <div className="pill bg-emerald-50 text-emerald-700 border-emerald-200 mx-auto">
                SEKTÖRLER
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 leading-tight reveal">
                Faaliyet Gösterdiğimiz <span className="text-gradient-emerald">Saha Alanları</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {sectors.map((s, i) => (
                <div
                  key={i}
                  className="reveal glass-card p-6 text-center flex flex-col h-full border border-slate-100 hover:shadow-xl transition-shadow bg-white rounded-3xl"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="mb-4 flex justify-center h-36 items-center">
                    {s.image ? (
                      <img src={s.image} alt={s.name} className="h-full w-full object-contain mx-auto opacity-95 hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <span className="text-4xl">{['🚗', '💊', '⚓', '🧪', '☀️', '🏭', '💧'][i] || '🏭'}</span>
                    )}
                  </div>
                  
                  <h3 className="font-display font-bold text-slate-800 text-sm mb-2">{s.name}</h3>
                  <p className="text-slate-500 text-[10px] leading-relaxed mb-4 flex-grow">
                    {s.desc}
                  </p>
                  
                  <div className="text-emerald-600 font-bold text-[9px] uppercase tracking-wider mt-auto pt-2 border-t border-slate-50">
                    {s.count}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================
            CTA / ABOUT SECTION — High-impact kurumsal CTA
           ================================================ */}
        <section id="cta-section" className="section-flow bg-flow-dark py-28 text-white relative overflow-hidden">
          {/* Centered SAC Watermark in dark CTA */}
          <SacWatermark theme="dark" opacity={0.05} />
          <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative z-10">
            <div className="pill bg-white/5 text-cyan-300 border-white/10 mx-auto">
              {cms.sectionTitles?.aboutFeatures?.tag || "Neden Biz?"}
            </div>
            
            <h2 className="font-display text-4xl sm:text-5xl font-black leading-tight reveal">
              {about.title}
            </h2>
            
            <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto reveal" style={{ transitionDelay: '0.1s' }}>
              {cms.sectionTitles?.aboutFeatures?.desc || about.body}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 reveal" style={{ transitionDelay: '0.2s' }}>
              {about.features.map((f, i) => {
                const icons = [Users, Award, Zap, Shield];
                const IconComponent = icons[i % icons.length];
                const colors = [
                  'from-cyan-500 to-sky-500',
                  'from-sky-500 to-blue-600',
                  'from-emerald-500 to-teal-500',
                  'from-teal-500 to-cyan-600'
                ];
                return (
                  <div key={i} className="glass-dark rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 border border-white/10 text-center sm:text-left hover:border-cyan-500/40 transition-all hover:-translate-y-1 group">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors[i % colors.length]} flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="pt-1">
                      <h3 className="text-lg font-display font-bold text-white mb-1.5 group-hover:text-cyan-300 transition-colors">{f.title}</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-6 reveal" style={{ transitionDelay: '0.3s' }}>
              <Link to="/iletisim" className="btn btn-primary text-base px-8 py-4 rounded-2xl">
                İletişime Geçin <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/hakkimizda" className="btn btn-glass text-white border-white/10 hover:bg-white/10 text-base px-8 py-4 rounded-2xl">
                Kurumsal Profil
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
