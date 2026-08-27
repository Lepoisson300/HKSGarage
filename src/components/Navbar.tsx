"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Dictionary } from '@/i18n/dictionaries';
import logoImg from '../../public/logo.png';

export default function Navbar({ dict, currentLang }: { dict: Dictionary, currentLang: string }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 glass px-6 py-4 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center gap-3">
          <a href="#" className="block h-12 w-auto">
            <img
              src={logoImg.src}
              alt="HKS Automobiles Logo"
              className="h-full rounded-xs w-auto object-contain"
            />
          </a>
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <Link href="#services" className="text-sm font-medium text-white/80 hover:text-white hover:text-glow transition-all">{dict.nav.services}</Link>
          <Link href="#gallery" className="text-sm font-medium text-white/80 hover:text-white hover:text-glow transition-all">{dict.nav.projects}</Link>
          <Link href="#book" className="text-sm font-medium text-white/80 hover:text-white hover:text-glow transition-all">{dict.nav.bookings}</Link>
          <Link href="#contact" className="px-5 py-2 text-sm font-semibold text-white bg-burgundy rounded-sm hover:bg-burgundy/80 glow-burgundy-hover transition-all">
            {dict.nav.contact}
          </Link>

          {/* Language Switcher */}
          <div className="flex gap-2 ml-4 border-l border-white/20 pl-4">
            <Link href="/fr" className={`text-xs uppercase ${currentLang === 'fr' ? 'text-burgundy font-bold' : 'text-white/50 hover:text-white'}`}>FR</Link>
            <Link href="/en" className={`text-xs uppercase ${currentLang === 'en' ? 'text-burgundy font-bold' : 'text-white/50 hover:text-white'}`}>EN</Link>
            <Link href="/de" className={`text-xs uppercase ${currentLang === 'de' ? 'text-burgundy font-bold' : 'text-white/50 hover:text-white'}`}>DE</Link>
          </div>
        </div>
        <button className="md:hidden text-white" onClick={toggleMenu} aria-label="Toggle menu">
          {isMobileMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/95 z-40 md:hidden flex flex-col items-center justify-center transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center gap-8 text-xl">
          <Link href="#services" onClick={closeMenu} className="font-medium text-white/80 hover:text-white transition-all">{dict.nav.services}</Link>
          <Link href="#gallery" onClick={closeMenu} className="font-medium text-white/80 hover:text-white transition-all">{dict.nav.projects}</Link>
          <Link href="#book" onClick={closeMenu} className="font-medium text-white/80 hover:text-white transition-all">{dict.nav.bookings}</Link>
          <Link href="#contact" onClick={closeMenu} className="px-6 py-3 text-lg font-semibold text-white bg-burgundy rounded-sm hover:bg-burgundy/80 transition-all">
            {dict.nav.contact}
          </Link>
          
          <div className="flex gap-4 mt-4 pt-4 border-t border-white/20">
            <Link href="/fr" onClick={closeMenu} className={`uppercase ${currentLang === 'fr' ? 'text-burgundy font-bold' : 'text-white/50 hover:text-white'}`}>FR</Link>
            <Link href="/en" onClick={closeMenu} className={`uppercase ${currentLang === 'en' ? 'text-burgundy font-bold' : 'text-white/50 hover:text-white'}`}>EN</Link>
            <Link href="/de" onClick={closeMenu} className={`uppercase ${currentLang === 'de' ? 'text-burgundy font-bold' : 'text-white/50 hover:text-white'}`}>DE</Link>
          </div>
        </div>
      </div>
    </>
  );
}
