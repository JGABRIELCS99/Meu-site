import React from 'react';
import { ChevronDown } from 'lucide-react';

const questions = [
  ['Como funciona o atendimento?', 'No primeiro contato, você pode contar brevemente o que aconteceu. A partir daí, combinamos a melhor forma de atendimento e indicamos quais documentos podem ajudar.'],
  ['Preciso de agendamento prévio?', 'Entre em contato pelo WhatsApp para combinar um horário antes de ir ao escritório.'],
  ['O atendimento pode ser online?', 'Sim. O atendimento online é feito por videochamada ou WhatsApp, para todo o Brasil.'],
  ['Em quais áreas você atua?', 'Direito Civil, Direito Previdenciário (INSS), Direito Trabalhista e Registro de Marcas.'],
];

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title">
      <div className="container">
        <h2 id="faq-title">Dúvidas frequentes</h2>
        <p>Respostas para as principais dúvidas sobre o atendimento e a atuação jurídica.</p>
        <div className="gc-faq-list">
          {questions.map(([question, answer]) => (
            <details key={question} name="gc-questions">
              <summary>{question}<ChevronDown size={17} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
