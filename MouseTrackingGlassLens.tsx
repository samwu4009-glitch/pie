import React, { useState, useEffect } from 'react';

export const MouseTrackingGlassLens: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      // Calculate delta from center (-1 to +1 range)
      const deltaX = (e.clientX - centerX) / centerX;
      const deltaY = (e.clientY - centerY) / centerY;

      // Smooth translation & 3D tilt calculation
      const targetX = deltaX * 120; // Move up to 120px horizontally
      const targetY = deltaY * 120; // Move up to 120px vertically
      const rotX = -deltaY * 25;    // Tilt up to 25 degrees
      const rotY = deltaX * 25;

      setPosition({
        x: targetX,
        y: targetY,
        rotateX: rotX,
        rotateY: rotY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center">
      {/* 3D Glass Refraction Blob with perspective transform */}
      <div
        className="w-80 h-80 sm:w-96 sm:h-96 rounded-full glass-lens border border-white/60 shadow-2xl transition-transform duration-300 ease-out flex items-center justify-center relative"
        style={{
          transform: `perspective(1000px) translate3d(${position.x}px, ${position.y}px, 0px) rotateX(${position.rotateX}deg) rotateY(${position.rotateY}deg)`,
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(247, 246, 242, 0.2) 50%, rgba(229, 224, 216, 0.5) 100%)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        }}
      >
        {/* Inner Refractive Colored Rings matching PIE theme */}
        <div className="w-56 h-56 rounded-full border border-white/50 bg-gradient-to-tr from-rose-200/30 via-teal-200/30 to-amber-200/30 blur-md animate-pulse" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/60 via-transparent to-black/5 pointer-events-none" />
      </div>
    </div>
  );
};
