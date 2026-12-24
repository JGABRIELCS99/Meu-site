import React from 'react';
import { Laptop, MapPin } from 'lucide-react';
import { CONTACT_DATA } from '../constants';
import { trackConversion } from '../analytics';

const cities = ['Camamu', 'Ituberá', 'Maraú', 'Barra Grande', 'Itacaré', 'Travessão', 'Taperoá', 'Taipu de Fora'];

export default function CoverageArea() {
  return (
    <section id="coverage" aria-labelledby="coverage-title">
      <div className="container">
        <h2 id="coverage-title">Onde Atendo</h2>
        <p>Realizamos atendimento presencial em nosso escritório físico e atendimento online por videochamadas e WhatsApp para todo o Brasil.</p>
        <ul className="gc-cities">
          {cities.map(city => (
            <li key={city} id={`coverage-city-${city.toLowerCase().replace(/\s+/g, '-')}`}>
              <MapPin size={15} aria-hidden="true" />{city}
            </li>
          ))}
          <li>
            <a id="coverage-cta-btn" href={CONTACT_DATA.whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackConversion('WhatsApp Onde Atendo', 'whatsapp')}>
              <Laptop size={16} aria-hidden="true" />Atendimento online
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
