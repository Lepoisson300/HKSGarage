"use client";

import { useRef } from 'react';
import { Dictionary } from '@/i18n/dictionaries';

const projects = [
  "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=2068&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2066&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518081461904-9d8f136351c2?q=80&w=2070&auto=format&fit=crop",
];

export default function Gallery({ dict }: { dict: Dictionary }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -current.offsetWidth : current.offsetWidth;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="gallery" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-white mb-2">
            {dict.gallery.title} <span className="text-burgundy">{dict.gallery.titleHighlight}</span>
          </h2>
          <p className="text-white/60 font-light">{dict.gallery.subtitle}</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => scroll('left')}
            className="w-12 h-12 flex items-center justify-center border border-white/20 rounded-full text-white hover:border-burgundy hover:text-burgundy transition-all glow-burgundy-hover"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-12 h-12 flex items-center justify-center border border-white/20 rounded-full text-white hover:border-burgundy hover:text-burgundy transition-all glow-burgundy-hover"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5-7.5" />
            </svg>
          </button>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-6 pb-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Hide Webkit scrollbar inline with css */}
          <style dangerouslySetInnerHTML={{__html: `
            div::-webkit-scrollbar { display: none; }
          `}} />
          
          {projects.map((src, index) => (
            <div 
              key={index} 
              className="relative min-w-[85vw] md:min-w-[60vw] lg:min-w-[40vw] h-[400px] md:h-[500px] snap-center rounded-lg overflow-hidden group"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${src})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
