import { Dictionary } from '@/i18n/dictionaries';

export default function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative w-full h-screen flex flex-col justify-center overflow-hidden bg-[#050505]">
      {/* Background Image/Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 to-transparent z-10 w-full md:w-3/4" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10 h-full w-full" />
        <div 
          className="absolute right-0 top-0 w-full md:w-[80%] h-full bg-cover bg-center md:bg-right opacity-70"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=2574&auto=format&fit=crop")' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-8 lg:px-12 flex flex-col items-start pt-20">
        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-medium text-white tracking-wide uppercase mb-12 leading-[1.1]">
          {dict.hero.headline} <br />
          <span className="font-light italic text-white/90">{dict.hero.subheadline}</span>
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-6 md:gap-12 mb-14 max-w-2xl">
          <p className="text-xs text-white/50 font-light leading-relaxed flex-1">
            {dict.hero.desc1}
          </p>
          <p className="text-xs text-white/50 font-light leading-relaxed flex-1">
            {dict.hero.desc2}
          </p>
        </div>
        
        <a href="#contact" className="px-8 py-3.5 border border-white/40 text-white/80 text-sm tracking-widest uppercase hover:bg-white hover:text-black hover:border-white transition-all duration-300">
          {dict.hero.cta}
        </a>
      </div>

      {/* Logos at bottom */}
      <div className="absolute bottom-8 w-full z-20 hidden md:block">
        <div className="max-w-7xl mx-auto px-8 lg:px-12 flex justify-between items-center opacity-60">
          {/* Logo 1 - HKS */}
          <div className="text-white font-black italic text-3xl tracking-tighter">
            HKS
          </div>
          {/* Logo 2 - KW Suspensions */}
          <div className="flex items-center gap-1">
            <div className="bg-purple-700/80 text-white font-bold px-2 py-1 text-xl leading-none">K</div>
            <div className="bg-yellow-500/80 text-black font-bold px-2 py-1 text-xl leading-none">W</div>
          </div>
          {/* Logo 3 - TOYOTA GR */}
          <div className="flex items-center gap-2">
            <span className="text-red-600 font-black italic text-3xl leading-none">GR</span>
            <span className="text-[0.6rem] tracking-widest uppercase text-white/80 font-bold leading-tight">Toyota<br/>Gazoo Racing</span>
          </div>
          {/* Logo 4 - BBS */}
          <div className="text-white font-bold text-2xl tracking-[0.2em] italic border-b-2 border-red-600 pb-1">
            BBS
          </div>
          {/* Logo 5 - Brembo */}
          <div className="text-red-600 font-bold text-2xl tracking-tighter lowercase">
            brembo
          </div>
        </div>
      </div>
    </section>
  );
}
