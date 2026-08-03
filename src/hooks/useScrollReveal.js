import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
    let observer;
    
    // Add small delay to ensure React has fully finished rendering the DOM
    const timer = setTimeout(() => {
      const els = document.querySelectorAll(selectors);
      
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
            }
          });
        },
        { 
          threshold: 0.05, // trigger slightly earlier for smoother load
          rootMargin: '0px 0px -20px 0px' 
        }
      );
      
      els.forEach(el => observer.observe(el));
    }, 150);

    return () => {
      clearTimeout(timer);
      if (observer) {
        observer.disconnect();
      }
    };
  }, [location.pathname]); // Re-run whenever pathname changes to scan new pages
}
