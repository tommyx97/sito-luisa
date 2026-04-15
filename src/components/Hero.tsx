import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#14100c] text-center">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(184,104,64,0.13)_0%,rgba(184,151,106,0.06)_40%,transparent_70%)]"></div>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,rgba(184,151,106,0.18)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_0%,transparent_75%)]"></div>

      <div className="relative z-10 px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-[#B8976A]/60"></span>
          <span className="text-[0.65rem] tracking-[0.38em] uppercase text-white/40">Pittrice · Firenze</span>
          <span className="w-8 h-px bg-[#B8976A]/60"></span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-6xl md:text-8xl lg:text-9xl font-light text-white leading-none tracking-tight drop-shadow-2xl"
        >
          Luisa <em className="block italic text-white/50 text-[0.85em]">Foschi</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-4 my-8"
        >
          <span className="flex-1 max-w-[60px] h-px bg-gradient-to-r from-transparent to-[#B8976A]/60"></span>
          <span className="w-1.5 h-1.5 bg-[#B8976A] rotate-45 opacity-75"></span>
          <span className="flex-1 max-w-[60px] h-px bg-gradient-to-l from-transparent to-[#B8976A]/60"></span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-xl md:text-2xl italic text-white/40 tracking-wide mb-10"
        >
          "Dipingere è ossigeno"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a href="#gallery" className="px-8 py-4 text-xs tracking-widest uppercase bg-[#B86840] text-white border border-[#B86840] hover:bg-[#9a562e] hover:border-[#9a562e] transition-colors">
            Scopri le opere
          </a>
          <a href="#commissions" className="px-8 py-4 text-xs tracking-widest uppercase bg-transparent text-white/70 border border-white/20 hover:border-[#B8976A]/60 hover:text-white transition-colors">
            Commissioni
          </a>
        </motion.div>
      </div>
    </section>
  );
}
