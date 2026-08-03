import React, { createContext, useContext, useState, useCallback } from 'react';
import { loadCms, saveCms, resetCms } from '../cms';

const CmsContext = createContext(null);

export function CmsProvider({ children }) {
  const [cms, setCms] = useState(() => loadCms());

  const update = useCallback((path, value) => {
    setCms(prev => {
      const next = structuredClone(prev);
      const keys = path.split('.');
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      saveCms(next);
      return next;
    });
  }, []);

  const updateDeep = useCallback((newData) => {
    const merged = { ...cms, ...newData };
    saveCms(merged);
    setCms(merged);
  }, [cms]);

  const reset = useCallback(() => {
    setCms(resetCms());
  }, []);

  return (
    <CmsContext.Provider value={{ cms, update, updateDeep, reset }}>
      {children}
    </CmsContext.Provider>
  );
}

export const useCms = () => {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be inside CmsProvider');
  return ctx;
};
