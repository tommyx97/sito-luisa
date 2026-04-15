import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#FAF8F4]/95 backdrop-blur-md shadow-[0_1px_0_#E7E1D8] py-3' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className={`font-serif text-xl tracking-wide transition-colors ${scrolled ? 'text-[#1C1917]' : 'text-white'}`}>
          Luisa Foschi
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          <li><a href="#about" className={`text-[0.65rem] tracking-widest uppercase transition-colors hover:text-[#B86840] ${scrolled ? 'text-[#78716C]' : 'text-white/80'}`}>Chi Sono</a></li>
          <li><a href="#commissions" className={`text-[0.65rem] tracking-widest uppercase transition-colors hover:text-[#B86840] ${scrolled ? 'text-[#78716C]' : 'text-white/80'}`}>Commissioni</a></li>
          <li><a href="#gallery" className={`text-[0.65rem] tracking-widest uppercase transition-colors hover:text-[#B86840] ${scrolled ? 'text-[#78716C]' : 'text-white/80'}`}>Opere</a></li>
          <li><a href="#contact" className={`text-[0.65rem] tracking-widest uppercase transition-colors hover:text-[#B86840] ${scrolled ? 'text-[#78716C]' : 'text-white/80'}`}>Contatto</a></li>
        </ul>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <X className={scrolled ? 'text-[#1C1917]' : 'text-white'} size={24} />
          ) : (
            <Menu className={scrolled ? 'text-[#1C1917]' : 'text-white'} size={24} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 top-[60px] bg-[#14100c]/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8 z-40 md:hidden">
          <a href="#about" onClick={() => setMenuOpen(false)} className="text-xl text-white/90 tracking-widest uppercase">Chi Sono</a>
          <a href="#commissions" onClick={() => setMenuOpen(false)} className="text-xl text-white/90 tracking-widest uppercase">Commissioni</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)} className="text-xl text-white/90 tracking-widest uppercase">Opere</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="text-xl text-white/90 tracking-widest uppercase">Contatto</a>
        </div>
      )}
    </nav>
  );
}
