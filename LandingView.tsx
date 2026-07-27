import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ExternalLink, BookOpen } from 'lucide-react';

interface LandingViewProps {
  onStart: () => void;
  onSelectPreset?: (id: string) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStart, onSelectPreset }) => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isHovered, setIsHovered] = useState(false);
  const [isFullBright, setIsFullBright] = useState(false);

  useEffect(() => {
    // Set initial position to screen center when component mounts
    setMousePos({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Handle double clicking empty space to toggle full background light
  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    // Do not trigger if double clicking on buttons, links, or inputs
    if (target.closest('button, a, input, textarea')) {
      return;
    }
    setIsFullBright((prev) => !prev);
  };

  // Construct the radial mask style centered at current mouse coordinates
  const maskStyle = isHovered || mousePos.x > 0 ? {
    WebkitMaskImage: `radial-gradient(circle 280px at ${mousePos.x}px ${mousePos.y}px, transparent 0%, transparent 35%, rgba(0, 0, 0, 0.7) 70%, black 100%)`,
    maskImage: `radial-gradient(circle 280px at ${mousePos.x}px ${mousePos.y}px, transparent 0%, transparent 35%, rgba(0, 0, 0, 0.7) 70%, black 100%)`,
  } : {};

  return (
    <div 
      onDoubleClick={handleDoubleClick}
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-black text-[#F7F6F2] select-none cursor-pointer"
      title="双击空白处可切换背景全亮/手电筒探照模式"
    >
      
      {/* LAYER 1 (BASE LAYER - BOTTOM): Vibrant, Bright, Color Landscape Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat filter brightness-110 contrast-110 saturate-125 scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85')`,
        }}
      />

      {/* LAYER 2 (COVER LAYER - TOP): Grayscale/Dark Muted Landscape with Radial Mask Cutout */}
      <div 
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat filter grayscale-[90%] brightness-[0.35] contrast-[1.1] scale-105 transition-opacity duration-500 ease-out ${
          isFullBright ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85')`,
          ...(isFullBright ? {} : maskStyle),
        }}
      />

      {/* Dark Gradient Overlay for Typography Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70 pointer-events-none" />

      {/* Top Subtle Brand Navigation */}
      <header className="relative z-20 px-8 py-8 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center space-x-3">
          <div className="w-4.5 h-4.5 bg-[#F7F6F2] rounded-sm shadow-md" />
          <span className="text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-[#F7F6F2]">
            Lumina PIE
          </span>
        </div>

        <div className="flex items-center space-x-6 text-xs font-bold tracking-widest uppercase text-white/90">
          <span className="hidden sm:inline-block">
            {isFullBright ? 'Full Wallpaper Mode' : 'Interactive Matrix'}
          </span>
          <div className="flex items-center space-x-2 border-l border-white/20 pl-6">
            <span className={`w-2.5 h-2.5 rounded-full ${isFullBright ? 'bg-amber-300' : 'bg-emerald-400'} animate-ping`} />
            <span className="text-white font-bold">{isFullBright ? '背景已全亮 (双击还原)' : '探照模式 (双击亮屏)'}</span>
          </div>
        </div>
      </header>

      {/* Main Hero Content */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto py-12">
        {/* Subtitle Eyebrow */}
        <div className="inline-flex items-center space-x-2.5 px-5 py-2 rounded-full border border-white/20 bg-black/50 backdrop-blur-md text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#E5E0D8] mb-8 shadow-2xl">
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Point • Illustration • Evidence Analysis Engine</span>
        </div>

        {/* Massive Elegant Serif Headline */}
        <h1 
          className="text-5xl sm:text-7xl lg:text-8xl font-serif leading-[1.05] tracking-tight text-[#F7F6F2] max-w-4xl mb-6 drop-shadow-lg"
          style={{ fontFamily: 'Newsreader, Georgia, serif' }}
        >
          Master The Matrix of Text.
        </h1>

        <p className="text-xl sm:text-2xl md:text-3xl text-[#D5CFBF] font-serif italic max-w-2xl leading-relaxed mb-12 opacity-95 font-light drop-shadow-sm" style={{ fontFamily: 'Georgia, serif' }}>
          Deconstruct academic reading passages into core arguments, elaborations, and empirical evidence in real-time.
        </p>

        {/* Dual Action Buttons Container */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 my-4">
          {/* Primary Action: The "PIE IT" Button with Dancing Animation */}
          <div className="relative group">
            {/* Glowing Aura Background */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-rose-400 via-teal-300 to-amber-300 opacity-75 blur-xl group-hover:opacity-100 transition duration-500 animate-glow-pulse" />

            {/* Elliptical / Pill-shaped Dancing Button */}
            <button
              onClick={onStart}
              className="relative px-10 sm:px-14 py-4 sm:py-5 rounded-full bg-[#F7F6F2] text-[#1A1A1A] font-serif font-bold text-xl sm:text-2xl tracking-wider uppercase shadow-2xl transition-all duration-300 transform active:scale-95 hover:bg-white cursor-pointer flex items-center space-x-3 border-2 border-white/80 animate-pie-dance"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              <span>PIE IT</span>
              <ArrowRight className="w-6 h-6 text-[#2A2A2A] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Secondary Action: AEON Reading Link Button */}
          <a
            href="https://aeon.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 sm:px-10 py-4 sm:py-5 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-serif font-bold text-xl sm:text-2xl tracking-wider uppercase shadow-2xl transition-all duration-300 transform active:scale-95 flex items-center space-x-3 hover:border-white/70 cursor-pointer group"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            title="Explore AEON Essays & Reading Passages"
          >
            <BookOpen className="w-5 h-5 text-white/80 group-hover:scale-110 transition-transform" />
            <span>AEON Reading</span>
            <ExternalLink className="w-5 h-5 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Strict Definition Footer Notes */}
        <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-8 max-w-2xl w-full text-center border-t border-white/15 pt-8">
          <div className="flex flex-col items-center">
            <span className="text-rose-300 text-sm font-bold tracking-wider uppercase mb-1">P = Point</span>
            <span className="text-xs sm:text-sm text-[#D5CFBF] font-sans font-medium">核心观点</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-teal-300 text-sm font-bold tracking-wider uppercase mb-1">I = Illustration</span>
            <span className="text-xs sm:text-sm text-[#D5CFBF] font-sans font-medium">阐述说明</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-amber-300 text-sm font-bold tracking-wider uppercase mb-1">E = Evidence</span>
            <span className="text-xs sm:text-sm text-[#D5CFBF] font-sans font-medium">事实论据</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-20 px-8 py-6 text-center text-xs tracking-widest uppercase text-white/60 border-t border-white/10 font-semibold flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto w-full">
        <span>LUMINA PIE • ACADEMIC READING DECONSTRUCTION</span>
        <span>© 2026 LUMINA ANALYTICS</span>
      </footer>
    </div>
  );
};

