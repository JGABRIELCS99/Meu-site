/// <reference types="vite/client" />
import React from 'react';
import { ArrowRight, Calculator } from 'lucide-react';

// A calculadora é uma página estática gerada no build (scripts/calculadora.mjs)
// e servida diretamente no dev preview via middleware do Vite (vite.config.ts).
export const TOOLS_URL = '/ferramentas/';
export const CALCULATOR_URL = '/calculadora-rescisao/';
export const UNEMPLOYMENT_CALCULATOR_URL = '/calculadora-seguro-desemprego/';
export const VACATION_CALCULATOR_URL = '/calculadora-ferias/';
export const THIRTEENTH_CALCULATOR_URL = '/calculadora-decimo-terceiro/';
export const FGTS_CALCULATOR_URL = '/calculadora-fgts/';
export const NIGHT_CALCULATOR_URL = '/calculadora-adicional-noturno/';
export const INSS_CALCULATOR_URL = '/calculadora-beneficio-inss/';
export const WATER_ENERGY_CALCULATOR_URL = '/calculadora-conta-agua-energia/';
export const BPC_SIMULATOR_URL = '/simulador-bpc-deficiencia/';
export const RURAL_SIMULATOR_URL = '/simulador-aposentadoria-salario-maternidade-rural/';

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
          <a href={UNEMPLOYMENT_CALCULATOR_URL}>Seguro-desemprego</a>
          <a href={VACATION_CALCULATOR_URL}>Férias</a>
          <a href={THIRTEENTH_CALCULATOR_URL}>13º salário</a>
          <a href={FGTS_CALCULATOR_URL}>FGTS em atraso</a>
          <a href={NIGHT_CALCULATOR_URL}>Adicional noturno</a>
          <a href={INSS_CALCULATOR_URL}>Simulador de aposentadoria</a>
          <a href={RURAL_SIMULATOR_URL}>Aposentadoria e maternidade rural</a>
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
