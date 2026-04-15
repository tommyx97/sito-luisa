import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Commissions from './components/Commissions';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Artwork } from './data';

export default function App() {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF8F4] font-sans text-[#1C1917]">
      <Navbar />
      <Hero />
      <About />
      <Commissions />
      <Gallery onSelectArtwork={setSelectedArtwork} />
      <Contact />
      <Footer />

      {/* Artwork Modal */}
      <AnimatePresence>
        {selectedArtwork && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#0a0704]/90 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#FAF8F4] w-full max-w-5xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden relative shadow-2xl"
            >
              <button
                onClick={() => setSelectedArtwork(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#1C1917]/50 text-white flex items-center justify-center hover:bg-[#B86840] transition-colors"
                aria-label="Chiudi"
              >
                <X size={20} />
              </button>

              <div className="w-full md:w-1/2 bg-[#E7E1D8] p-6 flex items-center justify-center min-h-[300px]">
                <img 
                  src={selectedArtwork.image} 
                  alt={selectedArtwork.title} 
                  className="max-w-full max-h-[45vh] md:max-h-[80vh] object-contain shadow-md" 
                />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-10 overflow-y-auto flex flex-col">
                <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[#B86840]">{selectedArtwork.tech}</p>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1C1917] mt-3 leading-tight">{selectedArtwork.title}</h2>
                <p className="text-sm text-[#78716C] mt-3">Anno: {selectedArtwork.year} · {selectedArtwork.dim} · Pezzo unico</p>

                <div className="w-12 h-px bg-[#B8976A] my-6"></div>

                <p className="text-[#78716C] leading-relaxed text-sm md:text-base flex-1">{selectedArtwork.desc}</p>

                <div className="mt-8 pt-6 border-t border-[#E7E1D8]">
                  <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[#78716C] mb-1">Prezzo</p>
                  <p className="font-serif text-3xl text-[#B86840]">{selectedArtwork.price}</p>
                  <p className="text-xs text-[#A8A29E] mt-2 leading-relaxed">Pezzo unico · Certificato di autenticità incluso · Spedizione gratuita in Italia</p>

                  <button
                    onClick={() => {
                      setSelectedArtwork(null);
                      setTimeout(() => {
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="w-full mt-6 py-4 bg-[#1C1917] text-white text-[0.65rem] tracking-widest uppercase hover:bg-[#B86840] transition-colors"
                  >
                    Richiedi informazioni su quest'opera
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
