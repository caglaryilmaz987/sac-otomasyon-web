import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { Phone, Mail, Menu, X, ChevronDown, Calculator, Settings, MessageSquare } from 'lucide-react';

export default function Navbar({ onOpenQuote }) {
  const { cms } = useCms();
  const { company } = cms;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const defaultNavLinks = [
    { id: '1', label: 'Anasayfa', to: '/' },
    { id: '2', label: 'Hizmetler', to: '/hizmetler', hasDropdown: true },
    { id: '3', label: 'Projeler', to: '/projeler' },
    { id: '4', label: 'Galeri', to: '/galeri' },
    { id: '5', label: 'Hakkımızda', to: '/hakkimizda' },
    { id: '6', label: 'İletişim', to: '/iletisim' },
  ];

  const navLinks = (cms.navLinks && cms.navLinks.length > 0) ? cms.navLinks : defaultNavLinks;

  // Modern High-Tech SVG Logo for SAC Otomasyon
  const TechLogo = () => (
    <svg className="w-12 h-12 sm:w-14 sm:h-14 text-white group-hover:scale-105 transition-all duration-300 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      {/* Outer Hexagon */}
      <path d="M50 5L89 27.5V72.5L50 95L11 72.5V27.5L50 5Z" stroke="url(#logoGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Inner Nodes & Circuit Connections */}
      <circle cx="50" cy="50" r="10" fill="url(#logoGrad)" />
      <line x1="50" y1="50" x2="50" y2="20" stroke="url(#logoGrad)" strokeWidth="4" />
      <line x1="50" y1="50" x2="76" y2="65" stroke="url(#logoGrad)" strokeWidth="4" />
      <line x1="50" y1="50" x2="24" y2="65" stroke="url(#logoGrad)" strokeWidth="4" />
      {/* Small glowing vertices */}
      <circle cx="50" cy="20" r="5" fill="#ffffff" stroke="#0891b2" strokeWidth="2" />
      <circle cx="76" cy="65" r="5" fill="#ffffff" stroke="#0891b2" strokeWidth="2" />
      <circle cx="24" cy="65" r="5" fill="#ffffff" stroke="#0891b2" strokeWidth="2" />
    </svg>
  );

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
    <>
      {/* Top utility contact info row */}
      <div className="relative z-50 bg-slate-950 text-slate-400 text-[10px] sm:text-xs py-2 px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <a href={`tel:${cms.company.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-cyan-400" /> {cms.company.phone}
            </a>
            <a href={`mailto:${cms.company.email}`} className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-cyan-400" /> {cms.company.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/95 backdrop-blur-xl shadow-xl shadow-cyan-950/30 py-2.5 border-b border-cyan-500/20'
          : 'bg-slate-900/90 backdrop-blur-md py-3.5 border-b border-white/5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left: Logo + Desktop Navigation grouped together */}
          <div className="flex items-center gap-6 lg:gap-10">
            {/* Official SAC Otomasyon Corporate Logo */}
            <Link to="/" className="flex items-center group py-0.5 flex-shrink-0">
              <img
                src={company.logo || "/logos/sac-logo-official-badge.svg"}
                alt={company.name || "SAC Endüstriyel Otomasyon"}
                className="h-12 sm:h-14 md:h-[56px] w-auto object-contain rounded-2xl group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_2px_15px_rgba(6,182,212,0.35)]"
              />
            </Link>

            {/* Desktop Links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map(l => (
                <div key={l.to} className="relative">
                  {l.hasDropdown ? (
                    <div
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      className="relative"
                    >
                      <NavLink
                        to={l.to}
                        className={({ isActive }) =>
                          `nav-link flex items-center gap-1 cursor-pointer ${isActive ? 'active' : ''}`
                        }
                      >
                        {l.label} <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                      </NavLink>

                      {/* Services Dropdown Box */}
                      {servicesOpen && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-72 slide-down">
                          <div className="bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-500/20 p-3">
                            {cms.services.slice(0, 7).map(s => (
                              <Link
                                key={s.id}
                                to={`/hizmetler/${s.id}`}
                                className="block px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-200 hover:bg-cyan-500/15 hover:text-cyan-300 transition-colors"
                                onClick={() => setServicesOpen(false)}
                              >
                                {s.title}
                              </Link>
                            ))}
                            <Link
                              to="/hizmetler"
                              className="block px-3 py-2.5 mt-2 text-xs font-bold text-center text-cyan-400 border-t border-white/5 hover:text-cyan-300"
                              onClick={() => setServicesOpen(false)}
                            >
                              Tüm Çözümleri Gör →
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavLink
                      to={l.to}
                      className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                      {l.label}
                    </NavLink>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Social Icons & CTA Action button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getWhatsappUrl(company.whatsapp, 'Merhaba, otomasyon projemiz hakkında bilgi almak istiyoruz.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-white hover:border-emerald-400 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:scale-105"
              title="WhatsApp İletişim Hattı (0543 940 35 12)"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.42-.42-.57-.43h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.71 4.3 3.8 2.53 1.09 2.53.73 2.99.69.46-.05 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.3Z" />
              </svg>
            </a>
            <a
              href={company.instagram || "https://instagram.com/sacotomasyon"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-400 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:border-pink-400 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(236,72,153,0.4)] hover:scale-105"
              title="Instagram Sayfamız"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            <a
              href={company.linkedin || "https://linkedin.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 hover:bg-sky-500 hover:text-white hover:border-sky-400 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(14,165,233,0.4)] hover:scale-105"
              title="LinkedIn Profilimiz"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94Z" />
              </svg>
            </a>
            <button
              onClick={() => onOpenQuote()}
              className="btn btn-primary btn-sm px-5 py-2.5 shadow-lg shadow-cyan-500/20 ml-1"
            >
              Teklif Al
            </button>
          </div>

          {/* Mobile Actions: WhatsApp quick icon + Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={getWhatsappUrl(company.whatsapp, 'Merhaba, mobil siteniz üzerinden bilgi almak istiyorum.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center"
              title="WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl border border-white/10 text-white hover:bg-white/10 transition-all cursor-pointer flex items-center justify-center"
              aria-label="Menüyü Aç"
            >
              {mobileOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5 text-slate-200" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Clean Fullscreen Modal) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-2xl flex flex-col p-6 md:hidden overflow-y-auto animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center">
              <img
                src={company.logo || "/logos/sac-logo-official-badge.svg"}
                alt={company.name || "SAC Endüstriyel Otomasyon"}
                className="h-11 w-auto object-contain rounded-xl"
              />
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white border border-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links */}
          <div className="py-5 flex flex-col gap-1.5">
            {navLinks.map(l => (
              <div key={l.to} className="space-y-1">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex-grow py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                        isActive 
                          ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-slate-950 shadow-md font-black' 
                          : 'text-slate-200 hover:bg-white/5 hover:text-cyan-400'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                  {l.hasDropdown && (
                    <button
                      type="button"
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className="p-3 text-slate-400 hover:text-cyan-400 cursor-pointer"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-cyan-400' : ''}`} />
                    </button>
                  )}
                </div>

                {/* Mobile Submenu for Services */}
                {l.hasDropdown && servicesOpen && (
                  <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-900/60 rounded-xl border border-white/5 my-1">
                    {cms.services.slice(0, 6).map(s => (
                      <Link
                        key={s.id}
                        to={`/hizmetler/${s.id}`}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 px-3 rounded-lg text-xs font-semibold text-slate-400 hover:text-cyan-300 hover:bg-white/5"
                      >
                        • {s.title}
                      </Link>
                    ))}
                    <Link
                      to="/hizmetler"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-3 text-xs font-bold text-cyan-400 hover:underline"
                    >
                      Tüm Hizmetleri İncele →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Social Links Bar */}
          <div className="grid grid-cols-3 gap-2 py-4 my-2 border-y border-white/10">
            <a
              href={getWhatsappUrl(company.whatsapp, 'Merhaba, otomasyon projemiz hakkında bilgi almak istiyoruz.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold"
            >
              <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
            </a>
            <a
              href={company.instagram || "https://instagram.com/sacotomasyon"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-pink-500/15 border border-pink-500/30 text-pink-400 text-xs font-bold"
            >
              Instagram
            </a>
            <a
              href={company.linkedin || "https://linkedin.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-bold"
            >
              LinkedIn
            </a>
          </div>

          {/* Mobile Bottom CTA */}
          <div className="mt-auto pt-4 flex flex-col gap-2.5">
            <button
              onClick={() => { setMobileOpen(false); onOpenQuote(); }}
              className="btn btn-primary w-full justify-center py-3.5 text-center rounded-xl font-black text-sm shadow-lg shadow-cyan-500/20"
            >
              Hemen Teklif Al
            </button>
            <a
              href={`tel:${company.phone}`}
              className="flex items-center justify-center gap-2 text-xs font-bold text-slate-300 py-3 rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800"
            >
              <Phone className="w-4 h-4 text-cyan-400" /> {company.phone}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
