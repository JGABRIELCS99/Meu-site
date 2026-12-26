import React, { useState } from 'react';
import { Menu, X, Instagram } from 'lucide-react';
import { CONTACT_DATA } from '../constants';
import { trackConversion } from '../analytics';
import { TOOLS_URL } from './CalculatorBanner';

interface HeaderProps {
  currentPath?: string;
  onNavigate?: (path: string, hash?: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPath = '/', onNavigate }) => {
  const isScrolled = true;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isArticlesPage = currentPath.startsWith('/artigos');
  const isToolsPage = currentPath.startsWith('/ferramentas');

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    if (isArticlesPage && onNavigate) {
      onNavigate('/', `#${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (onNavigate) {
      onNavigate('/', `#${id}`);
    }
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    if (isArticlesPage) {
      if (onNavigate) {
        e.preventDefault();
        onNavigate('/');
      }
      return;
    }
    e.preventDefault();
    const hero = document.getElementById('hero');
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleArticlesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    if (import.meta.env.DEV && onNavigate) {
      e.preventDefault();
      onNavigate('/artigos/');
    }
  };

  return (
    <nav className="gc-header fixed w-full z-50 bg-forest-900 py-3">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a className="gc-brand" href="/" onClick={handleBrandClick}>
          <span aria-hidden="true">GC</span>
          <strong>Gabriel Costa <i>|</i> Advogado</strong>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {['Sobre Mim', 'Áreas de Atuação', 'Onde Atendo', 'Perguntas', 'Contato'].map((item, idx) => {
            const ids = ['about', 'services', 'coverage', 'faq', 'contact'];
            return (
              <button 
                key={item} 
                onClick={() => scrollTo(ids[idx])}
                className={`text-sm font-medium tracking-wide hover:text-gold-500 transition-colors ${isScrolled ? 'text-cream-100' : 'text-forest-900'}`}
              >
                {item}
              </button>
            );
          })}

          <a
            href="/artigos/"
            onClick={handleArticlesClick}
            className={`text-sm font-medium tracking-wide hover:text-gold-500 transition-colors ${
              isArticlesPage ? 'text-gold-400' : isScrolled ? 'text-cream-100' : 'text-forest-900'
            }`}
          >
            Artigos
          </a>

          <a
            href={TOOLS_URL}
            className={`text-sm font-medium tracking-wide hover:text-gold-500 transition-colors ${
              isToolsPage ? 'text-gold-400' : isScrolled ? 'text-cream-100' : 'text-forest-900'
            }`}
          >
            Ferramentas
          </a>

          {/* Action Buttons: Instagram & Fale Comigo */}
          <div className="flex items-center gap-3">
            <a
              href={CONTACT_DATA.instagramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackConversion('Instagram Topo', 'instagram')}
              aria-label="Instagram do Dr. Gabriel Costa"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-tl-2xl rounded-br-2xl border text-xs font-semibold transition-all cursor-pointer shadow-sm hover:scale-105 ${
                isScrolled
                  ? 'border-gold-500/60 text-gold-300 hover:bg-gold-500/20'
                  : 'border-forest-900/30 text-forest-900 hover:border-gold-500 hover:text-gold-600 bg-white/80 backdrop-blur-xs hover:bg-white'
              }`}
            >
              <Instagram size={15} className="text-gold-500 shrink-0" />
              <span>Instagram</span>
            </a>

            <a 
              href={CONTACT_DATA.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackConversion('WhatsApp Topo', 'whatsapp')}
              className="bg-gold-500 hover:bg-gold-600 text-white px-5 py-2 rounded-tl-2xl rounded-br-2xl transition-all transform hover:-translate-y-0.5 shadow-md font-medium text-sm flex items-center justify-center"
            >
              Fale Comigo
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gold-500" aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-forest-900 p-6 md:hidden shadow-xl border-t border-forest-800 flex flex-col gap-4">
          {['Sobre Mim', 'Áreas de Atuação', 'Onde Atendo', 'Perguntas', 'Contato'].map((item, idx) => {
            const ids = ['about', 'services', 'coverage', 'faq', 'contact'];
            return (
              <button 
                key={item} 
                onClick={() => scrollTo(ids[idx])}
                className="text-left text-cream-100 hover:text-gold-500 py-2 border-b border-forest-800"
              >
                {item}
              </button>
            );
          })}

          <a
            href="/artigos/"
            onClick={handleArticlesClick}
            className={`text-left hover:text-gold-500 py-2 border-b border-forest-800 ${
              isArticlesPage ? 'text-gold-400 font-semibold' : 'text-cream-100'
            }`}
          >
            Artigos
          </a>

          <a
            href={TOOLS_URL}
            onClick={() => setIsMenuOpen(false)}
            className={`text-left hover:text-gold-500 py-2 border-b border-forest-800 ${
              isToolsPage ? 'text-gold-400 font-semibold' : 'text-cream-100'
            }`}
          >
            Ferramentas
          </a>

          {/* Action Buttons in Mobile: Instagram + Fale Comigo */}
          <div className="flex flex-col gap-2.5 mt-2">
            <a
              href={CONTACT_DATA.instagramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackConversion('Instagram Menu Mobile', 'instagram')}
              className="flex items-center justify-center gap-2 border border-gold-500/60 text-gold-300 hover:bg-gold-500/20 py-2.5 rounded-tl-2xl rounded-br-2xl text-sm font-semibold transition-colors"
            >
              <Instagram size={18} className="text-gold-400" />
              <span>Instagram: @gabrielcostaadvogado</span>
            </a>

            <a 
              href={CONTACT_DATA.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackConversion('WhatsApp Menu Mobile', 'whatsapp')}
              className="bg-gold-500 hover:bg-gold-600 text-center text-white py-3 rounded-tl-2xl rounded-br-2xl font-medium shadow-md transition-all"
            >
              Fale Comigo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;