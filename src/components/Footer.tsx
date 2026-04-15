export default function Footer() {
  return (
    <footer className="bg-[#2C2825] py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-serif text-lg text-white/30">Luisa Foschi</span>
        <span className="text-[0.65rem] text-white/20 text-center md:text-left">
          &copy; {new Date().getFullYear()} Luisa Foschi · Firenze · Tutti i diritti riservati
        </span>
        <div className="flex gap-6">
          <a href="https://www.instagram.com/projects.luisa" target="_blank" rel="noopener noreferrer" className="text-[0.65rem] tracking-widest uppercase text-white/30 hover:text-[#B8976A] transition-colors">
            Instagram
          </a>
          <a href="https://www.artegante.it/luisa.foschi" target="_blank" rel="noopener noreferrer" className="text-[0.65rem] tracking-widest uppercase text-white/30 hover:text-[#B8976A] transition-colors">
            Artegante
          </a>
        </div>
      </div>
    </footer>
  );
}
