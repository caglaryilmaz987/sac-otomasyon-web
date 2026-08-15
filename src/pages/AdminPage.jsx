import React, { useState, useRef } from 'react';
import { useCms } from '../context/CmsContext';
import { auth, storage } from '../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { signInWithEmailAndPassword, updatePassword, signOut } from 'firebase/auth';
import { Link } from 'react-router-dom';
import {
  Settings, Home, Briefcase, FolderOpen, Building2, Phone,
  Save, RotateCcw, Plus, Trash2, ChevronRight, ChevronDown,
  Image as ImageIcon, Edit3, Lock, Eye, EyeOff, Upload, CheckCircle2,
  X, Info, Type, Calculator, Sparkles, ExternalLink, LogOut,
  Layers, Palette, Shield, MessageSquare, HelpCircle, Check,
  Compass, Navigation, AlignJustify
} from 'lucide-react';

// ─── Kullanıcı Dostu Form Alanı ───────────────────────────────────────
function Field({ label, value, onChange, multiline = false, type = 'text', hint = '', placeholder = '' }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700">{label}</label>
        {hint && <span className="text-[11px] text-slate-400 font-normal">{hint}</span>}
      </div>
      {multiline ? (
        <textarea
          rows={3}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all resize-none shadow-sm"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all shadow-sm"
        />
      )}
    </div>
  );
}

