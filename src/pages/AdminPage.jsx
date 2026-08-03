import React, { useState, useRef } from 'react';
import { useCms } from '../context/CmsContext';
import {
  Settings, Home, Briefcase, FolderOpen, Building2, Phone,
  Save, RotateCcw, Plus, Trash2, ChevronRight, ChevronDown,
  Image, Edit3, Lock, Eye, EyeOff, Upload, CheckCircle2, X, Info
} from 'lucide-react';

const ADMIN_PASSWORD = 'sac2024'; // Change this to your preferred password

// ─── Tiny editable field ───────────────────────────────────────
function Field({ label, value, onChange, multiline = false, type = 'text' }) {
  return (
    <div className="space-y-1">
      <label className="form-label text-[11px]">{label}</label>
      {multiline
        ? <textarea rows={3} value={value} onChange={e => onChange(e.target.value)} className="form-input resize-none text-sm" />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} className="form-input text-sm" />
      }
    </div>
  );
}

// ─── Image uploader ────────────────────────────────────────────
function ImageUpload({ label, value, onChange }) {
  const ref = useRef();
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onChange(ev.target.result);
    reader.readAsDataURL(file);
  };
  return (
    <div className="space-y-2">
      <label className="form-label text-[11px]">{label}</label>
      {value && (
        <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200">
          <img src={value} alt="preview" className="w-full h-full object-cover" />
          <button
            onClick={() => onChange('')}
            className="absolute top-2 right-2 p-1 bg-white rounded-lg shadow text-red-500 hover:bg-red-50 cursor-pointer"
          ><X className="w-3.5 h-3.5" /></button>
        </div>
      )}
      <button
        onClick={() => ref.current.click()}
        className="btn btn-glass btn-sm w-full justify-center text-xs border-dashed border-2 border-indigo-200"
      >
        <Upload className="w-4 h-4" /> {value ? 'Görseli Değiştir' : 'Görsel Yükle'}
      </button>
      <input ref={ref} type="file" accept="image/*" onChange={handleFile} className="hidden" />
    </div>
  );
}

// ─── Section editors ──────────────────────────────────────────
function CompanyEditor({ cms, update }) {
  const c = cms.company;
  return (
    <div className="space-y-4">
      <ImageUpload label="Logo" value={c.logo} onChange={v => update('company.logo', v)} />
      <Field label="Şirket Adı" value={c.name} onChange={v => update('company.name', v)} />
      <Field label="Kısa Ad" value={c.shortName} onChange={v => update('company.shortName', v)} />
      <Field label="Slogan" value={c.tagline} onChange={v => update('company.tagline', v)} multiline />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Telefon" value={c.phone} onChange={v => update('company.phone', v)} />
        <Field label="WhatsApp (ülke kodu dahil)" value={c.whatsapp} onChange={v => update('company.whatsapp', v)} />
      </div>
      <Field label="E-Posta" value={c.email} onChange={v => update('company.email', v)} type="email" />
      <Field label="Adres" value={c.address} onChange={v => update('company.address', v)} multiline />
      <Field label="LinkedIn URL" value={c.linkedin} onChange={v => update('company.linkedin', v)} />
    </div>
  );
}

