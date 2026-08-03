import React, { useState } from 'react';
import { useCms } from '../context/CmsContext';
import { Calculator, ArrowLeft, ArrowRight, Check, Send, X } from 'lucide-react';

const scaleOptions = [
  { id: 'small', label: 'Tek Makine / Küçük', desc: '1-2 PLC/HMI, Standart Montaj', factor: 1, duration: '2-3 Hafta' },
  { id: 'medium', label: 'Orta Boy Üretim Hattı', desc: 'Çoklu Servo, Merkezi HMI', factor: 2.2, duration: '4-6 Hafta' },
  { id: 'large', label: 'Tüm Tesis Entegrasyonu', desc: 'SCADA, DCS, Robotik & Tam Kablaj', factor: 4.5, duration: '8-12 Hafta' },
];

const extras = [
  { id: 'scada', label: 'SCADA & Web Uzaktan İzleme', cost: 15000 },
  { id: 'eplan', label: 'EPLAN Pro Panel 3D Çizim', cost: 10000 },
  { id: 'safety', label: 'Safety SIL3 İş Güvenliği', cost: 20000 },
  { id: 'support', label: '1 Yıllık 7/24 Destek Anlaşması', cost: 25000 },
];

export default function QuoteCalculator({ isOpen, onClose, initialService }) {
  const { cms } = useCms();
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(initialService?.id ?? cms.services[0]?.id);
  const [scale, setScale] = useState('medium');
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const srv = cms.services.find(s => s.id === serviceId) ?? cms.services[0];
  const sc = scaleOptions.find(s => s.id === scale);
  const base = 35000 * sc.factor;
  const extrasTotal = selectedExtras.reduce((a, id) => a + (extras.find(e => e.id === id)?.cost ?? 0), 0);
  const total = Math.round(base + extrasTotal);

  const toggleExtra = (id) =>
    setSelectedExtras(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel max-w-2xl w-full p-8" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 cursor-pointer">
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="icon-badge bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-black text-slate-900">Teklif Hesaplayıcı</h3>
            <p className="text-xs text-slate-500">İhtiyaçlarınızı seçin, anında tahmini bütçe alın.</p>
          </div>
        </div>

        {/* Steps indicator */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(n => (
            <div
              key={n}
              onClick={() => n < step && setStep(n)}
              className={`flex-1 rounded-xl p-2.5 text-center text-xs transition-all ${
                step === n ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold' :
                step > n ? 'bg-emerald-50 border-2 border-emerald-200 text-emerald-600 cursor-pointer' :
                'bg-slate-50 border-2 border-slate-200 text-slate-400'
              }`}
            >
              <div className="font-mono text-[10px]">ADIM 0{n}</div>
              <div>{['Hizmet & Ölçek', 'Ek Opsiyonlar', 'İletişim'][n - 1]}</div>
            </div>
          ))}
        </div>

        {!submitted ? (<>
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="form-label">Hizmet Seçin</label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {cms.services.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setServiceId(s.id)}
                      className={`p-3 rounded-xl border-2 text-left text-xs font-semibold transition-all cursor-pointer ${
                        serviceId === s.id ? 'border-indigo-400 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 ${serviceId === s.id ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300'}`}>
                          {serviceId === s.id && <Check className="w-2.5 h-2.5 text-white" />}
                        </div>
                        {s.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="form-label">Proje Ölçeği</label>
                <div className="grid grid-cols-3 gap-3 mt-2">
                  {scaleOptions.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setScale(s.id)}
                      className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                        scale === s.id ? 'border-violet-400 bg-violet-50' : 'border-slate-200 bg-white hover:border-violet-200'
                      }`}
                    >
                      <div className={`text-xs font-bold mb-1 ${scale === s.id ? 'text-violet-700' : 'text-slate-700'}`}>{s.label}</div>
                      <div className="text-[11px] text-slate-400 leading-snug mb-2">{s.desc}</div>
                      <div className="text-[10px] font-mono text-indigo-500 font-semibold">⏱ {s.duration}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button onClick={() => setStep(2)} className="btn btn-primary">
                  İleri <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <label className="form-label">Ek Modüller Seçin</label>
              <div className="space-y-3">
                {extras.map(opt => (
                  <div
                    key={opt.id}
                    onClick={() => toggleExtra(opt.id)}
                    className={`p-4 rounded-xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                      selectedExtras.includes(opt.id) ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-white hover:border-indigo-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${selectedExtras.includes(opt.id) ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300'}`}>
                        {selectedExtras.includes(opt.id) && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{opt.label}</span>
                    </div>
                    <span className="text-sm font-bold text-indigo-600">+{opt.cost.toLocaleString('tr-TR')} ₺</span>
                  </div>
                ))}
              </div>

              {/* Live budget */}
              <div className="rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600 p-5 text-white">
                <div className="text-xs opacity-80 mb-1">Tahmini Bütçe Aralığı</div>
                <div className="text-2xl font-black font-mono">
                  {(total * 0.9).toLocaleString('tr-TR')} ₺ – {(total * 1.1).toLocaleString('tr-TR')} ₺
                </div>
                <div className="text-xs opacity-70 mt-1">{sc.duration} teslimat • +KDV</div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button onClick={() => setStep(1)} className="btn btn-glass btn-sm"><ArrowLeft className="w-4 h-4" /> Geri</button>
                <button onClick={() => setStep(3)} className="btn btn-primary">İleri <ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="form-label">Ad Soyad *</label><input required placeholder="Ahmet Yılmaz" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="form-input" /></div>
                <div><label className="form-label">Telefon *</label><input required placeholder="05XX XXX XX XX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="form-input" /></div>
                <div><label className="form-label">E-Posta *</label><input required type="email" placeholder="ahmet@firma.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="form-input" /></div>
                <div><label className="form-label">Şirket</label><input placeholder="ABC Sanayi A.Ş." value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="form-input" /></div>
              </div>
              <div><label className="form-label">Notlar</label><textarea rows={3} placeholder="Özel gereksinimler..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="form-input resize-none"></textarea></div>
              <div className="flex items-center justify-between pt-2">
                <button type="button" onClick={() => setStep(2)} className="btn btn-glass btn-sm"><ArrowLeft className="w-4 h-4" /> Geri</button>
                <button type="submit" className="btn btn-primary"><Send className="w-4 h-4" /> Teklif Talebini Gönder</button>
              </div>
            </form>
          )}
        </>) : (
          /* SUCCESS */
          <div className="text-center py-8 space-y-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mx-auto shadow-2xl shadow-emerald-200 animate-bounce">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h4 className="font-display text-2xl font-bold text-slate-900">Teklif Talebiniz Alındı! 🎉</h4>
            <p className="text-slate-500 text-sm max-w-xs mx-auto">Uzman mühendisimiz en kısa sürede sizinle iletişime geçecektir.</p>
            <div className="bg-slate-50 rounded-2xl p-4 text-sm text-left max-w-xs mx-auto space-y-2">
              <div className="flex justify-between"><span className="text-slate-500">Hizmet:</span><span className="font-bold text-slate-800">{srv?.title}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Ölçek:</span><span className="font-bold text-violet-600">{sc.label}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Tahmini:</span><span className="font-bold font-mono text-indigo-600">~{total.toLocaleString('tr-TR')} ₺</span></div>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/${cms.company.whatsapp}?text=${encodeURIComponent(`Merhaba, teklif talebim için arandım. Hizmet: ${srv?.title}`)}`}
                target="_blank" rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl flex items-center gap-2 transition-colors"
              >
                WhatsApp ile Devam Et
              </a>
              <button onClick={onClose} className="btn btn-glass px-5 py-3 rounded-xl">Kapat</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
