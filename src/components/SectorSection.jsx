import React from 'react';
import { SECTORS } from '../data';
import { Car, Syringe, Anchor, FlaskConical, Sun, Building2, Droplets, ArrowUpRight } from 'lucide-react';

const iconMap = { Car, Syringe, Anchor, FlaskConical, Sun, Building2, Droplets };
const colors = [
  { bg: 'bg-gradient-to-br from-indigo-500 to-violet-600', light: 'bg-indigo-50' },
  { bg: 'bg-gradient-to-br from-rose-500 to-pink-600', light: 'bg-rose-50' },
  { bg: 'bg-gradient-to-br from-sky-500 to-blue-600', light: 'bg-sky-50' },
  { bg: 'bg-gradient-to-br from-amber-500 to-orange-500', light: 'bg-amber-50' },
  { bg: 'bg-gradient-to-br from-yellow-400 to-amber-500', light: 'bg-yellow-50' },
  { bg: 'bg-gradient-to-br from-slate-600 to-slate-800', light: 'bg-slate-50' },
  { bg: 'bg-gradient-to-br from-teal-500 to-emerald-600', light: 'bg-teal-50' },
];

export default function SectorSection() {
  return (
    <section id="faaliyet-alanlari" className="py-24 bg-white relative overflow-hidden">
      <div className="blob w-96 h-96 bg-indigo-50 -bottom-20 -right-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="pill bg-emerald-100 text-emerald-700 justify-center mx-auto w-fit">Sektörel Deneyim</div>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 reveal">
            Faaliyet Gösterdiğimiz <span className="gradient-text-blue">Sektörler</span>
          </h2>
          <p className="text-slate-500 reveal" style={{transitionDelay:'0.1s'}}>
            Farklı sanayi kollarının özel standartlarına uyum sağlayan mühendislik deneyimimiz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SECTORS.map((s, i) => {
            const Icon = iconMap[s.icon] || Building2;
            const c = colors[i % colors.length];
            return (
              <div
                key={i}
                className={`reveal group rounded-2xl p-6 ${c.light} border-2 border-transparent hover:border-current hover:shadow-xl transition-all duration-300 cursor-default`}
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                <div className={`icon-badge ${c.bg} mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-heading font-bold text-slate-900">{s.name}</h3>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 group-hover:scale-110 transition-all" />
                </div>
                <p className="text-slate-500 text-xs leading-relaxed mb-3">{s.desc}</p>
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">{s.count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
