import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { Cpu, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenAdminDemo }) {
  const { cms } = useCms();
  const { company, services } = cms;
  const footer = cms.footer || {
    aboutText: `${company.name} olarak sanayi tesislerinin otomasyon, SCADA, PLC yazılımı ve pano imalatında güvenilir mühendislik ortağınızız.`,
    copyright: `© ${new Date().getFullYear()} ${company.name}. Tüm hakları saklıdır.`,
    badges: ['Safety SIL3', 'Siemens TIA', 'KUKA Robotics', 'EPLAN P8']
  };

  const getWhatsappUrl = (val, message = '') => {
    const defaultNum = '905439403512';
    if (!val) return `https://wa.me/${defaultNum}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
    if (val.startsWith('http')) {
      if (message && !val.includes('text=')) {
        const sep = val.includes('?') ? '&' : '?';
        return `${val}${sep}text=${encodeURIComponent(message)}`;
      }
      return val;
    }
    const clean = val.replace(/\D/g, '');
    const finalNum = clean.startsWith('0') ? '9' + clean : (clean.startsWith('90') ? clean : '90' + clean);
    return `https://wa.me/${finalNum || defaultNum}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-cyan-500/20 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="blob w-96 h-96 bg-cyan-950/40 bottom-0 left-0" />
      <div className="blob w-80 h-80 bg-sky-950/30 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Identity Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-flex items-center group">
              <img
                src={company.logo || "/logos/sac-logo-official-badge.svg"}
                alt={company.name || "SAC Endüstriyel Otomasyon"}
                className="h-16 sm:h-20 w-auto object-contain rounded-2xl group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_4px_20px_rgba(6,182,212,0.35)]"
              />
            </Link>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              {footer.aboutText}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {footer.badges?.map(b => (
                <span key={b} className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-cyan-300">
                  {b}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={getWhatsappUrl(company.whatsapp, 'Merhaba, otomasyon projemiz hakkında bilgi almak istiyoruz.')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 hover:border-emerald-500/50 transition-all flex items-center gap-2 text-xs font-semibold"
                title="WhatsApp İletişim (0543 940 35 12)"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href={company.instagram || 'https://instagram.com/sacotomasyon'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-pink-400 hover:border-pink-500/50 transition-all flex items-center gap-2 text-xs font-semibold"
              >
                <span>Instagram</span>
              </a>
              <a
                href={company.linkedin || 'https://linkedin.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sky-400 hover:border-sky-500/50 transition-all flex items-center gap-2 text-xs font-semibold"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>


          {/* Hizmetler */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">Hizmetler</h4>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map(s => (
                <li key={s.id}>
                  <Link to={`/hizmetler/${s.id}`} className="hover:text-cyan-400 transition-colors">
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
                  <Link to={h} className="hover:text-cyan-400 transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">İletişim</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <a href={`tel:${company.phone}`} className="hover:text-cyan-400">{company.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-cyan-400">{company.email}</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>{company.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>{footer.copyright}</span>
          <div className="flex items-center gap-4">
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
