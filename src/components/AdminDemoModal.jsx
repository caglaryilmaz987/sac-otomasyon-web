import React, { useState } from 'react';
import { 
  Settings, Database, Server, Globe, Shield, 
  CheckCircle2, X, Plus, Edit, Eye, ArrowRight, Layers 
} from 'lucide-react';
import { COMPANY_INFO, PROJECTS } from '../data';

export default function AdminDemoModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('hosting'); // hosting, cms, quotes
  const [projectsList, setProjectsList] = useState(PROJECTS);
  const [newTitle, setNewTitle] = useState('');
  const [newSector, setNewSector] = useState('Otomotiv');

  if (!isOpen) return null;

  const handleAddDummyProject = (e) => {
    e.preventDefault();
    if (!newTitle) return;
    const newProj = {
      id: Date.now(),
      title: newTitle,
      sector: newSector,
      location: 'İstanbul / Türkiye',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
      desc: 'Yönetim panelinden canlı olarak eklenen yeni otomasyon projesi.',
      tags: ['CMS Eklendi', newSector, 'S7-1500']
    };
    setProjectsList([newProj, ...projectsList]);
    setNewTitle('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel max-w-3xl w-full p-6 sm:p-8 relative border-amber-500/40 shadow-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-bold text-white">Yönetim Paneli & Altyapı Rehberi</h3>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800">
                0 TL Hosting
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Bu web sitesinin arkasındaki sıfır masraflı mimari ve dinamik içerik yönetimi simülasyonu.
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 mb-6 gap-4">
          <button
            onClick={() => setActiveTab('hosting')}
            className={`pb-3 text-xs font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === 'hosting'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            1. 0 TL Hosting & Custom Domain
          </button>

          <button
            onClick={() => setActiveTab('cms')}
            className={`pb-3 text-xs font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === 'cms'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            2. İçerik Yönetim Paneli (CMS Demo)
          </button>
        </div>

        {/* TAB 1: Hosting & Domain Explanation */}
        {activeTab === 'hosting' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                  <Server className="w-4 h-4" />
                  <span>Sunucu / Hosting Maliyeti: 0 TL (Ömür Boyu)</span>
                </div>
                <span className="text-xs font-mono text-cyan-300">Vercel / Cloudflare Pages</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Bu web sitesi geleneksel MySQL/PHP hosting paketlerine (cPanel vb.) ihtiyaç duymadan küresel CDN ağında ücretsiz barındırılır. Sadece yıllık domain yenileme ücreti (`sacotomasyon.com`) ödersiniz.
              </p>
            </div>

            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Nasıl Çalışır? (3 Kolay Adım)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="font-bold text-cyan-400 mb-1">Adım 1: Kod Yayınlama</div>
                <div className="text-slate-400 text-[11px] leading-relaxed">
                  Hazırladığımız bu projeyi GitHub veya direkt Vercel hesabınıza ücretsiz olarak yüklüyoruz.
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="font-bold text-amber-400 mb-1">Adım 2: Domain Yönlendirme</div>
                <div className="text-slate-400 text-[11px] leading-relaxed">
                  `sacotomasyon.com` DNS ayarlarına CNAME / A kaydını ekleyerek saniyeler içinde canlıya alıyoruz.
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="font-bold text-emerald-400 mb-1">Adım 3: Ücretsiz SSL & Hız</div>
                <div className="text-slate-400 text-[11px] leading-relaxed">
                  Otomatik HTTPS güvenlik sertifikası ve 100/100 açılış hızı anında aktifleşir.
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 text-xs text-cyan-200">
              💡 <strong>Güvenlik Avantajı:</strong> WordPress sitelerindeki gibi eklenti açığı, veritabanı çökmesi veya hacklenme riski %0'dır.
            </div>
          </div>
        )}

        {/* TAB 2: CMS Management Simulation */}
        {activeTab === 'cms' && (
          <div className="space-y-6">
            <p className="text-xs text-slate-300">
              Aşağıdaki panel simülasyonu ile site sahibi olarak kod yazmadan yeni projeler ve duyurular ekleyebilirsiniz:
            </p>

            <form onSubmit={handleAddDummyProject} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-cyan-400" />
                Canlı Yeni Proje Ekleme Paneli
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Proje Başlığı (örn: GES SCADA)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="sm:col-span-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <select
                  value={newSector}
                  onChange={(e) => setNewSector(e.target.value)}
                  className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                >
                  <option value="Otomotiv">Otomotiv</option>
                  <option value="Medikal">Medikal</option>
                  <option value="Kimya">Kimya</option>
                  <option value="GES">GES</option>
                  <option value="Robotik">Robotik</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn-primary text-xs px-4 py-2"
              >
                <span>Sitede Yayınla (Test)</span>
              </button>
            </form>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Mevcut Projeler Kataloğu ({projectsList.length} Adet)
              </h4>
              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                {projectsList.map((p) => (
                  <div key={p.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white">{p.title}</span>
                      <span className="ml-2 text-[10px] text-cyan-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                        {p.sector}
                      </span>
                    </div>
                    <span className="text-emerald-400 font-mono text-[10px]">Yayında</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="btn-primary text-xs px-5 py-2.5"
          >
            Anladım, Kapat
          </button>
        </div>

      </div>
    </div>
  );
}
