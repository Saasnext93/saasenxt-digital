
import React from 'react';
import { Ghost } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-center mix-blend-difference">
      <div className="flex items-center space-x-3 group cursor-pointer">
        <Ghost className="w-8 h-8 text-white group-hover:text-red-600 transition-colors" />
        <span className="font-unbounded font-bold text-xl tracking-tighter text-white">INFERNO.UI</span>
      </div>
      <div className="hidden md:flex space-x-12">
        <a href="#" className="text-white hover:text-red-500 font-syncopate text-xs uppercase tracking-[0.2em] transition-all">Surface</a>
        <a href="#" className="text-white hover:text-red-500 font-syncopate text-xs uppercase tracking-[0.2em] transition-all">Descent</a>
        <a href="#" className="text-white hover:text-red-500 font-syncopate text-xs uppercase tracking-[0.2em] transition-all">Core</a>
      </div>
      <div className="font-syncopate text-[10px] text-gray-500 uppercase tracking-widest">
        Est. 666 / Error: ∞
      </div>
    </nav>
  );
};

export default Navbar;
