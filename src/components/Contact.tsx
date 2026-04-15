import React, { useState } from 'react';
import { Phone, Instagram, MapPin } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#1C1917]">
      <div className="max-w-6xl mx-auto px-6">
        <span className="text-[#B8976A] text-xs tracking-[0.3em] uppercase mb-4 block">Contatti</span>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 mt-8">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
              Parliamo<br/><em className="text-white/30 italic">d'Arte</em>
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-10">
              Per informazioni su un'opera, per un acquisto o per commissionare un quadro. Rispondo entro 48 ore.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-[#B8976A]/30 flex items-center justify-center text-[#B8976A]">
                  <Phone size={16} />
                </div>
                <div>
                  <span className="block text-[0.55rem] tracking-widest uppercase text-[#B8976A] mb-1">Telefono</span>
                  <span className="text-sm text-white/50">340 303 8995</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-[#B8976A]/30 flex items-center justify-center text-[#B8976A]">
                  <Instagram size={16} />
                </div>
                <div>
                  <span className="block text-[0.55rem] tracking-widest uppercase text-[#B8976A] mb-1">Instagram</span>
                  <span className="text-sm text-white/50">@projects.luisa</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-[#B8976A]/30 flex items-center justify-center text-[#B8976A]">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="block text-[0.55rem] tracking-widest uppercase text-[#B8976A] mb-1">Città</span>
                  <span className="text-sm text-white/50">Firenze — spedizioni in tutta Italia</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              <a href="https://www.instagram.com/projects.luisa" target="_blank" rel="noopener noreferrer" className="px-4 py-2 border border-white/10 text-white/40 text-[0.6rem] tracking-widest uppercase hover:border-[#B8976A]/50 hover:text-white/90 transition-colors">
                Instagram
              </a>
              <a href="https://www.artegante.it/luisa.foschi" target="_blank" rel="noopener noreferrer" className="px-4 py-2 border border-white/10 text-white/40 text-[0.6rem] tracking-widest uppercase hover:border-[#B8976A]/50 hover:text-white/90 transition-colors">
                Artegante
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex items-center justify-center p-12 text-center border border-white/10">
                <p className="font-serif text-2xl text-[#B8976A] italic leading-relaxed">
                  Grazie per il tuo messaggio.<br/>Ti rispondo entro 48 ore.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[0.6rem] tracking-widest uppercase text-[#78716C] mb-2">Nome *</label>
                    <input required type="text" className="w-full p-3 bg-white/5 border border-white/10 border-b-white/20 text-white focus:border-[#B8976A] focus:bg-white/10 outline-none transition-all rounded-none" placeholder="Il tuo nome" />
                  </div>
                  <div>
                    <label className="block text-[0.6rem] tracking-widest uppercase text-[#78716C] mb-2">Cognome *</label>
                    <input required type="text" className="w-full p-3 bg-white/5 border border-white/10 border-b-white/20 text-white focus:border-[#B8976A] focus:bg-white/10 outline-none transition-all rounded-none" placeholder="Il tuo cognome" />
                  </div>
                </div>
                <div>
                  <label className="block text-[0.6rem] tracking-widest uppercase text-[#78716C] mb-2">Email *</label>
                  <input required type="email" className="w-full p-3 bg-white/5 border border-white/10 border-b-white/20 text-white focus:border-[#B8976A] focus:bg-white/10 outline-none transition-all rounded-none" placeholder="email@esempio.it" />
                </div>
                <div>
                  <label className="block text-[0.6rem] tracking-widest uppercase text-[#78716C] mb-2">Telefono</label>
                  <input type="tel" className="w-full p-3 bg-white/5 border border-white/10 border-b-white/20 text-white focus:border-[#B8976A] focus:bg-white/10 outline-none transition-all rounded-none" placeholder="+39 000 000 0000" />
                </div>
                <div>
                  <label className="block text-[0.6rem] tracking-widest uppercase text-[#78716C] mb-2">Tipo di richiesta</label>
                  <select className="w-full p-3 bg-white/5 border border-white/10 border-b-white/20 text-white focus:border-[#B8976A] focus:bg-white/10 outline-none transition-all rounded-none appearance-none">
                    <option value="" className="bg-[#1C1917] text-white">— Seleziona —</option>
                    <option value="acquisto" className="bg-[#1C1917] text-white">Acquisto opera esistente</option>
                    <option value="commissione" className="bg-[#1C1917] text-white">Quadro su commissione</option>
                    <option value="ritratto" className="bg-[#1C1917] text-white">Ritratto da fotografia</option>
                    <option value="info" className="bg-[#1C1917] text-white">Informazioni generali</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[0.6rem] tracking-widest uppercase text-[#78716C] mb-2">Messaggio *</label>
                  <textarea required rows={4} className="w-full p-3 bg-white/5 border border-white/10 border-b-white/20 text-white focus:border-[#B8976A] focus:bg-white/10 outline-none transition-all rounded-none resize-y" placeholder="Descrivimi la tua richiesta..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-[#B86840] text-white text-[0.65rem] tracking-widest uppercase hover:bg-[#9a562e] transition-colors">
                  Invia il Messaggio
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
