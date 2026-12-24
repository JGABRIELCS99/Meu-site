import React from 'react';
import { Award, BookOpen, Diamond, GraduationCap } from 'lucide-react';

const profile = [
  { title: 'Especializações', text: 'Formação jurídica com foco nas áreas em que atua.', Icon: GraduationCap },
  { title: 'Aperfeiçoamentos', text: 'Atualização constante para oferecer um atendimento técnico e qualificado.', Icon: Award },
  { title: 'História', text: 'Trajetória construída com estudo, dedicação e compromisso com a advocacia.', Icon: BookOpen },
  { title: 'Valores', text: 'Ética, transparência, respeito e responsabilidade em cada atendimento.', Icon: Diamond },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="container gc-about-grid">
        <div>
          <h2 id="about-title">Sobre Gabriel Costa</h2>
          <p>Advogado com atuação dedicada, que acredita em um atendimento humano, ético e estratégico, sempre voltado à defesa dos seus direitos e à busca das melhores soluções jurídicas.</p>
        </div>
        <ul className="gc-profile">
          {profile.map(({ title, text, Icon }) => (
            <li key={title}>
              <Icon aria-hidden="true" size={26} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
