import React from 'react';
import { Users, Award, Lightbulb, ShieldCheck, CheckCircle2 } from 'lucide-react';
import sacLogoDark from '../assets/logos/sac-logo-dark.svg';

const reasons = [
  { title: 'Uzman Mühendis Kadrosu', desc: 'Sertifikalı, 15+ yıl tecrübeli mühendis ve teknisyen ekibi.', icon: Users, color: 'from-cyan-500 to-sky-600' },
  { title: 'Yüzlerce Başarılı Proje', desc: 'Türkiye genelinde tamamlanmış 450+ saha projesi birikimi.', icon: Award, color: 'from-sky-400 to-cyan-500' },
  { title: 'Endüstri 4.0 Teknolojisi', desc: 'IoT, SCADA ve bulut tabanlı sistemlerle geleceğe hazırlık.', icon: Lightbulb, color: 'from-emerald-500 to-teal-600' },
  { title: 'Zamanında & Güvenilir', desc: 'Şeffaf proje yönetimi ve sıfır duruş garantili teslim anlayışı.', icon: ShieldCheck, color: 'from-sky-500 to-blue-600' },
];

const checks = [
  'EPLAN P8 Şema Projelendirme',
  'FAT & SAT Test Sertifikasyonu',
  'Rittal IP65 Pano Montajı',
  '7/24 Kesintisiz Saha Desteği',
  'S5-S7 PLC Sıfır Duruş Revizyonu',
  'SCADA Uzaktan İzleme Altyapısı',
];

export default function AboutSection() {
  return (
    <section id="hakkimizda" className="py-24 bg-gradient-to-b from-cyan-50 to-white relative overflow-hidden">
      <div className="blob w-80 h-80 bg-sky-100 top-0 left-0 opacity-40" />

      {/* SAC Brand Watermark */}
      <div className="absolute top-0 right-0 pointer-events-none overflow-hidden">
        <img
          src={sacLogoDark}
          alt=""
          className="w-[45vw] max-w-[500px] h-auto object-contain translate-x-1/4 -translate-y-1/4 opacity-10"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left */}
          <div className="lg:col-span-6 space-y-6 reveal-left">
            <div className="pill bg-cyan-100 text-cyan-700 w-fit">Neden SAC Otomasyon?</div>
            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
              Sağlam Adımlar,<br />
              <span className="gradient-text">Çözüm Odaklı</span> Hizmet
            </h2>
            <p className="text-slate-500 leading-relaxed">
              <strong className="text-slate-700">SAC Endüstriyel Otomasyon</strong> olarak sanayi tesislerinizin elektrik ve otomasyon altyapısında yenilikçi ve güvenilir çözümler sunuyoruz. Kalite, iş güvenliği ve verimliliği bir araya getiriyoruz.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {checks.map((c, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                  <span>{c}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a href="#iletisim" className="btn-primary text-base px-7 py-4 rounded-2xl inline-flex">
                Bizimle İletişime Geçin
              </a>
            </div>
          </div>

          {/* Right: pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 reveal-right">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <div
                  key={i}
                  className="glass-card p-6 group hover:shadow-2xl"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className={`icon-badge bg-gradient-to-br ${r.color} shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-heading font-bold text-slate-900 mb-1.5">{r.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
