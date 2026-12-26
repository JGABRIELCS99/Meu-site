/// <reference types="vite/client" />
import React from 'react';
import { ArrowRight, Calculator } from 'lucide-react';

// A calculadora é uma página estática gerada no build (scripts/calculadora.mjs)
// e servida diretamente no dev preview via middleware do Vite (vite.config.ts).
export const TOOLS_URL = '/ferramentas/';
export const CALCULATOR_URL = '/calculadora-rescisao/';
export const INSS_CALCULATOR_URL = '/calculadora-beneficio-inss/';
export const WATER_ENERGY_CALCULATOR_URL = '/calculadora-conta-agua-energia/';
export const BPC_SIMULATOR_URL = '/simulador-bpc-deficiencia/';

const CalculatorBanner: React.FC = () => (
  <section id="ferramentas" className="gc-calc" aria-labelledby="ferramentas-titulo">
    <div className="gc-calc-inner">
      <Calculator className="gc-calc-icon" aria-hidden="true" strokeWidth={1.35} />
      <div className="gc-calc-text">
        <h2 id="ferramentas-titulo">Ferramentas</h2>
        <p>Calculadoras e simuladores gratuitos organizados por área: trabalhista, previdenciário e consumidor. Conteúdo informativo, direto no seu aparelho.</p>
        <div className="gc-calc-links" aria-label="Atalhos das ferramentas">
          <span>Acesso direto:</span>
          <a href={CALCULATOR_URL}>Calculadora de rescisão</a>
          <a href={INSS_CALCULATOR_URL}>Estimativa de benefício do INSS</a>
          <a href={BPC_SIMULATOR_URL}>Simulador de deficiência (BPC)</a>
          <a href={WATER_ENERGY_CALCULATOR_URL}>Conta de água e energia</a>
        </div>
      </div>
      <a className="gc-calc-btn" href={TOOLS_URL}>
        Ver todas as ferramentas <ArrowRight size={18} aria-hidden="true" />
      </a>
    </div>
  </section>
);

export default CalculatorBanner;
