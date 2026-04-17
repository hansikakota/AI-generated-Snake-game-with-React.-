import React from 'react';

export default function NeonBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-glitch-bg overflow-hidden">
      {/* Visual Artifacts */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }} 
      />
      
      {/* Scanning Line */}
      <div className="scanline" />

      {/* Randomized Glitch Rects */}
      <div className="absolute top-[10%] left-[5%] w-32 h-1 bg-glitch-magenta/30 shadow-[0_0_10px_magenta] animate-pulse" />
      <div className="absolute bottom-[20%] right-[10%] w-1 h-48 bg-glitch-cyan/20 animate-pulse" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-[40%] right-[5%] w-20 h-0.5 bg-glitch-cyan/40 animate-pulse" style={{ animationDelay: '0.5s' }} />

      {/* Grid Pattern with displacement feel */}
      <div 
        className="absolute inset-0 opacity-[0.1]" 
        style={{ 
          backgroundImage: `linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} 
      />
    </div>
  );
}
