import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { Cpu, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenAdminDemo }) {
  const { cms } = useCms();
  const { company, services } = cms;

  return (
    <footer className="bg-slate-900 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${company.logo ? 'bg-white p-1 border border-slate-700' : 'bg-gradient-to-br from-indigo-500 to-violet-600'}`}>
                {company.logo
                  ? <img src={company.logo} alt="Logo" className="w-full h-full object-contain" />
                  : <Cpu className="w-5 h-5 text-white" />
                }
              </div>
              <div className="font-display font-extrabold text-lg text-white">
                SAC <span className="text-indigo-400 font-light">OTOMASYON</span>
              </div>
            </Link>
            <p className="leading-relaxed max-w-xs">{company.tagline}</p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={company.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-indigo-400 hover:border-indigo-500 transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Hizmetler */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">Hizmetler</h4>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map(s => (
                <li key={s.id}>
                  <Link to={`/hizmetler/${s.id}`} className="hover:text-indigo-400 transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sayfalar */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">Sayfalar</h4>
            <ul className="space-y-2.5">
              {[['Anasayfa', '/'], ['Hizmetler', '/hizmetler'], ['Projeler', '/projeler'], ['Galeri', '/galeri'], ['Hakkımızda', '/hakkimizda'], ['İletişim', '/iletisim']].map(([l, h]) => (
                <li key={l}>
                  <Link to={h} className="hover:text-indigo-400 transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">İletişim</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                <a href={`tel:${company.phone}`} className="hover:text-indigo-400">{company.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-indigo-400">{company.email}</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>Sancaktepe / İstanbul</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>© {new Date().getFullYear()} {company.name}. Tüm hakları saklıdır.</span>
          <div className="flex items-center gap-4">
            <span className="text-emerald-400 font-mono text-[11px]">✦ 0 TL Hosting • Vercel / Cloudflare</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
