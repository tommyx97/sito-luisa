import { exhibitions } from '../data';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F2EDE3] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center md:items-start">
          {/* Improved Photo Section */}
          <div className="w-full max-w-sm md:w-2/5 relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 border border-[#B8976A] z-0 pointer-events-none"></div>
            <img
              src="https://www.artegante.it/post/images/7617e7af65709ee59e0603efcb97d197_foto%202.jpg"
              alt="Luisa Foschi"
              className="relative z-10 w-full aspect-[4/5] object-cover bg-[#E7E1D8] shadow-lg"
            />
          </div>

          {/* Text Content */}
          <div className="w-full md:w-3/5">
            <span className="text-[#B86840] text-xs tracking-[0.3em] uppercase mb-4 block">Chi Sono</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1917] mb-6 leading-tight">
              L'arte come<br/><em className="text-[#78716C] italic">linguaggio dell'anima</em>
            </h2>
            <blockquote className="pl-4 border-l-2 border-[#B86840] font-serif text-xl italic text-[#1C1917] my-6">
              "Le mie opere nascono da un profondo bisogno di comunicare ciò che spesso le parole non riescono a esprimere."
            </blockquote>
            <div className="space-y-4 text-[#78716C] leading-relaxed">
              <p>Mi chiamo Luisa Foschi, sono un'artista che esprime emozioni, visioni e riflessioni attraverso la pittura. Nata e cresciuta a Firenze, circondata dalla bellezza della città, ho a lungo dovuto soffocare questa passione. Un giorno il cuore è tornato a battere.</p>
              <p>Dipingo principalmente a olio su tela, sperimentando con acrilici, foglia oro e tecniche miste. Il mio stile è figurativo, intimo, personale. Al centro del mio universo pittorico c'è la figura femminile: forza e fragilità, madre e creatura.</p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-8 pt-8 border-t border-[#E7E1D8]">
              <div><div className="font-serif text-3xl text-[#B86840] leading-none">19</div><div className="text-[0.65rem] tracking-widest uppercase text-[#A8A29E] mt-2">Opere in galleria</div></div>
              <div><div className="font-serif text-3xl text-[#B86840] leading-none">11+</div><div className="text-[0.65rem] tracking-widest uppercase text-[#A8A29E] mt-2">Esposizioni</div></div>
              <div><div className="font-serif text-3xl text-[#B86840] leading-none">2021</div><div className="text-[0.65rem] tracking-widest uppercase text-[#A8A29E] mt-2">Prima mostra</div></div>
            </div>

            {/* Critique */}
            <div className="mt-8 p-6 bg-[#FAF8F4] border-l-2 border-[#B8976A]">
              <p className="font-serif italic text-[#1C1917] leading-relaxed">
                Le cromie evocano la terra e gli alberi in quella sinergia cromatica che risulta essere alla base del pensiero dell'artista. Si anima la natura nell'essenza umana che si fonde alla meraviglia della Madre Terra.
              </p>
              <cite className="block mt-3 text-[0.65rem] tracking-widest uppercase text-[#A8A29E] not-italic">
                Dott.ssa Elisabetta La Rosa, storica dell'arte — Catalogo "Espressioni d'arte del XXI sec."
              </cite>
            </div>
          </div>
        </div>

        {/* Exhibitions Grid */}
        <div className="mt-20">
          <span className="text-[#B86840] text-xs tracking-[0.3em] uppercase mb-6 block">Esposizioni</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {exhibitions.map((expo, i) => (
              <div key={i} className="py-3 border-b border-[#E7E1D8] flex justify-between items-baseline">
                <strong className="text-sm font-medium text-[#1C1917]">{expo.title}</strong>
                <span className="text-xs text-[#A8A29E] text-right ml-4">{expo.location} {expo.year && `· ${expo.year}`}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
