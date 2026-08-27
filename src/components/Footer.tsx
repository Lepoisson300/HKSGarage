import { Dictionary } from '@/i18n/dictionaries';
import logoImg from '../../public/logo.png';

const tuningBrands = [
  "BMW", "Audi", "Mercedes-Benz", "Volkswagen", "Porsche",
  "Toyota", "Nissan", "Honda", "Subaru", "Mitsubishi", 
  "Mazda", "Lexus", "Ford", "Chevrolet", "Dodge",
  "HKS", "KW Suspensions", "BBS", "Brembo", "Recaro",
  "Akrapovič", "Milltek", "Wagner Tuning", "Eventuri", "Bilstein",
  "Ohlins", "Mishimoto", "Garrett", "Sparco", "Rays Engineering"
];

export default function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer id="contact" className="bg-[#050505] border-t border-white/10 pt-10 pb-10 overflow-hidden">
      
      {/* Brands Marquee */}
      <div className="w-full border-b border-white/10 pb-10 mb-16 relative flex overflow-hidden group">
        <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#050505] 10% via-transparent to-[#050505] 90%"></div>
        <div className="flex w-max animate-marquee space-x-12 px-6">
          {/* Duplicate the array twice for seamless looping (-50% transform) */}
          {[...tuningBrands, ...tuningBrands].map((brand, i) => (
            <span key={i} className="text-xl font-bold uppercase tracking-widest text-white/30 whitespace-nowrap group-hover:text-white/50 transition-colors">
              {brand}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-16">

          {/* Logo */}
          <div className="mb-12 text-center">
            <a href="#" className="inline-block h-24 w-auto">
              <img
                src={logoImg.src}
                alt="HKS Automobiles Logo"
                className="h-full w-auto rounded-2xl object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
              />
            </a>
          </div>

          {/* Contact Info Row */}
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 text-white/80 font-light w-full">

            {/* Address */}
            <div className="flex items-center gap-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-burgundy shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <div className="text-left">
                <p>{dict.footer.address1}</p>
                <p>{dict.footer.address2}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-burgundy shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              <a href="mailto:hksautomobile@hotmail.com" className="hover:text-burgundy transition-colors duration-300">
                hksautomobile@hotmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-burgundy shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.89-1.46-5.356-3.925-6.816-6.816l1.293-.97c.362-.271.527-.733.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <a href="tel:+410787318732" className="hover:text-burgundy transition-colors duration-300">
                +41 078 731 87 32
              </a>
            </div>

            {/* Directions Button */}
            <div className="flex items-center">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Rue+de+Bourgogne+5a,2000+Neuchatel"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-burgundy text-burgundy font-bold tracking-widest uppercase rounded-sm hover:bg-burgundy hover:text-white glow-burgundy-hover transition-all duration-300">
                {dict.footer.directions}
              </a>
            </div>

          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} {dict.footer.rights}</p>
          <div className="flex gap-6">
            <a href="https://www.facebook.com/p/HKS-automobiles-61554729514044/" target="_blank" rel="noopener noreferrer" className="hover:text-burgundy transition-colors">Facebook</a>
            <a href="https://www.instagram.com/hks_automobiles/" target="_blank" rel="noopener noreferrer" className="hover:text-burgundy transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
