import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="text-2xl font-black text-brand-navy tracking-tighter">
          CIPP<span className="text-brand-blue">Master</span>
        </div>
        <div className="hidden md:flex space-x-8 items-center font-medium text-gray-600">
            <a href="#curriculum" className="hover:text-brand-blue transition-colors">Curriculum</a>
            <a href="#value-stack" className="hover:text-brand-blue transition-colors">Pricing</a>
            <a href="#value-stack" className="px-5 py-2.5 bg-brand-navy text-white rounded-lg hover:bg-brand-blue transition-colors text-sm font-bold">
                Get Access
            </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;