import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { DEFAULT_CMS } from '../cms';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const CmsContext = createContext(null);
const STORAGE_KEY = 'sac_cms_data_v4';

const sanitizeCmsData = (raw) => {
  if (!raw || typeof raw !== 'object') return DEFAULT_CMS;
  const cleaned = structuredClone(raw);
  
  // Clean gallery images if they point to dead WordPress URLs
  if (Array.isArray(cleaned.gallery)) {
    cleaned.gallery = cleaned.gallery.map((sec, secIdx) => {
      const defaultSec = DEFAULT_CMS.gallery[secIdx] || DEFAULT_CMS.gallery[0];
      const validImages = (sec.images || []).map((img, imgIdx) => {
        if (!img || typeof img !== 'string' || img.includes('wp-content/uploads')) {
          return defaultSec.images[imgIdx % defaultSec.images.length] || '/assets/1.webp';
        }
        return img;
      });
      return { ...sec, images: validImages.length > 0 ? validImages : defaultSec.images };
    });
  }

  // Clean company logo if dead
  if (cleaned.company?.logo && cleaned.company.logo.includes('wp-content/uploads')) {
    cleaned.company.logo = DEFAULT_CMS.company.logo;
  }

  return { ...DEFAULT_CMS, ...cleaned };
};

export function CmsProvider({ children }) {
  // 1. İlk yüklemede doğrudan localStorage'dan anında oku
  const [cms, setCms] = useState(() => {
    try {
      const local = localStorage.getItem(STORAGE_KEY);
      if (local) {
        const parsed = JSON.parse(local);
        return sanitizeCmsData(parsed);
      }
    } catch (e) {
      console.warn("LocalStorage initial read error:", e);
    }
    return DEFAULT_CMS;
  });

  // 2. Sekmeler arası canlı senkronizasyon (Admin'de değişince sitede anında güncellenir)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setCms(sanitizeCmsData(parsed));
        } catch (err) {
          console.warn("Storage sync parse error:", err);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 3. Arka planda Firestore senkronizasyonu
  useEffect(() => {
    const fetchCms = async () => {
      try {
        const docRef = doc(db, 'cms', 'data');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setCms(prev => {
            const sanitized = sanitizeCmsData({ ...prev, ...data });
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
            } catch (e) {}
            return sanitized;
          });
        }
      } catch (err) {
        console.warn('Backend sync fallback to local storage:', err);
      }
    };
    fetchCms();
  }, []);

  // 4. Güncelleme fonksiyonu: Hem State'i, hem LocalStorage'ı hem Firestore'u günceller
  const update = useCallback((path, value) => {
    setCms(prev => {
      const next = structuredClone(prev);
      const keys = path.split('.');
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!obj[keys[i]] || typeof obj[keys[i]] !== 'object') {
          obj[keys[i]] = {};
        }
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      
      // Anında LocalStorage'a kaydet (0 ms kalıcılık)
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.warn("LocalStorage save error:", e);
      }

      // Arka planda Firestore'a gönder
      try {
        const docRef = doc(db, 'cms', 'data');
        setDoc(docRef, next).catch(err => console.warn("Firestore sync warning:", err));
      } catch (e) {}
      
      return next;
    });
  }, []);

  const updateDeep = useCallback((newData) => {
    setCms(prev => {
      const merged = { ...prev, ...newData };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        const docRef = doc(db, 'cms', 'data');
        setDoc(docRef, merged).catch(() => {});
      } catch (e) {}
      return merged;
    });
  }, []);

  const reset = useCallback(() => {
    setCms(DEFAULT_CMS);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CMS));
      const docRef = doc(db, 'cms', 'data');
      setDoc(docRef, DEFAULT_CMS).catch(() => {});
    } catch (e) {}
  }, []);

  return (
    <CmsContext.Provider value={{ cms, update, updateDeep, reset }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const context = useContext(CmsContext);
  if (!context) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return context;
};
