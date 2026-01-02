
import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';

const ScrollIndicator: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed bottom-12 right-12 z-50 flex flex-col items-end">
      <div className="mb-4 h-32 w-[1px] bg-white/10 relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 w-full bg-red-600 transition-all duration-100" 
          style={{ height: `${scrollProgress}%` }}
        ></div>
      </div>
      <div className="flex items-center space-x-4">
        <span className="font-syncopate text-[10px] uppercase tracking-widest text-white/50">
          Progress: {Math.round(scrollProgress)}%
        </span>
        <div className="animate-bounce">
          <ChevronRight className="w-4 h-4 text-red-600 rotate-90 md:rotate-0" />
        </div>
      </div>
    </div>
  );
};

export default ScrollIndicator;
