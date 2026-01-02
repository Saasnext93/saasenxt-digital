
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Ghost, Terminal, Zap, Flame, Cpu, AlertTriangle, EyeOff, Layers } from 'lucide-react';
import Navbar from './components/Navbar';
import Scene from './components/Scene';
import Hero from './components/Hero';
import ScrollIndicator from './components/ScrollIndicator';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = gsap.utils.toArray('.panel');
    const totalWidth = sections.length * 100;

    const ctx = gsap.context(() => {
      gsap.to(horizontalRef.current, {
        x: () => -(horizontalRef.current?.scrollWidth! - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${horizontalRef.current?.scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="relative overflow-hidden bg-[#050505]">
      <Navbar />
      <ScrollIndicator />

      {/* Main vertical container that pins everything */}
      <main ref={containerRef} className="h-screen w-full flex overflow-hidden">
        
        {/* The horizontal track */}
        <div ref={horizontalRef} className="flex flex-nowrap h-full">
          
          {/* SECTION 1: THE SURFACE */}
          <section className="panel w-screen h-screen flex-shrink-0 relative overflow-hidden bg-black">
            <Hero />
          </section>

          {/* SECTION 2: THE FRICTION */}
          <section className="panel w-screen h-screen flex-shrink-0 bg-[#0a0505] relative overflow-hidden flex items-center justify-center p-12">
            <Scene 
              title="THE FRICTION"
              subtitle="Where Every Interaction Costs a Soul"
              description="A pixel of lag. A frozen button. The silent scream of a user waiting for a loader that never ends."
              icon={<Zap className="w-12 h-12 text-yellow-500" />}
              image="https://picsum.photos/id/237/1200/800"
              bgColor="bg-gradient-to-br from-yellow-900/20 to-black"
              accentColor="text-yellow-500"
              glitch
            />
          </section>

          {/* SECTION 3: THE CHAOS */}
          <section className="panel w-[120vw] h-screen flex-shrink-0 bg-[#0d0202] relative overflow-hidden flex items-center justify-center p-12">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>
            <Scene 
              title="OVERLOAD"
              subtitle="Information is the New Poison"
              description="Pop-ups screaming for attention. Tangled menus that lead nowhere. A labyrinth of dark patterns designed to trap you."
              icon={<Layers className="w-12 h-12 text-red-600" />}
              image="https://picsum.photos/id/10/1200/800"
              bgColor="bg-gradient-to-tl from-red-950/30 to-black"
              accentColor="text-red-600"
              imagePosition="right"
              intensity="heavy"
            />
          </section>

          {/* SECTION 4: THE VOID */}
          <section className="panel w-screen h-screen flex-shrink-0 bg-[#050505] relative overflow-hidden flex items-center justify-center p-12 border-x border-red-900/20">
             <Scene 
              title="404 EXISTENCE"
              subtitle="The Silence of Broken Links"
              description="When the infrastructure collapses, only the void remains. Empty states that mock your curiosity."
              icon={<EyeOff className="w-12 h-12 text-purple-600" />}
              image="https://picsum.photos/id/102/1200/800"
              bgColor="bg-gradient-to-r from-purple-950/20 to-black"
              accentColor="text-purple-600"
              intensity="low"
            />
          </section>

          {/* SECTION 5: THE CORE */}
          <section className="panel w-screen h-screen flex-shrink-0 bg-[#0f0000] relative overflow-hidden flex items-center justify-center p-12">
             <Scene 
              title="THE CORE"
              subtitle="Pure Burning Code"
              description="The molten heart of the machine. Where spaghetti code and technical debt ignite into a digital inferno."
              icon={<Flame className="w-12 h-12 text-orange-600" />}
              image="https://picsum.photos/id/20/1200/800"
              bgColor="bg-gradient-to-b from-orange-950/40 to-black"
              accentColor="text-orange-500"
              imagePosition="left"
              intensity="heavy"
            />
          </section>

          {/* FINAL SECTION: REBIRTH/CREDITS */}
          <section className="panel w-screen h-screen flex-shrink-0 bg-black flex flex-col items-center justify-center text-center p-20">
            <div className="relative z-10">
              <h2 className="text-7xl md:text-9xl font-unbounded font-black tracking-tighter mb-8 leading-none bg-clip-text text-transparent bg-gradient-to-t from-white to-gray-600">
                FIX THE WEB
              </h2>
              <p className="max-w-2xl text-xl text-gray-400 font-light leading-relaxed mb-12 mx-auto">
                Design is not just what it looks like. It's how it feels to survive it. Break the cycle of digital misery.
              </p>
              <button className="px-12 py-5 bg-white text-black font-unbounded font-bold text-lg hover:bg-red-600 hover:text-white transition-all duration-500 uppercase tracking-widest transform hover:scale-105 active:scale-95">
                Escape the Hell
              </button>
            </div>
            
            {/* Visual background noise */}
            <div className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none bg-[url('https://media.giphy.com/media/oEI9uWUPr9WCAmK5vS/giphy.gif')] bg-cover bg-center"></div>
          </section>
        </div>
      </main>

      {/* Persistent Audio/Visual Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
};

export default App;
