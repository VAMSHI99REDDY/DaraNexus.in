import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export const Logo3D = () => {
  const logoRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });

    // Initial state
    gsap.set(logoRef.current, { rotationY: 0, rotationZ: 0, scale: 0, opacity: 0 });
    gsap.set(textRef.current, { opacity: 0, x: -50 });

    // Entry animation
    tl.to(logoRef.current, {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: "elastic.out(1, 0.5)"
    })
      .to(textRef.current, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power4.out"
      }, "-=1")
      .to(".light-streak", {
        left: "100%",
        duration: 1.2,
        ease: "power2.inOut"
      }, "-=1.5");

    // Continuous 3D clockwise rotation
    gsap.to(logoRef.current, {
      rotationZ: 360,
      duration: 12,
      repeat: -1,
      ease: "none"
    });

    // Optional: Subtle 3D wobble instead of full Y rotation for a flat image
    gsap.to(logoRef.current, {
      rotationY: 15,
      rotationX: 10,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });

  }, []);

  return (
    <div ref={containerRef} className="flex items-center justify-center gap-6 perspective-1000">
      <div className="relative">
        <img
          ref={logoRef}
          src="/logo.png"
          alt="Dara Nexus Logo 3D"
          className="w-[120px] h-[120px] drop-shadow-[0_0_20px_rgba(255,255,255,0.6)] object-contain"
        />
        <div className="light-streak absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none" />
      </div>

      <div ref={textRef} className="flex flex-col items-start">
        <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter text-white leading-none">
          Dara <span className="text-white">Nexus</span>
        </h1>
        <div className="h-1 w-full bg-gradient-to-r from-cyan-neon via-white to-violet-neon rounded-full mt-2 opacity-80" />
      </div>
    </div>
  );
};
