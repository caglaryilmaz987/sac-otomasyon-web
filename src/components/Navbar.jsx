import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { Phone, Mail, Menu, X, ChevronDown, Calculator, Settings } from 'lucide-react';

export default function Navbar({ onOpenQuote }) {
  const { cms } = useCms();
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

  const navLinks = [
    { label: 'Anasayfa', to: '/' },
    { label: 'Hizmetler', to: '/hizmetler', hasDropdown: true },
    { label: 'Projeler', to: '/projeler' },
    { label: 'Galeri', to: '/galeri' },
    { label: 'Hakkımızda', to: '/hakkimizda' },
    { label: 'İletişim', to: '/iletisim' },
  ];

  // Modern High-Tech SVG Logo for SAC Otomasyon
  const TechLogo = () => (
    <svg className="w-9 h-9 text-white group-hover:scale-105 transition-transform duration-300" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818cf8" />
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
      <circle cx="50" cy="20" r="5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
      <circle cx="76" cy="65" r="5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
      <circle cx="24" cy="65" r="5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
    </svg>
  );

  return (
    <>
      {/* Top utility contact info row */}
      <div className="relative z-50 bg-slate-950 text-slate-400 text-[10px] sm:text-xs py-2 px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <a href={`tel:${cms.company.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-indigo-400" /> {cms.company.phone}
            </a>
            <a href={`mailto:${cms.company.email}`} className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-indigo-400" /> {cms.company.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-500 ${
        scrolled
          ? 'glass shadow-lg shadow-indigo-900/5 py-2.5'
          : 'bg-slate-900/90 backdrop-blur-md py-4 border-b border-white/5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            {cms.company.logo ? (
              <img 
                src={cms.company.logo} 
                alt="SAC Otomasyon" 
                className="h-20 md:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105 bg-white rounded-xl p-1.5 border border-slate-100 shadow-sm" 
              />
            ) : (
              <>
                <div className="relative">
                  <TechLogo />
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900 animate-pulse" />
                </div>
                <div>
                  <div className={`font-display font-black text-xl leading-none tracking-tight transition-colors ${
                    scrolled ? 'text-slate-900' : 'text-white'
                  }`}>
                    SAC <span className="text-gradient">OTOMASYON</span>
                  </div>
                  <div className={`text-[9px] font-mono font-bold tracking-widest uppercase mt-0.5 ${
                    scrolled ? 'text-slate-400' : 'text-indigo-300/60'
                  }`}>
                    Endüstriyel Mühendislik
                  </div>
                </div>
              </>
            )}
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8">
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
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-64 slide-down">
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-2.5">
                          {cms.services.slice(0, 7).map(s => (
                            <Link
                              key={s.id}
                              to={`/hizmetler/${s.id}`}
                              className="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                              onClick={() => setServicesOpen(false)}
                            >
                              {s.title}
                            </Link>
                          ))}
                          <Link
                            to="/hizmetler"
                            className="block px-3 py-2.5 mt-1.5 text-xs font-bold text-center text-indigo-600 border-t border-slate-50 hover:text-indigo-800"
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

          {/* CTA Action button */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => onOpenQuote()}
              className="btn btn-primary btn-sm px-5 py-2.5"
            >
              Teklif Al
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2.5 rounded-xl border transition-all cursor-pointer ${
              scrolled 
                ? 'border-slate-200 text-slate-700 hover:bg-slate-50' 
                : 'border-white/10 text-white hover:bg-white/5'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

        {/* Mobile slide-down menu */}
        {mobileOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 px-4 py-5 space-y-2 shadow-xl slide-down">
            {navLinks.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block py-3 px-4 rounded-xl text-sm font-semibold transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => { setMobileOpen(false); onOpenQuote(); }}
                className="btn btn-primary w-full justify-center py-3 text-sm rounded-xl"
              >
                Teklif Hesapla
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
