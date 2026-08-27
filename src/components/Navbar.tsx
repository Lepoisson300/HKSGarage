import Link from 'next/link';
import { Dictionary } from '@/i18n/dictionaries';
import logoImg from '../../public/logo.png';

export default function Navbar({ dict, currentLang }: { dict: Dictionary, currentLang: string }) {
  return (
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
      <button className="md:hidden text-white">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>
    </nav>
  );
}