function HeroEditor({ cms, update }) {
  const h = cms.hero;
  return (
    <div className="space-y-4">
      <Field label="Başlık" value={h.headline} onChange={v => update('hero.headline', v)} multiline />
      <Field label="Alt Başlık" value={h.subheadline} onChange={v => update('hero.subheadline', v)} multiline />
      <Field label="Buton Metni" value={h.ctaLabel} onChange={v => update('hero.ctaLabel', v)} />
      <Field label="Hero Görsel URL" value={h.heroImage} onChange={v => update('hero.heroImage', v)} />
      {h.heroImage && <img src={h.heroImage} alt="hero" className="w-full h-32 object-cover rounded-xl" />}
      <div>
        <label className="form-label text-[11px]">Öne Çıkan Başlıklar (virgülle ayırın)</label>
        <input
          value={h.highlights.join(', ')}
          onChange={e => update('hero.highlights', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
          className="form-input text-sm"
        />
      </div>
    </div>
  );
}

function StatsEditor({ cms, update }) {
  const stats = cms.stats || [];

  const updateStat = (idx, field, val) => {
    const s = [...stats]; s[idx] = { ...s[idx], [field]: val };
    update('stats', s);
  };

  const addStat = () => {
    const newS = { id: Date.now(), label: 'Yeni İstatistik', value: '100', suffix: '+', icon: 'CheckCircle2', color: 'indigo' };
    update('stats', [...stats, newS]);
  };

  const removeStat = (idx) => {
    const s = [...stats]; s.splice(idx, 1);
    update('stats', s);
  };

  return (
    <div className="space-y-4">
      <button onClick={addStat} className="btn btn-primary btn-sm w-full justify-center">
        <Plus className="w-4 h-4" /> Yeni İstatistik Ekle
      </button>

      {stats.map((stat, i) => (
        <div key={stat.id} className="glass-card p-4 space-y-3 relative">
          <button
            onClick={() => removeStat(i)}
            className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer border-none"
          ><Trash2 className="w-3.5 h-3.5" /></button>

          <div className="flex items-center justify-between">
            <div className="font-display font-bold text-sm text-slate-700">İstatistik {i + 1}</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Etiket" value={stat.label} onChange={v => updateStat(i, 'label', v)} />
            <Field label="Değer" value={stat.value} onChange={v => updateStat(i, 'value', v)} />
          </div>
          <Field label="Ek (+ veya % vb.)" value={stat.suffix} onChange={v => updateStat(i, 'suffix', v)} />
        </div>
      ))}
    </div>
  );
}

function ServicesEditor({ cms, update }) {
  const [open, setOpen] = useState(null);
  const services = cms.services || [];

  const updateService = (idx, field, val) => {
    const s = [...services]; s[idx] = { ...s[idx], [field]: val };
    update('services', s);
  };

  const addService = () => {
    const newS = {
      id: `service-${Date.now()}`, title: 'Yeni Hizmet', icon: 'Cpu', badge: 'Yeni', color: 'indigo',
      shortDesc: 'Kısa açıklama', fullDesc: 'Uzun açıklama', features: [], image: ''
    };
    update('services', [...services, newS]);
  };

  const removeService = (idx) => {
    const s = [...services]; s.splice(idx, 1);
    update('services', s);
  };

  return (
    <div className="space-y-3">
      <button onClick={addService} className="btn btn-primary btn-sm w-full justify-center">
        <Plus className="w-4 h-4" /> Yeni Hizmet Ekle
      </button>

      {services.map((s, i) => (
        <div key={s.id} className="glass-card overflow-hidden">
          <div
            onClick={() => setOpen(open === i ? null : i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(open === i ? null : i); }}
            role="button"
            tabIndex={0}
            className="w-full flex items-center justify-between p-4 text-left cursor-pointer outline-none"
          >
            <span className="font-semibold text-slate-800 text-sm">{s.title}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); removeService(i); }}
                className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer border-none"
              ><Trash2 className="w-3.5 h-3.5" /></button>
              {open === i ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
            </div>
          </div>

          {open === i && (
            <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-4">
              <Field label="Başlık" value={s.title} onChange={v => updateService(i, 'title', v)} />
              <Field label="Rozet" value={s.badge} onChange={v => updateService(i, 'badge', v)} />
              <Field label="Kısa Açıklama" value={s.shortDesc} onChange={v => updateService(i, 'shortDesc', v)} multiline />
              <Field label="Tam Açıklama" value={s.fullDesc} onChange={v => updateService(i, 'fullDesc', v)} multiline />
              <Field label="Görsel URL" value={s.image} onChange={v => updateService(i, 'image', v)} />
              {s.image && <img src={s.image} alt={s.title} className="w-full h-24 object-cover rounded-xl" />}
              <div>
                <label className="form-label text-[11px]">Özellikler (her satıra bir tane)</label>
                <textarea
                  rows={5}
                  value={s.features.join('\n')}
                  onChange={e => updateService(i, 'features', e.target.value.split('\n').filter(Boolean))}
                  className="form-input resize-none text-sm font-mono"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function ProjectsEditor({ cms, update }) {
  const [open, setOpen] = useState(null);
  const projects = cms.projects;

  const updateProject = (idx, field, val) => {
    const p = [...projects]; p[idx] = { ...p[idx], [field]: val };
    update('projects', p);
  };

  const addProject = () => {
    const newP = {
      id: Date.now(), title: 'Yeni Proje', sector: 'Otomotiv', location: 'İstanbul / Türkiye',
      year: String(new Date().getFullYear()),
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
      desc: 'Proje açıklaması buraya eklenecek.', tags: ['Tag1', 'Tag2']
    };
    update('projects', [...projects, newP]);
  };

  const removeProject = (idx) => {
    const p = [...projects]; p.splice(idx, 1);
    update('projects', p);
  };

  return (
    <div className="space-y-3">
      <button onClick={addProject} className="btn btn-primary btn-sm w-full justify-center">
        <Plus className="w-4 h-4" /> Yeni Proje Ekle
      </button>

      {projects.map((p, i) => (
        <div key={p.id} className="glass-card overflow-hidden">
          <div
            onClick={() => setOpen(open === i ? null : i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(open === i ? null : i); }}
            role="button"
            tabIndex={0}
            className="w-full flex items-center justify-between p-4 text-left cursor-pointer outline-none"
          >
            <span className="font-semibold text-slate-800 text-sm line-clamp-1">{p.title}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); removeProject(i); }}
                className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer border-none"
              ><Trash2 className="w-3.5 h-3.5" /></button>
              {open === i ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
            </div>
          </div>

          {open === i && (
            <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-4">
              <Field label="Proje Adı" value={p.title} onChange={v => updateProject(i, 'title', v)} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Sektör" value={p.sector} onChange={v => updateProject(i, 'sector', v)} />
                <Field label="Yıl" value={p.year} onChange={v => updateProject(i, 'year', v)} />
              </div>
              <Field label="Konum" value={p.location} onChange={v => updateProject(i, 'location', v)} />
              <Field label="Görsel URL" value={p.image} onChange={v => updateProject(i, 'image', v)} />
              {p.image && <img src={p.image} alt={p.title} className="w-full h-24 object-cover rounded-xl" />}
              <Field label="Açıklama" value={p.desc} onChange={v => updateProject(i, 'desc', v)} multiline />
              <div>
                <label className="form-label text-[11px]">Etiketler (virgülle ayırın)</label>
                <input
                  value={p.tags.join(', ')}
                  onChange={e => updateProject(i, 'tags', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                  className="form-input text-sm"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function AboutEditor({ cms, update }) {
  const [open, setOpen] = useState(null);
  const a = cms.about;
  const features = a.features || [];

  const updateFeature = (idx, field, val) => {
    const f = [...features]; f[idx] = { ...f[idx], [field]: val };
    update('about.features', f);
  };

  const addFeature = () => {
    const newF = { title: 'Yeni Başlık', desc: 'Açıklama...', image: '' };
    update('about.features', [...features, newF]);
  };

  const removeFeature = (idx) => {
    const f = [...features]; f.splice(idx, 1);
    update('about.features', f);
  };

  return (
    <div className="space-y-4">
      <Field label="Başlık" value={a.title} onChange={v => update('about.title', v)} />
      <Field label="Açıklama" value={a.body} onChange={v => update('about.body', v)} multiline />
      
      <div className="pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <label className="form-label text-sm font-bold text-slate-800 m-0">Özellikler (Kartlar)</label>
          <button onClick={addFeature} className="btn btn-primary btn-sm px-3 py-1 text-xs">
            <Plus className="w-3.5 h-3.5" /> Ekle
          </button>
        </div>
        
        <div className="space-y-3">
          {features.map((f, i) => (
            <div key={i} className="glass-card overflow-hidden">
              <div
                onClick={() => setOpen(open === i ? null : i)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(open === i ? null : i); }}
                role="button"
                tabIndex={0}
                className="w-full flex items-center justify-between p-3 text-left cursor-pointer outline-none"
              >
                <span className="font-semibold text-slate-700 text-xs">{f.title || `Özellik ${i+1}`}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); removeFeature(i); }}
                    className="p-1 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer border-none"
                  ><Trash2 className="w-3.5 h-3.5" /></button>
                  {open === i ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
                </div>
              </div>

              {open === i && (
                <div className="px-3 pb-3 space-y-3 border-t border-slate-100 pt-3">
                  <Field label="Özellik Başlığı" value={f.title} onChange={v => updateFeature(i, 'title', v)} />
                  <Field label="Açıklama" value={f.desc} onChange={v => updateFeature(i, 'desc', v)} multiline />
                  <Field label="Görsel URL" value={f.image} onChange={v => updateFeature(i, 'image', v)} />
                  {f.image && <img src={f.image} alt={f.title} className="w-full h-20 object-cover rounded-xl" />}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectorsEditor({ cms, update }) {
  const [open, setOpen] = useState(null);
  const sectors = cms.sectors || [];

  const updateSector = (idx, field, val) => {
    const s = [...sectors]; s[idx] = { ...s[idx], [field]: val };
    update('sectors', s);
  };

  const addSector = () => {
    const newS = { id: Date.now(), name: 'Yeni Sektör', icon: 'Box', count: '10+ Proje', desc: 'Açıklama...', image: '' };
    update('sectors', [...sectors, newS]);
  };

  const removeSector = (idx) => {
    const s = [...sectors]; s.splice(idx, 1);
    update('sectors', s);
  };

  return (
    <div className="space-y-3">
      <button onClick={addSector} className="btn btn-primary btn-sm w-full justify-center">
        <Plus className="w-4 h-4" /> Yeni Sektör Ekle
      </button>

      {sectors.map((s, i) => (
        <div key={s.id} className="glass-card overflow-hidden">
          <div
            onClick={() => setOpen(open === i ? null : i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(open === i ? null : i); }}
            role="button"
            tabIndex={0}
            className="w-full flex items-center justify-between p-4 text-left cursor-pointer outline-none"
          >
            <span className="font-semibold text-slate-800 text-sm">{s.name}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); removeSector(i); }}
                className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer border-none"
              ><Trash2 className="w-3.5 h-3.5" /></button>
              {open === i ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
            </div>
          </div>
          
          {open === i && (
            <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-4">
              <Field label="Sektör Adı" value={s.name} onChange={v => updateSector(i, 'name', v)} />
              <Field label="İkon (İngilizce)" value={s.icon} onChange={v => updateSector(i, 'icon', v)} />
              <Field label="Sayı/Proje Etiketi" value={s.count} onChange={v => updateSector(i, 'count', v)} />
              <Field label="Açıklama" value={s.desc} onChange={v => updateSector(i, 'desc', v)} multiline />
              <Field label="Görsel URL" value={s.image} onChange={v => updateSector(i, 'image', v)} />
              {s.image && <img src={s.image} alt={s.name} className="w-full h-24 object-cover rounded-xl" />}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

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
    const b = [...brands]; b.splice(idx, 1);
    update('brands', b);
  };

  return (
    <div className="space-y-3">
      <button onClick={addBrand} className="btn btn-primary btn-sm w-full justify-center">
        <Plus className="w-4 h-4" /> Yeni Marka Ekle
      </button>

      {brands.map((b, i) => (
        <div key={b.id} className="glass-card p-4 space-y-3 relative">
          <button
            onClick={() => removeBrand(i)}
            className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer border-none"
          ><Trash2 className="w-3.5 h-3.5" /></button>
          
          <Field label="Marka Adı" value={b.name} onChange={v => updateBrand(i, 'name', v)} />
          <Field label="Alt Etiket" value={b.tag} onChange={v => updateBrand(i, 'tag', v)} />
          <Field label="Logo URL" value={b.image} onChange={v => updateBrand(i, 'image', v)} />
          <Field label="Logo Sınıfı (Örn: h-12)" value={b.imgClass} onChange={v => updateBrand(i, 'imgClass', v)} />
          
          {b.image && (
            <div className="p-4 bg-white border border-slate-100 rounded-xl flex items-center justify-center h-24">
              <img src={b.image} alt={b.name} className={`${b.imgClass} object-contain`} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function GalleryEditor({ cms, update }) {
  const [open, setOpen] = useState(null);
  const gallery = cms.gallery || [];

  const updateSection = (idx, field, val) => {
    const g = [...gallery]; g[idx] = { ...g[idx], [field]: val };
    update('gallery', g);
  };

  const addSection = () => {
    const newG = { id: Date.now(), title: 'Yeni Kategori', description: '', images: [] };
    update('gallery', [...gallery, newG]);
  };

  const removeSection = (idx) => {
    const g = [...gallery]; g.splice(idx, 1);
    update('gallery', g);
  };

  return (
    <div className="space-y-3">
      <button onClick={addSection} className="btn btn-primary btn-sm w-full justify-center">
        <Plus className="w-4 h-4" /> Yeni Galeri Kategorisi Ekle
      </button>

      {gallery.map((g, i) => (
        <div key={g.id} className="glass-card overflow-hidden">
          <div
            onClick={() => setOpen(open === i ? null : i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(open === i ? null : i); }}
            role="button"
            tabIndex={0}
            className="w-full flex items-center justify-between p-4 text-left cursor-pointer outline-none"
          >
            <span className="font-semibold text-slate-800 text-sm line-clamp-1">{g.title}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); removeSection(i); }}
                className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer border-none"
              ><Trash2 className="w-3.5 h-3.5" /></button>
              {open === i ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
            </div>
          </div>

          {open === i && (
            <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-4">
              <Field label="Kategori Başlığı" value={g.title} onChange={v => updateSection(i, 'title', v)} />
              <Field label="Açıklama" value={g.description} onChange={v => updateSection(i, 'description', v)} multiline />
              
              <div>
                <label className="form-label text-[11px] mb-2 block">Görseller (Her satıra bir görsel linki yapıştırın)</label>
                <textarea
                  rows={8}
                  value={g.images.join('\n')}
                  onChange={e => updateSection(i, 'images', e.target.value.split('\n').map(s => s.trim()).filter(Boolean))}
                  className="form-input resize-none text-xs font-mono"
                  placeholder="https://... image.jpg"
                />
              </div>

              {g.images.length > 0 && (
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {g.images.map((imgUrl, imgIdx) => (
                    <div key={imgIdx} className="aspect-square bg-slate-100 rounded-lg overflow-hidden border border-slate-200 relative group">
                      <img src={imgUrl} className="w-full h-full object-cover" alt="gallery-preview" />
                      <button
                        onClick={() => {
                          const newImgs = [...g.images];
                          newImgs.splice(imgIdx, 1);
                          updateSection(i, 'images', newImgs);
                        }}
                        className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                      >
                        <Trash2 className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── MAIN ADMIN PAGE ──────────────────────────────────────────
const SECTIONS = [
  { key: 'company', label: 'Şirket Bilgileri', icon: Building2 },
  { key: 'hero', label: 'Ana Sayfa Hero', icon: Home },
  { key: 'stats', label: 'İstatistikler', icon: CheckCircle2 },
  { key: 'services', label: 'Hizmetler', icon: Briefcase },
  { key: 'sectors', label: 'Sektörler', icon: Briefcase },
  { key: 'projects', label: 'Projeler', icon: FolderOpen },
  { key: 'gallery', label: 'Galeri', icon: Image },
  { key: 'brands', label: 'Markalar', icon: Info },
  { key: 'about', label: 'Hakkımızda', icon: Info },
];

export default function AdminPage() {
  const { cms, update, reset } = useCms();
  const [activeSection, setActiveSection] = useState('company');
  const [saved, setSaved] = useState(false);
  const [isAuth, setIsAuth] = useState(() => sessionStorage.getItem('sac_admin') === 'true');
  const [pw, setPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem('sac_admin', 'true');
      setIsAuth(true);
    } else {
      setPwError(true);
      setTimeout(() => setPwError(false), 2000);
    }
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm('Tüm içerikler varsayılan değerlere sıfırlanacak. Emin misiniz?')) {
      reset();
    }
  };

  // ── Login screen ──────────────────────────────────────────
  if (!isAuth) {
    return (
      <div className="min-h-screen bg-flow-dark flex items-center justify-center p-4">
        <div className="blob w-96 h-96 bg-indigo-600/30 -top-20 right-0" />
        <div className="w-full max-w-sm">
          <div className="glass-card p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto shadow-lg">
                <Lock className="w-7 h-7 text-white" />
              </div>
              <h1 className="font-display text-2xl font-black text-slate-900">Yönetim Paneli</h1>
              <p className="text-slate-500 text-sm">Erişim için şifrenizi girin</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={pw}
                  onChange={e => setPw(e.target.value)}
                  placeholder="Şifre"
                  className={`form-input pr-10 ${pwError ? 'border-red-400 shake' : ''}`}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {pwError && <p className="text-red-500 text-xs text-center font-semibold">Hatalı şifre. Tekrar deneyin.</p>}
              <button type="submit" className="btn btn-primary w-full justify-center">
                <Lock className="w-4 h-4" /> Giriş Yap
              </button>
            </form>

            <p className="text-center text-xs text-slate-400">
              Demo şifresi: <code className="bg-slate-100 px-2 py-0.5 rounded font-mono font-bold text-indigo-600">sac2024</code>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const ActiveEditor = () => {
    switch (activeSection) {
      case 'company': return <CompanyEditor cms={cms} update={update} />;
      case 'hero': return <HeroEditor cms={cms} update={update} />;
      case 'stats': return <StatsEditor cms={cms} update={update} />;
      case 'services': return <ServicesEditor cms={cms} update={update} />;
      case 'sectors': return <SectorsEditor cms={cms} update={update} />;
      case 'projects': return <ProjectsEditor cms={cms} update={update} />;
      case 'gallery': return <GalleryEditor cms={cms} update={update} />;
      case 'brands': return <BrandsEditor cms={cms} update={update} />;
      case 'about': return <AboutEditor cms={cms} update={update} />;
      default: return null;
    }
  };

  const activeLabel = SECTIONS.find(s => s.key === activeSection)?.label ?? '';

  return (
    <div className="page-enter min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0 hidden md:flex">
        <div className="p-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-display font-black text-sm text-slate-900">Yönetim Paneli</div>
              <div className="text-[11px] text-slate-400">SAC Otomasyon CMS</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {SECTIONS.map(s => {
            const Icon = s.icon;
            return (
              <button
                key={s.key}
                onClick={() => setActiveSection(s.key)}
                className={`admin-sidebar-link w-full ${activeSection === s.key ? 'active' : ''}`}
              >
                <Icon className="w-4 h-4" /> {s.label}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-100 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-sidebar-link w-full justify-center text-slate-500"
          >
            <Eye className="w-4 h-4" /> Siteyi Önizle
          </a>
          <button
            onClick={handleReset}
            className="admin-sidebar-link w-full justify-center text-red-500 hover:bg-red-50"
          >
            <RotateCcw className="w-4 h-4" /> Varsayılana Sıfırla
          </button>
          <button
            onClick={() => { sessionStorage.removeItem('sac_admin'); setIsAuth(false); }}
            className="admin-sidebar-link w-full justify-center text-slate-400 hover:bg-slate-100"
          >
            <Lock className="w-4 h-4" /> Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display font-black text-lg text-slate-900">{activeLabel}</h1>
            <p className="text-xs text-slate-400">Değişiklikler otomatik olarak kaydedilir.</p>
          </div>
          <div className="flex items-center gap-3">
            {saved && (
              <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" /> Kaydedildi!
              </div>
            )}
            <button onClick={handleSave} className="btn btn-primary btn-sm">
              <Save className="w-4 h-4" /> Kaydet
            </button>
          </div>
        </div>

        {/* Editor area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto">
            <div className="glass-card p-6 space-y-6">
              <ActiveEditor />
            </div>
          </div>
        </div>

        {/* Mobile section tabs */}
        <div className="md:hidden bg-white border-t border-slate-100 px-3 py-2 flex gap-1 overflow-x-auto">
          {SECTIONS.map(s => {
            const Icon = s.icon;
            return (
              <button
                key={s.key}
                onClick={() => setActiveSection(s.key)}
                className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-[10px] font-bold whitespace-nowrap cursor-pointer transition-all ${activeSection === s.key ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
              >
                <Icon className="w-4 h-4" />
                {s.label.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
