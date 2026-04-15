import { artworks, Artwork } from '../data';

interface GalleryProps {
  onSelectArtwork: (artwork: Artwork) => void;
}

export default function Gallery({ onSelectArtwork }: GalleryProps) {
  return (
    <section id="gallery" className="py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#B86840] text-xs tracking-[0.3em] uppercase mb-4 block">Portfolio</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1C1917]">Le <em className="text-[#78716C] italic">Opere</em></h2>
          <p className="mt-4 text-[#78716C] leading-relaxed">
            19 opere originali, pezzi unici firmati e con certificato di autenticità. Visibili a Firenze o spedibili in tutta Italia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {artworks.map(artwork => (
            <article
              key={artwork.id}
              className="bg-[#F2EDE3] group cursor-pointer flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-within:-translate-y-1 focus-within:shadow-xl outline-none"
              onClick={() => onSelectArtwork(artwork)}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelectArtwork(artwork); }}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E7E1D8] shrink-0">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="font-serif text-white italic">Vedi opera</span>
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-serif text-lg text-[#1C1917] leading-snug flex-1">{artwork.title}</h3>
                <div className="flex items-center justify-between gap-2 mt-3 flex-wrap">
                  <span className="text-[0.65rem] text-[#A8A29E] leading-relaxed">
                    {artwork.year} · {artwork.dim}<br/>{artwork.tech}
                  </span>
                  <span className="font-serif text-lg text-[#B86840] shrink-0">{artwork.price}</span>
                </div>
                <button className="w-full mt-4 py-2 text-[0.65rem] tracking-widest uppercase border border-[#E7E1D8] text-[#78716C] transition-colors group-hover:bg-[#1C1917] group-hover:text-white group-hover:border-[#1C1917]">
                  Dettagli
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
