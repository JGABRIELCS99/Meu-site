import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Instagram, MapPin, ContactRound } from 'lucide-react';
import { CONTACT_DATA, IMAGES } from '../constants';
import { trackConversion } from '../analytics';

const Hero: React.FC = () => {
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const words = ['Civil', 'Previdenciário (INSS)', 'Trabalhista'];
  return (
    <section id="hero" className="gc-hero">
      <div className="gc-hero-inner">
        <div className="gc-hero-copy">
          <h1>Cada processo,<br />uma história.</h1>
          <p className="gc-hero-subtitle">Atendimento jurídico profissional e comprometido com a cidadania.</p>
          <p className="gc-hero-areas"><span className="gc-gold-line" />Direito {words.map((word, i) => <React.Fragment key={word}>{i > 0 && <span aria-hidden="true"> · </span>}<button type="button" className={activeWordIndex === i ? 'gc-area-active' : ''} onClick={() => setActiveWordIndex(i)} title="Clique para destacar">{word}</button></React.Fragment>)}</p>
          <p className="gc-existing-subtitle">Atendimento presencial e online</p>
          <div className="gc-hero-actions">
            <a href={CONTACT_DATA.whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackConversion('WhatsApp Hero', 'whatsapp')} className="gc-main-button"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="gc-whatsapp-icon">
              <path d="M4.8 17.2 3.5 21l4-1.1a9 9 0 1 0-2.7-2.7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M9 7.4c-.3-.6-.9-.4-1.3 0-.6.5-.8 1.4-.4 2.5.7 2 2.7 4 4.8 4.9 1.7.7 3.4.5 4-1.1.2-.5 0-.7-.4-.9l-1.7-.8c-.4-.2-.6 0-.8.2l-.6.7c-1.5-.6-2.7-1.8-3.3-3.1l.5-.6c.2-.3.2-.5.1-.8L9 7.4Z" fill="currentColor" />
            </svg>Falar no WhatsApp</a>
            <a href="#services" className="gc-text-link">Conheça minha atuação <ArrowRight size={21} /></a>
            <a href={CONTACT_DATA.instagramUrl} target="_blank" rel="noreferrer" onClick={() => trackConversion('Instagram Hero', 'instagram')} className="gc-instagram-link" aria-label="Acompanhe Dr. Gabriel Costa no Instagram"><Instagram size={18} /> Instagram</a>
          </div>
        </div>
        <div className="gc-photo-frame"><img src={IMAGES.HERO_PORTRAIT} alt="Dr. Gabriel Costa, advogado civil, previdenciarista e trabalhista em Camamu, Ituberá e Itacaré, Bahia" fetchPriority="high" decoding="async" /></div>
      </div>
      <div className="gc-hero-meta"><span><MapPin size={19} /> Camamu – BA</span><span><ContactRound size={19} /> OAB/BA 88.548 <a href="https://cna.oab.org.br/" target="_blank" rel="noreferrer">Consultar no CNA <ExternalLink size={12} /></a></span></div>
    </section>
  );
};
export default Hero;
