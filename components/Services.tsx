import React, { useState } from 'react';
import { FileText, ArrowLeft, BookOpen, ArrowRight, Scale, HandHeart, BriefcaseBusiness, House, UsersRound } from 'lucide-react';
import { SERVICES } from '../constants';
import { ARTICLES_DETAILS } from '../articlesDetails';
import ArticlePage from './ArticlePage';

const Services: React.FC = () => {
  const [activeAreaId, setActiveAreaId] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const activeService = SERVICES.find(service => service.id === activeAreaId);
  const selectedService = SERVICES.find(service => 
    service.articles.some(a => a.id === selectedArticleId)
  );
  const selectedRichArticle = selectedArticleId ? ARTICLES_DETAILS[selectedArticleId] : null;

  // 1. Render Full Article Detail Page if selected
  if (selectedRichArticle && selectedService) {
    return (
      <ArticlePage
        article={selectedRichArticle}
        onBack={() => {
          setSelectedArticleId(null);
          setTimeout(() => {
            const section = document.getElementById('services');
            if (section) {
              section.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }}
        areaIcon={selectedService.icon}
        areaTitle={selectedService.title}
      />
    );
  }

  // Helper to open an area's themes view and scroll smoothly
  const handleOpenAreaThemes = (areaId: string) => {
    setActiveAreaId(areaId);
    setTimeout(() => {
      const section = document.getElementById('services');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  // 2. Render Themes Page for a Specific Selected Area
  if (activeService) {
    return (
      <section id="services" className="gc-services pt-10 pb-12 md:pt-12 md:pb-14 relative">
        <div className="container mx-auto px-6">
          
          {/* Back Button & Quick Area Switch Bar */}
          <div className="max-w-5xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <button
              onClick={() => {
                setActiveAreaId(null);
                setTimeout(() => {
                  const section = document.getElementById('services');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 50);
              }}
              className="inline-flex items-center gap-2 text-forest-900 hover:text-gold-600 font-bold text-sm bg-cream-50 hover:bg-gold-50/80 px-4 py-2.5 rounded-xl border border-gold-100/80 transition-all cursor-pointer shadow-sm"
            >
              <ArrowLeft size={18} />
              Voltar para Áreas de Atuação
            </button>

            {/* Quick Switch Area Tabs */}
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((serv) => (
                <button
                  key={serv.id}
                  onClick={() => handleOpenAreaThemes(serv.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 border ${
                    serv.id === activeAreaId
                      ? 'bg-forest-900 text-gold-400 border-forest-900 shadow-sm'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gold-300 hover:text-forest-900'
                  }`}
                >
                  <span className="scale-75 shrink-0">{serv.icon}</span>
                  {serv.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Area Header Card */}
          <div className="bg-cream-50 rounded-3xl p-8 md:p-10 mb-12 max-w-5xl mx-auto border border-gold-100/50 flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center justify-between shadow-sm">
            <div className="flex gap-4 md:gap-6 items-start">
              <div className="p-4 bg-white rounded-2xl shadow-sm text-gold-500 shrink-0 border border-gold-100">
                {activeService.icon}
              </div>
              <div>
                <span className="text-gold-600 text-xs font-bold uppercase tracking-wider block mb-1">
                  Temas Relacionados
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-forest-900 mb-2">
                  {activeService.title}
                </h2>
                <p className="text-gray-600 max-w-xl leading-relaxed text-sm md:text-base">
                  {activeService.description}
                </p>
              </div>
            </div>
            
          </div>

          {/* Themes Grid for Selected Area */}
          <div className="max-w-5xl mx-auto mb-6">
            <h3 className="font-serif text-xl font-bold text-forest-900 mb-6 flex items-center gap-2">
              <BookOpen className="text-gold-500" size={22} />
              Selecione um tema para ler em detalhes:
            </h3>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {activeService.articles.map((article) => (
                <div
                  key={article.id}
                  onClick={() => setSelectedArticleId(article.id)}
                  className="group bg-white rounded-2xl p-6 md:p-8 cursor-pointer border border-gold-100/50 hover:border-gold-400/80 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between"
                  id={`article-card-${article.id}`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-5">
                      <div className="p-2.5 bg-gold-50 rounded-xl text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300 border border-gold-100">
                        <FileText size={20} />
                      </div>
                      <span className="text-xs font-bold text-gold-600 uppercase tracking-wider bg-gold-50 border border-gold-100 px-3 py-1 rounded-md group-hover:bg-gold-500 group-hover:text-white group-hover:border-gold-500 transition-all">
                        Abrir Matéria
                      </span>
                    </div>

                    <h4 className="font-serif text-xl font-bold text-forest-900 mb-3 group-hover:text-gold-600 transition-colors leading-snug">
                      {article.title}
                    </h4>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="text-gold-600 text-xs font-bold uppercase tracking-widest flex items-center gap-1 group-hover:underline">
                    Ler artigo completo &rarr;
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    );
  }

  // 3. Render Main View with 1 Card for Each Area
  return (
    <section id="services" className="gc-services pt-10 pb-12 md:pt-12 md:pb-14 relative">
      <div className="container mx-auto px-6">
        <div className="gc-services-title">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-900 mb-4">
            Áreas de Atuação
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            Atuação jurídica em áreas essenciais, com atendimento personalizado e foco na defesa dos seus direitos.
          </p>
        </div>

        {/* 4 Area Cards Grid */}
        <div className="gc-services-grid">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="gc-service-card p-8 flex flex-col justify-between group"
              id={`service-card-${service.id}`}
            >
              <div>
                {/* Icon & Badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className="gc-service-icon text-gold-500">
                    <span className="gc-service-icon-mobile">
                    {{civil: <Scale aria-hidden="true" />, previdenciario: <HandHeart aria-hidden="true" />, trabalhista: <BriefcaseBusiness aria-hidden="true" />, marcas: <span className="gc-registered" aria-hidden="true">®</span>}[service.id]}
                    </span>
                    <span className="gc-service-icon-desktop">
                      {{ civil: <House aria-hidden="true" />, previdenciario: <UsersRound aria-hidden="true" />, trabalhista: <Scale aria-hidden="true" />, marcas: <span className="gc-registered" aria-hidden="true">®</span> }[service.id]}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl font-bold text-forest-900 mb-3 group-hover:text-gold-600 transition-colors">
                  {service.id === "trabalhista" ? "Trabalhista" : service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {{ civil: 'Relações, contratos, responsabilidade civil, consumo, família e sucessões.', previdenciario: 'Aposentadorias, benefícios e demais direitos previdenciários.', trabalhista: 'Direitos e obrigações nas relações de trabalho.', marcas: 'Proteção da sua marca no INPI, com segurança e orientação jurídica.' }[service.id] ?? service.description}
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4 border-t border-gold-100/50">
                <button
                  onClick={() => handleOpenAreaThemes(service.id)}
                  className="w-full bg-forest-900 hover:bg-forest-800 text-gold-400 border border-forest-900 font-bold px-5 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:shadow-lg text-sm group/btn"
                >
                  <BookOpen size={18} className="text-gold-400 group-hover/btn:scale-110 transition-transform" />
                  Ver temas relacionados
                  <ArrowRight size={16} className="ml-auto group-hover/btn:translate-x-1 transition-transform" />
                </button>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
