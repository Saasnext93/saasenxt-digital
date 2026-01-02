
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  const textRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    
    tl.fromTo(textRef.current, 
      { opacity: 0, y: 100, skewY: 7 }, 
      { opacity: 1, y: 0, skewY: 0, duration: 1.5, delay: 0.5 }
    );

    const spans = textRef.current?.querySelectorAll('span');
    if (spans) {
      gsap.fromTo(spans, 
        { scaleY: 0 }, 
        { scaleY: 1, stagger: 0.1, duration: 0.8, delay: 1, ease: "expo.out" }
      );
    }
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-black">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-red-900/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 text-center px-6">
        <div className="mb-6 overflow-hidden">
          <p className="font-syncopate text-xs md:text-sm tracking-[0.5em] text-red-500 uppercase">Welcome to the machine</p>
        </div>
        
        <h1 ref={textRef} className="text-[12vw] leading-[0.85] font-unbounded font-black tracking-tighter text-white uppercase select-none">
          HELL OF <br />
          <span className="text-transparent border-t-2 border-red-800/50 block mt-4">WEBSITE</span>
        </h1>

        <div className="mt-12 max-w-lg mx-auto">
          <p className="text-gray-500 text-lg md:text-xl font-light leading-relaxed">
            Every bad decision, every broken flow, every dark pattern leads here. Scroll to descend.
          </p>
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-red-900/30 to-transparent"></div>
      <div className="absolute right-10 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-red-900/30 to-transparent"></div>
    </div>
  );
};

export default Hero;
