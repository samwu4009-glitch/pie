import React, { useEffect, useState } from 'react';

export const FloatingPrisms3D: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2),
        y: (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2),
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Dynamic 3D Prism Shard 1 - Rose Prism */}
      <div
        className="absolute top-[12%] left-[5%] w-24 h-24 sm:w-32 sm:h-32 rounded-3xl border border-rose-300/40 bg-gradient-to-br from-rose-200/30 via-rose-100/10 to-transparent backdrop-blur-md shadow-2xl animate-float-slow"
        style={{
          transform: `perspective(800px) rotateX(${20 + mousePos.y * 15}deg) rotateY(${30 + mousePos.x * 20}deg) rotateZ(${scrollY * 0.05}deg) translateZ(40px)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <div className="absolute inset-2 rounded-2xl border border-white/60 bg-gradient-to-tl from-white/40 to-transparent" />
      </div>

      {/* Dynamic 3D Prism Shard 2 - Teal Rhombus */}
      <div
        className="absolute top-[45%] right-[4%] w-28 h-28 sm:w-36 sm:h-36 rounded-3xl border border-teal-300/40 bg-gradient-to-tr from-teal-200/30 via-emerald-100/10 to-transparent backdrop-blur-md shadow-2xl animate-float-medium"
        style={{
          transform: `perspective(800px) rotateX(${-15 + mousePos.y * -20}deg) rotateY(${-25 + mousePos.x * -15}deg) rotateZ(${15 + scrollY * -0.04}deg) translateZ(30px)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <div className="absolute inset-2 rounded-2xl border border-white/60 bg-gradient-to-bl from-white/40 to-transparent" />
      </div>

      {/* Dynamic 3D Prism Shard 3 - Amber Diamond */}
      <div
        className="absolute bottom-[18%] left-[8%] w-20 h-20 sm:w-28 sm:h-28 rounded-3xl border border-amber-300/40 bg-gradient-to-bl from-amber-200/30 via-amber-100/10 to-transparent backdrop-blur-md shadow-2xl animate-float-fast"
        style={{
          transform: `perspective(800px) rotateX(${25 + mousePos.y * 10}deg) rotateY(${-35 + mousePos.x * 15}deg) rotateZ(${-20 + scrollY * 0.03}deg) translateZ(50px)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <div className="absolute inset-2 rounded-2xl border border-white/60 bg-gradient-to-tr from-white/40 to-transparent" />
      </div>

      {/* Dynamic 3D Prism Shard 4 - Center Refractive Glass Pyramid */}
      <div
        className="absolute top-[70%] right-[15%] w-16 h-16 sm:w-24 sm:h-24 rounded-2xl border border-white/50 bg-gradient-to-br from-white/30 via-[#FAF9F5]/20 to-black/5 backdrop-blur-lg shadow-xl"
        style={{
          transform: `perspective(800px) rotateX(${mousePos.y * 25}deg) rotateY(${mousePos.x * 25}deg) rotateZ(${scrollY * 0.06}deg) translateZ(20px)`,
          transition: 'transform 0.25s ease-out',
        }}
      >
        <div className="absolute inset-1.5 rounded-xl border border-white/80 bg-white/20" />
      </div>
    </div>
  );
};
