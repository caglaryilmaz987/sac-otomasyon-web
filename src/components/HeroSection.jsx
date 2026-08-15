import React, { useEffect, useRef, useState } from 'react';
import { STATS, COMPANY_INFO } from '../data';
import { useCms } from '../context/CmsContext';
import { ArrowRight, CheckCircle2, Award, Users, Clock, ChevronDown, Zap, Shield } from 'lucide-react';
import sacLogoSvg from '../assets/logos/sac-logo-tech-dark.svg';

function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const num = parseInt(target.replace(/\D/g, '')) || 0;
        const duration = 1800;
        const steps = 60;
        const increment = num / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= num) { setCount(num); clearInterval(timer); }
          else setCount(Math.floor(current));
        }, duration / steps);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const iconMap = {
  CheckCircle2: CheckCircle2,
  Award: Award,
  Users: Users,
  Clock: Clock,
};

export default function HeroSection({ onOpenQuote }) {
  const { cms } = useCms();

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden hero-bg dot-grid">
      
      {/* Hero Watermark */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <img
          src={sacLogoSvg}
          alt=""
          className="w-[90vw] sm:w-[70vw] md:w-[55vw] max-w-[750px] h-auto object-contain opacity-20"
        />
      </div>

      {/* Animated blobs */}
      <div className="blob w-80 h-80 bg-cyan-300 top-0 right-0 opacity-30 animate-float" style={{animationDelay:'0s'}} />
      <div className="blob w-96 h-96 bg-purple-300 bottom-0 left-0 opacity-25 animate-float" style={{animationDelay:'2s'}} />
      <div className="blob w-64 h-64 bg-pink-200 top-1/2 right-1/4 opacity-20 animate-float" style={{animationDelay:'1s'}} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT: Copy */}
          <div className="space-y-7">
            {/* Pill badge */}
            <div className="pill bg-cyan-100 text-cyan-700">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
              SAC Endüstriyel Otomasyon & Mühendislik
            </div>

            <h1 className="font-heading text-5xl sm:text-6xl font-extrabold leading-[1.1] text-slate-900">
              Üretiminiz İçin <br />
              <span className="gradient-text">Akıllı & Güvenilir</span><br />
              Otomasyon
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed max-w-xl">
              Makine, proses ve robotik otomasyon sistemlerinde 15+ yıl saha deneyimi. Siemens, Omron, KUKA ve Schneider entegrasyonuyla üretiminizi bir üst seviyeye taşıyoruz.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button onClick={onOpenQuote} className="btn-primary text-base px-7 py-4 rounded-2xl shadow-xl shadow-cyan-200">
                Ücretsiz Teklif Hesapla
                <ArrowRight className="w-5 h-5" />
              </button>
              <a href="#projeler" className="btn-secondary text-base px-7 py-4 rounded-2xl">
                Projelerimiz →
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Shield className="w-4 h-4 text-emerald-500" />
                <span>Safety SIL3 Sertifikalı</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>7/24 Saha Desteği</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle2 className="w-4 h-4 text-cyan-500" />
                <span>Siemens TIA Partner</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Floating dashboard card */}
          <div className="relative hidden lg:block">
            {/* Main card */}
            <div className="glass-card p-6 animate-float" style={{animationDelay:'0.5s'}}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="text-xs text-slate-400 font-mono ml-2">SAC-SCADA v4.2</span>
                </div>
                <span className="pill bg-emerald-100 text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  Canlı İzleme
                </span>
              </div>

              <div className="relative rounded-xl overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80"
                  alt="Otomasyon Saha"
                  className="w-full h-52 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-3 left-3 text-white text-sm font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Hat Durumu: AKTİF — OEE %99.8
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'PLC Yanıt', val: '1.2 ms', color: 'text-cyan-600' },
                  { label: 'Arıza', val: '0', color: 'text-emerald-600' },
                  { label: 'Kapasite', val: '%94', color: 'text-amber-600' },
                ].map(m => (
                  <div key={m.label} className="bg-slate-50 rounded-xl p-3 text-center">
                    <div className={`text-lg font-bold font-mono ${m.color}`}>{m.val}</div>
                    <div className="text-xs text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating chip — top right */}
            <div className="glass-card absolute -top-8 -right-6 p-3.5 flex items-center gap-3 shadow-xl animate-float-rev">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold">⚡</div>
              <div>
                <div className="text-xs text-slate-400">Enerji Tasarrufu</div>
                <div className="text-sm font-bold text-slate-800">%25 Azalma</div>
              </div>
            </div>

            {/* Floating chip — bottom left */}
            <div className="glass-card absolute -bottom-6 -left-6 p-3.5 flex items-center gap-3 shadow-xl animate-float" style={{animationDelay:'1.5s'}}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 flex items-center justify-center text-white font-bold">🤖</div>
              <div>
                <div className="text-xs text-slate-400">Robot Entegrasyonu</div>
                <div className="text-sm font-bold text-slate-800">KUKA / ABB / Fanuc</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat, i) => {
            const Icon = iconMap[stat.icon];
            const colors = ['bg-cyan-100 text-cyan-600','bg-amber-100 text-amber-600','bg-emerald-100 text-emerald-600','bg-sky-100 text-sky-600'];
            return (
              <div key={stat.id} className="glass-card p-5 text-center reveal" style={{transitionDelay:`${i*0.1}s`}}>
                {Icon && (
                  <div className={`w-10 h-10 rounded-xl ${colors[i]} flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                )}
                <div className="stat-number text-3xl mb-1">
                  {stat.value.includes('+') ? <><CountUp target={stat.value} />+</> :
                   stat.value.includes('%') ? <><CountUp target={stat.value} />%</> :
                   stat.value}
                </div>
                <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400">
        <span className="text-xs font-medium">Kaydır</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
