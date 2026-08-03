import React, { useState } from 'react';
import { COMPANY_INFO } from '../data';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Clock, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <section id="iletisim" className="py-24 bg-white relative overflow-hidden">
      <div className="blob w-96 h-96 bg-indigo-100 -top-20 -right-20" />
      <div className="blob w-80 h-80 bg-violet-50 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="pill bg-indigo-100 text-indigo-700 justify-center mx-auto w-fit">7/24 Kesintisiz İletişim</div>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 reveal">
            Projeniz İçin <span className="gradient-text">Bizimle</span> Konuşun
          </h2>
          <p className="text-slate-500 reveal" style={{transitionDelay:'0.1s'}}>
            Mühendis kadromuz, teknik keşif ve teklif hazırlığı için hazır.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Contact info */}
          <div className="lg:col-span-5 space-y-4 reveal-left">
            {/* Info cards */}
            {[
              { Icon: Phone, label: 'Telefon', val: COMPANY_INFO.phone, href: `tel:${COMPANY_INFO.phone}`, color: 'from-indigo-500 to-violet-600' },
              { Icon: Mail, label: 'E-Posta', val: COMPANY_INFO.email, href: `mailto:${COMPANY_INFO.email}`, color: 'from-sky-500 to-blue-600' },
              { Icon: MapPin, label: 'Adres', val: COMPANY_INFO.address, href: COMPANY_INFO.mapsUrl, color: 'from-amber-500 to-orange-500' },
              { Icon: Clock, label: 'Çalışma Saatleri', val: 'Pzt–Cmt 08:30–18:30 | Saha Arıza: 7/24', href: null, color: 'from-emerald-500 to-teal-600' },
            ].map((item, i) => (
              <div key={i} className="glass-card p-4 flex items-start gap-4">
                <div className={`icon-badge bg-gradient-to-br ${item.color} shadow-md w-11 h-11 flex-shrink-0`}>
                  <item.Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-semibold text-slate-800 hover:text-indigo-600 transition-colors">{item.val}</a>
                  ) : (
                    <div className="text-sm font-semibold text-slate-800">{item.val}</div>
                  )}
                </div>
              </div>
            ))}

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Merhaba, otomasyon projemiz hakkında bilgi almak istiyoruz.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-200 hover:-translate-y-1 transition-transform group"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-6 h-6" />
                <div>
                  <div className="font-bold text-sm">WhatsApp ile Anında Yazın</div>
                  <div className="text-xs text-emerald-100">Mühendisimizle doğrudan sohbet</div>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 reveal-right">
            <div className="glass-card p-8">
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-1">Mesaj Gönderin</h3>
              <p className="text-slate-500 text-sm mb-6">Formu doldurduğunuzda ilgili mühendisimiz 2 saat içinde geri dönüş yapar.</p>

              {!sent ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Ad Soyad *</label>
                      <input required placeholder="Ahmet Yılmaz" value={form.name} onChange={e => setForm({...form,name:e.target.value})} className="input-field" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Telefon *</label>
                      <input required placeholder="0532 XXX XX XX" value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} className="input-field" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">E-Posta *</label>
                      <input required type="email" placeholder="ahmet@firma.com" value={form.email} onChange={e => setForm({...form,email:e.target.value})} className="input-field" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Konu</label>
                      <select value={form.subject} onChange={e => setForm({...form,subject:e.target.value})} className="input-field">
                        <option value="">Seçin...</option>
                        <option>Makine Otomasyonu</option>
                        <option>Proses SCADA</option>
                        <option>Robotik Hücre</option>
                        <option>S5-S7 PLC Dönüşümü</option>
                        <option>Pano Tasarımı</option>
                        <option>Genel Keşif Talebi</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Mesajınız *</label>
                    <textarea required rows={4} placeholder="Proje detayları, lokasyon, teknik notlar..." value={form.message} onChange={e => setForm({...form,message:e.target.value})} className="input-field resize-none"></textarea>
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-base py-3.5 rounded-xl">
                    <Send className="w-4 h-4" /> Mesajı Gönder
                  </button>
                </form>
              ) : (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mx-auto shadow-xl shadow-emerald-200 animate-bounce">
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-heading text-2xl font-bold text-slate-900">Mesajınız İletildi!</h4>
                  <p className="text-slate-500 text-sm max-w-xs mx-auto">Mühendisimiz en kısa sürede sizinle iletişime geçecektir.</p>
                  <button onClick={() => setSent(false)} className="btn-secondary text-sm px-6 py-2.5 rounded-xl cursor-pointer">Yeni Mesaj Gönder</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 rounded-3xl overflow-hidden border-2 border-white shadow-2xl shadow-indigo-100 h-72 reveal">
          <iframe
            title="SAC Otomasyon Harita"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12048.878772097097!2d29.2312!3d40.9856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cad3c52a0a200b%3A0x6b4f74d089150000!2sSancaktepe%2C%20%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
