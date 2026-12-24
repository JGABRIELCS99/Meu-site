/// <reference types="vite/client" />
import React, { useEffect, useMemo, useState } from 'react';
import { marked } from 'marked';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_DATA, IMAGES } from '../constants';
import { trackConversion, trackPageView } from '../analytics';

interface ArticlesPortalProps {
  pathname: string;
  search?: string;
  onNavigate: (path: string, hash?: string) => void;
}

interface ParsedArticle {
  slug: string;
  titulo: string;
  descricao: string;
  data: string;
  atualizado: string;
  area: string;
  areaNome: string;
  imagem: string;
  imagemAlt: string;
  html: string;
  sumario: { id: string; texto: string }[];
  minutos: number;
}

const AREAS: Record<string, string> = {
  previdenciario: 'Direito Previdenciário',
  trabalhista: 'Direito do Trabalho',
  familia: 'Direito de Família',
  consumidor: 'Direito do Consumidor',
  civil: 'Direito Civil',
  sucessoes: 'Sucessões e Inventário',
  imobiliario: 'Direito Imobiliário',
  marcas: 'Marcas e Propriedade Intelectual',
};

const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

const MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function slugify(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatDataExtenso(iso: string): string {
  const [a, m, d] = iso.split('-').map(Number);
  if (!a || !m || !d) return iso;
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

function formatDataCurta(iso: string): string {
  const [a, m, d] = iso.split('-').map(Number);
  if (!a || !m || !d) return iso;
  return `${d} ${MESES_CURTOS[m - 1]} ${a}`;
}

function parseFrontmatter(raw: string): { dados: Record<string, string>; corpo: string } | null {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;
  const dados: Record<string, string> = {};
  for (const linha of match[1].split(/\r?\n/)) {
    if (!linha.trim() || linha.trim().startsWith('#')) continue;
    const i = linha.indexOf(':');
    if (i === -1) continue;
    const chave = linha.slice(0, i).trim();
    let valor = linha.slice(i + 1).trim();
    if ((valor.startsWith('"') && valor.endsWith('"')) || (valor.startsWith("'") && valor.endsWith("'"))) {
      valor = valor.slice(1, -1);
    }
    dados[chave] = valor;
  }
  return { dados, corpo: match[2] };
}

const rawFiles = import.meta.glob('../content/artigos/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

function loadAllArticles(): ParsedArticle[] {
  const list: ParsedArticle[] = [];

  for (const [file, raw] of Object.entries(rawFiles)) {
    const fileName = file.split('/').pop() || '';
    if (fileName.startsWith('_')) continue;

    const parsed = parseFrontmatter(String(raw));
    if (!parsed) continue;
    const { dados, corpo } = parsed;

    if (String(dados.rascunho).toLowerCase() === 'true') continue;
    if (!dados.titulo || !dados.data || !dados.area) continue;

    const slug = slugify(dados.slug || fileName.replace(/\.md$/, ''));
    const sumario: { id: string; texto: string }[] = [];

    const renderer = new marked.Renderer();
    renderer.heading = function ({ tokens, depth, text }) {
      const html = this.parser.parseInline(tokens);
      if (depth === 2) {
        const id = slugify(text);
        sumario.push({ id, texto: text });
        return `<h2 id="${id}">${html}</h2>\n`;
      }
      return `<h${depth}>${html}</h${depth}>\n`;
    };
    renderer.link = function ({ href, title, tokens }) {
      const texto = this.parser.parseInline(tokens);
      const safeHref = href || '#';
      const externo = /^https?:\/\//.test(safeHref);
      const titleAttr = title ? ` title="${title.replace(/"/g, '&quot;')}"` : '';
      const relAttr = externo ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${safeHref}"${titleAttr}${relAttr}>${texto}</a>`;
    };

    const corpoLimpo = corpo.replace(/^\s*#\s+.+\n/, '');
    const html = marked.parse(corpoLimpo, { renderer, gfm: true }) as string;
    const palavras = corpoLimpo
      .replace(/[#>*_`\[\]()-]/g, ' ')
      .split(/\s+/)
      .filter(Boolean).length;

    list.push({
      slug,
      titulo: dados.titulo,
      descricao: dados.descricao || '',
      data: dados.data,
      atualizado: dados.atualizado || dados.data,
      area: dados.area,
      areaNome: AREAS[dados.area] || 'Conteúdo Jurídico',
      imagem: dados.imagem || '',
      imagemAlt: dados.imagem_alt || dados.titulo,
      html,
      sumario,
      minutos: Math.max(1, Math.round(palavras / 200)),
    });
  }

  return list.sort((a, b) => b.data.localeCompare(a.data) || a.titulo.localeCompare(b.titulo));
}

const ArticlesPortal: React.FC<ArticlesPortalProps> = ({ pathname, search = '', onNavigate }) => {
  const articles = useMemo(() => loadAllArticles(), []);
  const [selectedArea, setSelectedArea] = useState<string>(() => {
    if (search) return new URLSearchParams(search).get('area') || '';
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('area') || '';
  });

  // Extrai slug se a URL for /artigos/<slug>/
  const slugMatch = pathname.replace(/\/+$/, '').match(/^\/artigos\/([^/]+)$/);
  const activeSlug = slugMatch ? slugMatch[1] : null;
  const activeArticle = activeSlug ? articles.find((a) => a.slug === activeSlug) : null;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(search || window.location.search);
    setSelectedArea(params.get('area') || '');
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (activeArticle) {
      trackPageView(`Artigo: ${activeArticle.titulo}`, pathname);
    } else {
      trackPageView('Artigos Jurídicos', '/artigos/');
    }
  }, [pathname, search, activeArticle]);

  const areasDisponiveis = useMemo(
    () => [...new Set(articles.map((a) => a.area))],
    [articles]
  );

  const filteredArticles = useMemo(() => {
    if (!selectedArea) return articles;
    return articles.filter((a) => a.area === selectedArea);
  }, [articles, selectedArea]);

  const handleBodyClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    if (href.startsWith('/artigos')) {
      e.preventDefault();
      onNavigate(href);
    } else if (href === '/' || href.startsWith('/#')) {
      e.preventDefault();
      const [base, hash] = href.split('#');
      onNavigate(base || '/', hash ? `#${hash}` : undefined);
    }
  };

  const handleFilterClick = (areaCode: string) => {
    setSelectedArea(areaCode);
    const nextUrl = areaCode ? `/artigos/?area=${areaCode}` : '/artigos/';
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', nextUrl);
    }
  };

  // Visualização de artigo individual
  if (activeArticle) {
    const relacionados = [
      ...articles.filter((o) => o.slug !== activeArticle.slug && o.area === activeArticle.area),
      ...articles.filter((o) => o.slug !== activeArticle.slug && o.area !== activeArticle.area),
    ].slice(0, 3);

    const waTexto = `Olá, Dr. Gabriel! Li o artigo "${activeArticle.titulo}" no seu site e gostaria de conversar sobre o meu caso.`;
    const waLink = `${CONTACT_DATA.whatsappUrl}?text=${encodeURIComponent(waTexto)}`;

    return (
      <div className="gc-articles-shell">
        <main className="gc-articles-main">
          <div className="gc-articles-container">
            {/* Breadcrumb */}
            <nav className="gc-crumbs" aria-label="Você está em">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
              >
                Início
              </a>
              <span aria-hidden="true">›</span>
              <a
                href="/artigos/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/artigos/');
                }}
              >
                Artigos
              </a>
              <span aria-hidden="true">›</span>
              <a
                href={`/artigos/?area=${activeArticle.area}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/artigos/?area=${activeArticle.area}`);
                }}
              >
                {activeArticle.areaNome}
              </a>
            </nav>

            {/* Cabeçalho do Artigo */}
            <article className="gc-article-wrap">
              <header className="gc-article-hero">
                <a
                  className="gc-article-tag"
                  href={`/artigos/?area=${activeArticle.area}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/artigos/?area=${activeArticle.area}`);
                  }}
                >
                  {activeArticle.areaNome}
                </a>
                <h1>{activeArticle.titulo}</h1>
                {activeArticle.descricao && (
                  <p className="gc-article-lead">{activeArticle.descricao}</p>
                )}

                <div className="gc-article-meta">
                  <img
                    src={IMAGES.HERO_PORTRAIT}
                    alt="Gabriel Costa, advogado"
                    width={36}
                    height={36}
                  />
                  <span>
                    Por <strong>Gabriel Costa</strong> · OAB/BA 88.548
                  </span>
                  <span>
                    <Calendar size={14} aria-hidden="true" /> Publicado em{' '}
                    <time dateTime={activeArticle.data}>
                      {formatDataExtenso(activeArticle.data)}
                    </time>
                  </span>
                  {activeArticle.atualizado !== activeArticle.data && (
                    <span>
                      Atualizado em{' '}
                      <time dateTime={activeArticle.atualizado}>
                        {formatDataExtenso(activeArticle.atualizado)}
                      </time>
                    </span>
                  )}
                  <span>
                    <Clock size={14} aria-hidden="true" /> {activeArticle.minutos} min de leitura
                  </span>
                </div>
              </header>

              {/* Capa Editorial */}
              {activeArticle.imagem ? (
                <figure className="gc-article-cover-img">
                  <img src={activeArticle.imagem} alt={activeArticle.imagemAlt} />
                </figure>
              ) : (
                <div className="gc-editorial-cover">
                  <span className="gc-editorial-cover-area">{activeArticle.areaNome}</span>
                  <p className="gc-editorial-cover-title">{activeArticle.titulo}</p>
                  <span className="gc-editorial-cover-author">
                    Gabriel Costa · Advocacia · OAB/BA 88.548
                  </span>
                </div>
              )}

              {/* Sumário */}
              {activeArticle.sumario.length >= 3 && (
                <nav className="gc-toc" aria-label="Sumário">
                  <strong>Neste artigo</strong>
                  <ol>
                    {activeArticle.sumario.map((s) => (
                      <li key={s.id}>
                        <a href={`#${s.id}`}>{s.texto}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Corpo do Artigo */}
              <div
                className="gc-article-body"
                onClick={handleBodyClick}
                dangerouslySetInnerHTML={{ __html: activeArticle.html }}
              />

              <p className="gc-article-note">
                Este conteúdo tem caráter exclusivamente informativo e não substitui a análise
                individual do seu caso por um advogado.
              </p>

              {/* Sobre o Autor */}
              <section className="gc-author-box" aria-label="Sobre o autor">
                <img
                  src={IMAGES.HERO_PORTRAIT}
                  alt="Gabriel Costa, advogado"
                  width={84}
                  height={84}
                />
                <div>
                  <span className="gc-author-label">Sobre o autor</span>
                  <b>Gabriel Costa</b>
                  <p>
                    Advogado (OAB/BA 88.548), pós-graduado em Direito Previdenciário e em Direito
                    das Famílias e Sucessões. Foi aprovado em dois concursos públicos federais para
                    Tribunais Regionais do Trabalho e tem artigos publicados em revistas jurídicas.
                    Atua em Direito Civil, Previdenciário, Trabalhista e Registro de Marcas, com
                    escritório em Camamu/BA e atendimento presencial e on-line.
                  </p>
                  <p className="gc-author-links">
                    <a
                      href={CONTACT_DATA.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackConversion('Instagram Artigo Autor', 'instagram')}
                    >
                      <Instagram size={15} aria-hidden="true" /> @gabrielcostaadvogado
                    </a>
                  </p>
                </div>
              </section>

              {/* CTA Final do Artigo */}
              <section className="gc-article-cta">
                <h2>Ficou com alguma dúvida sobre o seu caso?</h2>
                <p>
                  Cada situação tem detalhes próprios. Fale com o escritório e receba uma
                  orientação sobre o seu caso.
                </p>
                <a
                  className="gc-article-cta-btn"
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackConversion(`WhatsApp Artigo: ${activeArticle.slug}`, 'whatsapp')}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Conversar pelo WhatsApp
                </a>
              </section>

              <div className="gc-back-links">
                <a
                  href="/artigos/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/artigos/');
                  }}
                >
                  <ArrowLeft size={16} aria-hidden="true" /> Todos os artigos
                </a>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                >
                  Voltar para a página inicial <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Leia também */}
            {relacionados.length > 0 && (
              <section className="gc-related" aria-labelledby="related-heading">
                <h2 id="related-heading">Leia também</h2>
                <div className="gc-articles-grid">
                  {relacionados.map((item) => (
                    <a
                      key={item.slug}
                      href={`/artigos/${item.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/artigos/${item.slug}/`);
                      }}
                      className="gc-article-card"
                    >
                      {item.imagem ? (
                        <img src={item.imagem} alt={item.imagemAlt} loading="lazy" />
                      ) : (
                        <div className="gc-article-card-cover" aria-hidden="true">
                          <span>{item.areaNome}</span>
                        </div>
                      )}
                      <div className="gc-article-card-body">
                        <span className="gc-article-card-area">{item.areaNome}</span>
                        <h3>{item.titulo}</h3>
                        <p>{item.descricao}</p>
                        <time dateTime={item.data}>{formatDataCurta(item.data)}</time>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>

        <ArticlesFooter onNavigate={onNavigate} />
      </div>
    );
  }

  // Página de listagem /artigos/
  return (
    <div className="gc-articles-shell">
      <section className="gc-articles-hero">
        <div className="gc-articles-container">
          <span className="gc-articles-eyebrow">
            <BookOpen size={14} aria-hidden="true" /> Conteúdo Jurídico
          </span>
          <h1>Artigos</h1>
          <p>
            Explicações claras sobre os seus direitos: INSS e aposentadoria, trabalho, família,
            consumidor e registro de marcas.
          </p>
        </div>
      </section>

      <main className="gc-articles-main">
        <div className="gc-articles-container">
          <div className="gc-articles-topbar">
            <a
              href="/"
              className="gc-back-home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              <ArrowLeft size={16} aria-hidden="true" /> Voltar para o início
            </a>
          </div>

          {articles.length > 0 ? (
            <>
              <div className="gc-filters" aria-label="Filtrar por área">
                <button
                  type="button"
                  onClick={() => handleFilterClick('')}
                  className={!selectedArea ? 'is-active' : ''}
                >
                  Todos ({articles.length})
                </button>
                {areasDisponiveis.map((ar) => (
                  <button
                    key={ar}
                    type="button"
                    onClick={() => handleFilterClick(ar)}
                    className={selectedArea === ar ? 'is-active' : ''}
                  >
                    {AREAS[ar] || ar}
                  </button>
                ))}
              </div>

              <div className="gc-articles-grid">
                {filteredArticles.map((a) => (
                  <a
                    key={a.slug}
                    href={`/artigos/${a.slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/artigos/${a.slug}/`);
                    }}
                    className="gc-article-card"
                  >
                    {a.imagem ? (
                      <img src={a.imagem} alt={a.imagemAlt} loading="lazy" />
                    ) : (
                      <div className="gc-article-card-cover" aria-hidden="true">
                        <span>{a.areaNome}</span>
                      </div>
                    )}
                    <div className="gc-article-card-body">
                      <span className="gc-article-card-area">{a.areaNome}</span>
                      <h3>{a.titulo}</h3>
                      <p>{a.descricao}</p>
                      <time dateTime={a.data}>{formatDataExtenso(a.data)}</time>
                    </div>
                  </a>
                ))}
              </div>
            </>
          ) : (
            <div className="gc-articles-empty">
              Os primeiros artigos estão sendo preparados. Volte em breve.
            </div>
          )}
        </div>
      </main>

      <ArticlesFooter onNavigate={onNavigate} />
    </div>
  );
};

