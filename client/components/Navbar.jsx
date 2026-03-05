'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/writings', label: 'My Writings' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: 'rgba(237, 236, 234, 0.5)', backdropFilter: 'blur(24px) saturate(180%)', WebkitBackdropFilter: 'blur(24px) saturate(180%)' }}>
      <div className="flex justify-between items-center h-20" style={{ paddingLeft: '80px', paddingRight: '80px' }}>
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent hover:drop-shadow-[0_0_12px_rgba(99,102,241,0.4)] transition-all duration-300"
          style={{ textShadow: '0 1px 2px rgba(255,255,255,0.3)' }}
        >
          <span
            className="flex items-center justify-center w-11 h-11 rounded-full border-2 border-indigo-300 bg-white/60 shadow-md backdrop-blur-md font-semibold text-lg text-indigo-600 select-none"
            style={{
              fontFamily: 'Inter, Montserrat, Segoe UI, Arial, sans-serif',
              background: 'linear-gradient(135deg, #e0e7ff 0%, #f3f4f6 100%)',
              boxShadow: '0 2px 12px 0 rgba(99,102,241,0.10)',
              letterSpacing: '0.05em',
              fontWeight: 600,
              borderWidth: 2,
              borderColor: '#a5b4fc',
            }}
          >
            SR
          </span>
          <span className="ml-1">Sanyam Rudola</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 relative">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`relative font-semibold transition-colors duration-300 py-1 ${
                isActive(link.path)
                  ? 'text-blue-600'
                  : 'text-slate-700 hover:text-blue-500'
              }`}
              style={{ textShadow: '0 1px 1px rgba(255,255,255,0.2)' }}
            >
              {link.label}
              {isActive(link.path) && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 1) 50%, rgba(59, 130, 246, 0.2) 100%)',
                  }}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 380, 
                    damping: 30,
                    mass: 0.6
                  }}
                />
              )}
            </Link>
          ))}
        </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 hover:text-slate-900"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white/90 border-t border-slate-200/60 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 font-semibold transition-colors ${
                    isActive(link.path)
                      ? 'text-blue-600 bg-blue-50/70'
                      : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
