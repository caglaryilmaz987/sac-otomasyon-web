import React, { useState } from 'react';
import { useCms } from '../context/CmsContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Clock, ExternalLink } from 'lucide-react';
import SacWatermark from '../components/SacWatermark';

export default function ContactPage() {
  useScrollReveal();
  const { cms } = useCms();
  const { company } = cms;

  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => { 
    e.preventDefault(); 
    const mailtoLink = `mailto:${company.email}?subject=${encodeURIComponent(form.subject || 'Web Sitesinden İletişim Formu')}&body=${encodeURIComponent(`Ad Soyad: ${form.name}\nTelefon: ${form.phone}\nE-Posta: ${form.email}\nKonu: ${form.subject}\n\nMesaj:\n${form.message}`)}`;
    window.location.href = mailtoLink;
    setSent(true); 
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

  const contactCards = [
    { Icon: Phone, label: 'Sabit Telefon', val: company.phone || '+90 (216) 755 34 81', href: `tel:${company.phone || '+902167553481'}`, color: 'from-cyan-500 to-sky-500' },
    { Icon: MessageSquare, label: 'WhatsApp & GSM', val: '0543 940 35 12', href: getWhatsappUrl(company.whatsapp, 'Merhaba, otomasyon projemiz hakkında bilgi almak istiyoruz.'), color: 'from-emerald-500 to-teal-500' },
    { Icon: Mail, label: 'E-Posta', val: company.email, href: `mailto:${company.email}`, color: 'from-sky-500 to-blue-600' },
    { Icon: MapPin, label: 'Adres', val: company.address, href: company.mapsUrl, color: 'from-blue-600 to-indigo-600' },
    { Icon: Clock, label: 'Çalışma Saatleri', val: company.workingHours || cms.footer?.workingHours || 'Pzt–Cmt 08:30–18:30 | Saha: 7/24', href: null, color: 'from-slate-500 to-slate-700' },
  ];

  return (
    <div className="page-enter min-h-screen">
      {/* Hero */}
      <section className="relative py-28 bg-flow-dark overflow-hidden">
        <SacWatermark theme="dark" opacity={0.05} />
        <div className="blob w-80 h-80 bg-cyan-600/25 -top-10 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-5">
          <div className="pill bg-white/10 text-cyan-200 border border-white/20 justify-center mx-auto w-fit">
            {cms.pageTitles?.contact?.tag || "7/24 İletişim"}
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-black text-white">
            {cms.pageTitles?.contact?.title?.split(' ')[0] || "Projeniz İçin"} <span className="text-gradient-white">{cms.pageTitles?.contact?.title?.split(' ').slice(1).join(' ') || "Bizimle Konuşun"}</span>
          </h1>
          <p className="text-cyan-200 text-lg max-w-xl mx-auto">
            {cms.pageTitles?.contact?.desc || "Mühendis kadromuz teknik keşif ve teklif hazırlığı için hazır."}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-flow section-flow-2 bg-slate-50 bg-cad-grid py-16 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left: info */}
            <div className="lg:col-span-5 space-y-4 reveal-left">
              {contactCards.map((c, i) => (
                <div key={i} className="glass-card p-4 flex items-start gap-4">
                  <div className={`icon-badge bg-gradient-to-br ${c.color} shadow-md w-11 h-11 flex-shrink-0`}>
                    <c.Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-cyan-500 uppercase tracking-wider mb-0.5">{c.label}</div>
                    {c.href
                      ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-sm font-semibold text-slate-800 hover:text-cyan-600 transition-colors">{c.val}</a>
                      : <div className="text-sm font-semibold text-slate-800">{c.val}</div>
                    }
                  </div>
                </div>
              ))}

              <a
                href={getWhatsappUrl(company.whatsapp, 'Merhaba, otomasyon projemiz hakkında bilgi almak istiyoruz.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-200 hover:-translate-y-1 transition-transform group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-6 h-6" />
                  <div>
                    <div className="font-bold text-sm">WhatsApp ile Anında Yazın (0543 940 35 12)</div>
                    <div className="text-xs text-emerald-100">Mühendisimizle doğrudan canlı sohbet</div>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-7 reveal-right">
              <div className="glass-card p-8">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-1">Mesaj Gönderin</h2>
                <p className="text-slate-500 text-sm mb-6">Mühendisimiz 2 saat içinde geri dönüş yapar.</p>

                {!sent ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Ad Soyad *</label>
                        <input required placeholder="Ahmet Yılmaz" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="form-input" />
                      </div>
                      <div>
                        <label className="form-label">Telefon *</label>
                        <input required placeholder="0532 XXX XX XX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="form-input" />
                      </div>
                      <div>
                        <label className="form-label">E-Posta *</label>
                        <input required type="email" placeholder="ahmet@firma.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="form-input" />
                      </div>
                      <div>
                        <label className="form-label">Konu</label>
                        <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="form-input">
                          <option value="">Seçin...</option>
                          {cms.services?.map(s => (
                            <option key={s.id} value={s.title}>{s.title}</option>
                          ))}
                          <option value="Genel Keşif / Diğer">Genel Keşif / Diğer</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Mesajınız *</label>
                      <textarea required rows={4} placeholder="Proje detayları..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="form-input resize-none"></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary w-full justify-center text-base py-3.5">
                      <Send className="w-4 h-4" /> E-Posta İstemcisi İle Gönder
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mx-auto shadow-xl shadow-emerald-200 animate-bounce">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">E-Posta Uygulamasına Yönlendirildi</h3>
                    <p className="text-slate-500 text-sm">Mesajınız e-posta uygulamanız (Outlook, Gmail vb.) üzerinden gönderilmeye hazır.</p>
                    <button onClick={() => setSent(false)} className="btn btn-glass px-6 py-2.5 rounded-xl cursor-pointer">
                      Yeni Mesaj
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-100 h-96 reveal">
            <iframe
              title="SAC Otomasyon Harita"
              src="https://maps.google.com/maps?q=Abdurrahmangazi,+Güzelbahçe+Sk.+No:3/B,+34785+Sancaktepe/İstanbul&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
