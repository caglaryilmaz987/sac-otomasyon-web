import React, { useEffect, useState, useRef } from 'react';

export default function ScrollPipeline() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNode, setActiveNode] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = rect.height;
      const containerTop = rect.top + window.scrollY;
      const viewportHeight = window.innerHeight;
      
      // Calculate how far down the container we have scrolled
      const currentScroll = window.scrollY - containerTop + (viewportHeight / 2);
      let progress = currentScroll / (containerHeight - viewportHeight / 2);
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);

      // Determine which section is currently active based on viewport position
      const sections = ['stats-section', 'services-section', 'projects-section', 'sectors-section', 'cta-section'];
      let currentActive = 0;
      sections.forEach((id, index) => {
        const el = document.getElementById(id);
        if (el) {
          const elRect = el.getBoundingClientRect();
          if (elRect.top < viewportHeight * 0.6) {
            currentActive = index + 1;
          }
        }
      });
      setActiveNode(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial run
    setTimeout(handleScroll, 100);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Standard vertical pipeline with nice curves on left side of container
  return (
    <div ref={containerRef} className="absolute inset-y-0 left-4 md:left-12 lg:left-24 w-12 pointer-events-none z-10 hidden md:block">
      {/* SVG Pipeline */}
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pipelineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Gray Track (Background) */}
        <line
          x1="50%" y1="50" x2="50%" y2="99%"
          stroke="rgba(226, 232, 240, 0.4)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Glowing Active Track */}
        <line
          x1="50%" y1="50" x2="50%" y2="99%"
          stroke="url(#pipelineGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="2000"
          // We map scrollProgress to the line strokeDashoffset to animate the fill
          strokeDashoffset={2000 - scrollProgress * 2000}
          filter="url(#neonGlow)"
          className="transition-all duration-75"
        />
      </svg>

      {/* Nodes (representing each section anchor) */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex flex-col justify-between py-12 h-full">
        {/* Node 1: Stats */}
        <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all duration-500 bg-white ${
          activeNode >= 1 ? 'border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)] scale-110' : 'border-slate-200'
        }`}>
          <div className={`w-2.5 h-2.5 rounded-full transition-colors duration-500 ${activeNode >= 1 ? 'bg-indigo-500 animate-pulse' : 'bg-slate-300'}`} />
        </div>

        {/* Node 2: Services */}
        <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all duration-500 bg-white ${
          activeNode >= 2 ? 'border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)] scale-110' : 'border-slate-200'
        }`}>
          <div className={`w-2.5 h-2.5 rounded-full transition-colors duration-500 ${activeNode >= 2 ? 'bg-indigo-500 animate-pulse' : 'bg-slate-300'}`} />
        </div>

        {/* Node 3: Projects */}
        <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all duration-500 bg-white ${
          activeNode >= 3 ? 'border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)] scale-110' : 'border-slate-200'
        }`}>
          <div className={`w-2.5 h-2.5 rounded-full transition-colors duration-500 ${activeNode >= 3 ? 'bg-indigo-500 animate-pulse' : 'bg-slate-300'}`} />
        </div>

        {/* Node 4: Sectors */}
        <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all duration-500 bg-white ${
          activeNode >= 4 ? 'border-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.6)] scale-110' : 'border-slate-200'
        }`}>
          <div className={`w-2.5 h-2.5 rounded-full transition-colors duration-500 ${activeNode >= 4 ? 'bg-indigo-600 animate-pulse' : 'bg-slate-300'}`} />
        </div>

        {/* Node 5: CTA */}
        <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all duration-500 bg-white ${
          activeNode >= 5 ? 'border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] scale-110' : 'border-slate-200'
        }`}>
          <div className={`w-2.5 h-2.5 rounded-full transition-colors duration-500 ${activeNode >= 5 ? 'bg-cyan-500 animate-pulse' : 'bg-slate-300'}`} />
        </div>
      </div>
    </div>
  );
}
