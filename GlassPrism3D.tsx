import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface GlassPrism3DProps {
  speedMultiplier?: number;
  className?: string;
  isAnalyzing?: boolean;
}

export const GlassPrism3D: React.FC<GlassPrism3DProps> = ({
  speedMultiplier = 1,
  className = '',
  isAnalyzing = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const mousePos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let prismMesh: THREE.Mesh;
    let innerCoreMesh: THREE.Mesh;
    let animationFrameId: number;

    try {
      const container = containerRef.current;
      const width = container.clientWidth || 400;
      const height = container.clientHeight || 400;

      // 1. Scene setup
      scene = new THREE.Scene();

      // 2. Camera setup
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.z = 5.5;

      // 3. Renderer setup
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;

      // Clear existing canvas
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // 4. Geometries
      // Main Glass Crystal - Octahedron or Icosahedron
      const outerGeometry = new THREE.IcosahedronGeometry(1.6, 1);
      
      // Glass Material with Refractive Properties
      const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xFDFBF7,
        transmission: 0.92,
        opacity: 0.88,
        transparent: true,
        roughness: 0.08,
        metalness: 0.1,
        ior: 1.52, // Glass refraction index
        thickness: 1.5,
        specularIntensity: 1.2,
        specularColor: new THREE.Color(0xffffff),
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        wireframe: false,
      });

      prismMesh = new THREE.Mesh(outerGeometry, glassMaterial);
      scene.add(prismMesh);

      // Inner Refractive Facet Core
      const innerGeometry = new THREE.OctahedronGeometry(0.9, 0);
      const innerMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xDFD7C6),
        roughness: 0.2,
        metalness: 0.8,
        wireframe: true,
      });
      innerCoreMesh = new THREE.Mesh(innerGeometry, innerMaterial);
      scene.add(innerCoreMesh);

      // 5. Lighting
      const ambientLight = new THREE.AmbientLight(0xFFFAF0, 1.8);
      scene.add(ambientLight);

      // Warm directional light (Paper/Gold accent)
      const dirLight1 = new THREE.DirectionalLight(0xF2E3C6, 2.5);
      dirLight1.position.set(5, 8, 5);
      scene.add(dirLight1);

      // Rose/Earthy accent light for PIE [P] Point highlights
      const dirLight2 = new THREE.DirectionalLight(0xE8B4B8, 2.0);
      dirLight2.position.set(-5, -5, -2);
      scene.add(dirLight2);

      // Sage Green rim light for PIE [I] Illustration highlights
      const dirLight3 = new THREE.DirectionalLight(0xB4D8C6, 1.8);
      dirLight3.position.set(0, -6, 4);
      scene.add(dirLight3);

      // 6. Mouse Interaction Listener
      const handleMouseMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        mousePos.current.targetX = x * 0.8;
        mousePos.current.targetY = y * 0.8;
      };

      window.addEventListener('mousemove', handleMouseMove);

      // 7. Animation Loop
      let clock = new THREE.Clock();

      const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        // Smooth spring movement towards target mouse coordinates
        mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.05;
        mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.05;

        // Base continuous rotation
        const baseSpeed = isAnalyzing ? 0.03 : 0.005 * speedMultiplier;
        
        prismMesh.rotation.y += baseSpeed;
        prismMesh.rotation.x += baseSpeed * 0.6;
        
        innerCoreMesh.rotation.y -= baseSpeed * 1.5;
        innerCoreMesh.rotation.x -= baseSpeed * 0.8;

        // Tilt based on mouse cursor position
        prismMesh.rotation.z = mousePos.current.x * 0.4;
        prismMesh.rotation.x = mousePos.current.y * 0.4 + Math.sin(elapsedTime * 0.8) * 0.1;

        // Pulse scale when analyzing
        if (isAnalyzing) {
          const pulse = 1 + Math.sin(elapsedTime * 8) * 0.08;
          prismMesh.scale.set(pulse, pulse, pulse);
        } else {
          const gentleFloat = 1 + Math.sin(elapsedTime * 1.5) * 0.02;
          prismMesh.scale.set(gentleFloat, gentleFloat, gentleFloat);
        }

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      // 8. Resize Handler
      const handleResize = () => {
        if (!containerRef.current) return;
        const newWidth = containerRef.current.clientWidth;
        const newHeight = containerRef.current.clientHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationFrameId);
        resizeObserver.disconnect();
        if (renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      };
    } catch (e) {
      console.warn("WebGL initialization issue, enabling CSS fallback lens:", e);
      setWebglError(true);
    }
  }, [speedMultiplier, isAnalyzing]);

  if (webglError) {
    // Stylized CSS 3D Glassmorphism Refractive Lens Fallback
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div 
          className={`w-64 h-64 rounded-full glass-lens border border-white/60 shadow-2xl relative flex items-center justify-center transition-all duration-700 ${
            isAnalyzing ? 'animate-spin scale-110 blur-none' : 'hover:scale-105'
          }`}
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(247,246,242,0.3) 50%, rgba(226,215,193,0.4) 100%)',
          }}
        >
          <div className="w-40 h-40 rounded-full border border-rose-300/40 bg-gradient-to-tr from-rose-200/20 via-emerald-100/20 to-amber-200/20 blur-md animate-pulse" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className={`w-full h-full min-h-[320px] pointer-events-auto cursor-grab active:cursor-grabbing ${className}`} 
      aria-label="3D Interactive Refractive Crystal"
    />
  );
};
