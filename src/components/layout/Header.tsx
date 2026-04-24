import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Globe, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'Countries', path: '/countries' },
  { name: 'Activities', path: '/activities' },
  { name: 'Students\' Corner', path: '/students' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Program', path: '/program' },
  { name: 'Awards', path: '/awards' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="z-50 shadow-lg">
      {/* Top Banner */}
      <div className="bg-brand-blue text-white p-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
          <svg width="200" height="200" viewBox="0 0 100 100" fill="white">
            <circle cx="50" cy="50" r="40" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="text-4xl group-hover:rotate-12 transition-transform">🌍</div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-black tracking-tight">
                English International Day <span className="text-brand-yellow">2026</span>
              </h1>
              <p className="text-blue-100 mt-1 italic text-sm md:text-base opacity-90 hidden sm:block">
                “English connects the world through culture, creativity, and communication.”
              </p>
            </div>
          </Link>
          
          <div className="text-center md:text-right">
            <p className="font-bold text-brand-yellow text-xl tracking-tight">27 / 04 / 2026</p>
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-80 font-medium">Mohamed Lamine Debaghine</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center h-16 items-center">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex gap-10">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'nav-link-active' : ''}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden w-full flex justify-end">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-slate-600 hover:text-brand-blue focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Quick Index Bar - Secondary Navigation */}
      <div className="bg-slate-50 border-b border-slate-200 py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
          <span className="text-brand-blue">Index:</span>
          {NAV_ITEMS.map((item, idx) => (
            <React.Fragment key={item.path}>
              <Link to={item.path} className="hover:text-brand-blue transition-colors">
                {item.name}
              </Link>
              {idx < NAV_ITEMS.length - 1 && <span className="opacity-30">|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden bg-white border-b border-slate-200"
        >
          <div className="px-2 pt-2 pb-6 space-y-1 text-center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-bold ${
                  location.pathname === item.path
                    ? 'text-brand-blue bg-brand-yellow/10'
                    : 'text-slate-600 hover:text-brand-blue'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
