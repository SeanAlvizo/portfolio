'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-lg border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 font-bold text-xl hover:text-blue-400 transition">
            <span className="text-2xl">💻</span>
            <span>Portfolio</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#hero" className="hover:text-blue-400 transition text-sm font-medium">
              Home
            </a>
            <a href="#projects" className="hover:text-blue-400 transition text-sm font-medium">
              Projects
            </a>
            <a href="#learning" className="hover:text-blue-400 transition text-sm font-medium">
              Learning
            </a>
            <a href="#contact" className="hover:text-blue-400 transition text-sm font-medium">
              Contact
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-slate-700 mt-4">
            <a href="#hero" className="block px-4 py-2 hover:bg-slate-800 rounded transition text-sm font-medium">
              Home
            </a>
            <a href="#projects" className="block px-4 py-2 hover:bg-slate-800 rounded transition text-sm font-medium">
              Projects
            </a>
            <a href="#learning" className="block px-4 py-2 hover:bg-slate-800 rounded transition text-sm font-medium">
              Learning
            </a>
            <a href="#contact" className="block px-4 py-2 hover:bg-slate-800 rounded transition text-sm font-medium">
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
