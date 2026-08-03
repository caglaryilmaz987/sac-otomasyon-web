import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data';
import { Phone, Mail, Calculator, Menu, X, Cpu, ChevronDown } from 'lucide-react';

export default function Header({ onOpenQuote, onOpenAdminDemo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Hizmetler', href: '#hizmetler' },
    { label: 'Projeler', href: '#projeler' },
    { label: 'Sektörler', href: '#faaliyet-alanlari' },
    { label: 'Hakkımızda', href: '#hakkimizda' },
    { label: 'İletişim', href: '#iletisim' },
  ];

  return (
    <>
      {/* Top info bar */}
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          <div className="flex items-center gap-5">
            <a href={`tel:${COMPANY_INFO.phone}`} className="flex items-center gap-1.5 hover:text-indigo-200 transition-colors">
              <Phone className="w-3.5 h-3.5" /> {COMPANY_INFO.phone}
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="hidden sm:flex items-center gap-1.5 hover:text-indigo-200 transition-colors">
              <Mail className="w-3.5 h-3.5" /> {COMPANY_INFO.email}
            </a>
          </div>
          <button
            onClick={onOpenAdminDemo}
            className="text-[11px] font-semibold bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors cursor-pointer"
          >
            ⚙️ CMS & Hosting Demo
          </button>
        </div>
      </div>

      {/* Main nav */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-indigo-100/50 border-b border-indigo-50'
          : 'bg-white/60 backdrop-blur-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white"></span>
            </div>
            <div>
              <div className="font-heading font-extrabold text-xl text-slate-900 leading-none tracking-tight">
                SAC <span className="gradient-text">OTOMASYON</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Endüstriyel Mühendislik</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button onClick={onOpenQuote} className="btn-primary text-sm">
              <Calculator className="w-4 h-4" />
              Teklif Al
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="sm:hidden p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-indigo-50"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="sm:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1">
            {navLinks.map(l => (
              <a
                key={l.href} href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => { setMobileOpen(false); onOpenQuote(); }}
              className="btn-primary w-full justify-center mt-3"
            >
              <Calculator className="w-4 h-4" />
              Ücretsiz Teklif Al
            </button>
          </div>
        )}
      </header>
    </>
  );
}