// ─── Anında Canlı Önizlemeli Görsel Yükleyici ────────────────────────────
function ImageUpload({ label, value, onChange, hint = '', isLogo = false }) {
  const fileRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [tempUrl, setTempUrl] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // 1. Anında (0 ms) tarayıcı içi önizleme oluştur
    const reader = new FileReader();
    reader.onload = (event) => {
      onChange(event.target.result);
    };
    reader.readAsDataURL(file);

    // 2. Arka planda Firebase Storage'a yüklemeyi dene (offline ise local Base64 kalır)
    setUploading(true);
    try {
      const storageRef = ref(storage, `uploads/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const url = await getDownloadURL(snapshot.ref);
      onChange(url);
    } catch (err) {
      console.warn("Storage upload fallback to base64:", err);
      // Base64 already set, no disruption to user!
    }
    setUploading(false);
  };

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    if (tempUrl.trim()) {
      onChange(tempUrl.trim());
      setTempUrl('');
      setShowUrlInput(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700">{label}</label>
        {hint && <span className="text-[11px] text-slate-400">{hint}</span>}
      </div>

      {value ? (
        <div className="space-y-2">
          {/* Canlı Önizleme Alanı */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm p-4 bg-slate-900 flex flex-col items-center justify-center min-h-[140px] group">
            {/* Arka plan grid */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }} />
            
            <img
              src={value}
              alt="preview"
              className={`relative z-10 max-h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${isLogo ? 'drop-shadow-[0_2px_12px_rgba(6,182,212,0.4)]' : 'rounded-xl'}`}
            />

            <div className="absolute inset-0 bg-slate-950/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20">
              <button
                type="button"
                onClick={() => fileRef.current.click()}
                className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow transition-all cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" /> Değiştir
              </button>
              <button
                type="button"
                onClick={() => setShowUrlInput(!showUrlInput)}
                className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer"
              >
                <Type className="w-3.5 h-3.5" /> URL Gir
              </button>
              <button
                type="button"
                onClick={() => onChange('')}
                className="px-3 py-1.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Kaldır
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
            <span className="truncate max-w-[280px]">Mevcut: {value.startsWith('data:') ? 'Özel Yüklenen Görsel' : value}</span>
            <button
              type="button"
              onClick={() => setShowUrlInput(!showUrlInput)}
              className="text-cyan-600 font-bold hover:underline cursor-pointer"
            >
              {showUrlInput ? 'Kapat' : 'URL Düzenle'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fileRef.current.click()}
              disabled={uploading}
              className="py-5 px-4 rounded-2xl border-2 border-dashed border-cyan-300 hover:border-cyan-500 bg-cyan-50/40 hover:bg-cyan-50/80 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-white border border-cyan-200 group-hover:border-cyan-400 flex items-center justify-center text-cyan-600 shadow-sm">
                <Upload className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-cyan-800">
                {uploading ? 'Görsel Yükleniyor...' : 'Bilgisayardan Seç'}
              </span>
              <span className="text-[10px] text-cyan-600/70">Anında Canlı Önizleme</span>
            </button>

            <button
              type="button"
              onClick={() => setShowUrlInput(!showUrlInput)}
              className="py-5 px-4 rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100/80 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow-sm">
                <Type className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-700">Bağlantı / URL Gir</span>
              <span className="text-[10px] text-slate-400">Dosya yolu veya link</span>
            </button>
          </div>
        </div>
      )}

      {showUrlInput && (
        <form onSubmit={handleUrlSubmit} className="flex gap-2 p-2 rounded-xl bg-slate-100 border border-slate-200 slide-down">
          <input
            type="text"
            placeholder="https://... veya /logos/..."
            value={tempUrl}
            onChange={e => setTempUrl(e.target.value)}
            className="flex-grow px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-cyan-500"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 cursor-pointer"
          >
            Uygula
          </button>
        </form>
      )}

      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
    </div>
  );
}

// ─── Çoklu Görsel Yükleyici (Galeri) ──────────────────────────────────
function MultiImageUpload({ label, images = [], onChange }) {
  const fileRef = useRef();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const files = e.target.files;
    if (!files.length) return;
    
    // Anında local DataURL önizleme
    const loadedDataUrls = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      reader.onload = (event) => {
        loadedDataUrls.push(event.target.result);
        if (loadedDataUrls.length === files.length) {
          onChange([...images, ...loadedDataUrls]);
        }
      };
      reader.readAsDataURL(file);
    }

    // Arka planda Firebase yüklemesi (isteğe bağlı)
    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const storageRef = ref(storage, `uploads/${Date.now()}_${file.name}`);
        await uploadBytes(storageRef, file);
      }
    } catch (err) {
      console.warn("Storage multi upload fallback:", err);
    }
    setUploading(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700">{label}</label>
        <span className="text-[11px] text-cyan-600 font-bold">{images.length} Fotoğraf Yüklü</span>
      </div>
      
      <button
        type="button"
        onClick={() => fileRef.current.click()}
        disabled={uploading}
        className="w-full py-4 rounded-xl border-2 border-dashed border-cyan-300 hover:border-cyan-500 bg-cyan-50/40 hover:bg-cyan-50 flex items-center justify-center gap-2 text-xs font-bold text-cyan-700 transition-colors cursor-pointer"
      >
        <Upload className="w-4 h-4" /> {uploading ? 'Fotoğraflar Ekleniyor...' : 'Yeni Fotoğraflar Ekle (Çoklu Seçebilirsiniz)'}
      </button>
      <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleFile} className="hidden" />

      {images.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-3">
          {images.map((imgUrl, imgIdx) => (
            <div key={imgIdx} className="aspect-square bg-slate-100 rounded-xl overflow-hidden border border-slate-200 relative group shadow-sm">
              <img src={imgUrl} className="w-full h-full object-cover" alt="gallery-preview" />
              <button
                type="button"
                onClick={() => {
                  const newImgs = [...images];
                  newImgs.splice(imgIdx, 1);
                  onChange(newImgs);
                }}
                className="absolute inset-0 bg-slate-900/70 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer text-white text-xs font-bold gap-1"
              >
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── 1. Şirket Bilgileri Editörü ──────────────────────────────────────
function CompanyEditor({ cms, update }) {
  const c = cms.company || {};
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-black text-slate-900 font-display">Şirket Kimliği & Temel Bilgiler</h2>
        <p className="text-xs text-slate-500 mt-0.5">Sitedeki tüm kurumsal ünvan, logo ve şirket bilgileri buradan yönetilir.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ImageUpload label="Ana Firma Logosu (Rozet)" value={c.logo} onChange={v => update('company.logo', v)} hint="SVG veya şeffaf PNG. Canlı önizlenir." isLogo={true} />
        <div className="space-y-4">
          <Field label="Şirket Resmi Ünvanı" value={c.name} onChange={v => update('company.name', v)} placeholder="SAC Endüstriyel Otomasyon..." />
          <Field label="Kısa Marka Adı" value={c.shortName} onChange={v => update('company.shortName', v)} placeholder="SAC Otomasyon" />
        </div>
      </div>

      <Field label="Şirket Sloganı" value={c.tagline} onChange={v => update('company.tagline', v)} multiline placeholder="Endüstriyel Süreçleriniz İçin..." />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <Field label="Sabit Telefon" value={c.phone} onChange={v => update('company.phone', v)} placeholder="+90 (216) 755 34 81" />
        <Field label="WhatsApp & GSM Hattı" value={c.whatsapp || ''} onChange={v => update('company.whatsapp', v)} placeholder="https://wa.me/905439403512" hint="Canlı sohbet yönlendirmesi" />
        <Field label="Instagram URL" value={c.instagram || ''} onChange={v => update('company.instagram', v)} placeholder="https://instagram.com/sacotomasyon" />
        <Field label="LinkedIn URL" value={c.linkedin || ''} onChange={v => update('company.linkedin', v)} placeholder="https://linkedin.com/company/sac-..." />
        <Field label="E-Posta Adresi" value={c.email} onChange={v => update('company.email', v)} type="email" placeholder="info@sacotomasyon.com" />
        <Field label="Google Haritalar (Maps) Linki" value={c.mapsUrl || ''} onChange={v => update('company.mapsUrl', v)} placeholder="https://maps.google.com/..." />
        <Field label="Çalışma Saatleri & Saha Desteği" value={c.workingHours || ''} onChange={v => update('company.workingHours', v)} placeholder="Pzt–Cmt 08:30–18:30 | Saha: 7/24" hint="İletişim sayfası ve bilgilendirmelere yansır" />
      </div>

      <Field label="Fiziki Ofis & Atölye Adresi" value={c.address} onChange={v => update('company.address', v)} multiline placeholder="Abdurrahmangazi Mah. Güzelbahçe Sk. No:3/B, Sancaktepe / İstanbul" />
    </div>
  );
}

// ─── 2. Header & Menü Linkleri Editörü ────────────────────────────────
function HeaderEditor({ cms, update }) {
  const company = cms.company || {};
  const defaultNavLinks = [
    { id: '1', label: 'Anasayfa', to: '/' },
    { id: '2', label: 'Hizmetler', to: '/hizmetler', hasDropdown: true },
    { id: '3', label: 'Projeler', to: '/projeler' },
    { id: '4', label: 'Galeri', to: '/galeri' },
    { id: '5', label: 'Hakkımızda', to: '/hakkimizda' },
    { id: '6', label: 'İletişim', to: '/iletisim' },
  ];
  const navLinks = (cms.navLinks && cms.navLinks.length > 0) ? cms.navLinks : defaultNavLinks;

  const handleAddLink = () => {
    const newLinks = [
      ...navLinks,
      { id: Date.now().toString(), label: 'Yeni Menü', to: '/yeni-sayfa', hasDropdown: false }
    ];
    update('navLinks', newLinks);
  };

  const handleUpdateLink = (index, field, val) => {
    const newLinks = [...navLinks];
    newLinks[index] = { ...newLinks[index], [field]: val };
    update('navLinks', newLinks);
  };

  const handleDeleteLink = (index) => {
    if (navLinks.length <= 1) {
      alert('En az 1 adet menü elemanı bulunmalıdır.');
      return;
    }
    const newLinks = navLinks.filter((_, i) => i !== index);
    update('navLinks', newLinks);
  };

  const handleMoveLink = (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= navLinks.length) return;
    const newLinks = [...navLinks];
    const temp = newLinks[index];
    newLinks[index] = newLinks[targetIdx];
    newLinks[targetIdx] = temp;
    update('navLinks', newLinks);
  };

  return (
    <div className="space-y-6">
      {/* Logo & Üst Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">Header & Logo Yönetimi</h2>
          <p className="text-xs text-slate-500 mt-0.5">Üst menü logosu, telefon & e-posta şeridi ve hızlı butonlar.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ImageUpload
            label="Header / Navbar Logosu"
            value={company.logo}
            onChange={v => update('company.logo', v)}
            hint="SVG, PNG veya WEBP. Canlı olarak Navbar'da güncellenir."
            isLogo={true}
          />
          <div className="space-y-4">
            <Field label="Üst Şerit Telefonu" value={company.phone || ''} onChange={v => update('company.phone', v)} placeholder="+90 (216) 755 34 81" />
            <Field label="Üst Şerit E-Postası" value={company.email || ''} onChange={v => update('company.email', v)} placeholder="info@sacotomasyon.com" />
            <Field label="WhatsApp Butonu Linki / Numarası" value={company.whatsapp || ''} onChange={v => update('company.whatsapp', v)} placeholder="https://wa.me/905439403512" hint="Navbar'daki yeşil WhatsApp ikonuna bağlanır" />
          </div>
        </div>
      </div>

      {/* Menü Linkleri Yönetimi */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 font-display">Menü Linkleri (Navbar)</h2>
            <p className="text-xs text-slate-500 mt-0.5">Üst menüde görünen sayfaları ekleyin, silin, adını ve sırasını değiştirin.</p>
          </div>
          <button
            type="button"
            onClick={handleAddLink}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Yeni Menü Elemanı Ekle
          </button>
        </div>

        <div className="space-y-3">
          {navLinks.map((link, idx) => (
            <div key={link.id || idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center gap-4 group">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center font-mono">
                  {idx + 1}
                </span>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMoveLink(idx, -1)}
                    className="p-1 rounded hover:bg-slate-200 text-slate-500 disabled:opacity-30 cursor-pointer text-xs leading-none"
                    title="Yukarı Taşı"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    disabled={idx === navLinks.length - 1}
                    onClick={() => handleMoveLink(idx, 1)}
                    className="p-1 rounded hover:bg-slate-200 text-slate-500 disabled:opacity-30 cursor-pointer text-xs leading-none"
                    title="Aşağı Taşı"
                  >
                    ▼
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-grow w-full sm:w-auto">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Görünen İsim</label>
                  <input
                    type="text"
                    value={link.label}
                    onChange={e => handleUpdateLink(idx, 'label', e.target.value)}
                    placeholder="Örn: Hizmetlerimiz"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Sayfa URL / Yolu</label>
                  <input
                    type="text"
                    value={link.to}
                    onChange={e => handleUpdateLink(idx, 'to', e.target.value)}
                    placeholder="Örn: /hizmetler veya https://..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-700 font-mono focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <label className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!link.hasDropdown}
                    onChange={e => handleUpdateLink(idx, 'hasDropdown', e.target.checked)}
                    className="rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                  />
                  <span>Açılır Menülü</span>
                </label>
                <button
                  type="button"
                  onClick={() => handleDeleteLink(idx)}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Menü Elemanını Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 3. Sayfa Başlıkları Editörü ──────────────────────────────────────
function TitlesEditor({ cms, update }) {
  const pTitles = cms.pageTitles || {};
  const sTitles = cms.sectionTitles || {};

  const pageNames = {
    home: "🏠 Ana Sayfa",
    services: "💼 Hizmetler Sayfası",
    projects: "📁 Saha Projeleri Sayfası",
    gallery: "📸 Galeri Sayfası",
    about: "ℹ️ Hakkımızda Sayfası",
    contact: "📞 İletişim Sayfası"
  };

  const sectionNames = {
    stats: "Rakamlarla Biz (İstatistik Alanı)",
    brands: "Markalar ve Partnerler Şeridi",
    services: "Hizmetler Kartları Bölümü",
    sectors: "Faaliyet Sektörleri Bölümü",
    aboutFeatures: "Neden SAC Otomasyon? Özellikleri"
  };

  return (
    <div className="space-y-6">
      {/* Sayfa Hero Başlıkları */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">Tüm Sayfaların Hero (Giriş) Başlıkları</h2>
          <p className="text-xs text-slate-500 mt-0.5">Ziyaretçinin sayfayı ilk açtığında en üstte gördüğü manşet ve açıklamalar.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(pTitles).map(([key, data]) => (
            <div key={key} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
              <div className="font-bold text-cyan-700 text-xs uppercase tracking-wider flex items-center justify-between">
                <span>{pageNames[key] || key}</span>
                <span className="text-[10px] text-slate-400 font-mono">/{key === 'home' ? '' : key}</span>
              </div>
              <Field label="Üst Etiket (Rozet)" value={data.tag || ''} onChange={v => update(`pageTitles.${key}.tag`, v)} placeholder="Örn: 7/24 İletişim" />
              <Field label="Ana Başlık (H1)" value={data.title || ''} onChange={v => update(`pageTitles.${key}.title`, v)} placeholder="Büyük Başlık" />
              <Field label="Alt Açıklama Metni" value={data.desc || ''} onChange={v => update(`pageTitles.${key}.desc`, v)} multiline placeholder="Açıklama cümlesi..." />
            </div>
          ))}
        </div>
      </div>

      {/* Bölüm Başlıkları */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">Ana Sayfa İç Bölüm Başlıkları</h2>
          <p className="text-xs text-slate-500 mt-0.5">Ana sayfanın içindeki blokların üzerindeki başlıklar ve etiketler.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(sTitles).map(([key, data]) => (
            <div key={key} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
              <div className="font-bold text-sky-700 text-xs uppercase tracking-wider flex items-center justify-between">
                <span>{sectionNames[key] || key}</span>
                <span className="text-[10px] text-slate-400 font-mono">ID: {key}</span>
              </div>
              <Field label="Üst Etiket" value={data.tag || ''} onChange={v => update(`sectionTitles.${key}.tag`, v)} />
              {data.title !== undefined && <Field label="Bölüm Başlığı" value={data.title || ''} onChange={v => update(`sectionTitles.${key}.title`, v)} />}
              {data.desc !== undefined && <Field label="Alt Açıklama" value={data.desc || ''} onChange={v => update(`sectionTitles.${key}.desc`, v)} multiline />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 4. Ana Sayfa Hero Editörü ────────────────────────────────────────
function HeroEditor({ cms, update }) {
  const h = cms.hero || {};
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-black text-slate-900 font-display">Ana Sayfa Hero & Manşet Alanı</h2>
        <p className="text-xs text-slate-500 mt-0.5">Sitenin en etkili vitrin alanı olan ana sayfa manşet metinleri ve özellikleri.</p>
      </div>

      <Field label="Ana Manşet Başlığı" value={h.headline} onChange={v => update('hero.headline', v)} multiline placeholder="Üretiminiz İçin Akıllı..." />
      <Field label="Detaylı Alt Açıklama" value={h.subheadline} onChange={v => update('hero.subheadline', v)} multiline placeholder="Makine, proses ve robotik..." />
      <Field label="Ana Buton Metni" value={h.ctaLabel} onChange={v => update('hero.ctaLabel', v)} placeholder="Ücretsiz Teklif Al" />

      <ImageUpload label="Hero Arka Plan Görseli" value={h.heroImage} onChange={v => update('hero.heroImage', v)} />

      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1.5">Öne Çıkan Güven Maddeleri (Virgülle ayırarak yazın)</label>
        <input
          value={(h.highlights || []).join(', ')}
          onChange={e => update('hero.highlights', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all shadow-sm"
          placeholder="Safety SIL3 Sertifikalı, 7/24 Saha Desteği, Siemens TIA Partner"
        />
      </div>
    </div>
  );
}

// ─── 5. Footer & Rozetler Editörü ────────────────────────────────────
function FooterEditor({ cms, update }) {
  const f = cms.footer || {
    aboutText: '',
    workingHours: '',
    emergencySupport: '',
    copyright: '',
    badges: []
  };

  const cta = cms.ctaBanner || {
    tag: '',
    title: '',
    desc: '',
    primaryBtn: '',
    secondaryBtn: ''
  };

  const badges = f.badges || [];

  const handleAddBadge = () => {
    update('footer.badges', [...badges, 'Yeni Standart / SIL3']);
  };

  const handleUpdateBadge = (idx, val) => {
    const nb = [...badges];
    nb[idx] = val;
    update('footer.badges', nb);
  };

  const handleDeleteBadge = (idx) => {
    const nb = badges.filter((_, i) => i !== idx);
    update('footer.badges', nb);
  };

  return (
    <div className="space-y-6">
      {/* FOOTER BİLGİLERİ */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">Footer (Alt Bilgi) Alanı</h2>
          <p className="text-xs text-slate-500 mt-0.5">Sitenin en altındaki şirket özeti, rozetler ve telif hakları.</p>
        </div>

        <ImageUpload
          label="Footer Logosu"
          value={cms.company?.logo}
          onChange={v => update('company.logo', v)}
          hint="Footer'ın sol sütununda görünen resmi rozet logo."
          isLogo={true}
        />

        <Field label="Şirket Tanıtım Özeti (Footer)" value={f.aboutText || ''} onChange={v => update('footer.aboutText', v)} multiline />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Çalışma Saatleri Metni" value={f.workingHours || ''} onChange={v => update('footer.workingHours', v)} placeholder="Pzt - Cmt: 08:30 - 18:30" />
          <Field label="Acil Destek Metni" value={f.emergencySupport || ''} onChange={v => update('footer.emergencySupport', v)} placeholder="7/24 Saha & Acil Mühendislik Desteği" />
        </div>

        <Field label="Telif Hakkı (Copyright) Metni" value={f.copyright || ''} onChange={v => update('footer.copyright', v)} />

        {/* Sertifika ve Standart Rozetleri */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700">Sertifika & Standart Rozetleri</label>
            <button
              type="button"
              onClick={handleAddBadge}
              className="px-3 py-1.5 rounded-xl bg-cyan-50 text-cyan-700 hover:bg-cyan-100 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Rozet Ekle
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {badges.map((badge, bIdx) => (
              <div key={bIdx} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                <input
                  type="text"
                  value={badge}
                  onChange={e => handleUpdateBadge(bIdx, e.target.value)}
                  className="flex-grow bg-transparent text-xs font-mono font-bold text-cyan-800 focus:outline-none"
                  placeholder="Örn: Safety SIL3"
                />
                <button
                  type="button"
                  onClick={() => handleDeleteBadge(bIdx)}
                  className="text-slate-400 hover:text-red-500 cursor-pointer p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA BANNER */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">Teklif & İletişim Alt Bandı (CTA Banner)</h2>
          <p className="text-xs text-slate-500 mt-0.5">Sayfaların en altındaki dikkat çekici teklif ve çağrı bandı.</p>
        </div>

        <Field label="Üst Etiket" value={cta.tag || ''} onChange={v => update('ctaBanner.tag', v)} placeholder="Hemen İletişime Geçin" />
        <Field label="Ana Başlık" value={cta.title || ''} onChange={v => update('ctaBanner.title', v)} placeholder="Projenizi Birlikte Hayata Geçirelim" />
        <Field label="Açıklama Cümlesi" value={cta.desc || ''} onChange={v => update('ctaBanner.desc', v)} multiline />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Birincil Buton Yazısı" value={cta.primaryBtn || ''} onChange={v => update('ctaBanner.primaryBtn', v)} placeholder="Hemen Teklif Al" />
          <Field label="İkincil Buton Yazısı / Numara" value={cta.secondaryBtn || ''} onChange={v => update('ctaBanner.secondaryBtn', v)} placeholder="0216 755 34 81" />
        </div>
      </div>
    </div>
  );
}

// ─── 6. İletişim Sayfası Editörü ──────────────────────────────────────
function ContactEditor({ cms, update }) {
  const company = cms.company || {};
  const pageTitle = cms.pageTitles?.contact || {};

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">İletişim Kanalları & Bilgileri</h2>
          <p className="text-xs text-slate-500 mt-0.5">İletişim sayfasında yer alan sabit telefon, WhatsApp hattı, e-posta ve harita bilgileri.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Sabit Telefon Numarası" value={company.phone || ''} onChange={v => update('company.phone', v)} placeholder="+90 (216) 755 34 81" />
          <Field label="WhatsApp & GSM Hattı" value={company.whatsapp || ''} onChange={v => update('company.whatsapp', v)} placeholder="https://wa.me/905439403512 veya 05439403512" hint="WhatsApp butonu ve kartına bağlanır" />
          <Field label="Resmi E-Posta Adresi" value={company.email || ''} onChange={v => update('company.email', v)} type="email" placeholder="info@sacotomasyon.com" />
          <Field label="Google Haritalar (Maps) Bağlantısı" value={company.mapsUrl || ''} onChange={v => update('company.mapsUrl', v)} placeholder="https://maps.google.com/..." />
          <Field label="Çalışma Saatleri & Destek" value={company.workingHours || ''} onChange={v => update('company.workingHours', v)} placeholder="Pzt–Cmt 08:30–18:30 | Saha: 7/24" hint="İletişim sayfasındaki kartta görünür" />
        </div>

        <Field label="Fiziki Ofis & Atölye Adresi" value={company.address || ''} onChange={v => update('company.address', v)} multiline placeholder="Abdurrahmangazi Mah. Güzelbahçe Sk. No:3/B, Sancaktepe / İstanbul" />
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">İletişim Sayfası Başlıkları</h2>
          <p className="text-xs text-slate-500 mt-0.5">İletişim sayfasının girişindeki başlık ve açıklamalar.</p>
        </div>

        <Field label="Üst Rozet Etiketi" value={pageTitle.tag || ''} onChange={v => update('pageTitles.contact.tag', v)} placeholder="7/24 İletişim & Keşif" />
        <Field label="Ana Sayfa Başlığı" value={pageTitle.title || ''} onChange={v => update('pageTitles.contact.title', v)} placeholder="Projeniz İçin Bizimle Konuşun" />
        <Field label="Alt Açıklama Metni" value={pageTitle.desc || ''} onChange={v => update('pageTitles.contact.desc', v)} multiline placeholder="Mühendis kadromuz teknik keşif ve teklif hazırlığı için hazır." />
      </div>
    </div>
  );
}

// ─── 5. Hizmetler Editörü ─────────────────────────────────────────────
function ServicesEditor({ cms, update }) {
  const [open, setOpen] = useState(0);
  const services = cms.services || [];

  const updateService = (idx, field, val) => {
    const s = [...services]; s[idx] = { ...s[idx], [field]: val };
    update('services', s);
  };

  const addService = () => {
    const newS = {
      id: `hizmet-${Date.now()}`, title: 'Yeni Hizmet Başlığı', icon: 'Cpu', badge: 'Popüler', color: 'cyan',
      shortDesc: 'Kısa hizmet özeti...', fullDesc: 'Detaylı hizmet açıklaması...', features: ['Özellik 1', 'Özellik 2'], image: ''
    };
    update('services', [...services, newS]);
    setOpen(services.length);
  };

  const removeService = (idx) => {
    if (window.confirm('Bu hizmeti silmek istediğinize emin misiniz?')) {
      const s = [...services]; s.splice(idx, 1);
      update('services', s);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-lg font-black text-slate-900 font-display">Hizmetlerimiz ({services.length})</h2>
          <p className="text-xs text-slate-500">Mühendislik ve otomasyon hizmetlerinizi ekleyin veya güncelleyin.</p>
        </div>
        <button
          type="button"
          onClick={addService}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yeni Hizmet Ekle
        </button>
      </div>

      <div className="space-y-3">
        {services.map((s, i) => (
          <div key={s.id || i} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm transition-all">
            <div
              onClick={() => setOpen(open === i ? null : i)}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50/80 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center font-bold text-cyan-600 text-xs">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">{s.title || 'Başlıksız Hizmet'}</h3>
                  <span className="text-[11px] text-slate-400">{s.badge || 'Hizmet'}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeService(i); }}
                  className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                  title="Hizmeti Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {open === i ? <ChevronDown className="w-5 h-5 text-slate-400" /> : <ChevronRight className="w-5 h-5 text-slate-400" />}
              </div>
            </div>

            {open === i && (
              <div className="p-6 border-t border-slate-100 space-y-4 bg-slate-50/50">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Hizmet Başlığı" value={s.title} onChange={v => updateService(i, 'title', v)} />
                  <Field label="Öne Çıkan Rozet" value={s.badge} onChange={v => updateService(i, 'badge', v)} placeholder="Örn: Popüler, Endüstri 4.0" />
                </div>
                <Field label="Kısa Özet (Kartta Görünen)" value={s.shortDesc} onChange={v => updateService(i, 'shortDesc', v)} multiline />
                <Field label="Detaylı Açıklama (Hizmet Sayfasında Görünen)" value={s.fullDesc} onChange={v => updateService(i, 'fullDesc', v)} multiline />
                <ImageUpload label="Hizmet Kapak Fotoğrafı" value={s.image} onChange={v => updateService(i, 'image', v)} />
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Özellik Maddeleri (Her satıra bir özellik yazın)</label>
                  <textarea
                    rows={4}
                    value={(s.features || []).join('\n')}
                    onChange={e => updateService(i, 'features', e.target.value.split('\n').filter(Boolean))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all font-mono"
                    placeholder="Siemens S7-1500 Programlama&#10;Safety PLC İş Güvenliği"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 6. Projeler Editörü ──────────────────────────────────────────────
function ProjectsEditor({ cms, update }) {
  const [open, setOpen] = useState(0);
  const projects = cms.projects || [];

  const updateProject = (idx, field, val) => {
    const p = [...projects]; p[idx] = { ...p[idx], [field]: val };
    update('projects', p);
  };

  const addProject = () => {
    const newP = {
      id: Date.now(), title: 'Yeni Saha Projesi', sector: 'Otomotiv', location: 'İstanbul / Türkiye',
      year: new Date().getFullYear().toString(), image: '', desc: 'Proje açıklaması...', tags: ['PLC', 'SCADA']
    };
    update('projects', [...projects, newP]);
    setOpen(projects.length);
  };

  const removeProject = (idx) => {
    if (window.confirm('Bu projeyi silmek istediğinize emin misiniz?')) {
      const p = [...projects]; p.splice(idx, 1);
      update('projects', p);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-lg font-black text-slate-900 font-display">Saha Projeleri ({projects.length})</h2>
          <p className="text-xs text-slate-500">Devreye aldığınız fabrika ve tesis referanslarını yönetin.</p>
        </div>
        <button
          type="button"
          onClick={addProject}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yeni Proje Ekle
        </button>
      </div>

      <div className="space-y-3">
        {projects.map((p, i) => (
          <div key={p.id || i} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm transition-all">
            <div
              onClick={() => setOpen(open === i ? null : i)}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50/80 transition-colors"
            >
              <div className="flex items-center gap-3">
                {p.image ? (
                  <img src={p.image} alt={p.title} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center font-bold text-sky-600 text-xs">
                    {p.sector?.slice(0, 3) || 'PRJ'}
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-slate-800 text-sm line-clamp-1">{p.title || 'Başlıksız Proje'}</h3>
                  <span className="text-[11px] text-slate-400">{p.sector} • {p.year}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeProject(i); }}
                  className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                  title="Projeyi Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {open === i ? <ChevronDown className="w-5 h-5 text-slate-400" /> : <ChevronRight className="w-5 h-5 text-slate-400" />}
              </div>
            </div>

            {open === i && (
              <div className="p-6 border-t border-slate-100 space-y-4 bg-slate-50/50">
                <Field label="Proje Başlığı" value={p.title} onChange={v => updateProject(i, 'title', v)} />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Sektör Kategorisi" value={p.sector} onChange={v => updateProject(i, 'sector', v)} placeholder="Örn: Otomotiv, Medikal, GES" />
                  <Field label="Tamamlanma Yılı" value={p.year} onChange={v => updateProject(i, 'year', v)} placeholder="2025" />
                  <Field label="Şehir / Konum" value={p.location} onChange={v => updateProject(i, 'location', v)} placeholder="Kocaeli / Türkiye" />
                </div>
                <ImageUpload label="Proje Fotoğrafı" value={p.image} onChange={v => updateProject(i, 'image', v)} />
                <Field label="Proje Detay Açıklaması" value={p.desc} onChange={v => updateProject(i, 'desc', v)} multiline />
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Teknoloji Etiketleri (Virgülle ayırın)</label>
                  <input
                    value={(p.tags || []).join(', ')}
                    onChange={e => updateProject(i, 'tags', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all shadow-sm"
                    placeholder="Siemens S7-1500, KUKA Robotik, Safety, PROFINET"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 7. Galeri Editörü ────────────────────────────────────────────────
function GalleryEditor({ cms, update }) {
  const [open, setOpen] = useState(0);
  const gallery = cms.gallery || [];

  const updateSection = (idx, field, val) => {
    const g = [...gallery]; g[idx] = { ...g[idx], [field]: val };
    update('gallery', g);
  };

  const addSection = () => {
    const newG = { id: Date.now(), title: 'Yeni Fotoğraf Albümü', description: 'Albüm açıklaması...', images: [] };
    update('gallery', [...gallery, newG]);
    setOpen(gallery.length);
  };

  const removeSection = (idx) => {
    if (window.confirm('Bu albümü silmek istediğinize emin misiniz?')) {
      const g = [...gallery]; g.splice(idx, 1);
      update('gallery', g);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-lg font-black text-slate-900 font-display">Fotoğraf Galerisi ({gallery.length} Albüm)</h2>
          <p className="text-xs text-slate-500">Pano atölyesi ve saha çalışmalarından fotoğraflar ekleyin.</p>
        </div>
        <button
          type="button"
          onClick={addSection}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yeni Albüm Ekle
        </button>
      </div>

      <div className="space-y-3">
        {gallery.map((g, i) => (
          <div key={g.id || i} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm transition-all">
            <div
              onClick={() => setOpen(open === i ? null : i)}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50/80 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center font-bold text-pink-600 text-xs">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">{g.title || 'Başlıksız Albüm'}</h3>
                  <span className="text-[11px] text-slate-400">{g.images?.length || 0} Fotoğraf</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeSection(i); }}
                  className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                  title="Albümü Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {open === i ? <ChevronDown className="w-5 h-5 text-slate-400" /> : <ChevronRight className="w-5 h-5 text-slate-400" />}
              </div>
            </div>

            {open === i && (
              <div className="p-6 border-t border-slate-100 space-y-4 bg-slate-50/50">
                <Field label="Albüm / Kategori Başlığı" value={g.title} onChange={v => updateSection(i, 'title', v)} placeholder="Örn: Pano Tasarım ve İmalatı" />
                <Field label="Albüm Açıklaması" value={g.description} onChange={v => updateSection(i, 'description', v)} multiline />
                <MultiImageUpload label="Albüm Fotoğrafları" images={g.images} onChange={v => updateSection(i, 'images', v)} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 8. Sektörler Editörü ─────────────────────────────────────────────
function SectorsEditor({ cms, update }) {
  const [open, setOpen] = useState(0);
  const sectors = cms.sectors || [];

  const updateSector = (idx, field, val) => {
    const s = [...sectors]; s[idx] = { ...s[idx], [field]: val };
    update('sectors', s);
  };

  const addSector = () => {
    const newS = { id: Date.now(), name: 'Yeni Sektör', icon: 'Box', count: '10+ Proje', desc: 'Sektör açıklaması...', image: '' };
    update('sectors', [...sectors, newS]);
    setOpen(sectors.length);
  };

  const removeSector = (idx) => {
    if (window.confirm('Bu sektörü silmek istediğinize emin misiniz?')) {
      const s = [...sectors]; s.splice(idx, 1);
      update('sectors', s);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-lg font-black text-slate-900 font-display">Faaliyet Sektörleri ({sectors.length})</h2>
          <p className="text-xs text-slate-500">Hizmet sunduğunuz ana endüstriyel sektörler.</p>
        </div>
        <button
          type="button"
          onClick={addSector}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yeni Sektör Ekle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sectors.map((s, i) => (
          <div key={s.id || i} className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3 relative shadow-sm">
            <button
              type="button"
              onClick={() => removeSector(i)}
              className="absolute top-4 right-4 p-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
              title="Sektörü Sil"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              {s.image ? (
                <img src={s.image} alt={s.name} className="w-12 h-12 rounded-xl object-contain border border-slate-100" />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 font-bold flex items-center justify-center text-xs">
                  {s.name?.slice(0, 3) || 'SKT'}
                </div>
              )}
              <h3 className="font-bold text-slate-800 text-base">{s.name}</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Sektör Adı" value={s.name} onChange={v => updateSector(i, 'name', v)} />
              <Field label="Proje Sayısı Etiketi" value={s.count} onChange={v => updateSector(i, 'count', v)} placeholder="45+ Proje" />
            </div>
            <Field label="Kısa Açıklama" value={s.desc} onChange={v => updateSector(i, 'desc', v)} multiline />
            <ImageUpload label="Sektör Görseli / İkonu" value={s.image} onChange={v => updateSector(i, 'image', v)} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 9. Markalar & Partnerler Editörü ─────────────────────────────────
function BrandsEditor({ cms, update }) {
  const brands = cms.brands || [];

  const updateBrand = (idx, field, val) => {
    const b = [...brands]; b[idx] = { ...b[idx], [field]: val };
    update('brands', b);
  };

  const addBrand = () => {
    const newB = { id: Date.now(), name: 'Yeni Marka', image: '', tag: 'Partner', imgClass: 'h-12' };
    update('brands', [...brands, newB]);
  };

  const removeBrand = (idx) => {
    if (window.confirm('Bu markayı silmek istediğinize emin misiniz?')) {
      const b = [...brands]; b.splice(idx, 1);
      update('brands', b);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-lg font-black text-slate-900 font-display">Markalar & Partnerler ({brands.length})</h2>
          <p className="text-xs text-slate-500">Ana sayfada kayan logolar şeridindeki markalar (Siemens, ABB vb.).</p>
        </div>
        <button
          type="button"
          onClick={addBrand}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yeni Marka Ekle
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {brands.map((b, i) => (
          <div key={b.id || i} className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3 relative shadow-sm">
            <button
              type="button"
              onClick={() => removeBrand(i)}
              className="absolute top-3 right-3 p-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
              title="Markayı Sil"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <Field label="Marka İsmi" value={b.name} onChange={v => updateBrand(i, 'name', v)} placeholder="Siemens" />
            <Field label="Uzmanlık / Partnerlik Etiketi" value={b.tag} onChange={v => updateBrand(i, 'tag', v)} placeholder="TIA Partner" />
            <ImageUpload label="Marka Logo Görseli" value={b.image} onChange={v => updateBrand(i, 'image', v)} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 10. İstatistikler Editörü ────────────────────────────────────────
function StatsEditor({ cms, update }) {
  const stats = cms.stats || [];

  const updateStat = (idx, field, val) => {
    const s = [...stats]; s[idx] = { ...s[idx], [field]: val };
    update('stats', s);
  };

  const addStat = () => {
    const newS = { id: Date.now(), label: 'Yeni İstatistik', value: '100', suffix: '+', icon: 'CheckCircle2', color: 'cyan' };
    update('stats', [...stats, newS]);
  };

  const removeStat = (idx) => {
    if (window.confirm('Bu istatistiği silmek istediğinize emin misiniz?')) {
      const s = [...stats]; s.splice(idx, 1);
      update('stats', s);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-lg font-black text-slate-900 font-display">Rakamlarla Biz ({stats.length} İstatistik)</h2>
          <p className="text-xs text-slate-500">Ana sayfada büyük rakamlarla gösterilen başarı göstergeleri.</p>
        </div>
        <button
          type="button"
          onClick={addStat}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yeni İstatistik Ekle
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <div key={stat.id || i} className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3 relative shadow-sm">
            <button
              type="button"
              onClick={() => removeStat(i)}
              className="absolute top-3 right-3 p-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
              title="İstatistiği Sil"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <Field label="Başlık / Etiket" value={stat.label} onChange={v => updateStat(i, 'label', v)} placeholder="Tamamlanan Proje" />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Sayı Değeri" value={stat.value} onChange={v => updateStat(i, 'value', v)} placeholder="500" />
              <Field label="Ek (+ veya %)" value={stat.suffix} onChange={v => updateStat(i, 'suffix', v)} placeholder="+" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 11. Hakkımızda Editörü ───────────────────────────────────────────
function AboutEditor({ cms, update }) {
  const [open, setOpen] = useState(0);
  const a = cms.about || { features: [] };
  const features = a.features || [];

  const updateFeature = (idx, field, val) => {
    const f = [...features]; f[idx] = { ...f[idx], [field]: val };
    update('about.features', f);
  };

  const addFeature = () => {
    const newF = { title: 'Yeni Değer / İlke', desc: 'Açıklama...', image: '' };
    update('about.features', [...features, newF]);
    setOpen(features.length);
  };

  const removeFeature = (idx) => {
    if (window.confirm('Bu kartı silmek istediğinize emin misiniz?')) {
      const f = [...features]; f.splice(idx, 1);
      update('about.features', f);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 font-display">Neden SAC Otomasyon? ({features.length} Madde)</h2>
            <p className="text-xs text-slate-500">Hakkımızda sayfasındaki ve ana sayfadaki 4 temel kurumsal güç kartı.</p>
          </div>
          <button
            type="button"
            onClick={addFeature}
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Yeni Madde Ekle
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((f, i) => (
            <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3 relative">
              <button
                type="button"
                onClick={() => removeFeature(i)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                title="Kartı Sil"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <Field label="Özellik Başlığı" value={f.title} onChange={v => updateFeature(i, 'title', v)} placeholder="Örn: Güvenilirlik" />
              <Field label="Açıklama Metni" value={f.desc} onChange={v => updateFeature(i, 'desc', v)} multiline />
              <ImageUpload label="Görsel (Opsiyonel)" value={f.image} onChange={v => updateFeature(i, 'image', v)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 12. Teklif Hesaplayıcı Editörü ──────────────────────────────────
function QuoteEditor({ cms, update }) {
  const quote = cms.quoteOptions || { scales: [], extras: [] };
  const { scales = [], extras = [] } = quote;

  const updateScale = (idx, field, val) => {
    const s = [...scales]; s[idx] = { ...s[idx], [field]: val };
    update('quoteOptions.scales', s);
  };
  const addScale = () => {
    update('quoteOptions.scales', [...scales, { id: `olcek-${Date.now()}`, label: 'Yeni Ölçek', desc: 'Açıklama', factor: 1, duration: '2-3 Hafta' }]);
  };
  const removeScale = (idx) => {
    const s = [...scales]; s.splice(idx, 1);
    update('quoteOptions.scales', s);
  };

  const updateExtra = (idx, field, val) => {
    const e = [...extras]; e[idx] = { ...e[idx], [field]: val };
    update('quoteOptions.extras', e);
  };
  const addExtra = () => {
    update('quoteOptions.extras', [...extras, { id: `ek-${Date.now()}`, label: 'Yeni Ek Hizmet', cost: 10000 }]);
  };
  const removeExtra = (idx) => {
    const e = [...extras]; e.splice(idx, 1);
    update('quoteOptions.extras', e);
  };

  return (
    <div className="space-y-6">
      {/* SCALES */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 font-display">Proje Boyutları (Ölçekler)</h2>
            <p className="text-xs text-slate-500">Müşterinin teklif alırken seçtiği tesis büyüklükleri ve süreler.</p>
          </div>
          <button
            type="button"
            onClick={addScale}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Ölçek Ekle
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {scales.map((s, i) => (
            <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3 relative">
              <button
                type="button"
                onClick={() => removeScale(i)}
                className="absolute top-3 right-3 p-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
              ><Trash2 className="w-4 h-4" /></button>
              <Field label="Ölçek Adı" value={s.label} onChange={v => updateScale(i, 'label', v)} />
              <Field label="Açıklama" value={s.desc} onChange={v => updateScale(i, 'desc', v)} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Çarpan (Örn: 2.2)" value={s.factor} onChange={v => updateScale(i, 'factor', Number(v) || v)} type="number" />
                <Field label="Teslim Süresi" value={s.duration} onChange={v => updateScale(i, 'duration', v)} placeholder="3-4 Hafta" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EXTRAS */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 font-display">Ekstra Opsiyonlar & Hizmetler</h2>
            <p className="text-xs text-slate-500">Müşterinin teklife ekleyebileceği SCADA, EPLAN, Safety gibi ekstralar.</p>
          </div>
          <button
            type="button"
            onClick={addExtra}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Opsiyon Ekle
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {extras.map((e, i) => (
            <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3 relative">
              <button
                type="button"
                onClick={() => removeExtra(i)}
                className="absolute top-3 right-3 p-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
              ><Trash2 className="w-4 h-4" /></button>
              <Field label="Opsiyon Adı" value={e.label} onChange={v => updateExtra(i, 'label', v)} />
              <Field label="Tahmini Maliyet (₺)" value={e.cost} onChange={v => updateExtra(i, 'cost', Number(v) || v)} type="number" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 13. Şifre & Güvenlik Editörü ─────────────────────────────────────
function SettingsEditor() {
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [status, setStatus] = useState(null);

  const handleChange = async (e) => {
    e.preventDefault();
    try {
      if (auth.currentUser) {
        await signInWithEmailAndPassword(auth, auth.currentUser.email, oldPw);
        await updatePassword(auth.currentUser, newPw);
        setStatus('success');
        setOldPw('');
        setNewPw('');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm max-w-xl space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-black text-slate-900 font-display">Yönetici Şifresini Değiştir</h2>
        <p className="text-xs text-slate-500 mt-0.5">Google Firebase üzerinden şifrenizi güvenle güncelleyin.</p>
      </div>

      <form onSubmit={handleChange} className="space-y-4">
        <Field label="Mevcut Şifreniz" type="password" value={oldPw} onChange={setOldPw} placeholder="Mevcut şifre..." />
        <Field label="Yeni Belirleyeceğiniz Şifre" type="password" value={newPw} onChange={setNewPw} placeholder="En az 6 karakter..." />
        
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
        >
          Şifreyi Güncelle ve Kaydet
        </button>

        {status === 'success' && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Şifreniz başarıyla değiştirildi!
          </div>
        )}
        {status === 'error' && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
            <X className="w-4 h-4" /> Mevcut şifreniz hatalı veya işlem başarısız oldu.
          </div>
        )}
      </form>
    </div>
  );
}

// ─── MENÜ KATEGORİLERİ ──────────────────────────────────────────────
const MENU_GROUPS = [
  {
    title: "GENEL & KURUMSAL",
    items: [
      { key: 'company', label: 'Şirket Kimliği & Logo', icon: Building2, desc: 'Logo, firma ünvanı ve temel bilgiler' },
      { key: 'header', label: 'Header & Menü Linkleri', icon: Compass, desc: 'Üst menü linkleri, logo ve butonlar' },
      { key: 'footer', label: 'Footer & Rozetler', icon: Info, desc: 'Alt bilgi, sertifika rozetleri ve CTA' },
      { key: 'contact', label: 'İletişim Sayfası & Bilgiler', icon: Phone, desc: 'Telefon, WhatsApp, adres ve harita' },
      { key: 'titles', label: 'Sayfa Hero Başlıkları', icon: Type, desc: 'Tüm sayfaların giriş manşetleri' },
    ]
  },
  {
    title: "İÇERİK & PROJELER",
    items: [
      { key: 'hero', label: 'Ana Sayfa Manşeti (Hero)', icon: Home, desc: 'Ana sayfa büyük vitrin alanı' },
      { key: 'services', label: 'Hizmetlerimiz', icon: Briefcase, desc: 'Mühendislik ve otomasyon çözümleri' },
      { key: 'projects', label: 'Saha Projeleri', icon: FolderOpen, desc: 'Referans fabrika projeleri' },
      { key: 'gallery', label: 'Fotoğraf Galerisi', icon: ImageIcon, desc: 'Pano ve saha fotoğrafları' },
      { key: 'sectors', label: 'Faaliyet Sektörleri', icon: Layers, desc: 'Endüstriyel çalışma alanları' },
      { key: 'brands', label: 'Markalar & Partnerler', icon: Sparkles, desc: 'Kayan marka logo şeridi' },
      { key: 'stats', label: 'Rakamlarla Biz (İstatistik)', icon: CheckCircle2, desc: 'Başarı ve tecrübe sayaçları' },
      { key: 'about', label: 'Neden Biz? (Özellikler)', icon: Shield, desc: 'Kurumsal güçler ve özellikler' },
    ]
  },
  {
    title: "SİSTEM & TEKLİF",
    items: [
      { key: 'quote', label: 'Teklif Hesaplayıcı', icon: Calculator, desc: 'Fiyat, ölçek ve süre ayarları' },
      { key: 'settings', label: 'Şifre & Güvenlik', icon: Settings, desc: 'Yönetici şifresi değiştirme' },
    ]
  }
];

// ─── ANA ADMİN SAYFASI BİLEŞENİ ───────────────────────────────────────
export default function AdminPage() {
  const { cms, update, reset } = useCms();
  const [activeSection, setActiveSection] = useState('company');
  const [savedToast, setSavedToast] = useState(false);
  const [isAuth, setIsAuth] = useState(() => sessionStorage.getItem('sac_admin') === 'true');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, pw);
      sessionStorage.setItem('sac_admin', 'true');
      setIsAuth(true);
    } catch (err) {
      console.error(err);
      setPwError(true);
      setTimeout(() => setPwError(false), 2500);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('sac_admin');
    signOut(auth);
    setIsAuth(false);
  };

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Tüm içerikler varsayılan orijinal değerlerine sıfırlanacak. Onaylıyor musunuz?')) {
      reset();
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    }
  };

  // ── Giriş Ekranı (Login) ──────────────────────────────────
  if (!isAuth) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="blob w-96 h-96 bg-cyan-600/20 -top-20 right-0" />
        <div className="blob w-80 h-80 bg-sky-600/20 bottom-0 left-0" />

        <div className="w-full max-w-md relative z-10">
          <div className="bg-slate-900/90 backdrop-blur-2xl rounded-3xl p-8 border border-cyan-500/20 shadow-2xl space-y-6">
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-500 flex items-center justify-center mx-auto shadow-lg shadow-cyan-500/30">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h1 className="font-display text-2xl font-black text-white">SAC Yönetim Paneli</h1>
              <p className="text-slate-400 text-xs">Web sitesini düzenlemek için lütfen giriş yapın</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Yönetici E-Posta</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@sacotomasyon.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/80 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-400 transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Şifre</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={pw}
                    onChange={e => setPw(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3 rounded-xl border ${pwError ? 'border-red-500' : 'border-slate-700'} bg-slate-800/80 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-400 transition-all pr-11`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {pwError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold text-center">
                  Hatalı e-posta veya şifre girdiniz.
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-sm shadow-lg shadow-cyan-500/30 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" /> Güvenli Giriş Yap
              </button>
            </form>

            <div className="pt-4 border-t border-white/5 text-center">
              <Link to="/" className="text-xs text-slate-400 hover:text-cyan-400 transition-colors flex items-center justify-center gap-1">
                ← Web Sitesine Geri Dön
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Aktif Sekme İçeriği ──────────────────────────────────
  const renderActiveEditor = () => {
    switch (activeSection) {
      case 'company': return <CompanyEditor cms={cms} update={update} />;
      case 'header': return <HeaderEditor cms={cms} update={update} />;
      case 'footer': return <FooterEditor cms={cms} update={update} />;
      case 'contact': return <ContactEditor cms={cms} update={update} />;
      case 'titles': return <TitlesEditor cms={cms} update={update} />;
      case 'hero': return <HeroEditor cms={cms} update={update} />;
      case 'services': return <ServicesEditor cms={cms} update={update} />;
      case 'projects': return <ProjectsEditor cms={cms} update={update} />;
      case 'gallery': return <GalleryEditor cms={cms} update={update} />;
      case 'sectors': return <SectorsEditor cms={cms} update={update} />;
      case 'brands': return <BrandsEditor cms={cms} update={update} />;
      case 'stats': return <StatsEditor cms={cms} update={update} />;
      case 'about': return <AboutEditor cms={cms} update={update} />;
      case 'quote': return <QuoteEditor cms={cms} update={update} />;
      case 'settings': return <SettingsEditor />;
      default: return null;
    }
  };

  const allItems = MENU_GROUPS.flatMap(g => g.items);
  const currentItem = allItems.find(i => i.key === activeSection);

  return (
    <div className="min-h-screen bg-slate-100/90 text-slate-800 flex flex-col font-sans">
      
      {/* ── ÜST YÖNETİCİ BAŞLIĞI (HEADER) ────────────────────────── */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-sky-500 flex items-center justify-center font-black text-slate-950 text-sm shadow-md shadow-cyan-500/20">
              SAC
            </div>
            <div>
              <div className="font-display font-black text-base leading-tight tracking-tight flex items-center gap-2">
                <span>Yönetim Merkezi</span>
                <span className="text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/30">CANLI</span>
              </div>
              <div className="text-[10px] text-slate-400">SAC Endüstriyel Otomasyon CMS</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold border border-slate-700 transition-colors"
            >
              <span>Siteyi Gör</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-md shadow-cyan-500/30 transition-all cursor-pointer active:scale-95"
            >
              <Check className="w-4 h-4" /> Değişiklikleri Yayınla
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-xl bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-slate-700 transition-colors cursor-pointer"
              title="Çıkış Yap"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* ── TOAST BİLDİRİMİ ────────────────────────────────────────── */}
      {savedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-bold slide-down">
          <CheckCircle2 className="w-5 h-5" />
          <span>Tüm değişiklikler başarıyla kaydedildi ve sitede yayınlandı!</span>
        </div>
      )}

      {/* ── ANA YÖNETİM ALANI (LAYOUT) ───────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow flex flex-col md:flex-row gap-8">
        
        {/* ── SOL MENÜ (KATEGORİLİ SIDEBAR) ────────────────────────── */}
        <aside className="w-full md:w-64 shrink-0 space-y-6">
          <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-sm space-y-5">
            {MENU_GROUPS.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1.5">
                <div className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest px-3 py-1">
                  {group.title}
                </div>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activeSection === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setActiveSection(item.key)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left cursor-pointer ${
                          active
                            ? 'bg-slate-900 text-white shadow-md'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${active ? 'text-cyan-400' : 'text-slate-400'}`} />
                        <span className="flex-grow">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 text-[11px] font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Orijinal Ayarlara Sıfırla
              </button>
            </div>
          </div>
        </aside>

        {/* ── SAĞ İÇERİK FORMLARI ───────────────────────────────────── */}
        <main className="flex-grow min-w-0">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-cyan-600 uppercase tracking-wider">Aktif Yönetim Alanı</span>
              <h1 className="text-2xl font-black text-slate-900 font-display">{currentItem?.label}</h1>
            </div>
            <span className="text-xs text-slate-400 hidden sm:inline">{currentItem?.desc}</span>
          </div>

          {renderActiveEditor()}
        </main>

      </div>

    </div>
  );
}
