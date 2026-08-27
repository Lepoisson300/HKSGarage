import { Dictionary } from '@/i18n/dictionaries';

export default function Services({ dict }: { dict: Dictionary }) {
  return (
    <section id="services" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-white mb-4">
            {dict.services.title} <span className="text-burgundy">{dict.services.titleHighlight}</span>
          </h2>
          <div className="w-24 h-1 bg-burgundy mx-auto glow-burgundy"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {dict.services.items.map((service, index) => (
            <div 
              key={index} 
              className="group bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden transition-all duration-300 hover:border-burgundy glow-burgundy-hover flex flex-col"
            >
              <div className="relative w-full h-64 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
              </div>
              
              <div className="p-8 pt-2 flex-1 flex flex-col">
                <div className="text-burgundy font-bold text-xl mb-2 opacity-50">0{index + 1}</div>
                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-burgundy transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/60 font-light leading-relaxed text-sm flex-1">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
