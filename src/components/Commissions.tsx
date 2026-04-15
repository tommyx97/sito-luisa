export default function Commissions() {
  return (
    <section id="commissions" className="py-24 bg-[#1C1917]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="text-[#B8976A] text-xs tracking-[0.3em] uppercase mb-4 block">Su misura</span>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
          Opere <em className="text-white/30 italic">su commissione</em>
        </h2>
        <p className="text-white/40 text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-12">
          Luisa realizza quadri personalizzati su richiesta partendo da un'idea o da una fotografia. Ritratti di persone o animali, formati su misura. Ogni commissione è un dialogo tra artista e committente.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 mb-12 text-left">
          <div className="p-6 bg-[#1C1917]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#B8976A] mb-3"></div>
            <strong className="block text-[0.65rem] tracking-widest uppercase text-[#B8976A] mb-1">Ritratti</strong>
            <span className="text-sm text-white/40 leading-relaxed">Da fotografia, persone o animali, restituiti con cura pittorica</span>
          </div>
          <div className="p-6 bg-[#1C1917]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#B8976A] mb-3"></div>
            <strong className="block text-[0.65rem] tracking-widest uppercase text-[#B8976A] mb-1">Formato su misura</strong>
            <span className="text-sm text-white/40 leading-relaxed">Dimensioni e soggetto studiati per i tuoi spazi e il tuo gusto</span>
          </div>
          <div className="p-6 bg-[#1C1917]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#B8976A] mb-3"></div>
            <strong className="block text-[0.65rem] tracking-widest uppercase text-[#B8976A] mb-1">Tempi concordati</strong>
            <span className="text-sm text-white/40 leading-relaxed">Processo trasparente, aggiornamenti in corso d'opera</span>
          </div>
          <div className="p-6 bg-[#1C1917]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#B8976A] mb-3"></div>
            <strong className="block text-[0.65rem] tracking-widest uppercase text-[#B8976A] mb-1">Certificato incluso</strong>
            <span className="text-sm text-white/40 leading-relaxed">Autenticità garantita, opera firmata fronte e retro</span>
          </div>
        </div>

        <a href="#contact" className="inline-block px-8 py-4 text-xs tracking-widest uppercase bg-[#B86840] text-white hover:bg-[#9a562e] transition-colors">
          Richiedi un'opera su commissione
        </a>
      </div>
    </section>
  );
}
