import { useState } from 'react';
import { Menu, X, Music } from 'lucide-react';

interface NavBarProps {
  scrolled: boolean;
}

const NavBar = ({ scrolled }: NavBarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Eras', href: '#features' },
    { name: 'Story', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/70 backdrop-blur-xl shadow-[0_4px_30px_rgba(139,92,246,0.08)] border-b border-white/40 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => scrollTo('#hero')} className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-400 to-violet-500 flex items-center justify-center shadow-lg shadow-fuchsia-200 group-hover:shadow-fuchsia-300 group-hover:scale-105 transition-all duration-300">
            <Music className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-light tracking-[0.15em] uppercase text-slate-800">
            Swift<span className="bg-gradient-to-r from-fuchsia-500 to-violet-500 bg-clip-text text-transparent font-normal">.</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="relative text-[13px] tracking-[0.15em] uppercase text-slate-500 hover:text-fuchsia-600 transition-colors duration-300 group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-fuchsia-400 to-violet-400 rounded-full group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        <button className="md:hidden text-slate-700" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white/80 backdrop-blur-xl border-b border-slate-100 transition-all duration-500 ${
          mobileOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'
        }`}
      >
        <div className="flex flex-col items-center py-8 gap-6">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-[13px] tracking-[0.15em] uppercase text-slate-500 hover:text-fuchsia-600 transition-colors"
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;