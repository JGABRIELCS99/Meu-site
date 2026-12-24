/// <reference types="vite/client" />
import React from 'react';
import { ArrowRight, Calculator } from 'lucide-react';

// A calculadora é uma página estática gerada no build (scripts/calculadora.mjs).
// Na pré-visualização do AI Studio ela não existe; por isso o link abre a do site.
export const CALCULATOR_URL = import.meta.env.DEV
  ? 'https://gabrielcostaadvogado.netlify.app/calculadora-rescisao/'
  : '/calculadora-rescisao/';

const CalculatorBanner: React.FC = () => (
  <section id="calculadora" className="gc-calc" aria-labelledby="calculadora-titulo">
    <div className="gc-calc-inner">
      <Calculator className="gc-calc-icon" aria-hidden="true" strokeWidth={1.35} />
      <div className="gc-calc-text">
        <h2 id="calculadora-titulo">Calculadora de rescisão</h2>
        <p>Saiu do emprego ou está prestes a sair? Simule de graça o saldo de salário, o 13º, as férias e a multa do FGTS.</p>
      </div>
      <a className="gc-calc-btn" href={CALCULATOR_URL} target={import.meta.env.DEV ? '_blank' : undefined} rel="noopener">
        Calcular minha rescisão <ArrowRight size={18} aria-hidden="true" />
      </a>
    </div>
  </section>
);

export default CalculatorBanner;
