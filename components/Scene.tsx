
import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SceneProps {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  bgColor: string;
  accentColor: string;
  imagePosition?: 'left' | 'right';
  glitch?: boolean;
  intensity?: 'low' | 'medium' | 'heavy';
}

const Scene: React.FC<SceneProps> = ({
  title,
  subtitle,
  description,
  icon,
  image,
  bgColor,
  accentColor,
  imagePosition = 'right',
  glitch = false,
  intensity = 'medium'
}) => {
  return (
    <div className={cn("relative w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", bgColor, "p-12 rounded-[40px] border border-white/5 backdrop-blur-3xl overflow-hidden")}>
      
      {/* Content Side */}
      <div className={cn("order-2", imagePosition === 'right' ? 'lg:order-1' : 'lg:order-2')}>
        <div className="flex items-center space-x-4 mb-8">
          <div className="p-4 bg-white/5 rounded-2xl backdrop-blur-md border border-white/10 group-hover:scale-110 transition-transform duration-500">
            {icon}
          </div>
          <div className="h-[1px] w-24 bg-gradient-to-r from-white/20 to-transparent"></div>
        </div>

        <h3 className={cn("text-5xl md:text-7xl font-unbounded font-black mb-4 tracking-tighter uppercase", accentColor)}>
          {title}
        </h3>
        
        <h4 className="text-xl md:text-2xl font-syncopate text-white/90 mb-8 uppercase tracking-wider">
          {subtitle}
        </h4>

        <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-12 border-l-2 border-white/10 pl-8">
          {description}
        </p>

        <button className={cn("px-10 py-4 border-2 font-unbounded font-bold text-sm tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0", 
          accentColor.replace('text-', 'border-').replace('text-', 'hover:bg-').replace('text-', 'hover:text-black '))}>
          Witness the Glitch
        </button>
      </div>

      {/* Image Side */}
      <div className={cn("relative order-1 h-[400px] lg:h-[600px] group", imagePosition === 'right' ? 'lg:order-2' : 'lg:order-1')}>
        {/* Decorative elements */}
        <div className="absolute -inset-4 border border-white/5 rounded-[40px] pointer-events-none group-hover:-inset-2 transition-all duration-700"></div>
        
        <div className="relative w-full h-full rounded-[30px] overflow-hidden grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000"
          />
          
          {/* Overlay Glitch / Noise */}
          <div className={cn("absolute inset-0 bg-red-900/20 mix-blend-overlay", glitch && "animate-pulse")}></div>
          
          {/* Intense Glow Effects based on intensity */}
          {intensity === 'heavy' && (
            <div className="absolute inset-0 bg-gradient-to-t from-red-600/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          )}
        </div>

        {/* Floating Code Elements */}
        <div className="absolute bottom-10 left-10 p-4 bg-black/80 backdrop-blur-xl border border-white/10 font-mono text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 translate-y-10 group-hover:translate-y-0 transition-all duration-500 delay-100">
          <div className="flex space-x-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
          </div>
          <code>
            fatal_error: index out of bounds <br />
            0x00021F00 <br />
            stack trace empty...
          </code>
        </div>
      </div>
    </div>
  );
};

export default Scene;