const ArticlesFooter: React.FC<{ onNavigate: (path: string, hash?: string) => void }> = ({
  onNavigate,
}) => (
  <footer className="gc-articles-footer">
    <div className="gc-articles-container gc-articles-footer-grid">
      <div>
        <b>Gabriel Costa Advogado</b>
        <p>OAB/BA 88.548</p>
        <p>
          <MapPin size={14} aria-hidden="true" /> {CONTACT_DATA.address}
        </p>
      </div>
      <div>
        <p>
          <Phone size={14} aria-hidden="true" /> WhatsApp:{' '}
          <a href={CONTACT_DATA.whatsappUrl} target="_blank" rel="noreferrer">
            {CONTACT_DATA.phone}
          </a>
        </p>
        <p>
          <Mail size={14} aria-hidden="true" /> E-mail:{' '}
          <a href={`mailto:${CONTACT_DATA.email}`}>{CONTACT_DATA.email}</a>
        </p>
        <p>
          <Instagram size={14} aria-hidden="true" /> Instagram:{' '}
          <a href={CONTACT_DATA.instagramUrl} target="_blank" rel="noreferrer">
            @gabrielcostaadvogado
          </a>
        </p>
      </div>
      <div className="gc-articles-footer-nav">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          Página inicial
        </a>
        <a
          href="/artigos/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/artigos/');
          }}
        >
          Todos os artigos
        </a>
        <a
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/', '#contact');
          }}
        >
          Contato
        </a>
      </div>
    </div>
  </footer>
);

export default ArticlesPortal;
