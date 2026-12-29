// =====================================================================
// GERADOR DE ARTIGOS — Gabriel Costa Advogado
// ---------------------------------------------------------------------
// Roda automaticamente depois do "vite build" (ver package.json).
// Lê cada arquivo .md de content/artigos/ e gera, dentro de dist/:
//   /artigos/<slug>/index.html   página estática completa de cada artigo
//   /artigos/<slug>/capa.png     capa 1200x675 (se o artigo não tiver imagem)
//   /artigos/index.html          página "Artigos" com todos os artigos
//   /artigos/index.json          lista usada pela seção de artigos da home
//   /artigos/feed.xml            feed RSS
//   /sitemap.xml                 sitemap com lastmod de cada artigo
//   /robots.txt                  aponta o sitemap para os buscadores
//
// Para publicar um artigo novo basta criar content/artigos/<slug>.md.
// Veja CLAUDE.md para o formato completo.
// =====================================================================

import { paginaCalculadora, CALC_SLUG, CALC_ATUALIZADO } from './calculadora.mjs';
import { paginaCalculadoraSeguro, CALC_SEGURO_SLUG, CALC_SEGURO_ATUALIZADO } from './calculadora-seguro-desemprego.mjs';
import { paginaCalculadoraFerias, CALC_FERIAS_SLUG, CALC_FERIAS_ATUALIZADO } from './calculadora-ferias.mjs';
import { paginaCalculadoraDecimo, CALC_DECIMO_SLUG, CALC_DECIMO_ATUALIZADO } from './calculadora-decimo-terceiro.mjs';
import { paginaCalculadoraFgts, CALC_FGTS_SLUG, CALC_FGTS_ATUALIZADO } from './calculadora-fgts.mjs';
import { paginaCalculadoraNoturno, CALC_NOTURNO_SLUG, CALC_NOTURNO_ATUALIZADO } from './calculadora-adicional-noturno.mjs';
import { paginaSimuladorRural, SIMULADOR_RURAL_SLUG, SIMULADOR_RURAL_ATUALIZADO } from './simulador-rural.mjs';
import { paginaCalculadoraInss, CALC_INSS_SLUG, CALC_INSS_ATUALIZADO } from './calculadora-inss.mjs';
import { paginaCalculadoraAguaEnergia, CALC_AGUA_ENERGIA_SLUG, CALC_AGUA_ENERGIA_ATUALIZADO } from './calculadora-agua-energia.mjs';
import { paginaSimuladorBpc, SIMULADOR_BPC_SLUG, SIMULADOR_BPC_ATUALIZADO } from './simulador-bpc.mjs';
import { paginaMontadorEscala, MONTADOR_ESCALA_SLUG, MONTADOR_ESCALA_ATUALIZADO } from './montador-escala.mjs';
import { paginaFerramentas, FERRAMENTAS_SLUG, FERRAMENTAS_ATUALIZADO } from './ferramentas.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { Resvg } from '@resvg/resvg-js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT_DIR = path.join(ROOT, 'content', 'artigos');
const PUBLIC_IMG_DIR = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');
const FONTS_DIR = path.join(ROOT, 'scripts', 'fonts');

// O Netlify informa a URL principal do site na variável URL durante o build.
// SITE_URL_PUBLIC, quando definida no Netlify, tem prioridade: ela fixa o
// endereço oficial no canonical, no sitemap e no robots.txt mesmo quando o
// build roda num projeto com nome temporário (troca de conta) ou, no futuro,
// quando o site ganhar domínio próprio.
const SITE_URL = (process.env.SITE_URL_PUBLIC || process.env.URL || 'https://gabrielcostaadvogado.netlify.app').replace(/\/$/, '');

const SITE = {
  nome: 'Gabriel Costa Advogado',
  autor: 'Gabriel Costa',
  oab: 'OAB/BA 88.548',
  logo: `${SITE_URL}/assets/logo-gabriel-costa.png`,
  foto: `${SITE_URL}/assets/gabriel-costa.jpg`,
  avatar: '/assets/gabriel-costa-avatar.jpg', // recorte do rosto, usado nos círculos pequenos
  whatsapp: 'https://wa.me/5573982052016',
  telefone: '(73) 98205-2016',
  email: 'jgabrielcostasouza@gmail.com',
  instagram: 'https://www.instagram.com/gabrielcostaadvogado/',
  endereco: 'Avenida Beira Mar, Nº 45, Cidade Baixa, Camamu-BA',
};

const AREAS = {
  previdenciario: 'Direito Previdenciário',
  trabalhista: 'Direito do Trabalho',
  familia: 'Direito de Família',
  consumidor: 'Direito do Consumidor',
  civil: 'Direito Civil',
  sucessoes: 'Sucessões e Inventário',
  imobiliario: 'Direito Imobiliário',
  marcas: 'Marcas e Propriedade Intelectual',
};

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

// ---------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------
const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const dataExtenso = (iso) => {
  const [a, m, d] = iso.split('-').map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
};

const isoValida = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

// Frontmatter simples: linhas "chave: valor" entre dois "---".
function lerFrontmatter(texto, arquivo) {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${arquivo}: falta o cabeçalho entre "---" no início do arquivo.`);
  const dados = {};
  for (const linha of m[1].split(/\r?\n/)) {
    if (!linha.trim() || linha.trim().startsWith('#')) continue;
    const i = linha.indexOf(':');
    if (i === -1) throw new Error(`${arquivo}: linha inválida no cabeçalho: "${linha}"`);
    const chave = linha.slice(0, i).trim();
    let valor = linha.slice(i + 1).trim();
    if ((valor.startsWith('"') && valor.endsWith('"')) || (valor.startsWith("'") && valor.endsWith("'"))) {
      valor = valor.slice(1, -1);
    }
    dados[chave] = valor;
  }
  return { dados, corpo: m[2] };
}

// ---------------------------------------------------------------------
// Leitura e validação dos artigos
// ---------------------------------------------------------------------
function carregarArtigos() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const arquivos = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
  const artigos = [];
  const slugs = new Set();

  for (const arquivo of arquivos) {
    const bruto = fs.readFileSync(path.join(CONTENT_DIR, arquivo), 'utf8');
    const { dados, corpo } = lerFrontmatter(bruto, arquivo);

    // INCLUIR_RASCUNHOS=1 serve só para pré-visualizar no computador; o Netlify nunca usa.
    if (String(dados.rascunho).toLowerCase() === 'true' && process.env.INCLUIR_RASCUNHOS !== '1') {
      console.log(`  · rascunho ignorado: ${arquivo}`);
      continue;
    }

    const erros = [];
    for (const campo of ['titulo', 'descricao', 'data', 'area']) {
      if (!dados[campo]) erros.push(`campo obrigatório "${campo}" ausente`);
    }
    if (dados.data && !isoValida(dados.data)) erros.push(`"data" deve estar no formato AAAA-MM-DD (recebido: ${dados.data})`);
    if (dados.atualizado && !isoValida(dados.atualizado)) erros.push(`"atualizado" deve estar no formato AAAA-MM-DD`);
    if (dados.area && !AREAS[dados.area]) erros.push(`"area" deve ser uma destas: ${Object.keys(AREAS).join(', ')}`);
    if (dados.descricao && dados.descricao.length > 170) erros.push(`"descricao" tem ${dados.descricao.length} caracteres; use até 170 para não ser cortada no Google`);
    if (erros.length) throw new Error(`${arquivo}:\n   - ${erros.join('\n   - ')}`);

    const slug = slugify(dados.slug || arquivo.replace(/\.md$/, ''));
    if (slugs.has(slug)) throw new Error(`${arquivo}: o endereço "${slug}" já é usado por outro artigo.`);
    slugs.add(slug);

    // Markdown -> HTML, com id em cada H2 para o sumário.
    const sumario = [];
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
      const externo = /^https?:\/\//.test(href) && !href.startsWith(SITE_URL);
      return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ''}${externo ? ' target="_blank" rel="noopener"' : ''}>${texto}</a>`;
    };
    // Corpo do artigo não pode repetir o título como H1 (a página já tem um).
    const corpoLimpo = corpo.replace(/^\s*#\s+.+\n/, '');
    const html = marked.parse(corpoLimpo, { renderer, gfm: true });

    const palavras = corpoLimpo.replace(/[#>*_`\[\]()-]/g, ' ').split(/\s+/).filter(Boolean).length;

    artigos.push({
      slug,
      titulo: dados.titulo,
      descricao: dados.descricao,
      data: dados.data,
      atualizado: dados.atualizado || dados.data,
      area: dados.area,
      areaNome: AREAS[dados.area],
      imagem: dados.imagem || '',
      imagemAlt: dados.imagem_alt || dados.titulo,
      html,
      sumario,
      minutos: Math.max(1, Math.round(palavras / 200)),
      url: `${SITE_URL}/artigos/${slug}/`,
    });
  }

  artigos.sort((a, b) => b.data.localeCompare(a.data) || a.titulo.localeCompare(b.titulo));
  return artigos;
}

// ---------------------------------------------------------------------
// Capa automática (1200x675, 16:9) — aparece no Google e no WhatsApp
// ---------------------------------------------------------------------
function quebrarLinhas(texto, maxChars) {
  const palavras = texto.split(/\s+/);
  const linhas = [];
  let atual = '';
  for (const p of palavras) {
    if ((atual + ' ' + p).trim().length > maxChars && atual) {
      linhas.push(atual);
      atual = p;
    } else {
      atual = (atual + ' ' + p).trim();
    }
  }
  if (atual) linhas.push(atual);
  return linhas;
}

function gerarCapa(artigo, destino) {
  let tamanho = 64;
  let maxChars = 30;
  let linhas = quebrarLinhas(artigo.titulo, maxChars);
  if (linhas.length > 4) { tamanho = 52; maxChars = 38; linhas = quebrarLinhas(artigo.titulo, maxChars); }
  if (linhas.length > 5) { linhas = linhas.slice(0, 5); linhas[4] = linhas[4].replace(/\s*\S*$/, '…'); }
  const alturaLinha = tamanho * 1.18;
  const yInicial = 337 - ((linhas.length - 1) * alturaLinha) / 2 + tamanho * 0.1;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b2119"/><stop offset="1" stop-color="#16382b"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <circle cx="1130" cy="600" r="260" fill="#c9a45c" fill-opacity="0.07"/>
  <circle cx="60" cy="40" r="180" fill="#FFFFFF" fill-opacity="0.03"/>
  <rect x="80" y="80" width="6" height="515" fill="#c9a45c"/>
  <text x="120" y="128" font-family="Inter" font-weight="600" font-size="22" letter-spacing="4" fill="#dfbb78">${esc(artigo.areaNome.toUpperCase())}</text>
  ${linhas.map((l, i) => `<text x="120" y="${(yInicial + i * alturaLinha).toFixed(1)}" font-family="Playfair Display" font-weight="700" font-size="${tamanho}" fill="#f4f1e9">${esc(l)}</text>`).join('\n  ')}
  <text x="120" y="560" font-family="Playfair Display" font-weight="700" font-size="30" fill="#f4f1e9">Gabriel Costa</text>
  <text x="120" y="592" font-family="Inter" font-weight="400" font-size="20" letter-spacing="2" fill="#dfbb78">ADVOGADO · ${esc(SITE.oab)}</text>
</svg>`;

  const resvg = new Resvg(svg, {
    font: {
      fontFiles: fs.readdirSync(FONTS_DIR).map((f) => path.join(FONTS_DIR, f)),
      loadSystemFonts: false,
      defaultFontFamily: 'Inter',
    },
    fitTo: { mode: 'width', value: 1200 },
  });
  fs.writeFileSync(destino, resvg.render().asPng());
}

// ---------------------------------------------------------------------
// Layout comum (cabeçalho, rodapé, estilos) — alinhado ao novo padrão visual
// ---------------------------------------------------------------------
const CSS = `
:root{--paper:#f4f1e9;--wash:#eee9e0;--card:#f8f5ee;--ink:#0b2119;--green:#16382b;--gold:#c9a45c;--gold-d:#856024;--gold-b:#ae8240;--border:#d6c8ad;--muted:#4c5851;--serif:'Cormorant Garamond',Georgia,serif;--sans:'Montserrat',system-ui,sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.7;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}img{max-width:100%;height:auto}
.wrap{max-width:1200px;margin:0 auto;padding:0 22px}
.gc-header{background:var(--ink);position:sticky;top:0;z-index:50;min-height:76px;display:flex;align-items:center}
.gc-header .wrap{width:100%;max-width:1440px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 24px}
.gc-brand{display:inline-flex;align-items:center;gap:14px;min-width:0;color:#f8f4ea;font-family:var(--serif);text-decoration:none}
.gc-brand>span{color:#dfbb78;font-size:40px;letter-spacing:-.13em;line-height:1;padding-right:15px;border-right:1px solid #b68b50}
.gc-brand strong{font-size:15px;letter-spacing:.08em;text-transform:uppercase;font-weight:600;white-space:nowrap}
.gc-brand i{color:#dfbb78;font-style:normal;margin:0 3px}
.gc-nav{display:flex;align-items:center;gap:16px}
.gc-nav a{color:#f2efe9;font-family:var(--serif);font-size:17px;white-space:nowrap;transition:color .15s}
.gc-nav a:hover,.gc-nav a.on{color:#e0c27a}
.gc-nav .gc-nav-ig{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border:1px solid rgba(197,160,89,.6);border-radius:14px 0 14px 0;color:#e0c27a;font-family:var(--sans);font-size:12px;font-weight:600}
.gc-nav .gc-nav-ig:hover{background:rgba(197,160,89,.18);color:#fff}
.gc-nav .gc-nav-cta{background:#d9b779;color:var(--ink)!important;padding:9px 18px;border-radius:5px;font-family:var(--serif);font-size:16px;font-weight:600}
.gc-nav .gc-nav-cta:hover{background:#e5c890}
.gc-mob-btn{display:none;background:none;border:0;color:#dfbb78;font-size:26px;line-height:1;cursor:pointer;padding:6px}
.gc-mob-drawer{display:none;background:var(--ink);border-top:1px solid #16382b;padding:16px 24px 22px}
.gc-mob-drawer.open{display:flex;flex-direction:column;gap:10px}
.gc-mob-drawer a{color:#f2efe9;padding:8px 0;border-bottom:1px solid #16382b;font-size:15px}
.gc-mob-drawer a.on{color:#dfbb78;font-weight:600}
.gc-mob-drawer a.gc-nav-cta{background:#d9b779;color:var(--ink);text-align:center;border:0;border-radius:5px;padding:11px;font-weight:700;margin-top:6px}
@media(max-width:1120px){.gc-nav{display:none}.gc-mob-btn{display:block}.gc-brand strong{font-size:13px}}
.page-hero{background:var(--wash);border-bottom:1px solid var(--border);padding:40px 0 34px;text-align:center}
.page-hero .eyebrow{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#795d2e}
.page-hero h1{font-family:var(--serif);color:var(--ink);font-size:clamp(38px,5vw,58px);font-weight:700;line-height:1.02;margin:10px 0 12px}
.page-hero h1:after{content:"";display:block;width:36px;height:2px;background:var(--gold-b);margin:10px auto 0}
.page-hero p{color:#34423a;max-width:640px;margin:0 auto;font-size:15px;line-height:1.6}
.topbar{padding:24px 0 0}
.back-home{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--green);border-bottom:1px solid var(--gold);padding-bottom:3px}
.back-home:hover{color:var(--gold-d)}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 24px}
.filters a{font-size:12px;font-weight:600;border:1px solid var(--border);background:transparent;border-radius:5px;padding:8px 14px;color:var(--ink)}
.filters a.on,.filters a:hover{background:var(--ink);color:#f8f4ea;border-color:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,310px),1fr));gap:18px;margin:0 0 56px}
.card{background:var(--card);border:1px solid var(--border);border-radius:8px;overflow:hidden;display:flex;flex-direction:column;transition:border-color .2s,transform .2s}
.card:hover{border-color:var(--gold);transform:translateY(-2px)}
.card img{aspect-ratio:16/9;object-fit:cover;width:100%;display:block}
.card div{padding:18px 20px 20px;display:flex;flex-direction:column;flex:1}
.card span{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-d)}
.card h3{font-family:var(--serif);font-size:24px;font-weight:700;line-height:1.15;color:var(--ink);margin:6px 0 8px}
.card:hover h3{color:var(--gold-d)}
.card p{font-size:13.5px;line-height:1.55;color:#34423a;margin:0;flex:1}
.card time{display:block;font-size:12px;color:#5f6b64;margin-top:14px}
.crumbs{font-size:12.5px;color:#5f6b64;margin:24px 0 18px}
.crumbs a:hover{color:var(--gold-d);text-decoration:underline}
.hero{max-width:780px;margin:0 auto;padding:0 0 8px}
.tag{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:#795d2e;background:var(--wash);border:1px solid var(--border);border-radius:5px;padding:5px 11px}
.hero h1{font-family:var(--serif);color:var(--ink);font-size:clamp(32px,5vw,48px);font-weight:700;line-height:1.08;margin:14px 0 12px}
.lead{font-size:16.5px;line-height:1.55;color:#34423a;margin:0 0 16px}
.meta{font-size:12.5px;color:var(--muted);display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:12px 0}
.meta img{width:34px;height:34px;border-radius:50%;object-fit:cover;border:1px solid var(--gold)}
.cover{max-width:780px;margin:22px auto 0;border-radius:8px;overflow:hidden;border:1px solid var(--border)}
.cover img{display:block;width:100%}
.layout{max-width:780px;margin:0 auto;padding-bottom:36px}
.toc{background:var(--card);border:1px solid var(--border);border-left:3px solid var(--gold);border-radius:8px;padding:16px 20px;margin:24px 0;font-size:14px}
.toc strong{font-family:var(--serif);color:var(--ink);font-size:20px}
.toc ol{margin:8px 0 0;padding-left:18px}.toc li{margin:4px 0}.toc a{color:var(--green)}.toc a:hover{color:var(--gold-d);text-decoration:underline}
.content{font-size:16px;line-height:1.72;color:#26312c}
.content h2{font-family:var(--serif);color:var(--ink);font-size:clamp(26px,3.4vw,34px);font-weight:700;line-height:1.15;margin:34px 0 10px;scroll-margin-top:90px}
.content h2:after{content:"";display:block;width:28px;height:2px;background:var(--gold-b);margin-top:6px}
.content h3{font-family:var(--serif);color:var(--green);font-size:23px;font-weight:700;margin:24px 0 8px}
.content p{margin:0 0 16px}
.content ul,.content ol{padding-left:22px;margin:0 0 18px}.content li{margin:6px 0}
.content blockquote{margin:22px 0;padding:14px 18px;background:var(--card);border:1px solid var(--border);border-left:3px solid var(--gold);border-radius:0 8px 8px 0;font-size:14.5px;color:#34423a}
.content blockquote p:last-child{margin:0}
.content table{width:100%;border-collapse:collapse;font-size:14.5px;margin:14px 0 22px;background:var(--card)}
.content th,.content td{border:1px solid var(--border);padding:10px 12px;text-align:left;vertical-align:top}
.content th{background:var(--ink);color:var(--paper);font-weight:600}
.content a{color:var(--gold-d);font-weight:600;text-decoration:underline}
.content a.btn{display:inline-block;background:var(--green);color:#fff!important;text-decoration:none;font-weight:600;border-radius:5px;padding:12px 22px!important;font-size:14px!important}
.content a.btn:hover{background:#22513d}
.content hr{border:0;border-top:1px solid var(--border);margin:30px 0}
.note{font-size:13.5px;color:var(--muted);background:var(--wash);border:1px solid var(--border);border-radius:8px;padding:12px 16px;margin:28px 0}
.author{display:flex;gap:18px;align-items:flex-start;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:20px;margin:24px 0}
.author img{width:82px;height:82px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);flex-shrink:0}
.author-label{display:block;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-d);margin-bottom:2px}
.author b{font-family:var(--serif);font-size:24px;color:var(--ink)}
.author p{margin:4px 0 0;font-size:14px;line-height:1.55;color:#34423a}
.author .author-links{margin-top:8px}
.author .author-links a{color:var(--gold-d);font-weight:600}
@media(max-width:560px){.author{flex-direction:column;align-items:center;text-align:center}}
.cta{background:var(--ink);color:var(--paper);border-radius:8px;padding:30px 24px;text-align:center;margin:28px 0}
.cta h2{font-family:var(--serif);color:#fff;font-size:clamp(26px,3.5vw,34px);font-weight:700;margin:0 0 8px}
.cta p{margin:0 auto 18px;max-width:540px;color:#d9d4c7;font-size:14.5px}
.cta .btn{display:inline-block;background:#d9b779;color:var(--ink)!important;font-weight:700;font-size:14px;padding:13px 22px;border-radius:5px}
.cta .btn:hover{background:#e5c890}
.back-links{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:22px;padding-top:16px;border-top:1px solid var(--border);font-size:13.5px;font-weight:600;color:var(--green)}
.back-links a:hover{color:var(--gold-d)}
.related{margin-top:28px;padding-top:28px;border-top:1px solid var(--border)}
.related h2{font-family:var(--serif);color:var(--ink);font-size:32px;font-weight:700;margin:0 0 18px}
.related h2:after{content:"";display:block;width:31px;height:2px;background:var(--gold-b);margin-top:6px}
.empty{background:var(--card);border:1px dashed var(--border);border-radius:8px;padding:40px;text-align:center;color:var(--muted);margin:30px 0 60px}
footer{background:var(--ink);color:#e9e4d8;font-size:13.5px;padding:34px 0;margin-top:20px;border-top:2px solid var(--gold)}
footer .wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px}
footer a{color:#dfbb78}footer a:hover{color:#fff;text-decoration:underline}
footer b{color:#fff;font-family:var(--serif);font-size:20px;display:block;margin-bottom:6px}
iframe#nl-badge-frame{display:none!important}
`;

function head({ titulo, descricao, url, imagem, tipo = 'website', jsonld = [], extra = '' }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${esc(url)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:locale" content="pt_BR">
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="${esc(SITE.nome)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(imagem)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="application/rss+xml" title="Artigos — ${esc(SITE.nome)}" href="${SITE_URL}/artigos/feed.xml">
<link rel="icon" href="/assets/logo-gabriel-costa.png">
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-01W1MTQFV9"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-01W1MTQFV9');
  try {
    var k = 'gca_analytics_data_v1';
    var d = JSON.parse(localStorage.getItem(k) || '{"events":[]}');
    d.events = d.events || [];
    var isMobile = /Mobile|Android|iP(hone|od)/.test(navigator.userAgent);
    d.events.push({
      id: 'ev_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      timestamp: Date.now(),
      type: 'pageview',
      target: 'Artigo: ' + ${JSON.stringify(titulo)},
      path: location.pathname,
      referrer: document.referrer ? (document.referrer.indexOf('google') > -1 ? 'Google' : document.referrer.indexOf('instagram') > -1 ? 'Instagram' : 'Outro') : 'Direto',
      device: isMobile ? 'mobile' : 'desktop'
    });
    if (d.events.length > 1000) d.events = d.events.slice(-1000);
    localStorage.setItem(k, JSON.stringify(d));
  } catch(e){}
</script>
<script>
// Medição de contatos: cada clique em WhatsApp / telefone / e-mail / Instagram vira
// um evento no GA4. WhatsApp = "generate_lead" (marque como evento-chave no GA4).
document.addEventListener('click', function (ev) {
  try {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var canal = h.indexOf('wa.me') > -1 || h.indexOf('api.whatsapp.com') > -1 ? 'whatsapp'
      : h.indexOf('tel:') === 0 ? 'phone'
      : h.indexOf('mailto:') === 0 ? 'email'
      : h.indexOf('instagram.com') > -1 ? 'instagram' : '';
    if (!canal) return;
    var local = a.closest('.cta') ? 'CTA do artigo' : a.closest('footer') ? 'Rodapé' : a.closest('header') ? 'Topo' : 'Corpo do texto';
    var origem = location.pathname.indexOf('/artigos/') === 0 && location.pathname !== '/artigos/' ? 'artigo' : 'site';
    if (window.gtag) {
      gtag('event', canal === 'whatsapp' ? 'generate_lead' : 'contact_click', {
        event_category: canal,
        event_label: local + ' · ' + location.pathname,
        link_local: local,
        lead_source: origem,
        page_path: location.pathname,
        transport_type: 'beacon'
      });
    }
    var k = 'gca_analytics_data_v1';
    var d = JSON.parse(localStorage.getItem(k) || '{"events":[]}');
    d.events = d.events || [];
    var nomes = { whatsapp: 'WhatsApp', phone: 'Telefone', email: 'E-mail', instagram: 'Instagram' };
    d.events.push({
      id: 'cl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      timestamp: Date.now(),
      type: 'click',
      target: 'Conversão: ' + nomes[canal] + ' (' + local + ')',
      path: location.pathname,
      referrer: document.referrer ? (document.referrer.indexOf('google') > -1 ? 'Google' : document.referrer.indexOf('instagram') > -1 ? 'Instagram' : 'Outro') : 'Direto',
      device: /Mobile|Android|iP(hone|od)/.test(navigator.userAgent) ? 'mobile' : 'desktop'
    });
    if (d.events.length > 1000) d.events = d.events.slice(-1000);
    localStorage.setItem(k, JSON.stringify(d));
  } catch (e) {}
}, true);
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,500&display=swap" rel="stylesheet">
<style>${CSS.replace(/\n/g, '')}</style>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
${extra}
</head>`;
}

function topo(ativo = '') {
  return `<header class="gc-header"><div class="wrap">
  <a class="gc-brand" href="/"><span aria-hidden="true">GC</span><strong>Gabriel Costa <i>|</i> Advogado</strong></a>
  <nav class="gc-nav" aria-label="Navegação principal">
    <a href="/#about">Sobre Mim</a>
    <a href="/#services">Áreas de Atuação</a>
    <a href="/#coverage">Onde Atendo</a>
    <a href="/#faq">Perguntas</a>
    <a href="/#contact">Contato</a>
    <a href="/artigos/"${ativo === 'artigos' ? ' class="on"' : ''}>Artigos</a>
    <a href="/ferramentas/"${ativo === 'ferramentas' || ativo === 'calculadora' ? ' class="on"' : ''}>Ferramentas</a>
    <a class="gc-nav-ig" href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>
    <a class="gc-nav-cta" href="${SITE.whatsapp}" target="_blank" rel="noopener">Fale Comigo</a>
  </nav>
  <button class="gc-mob-btn" type="button" aria-label="Abrir menu" onclick="var d=document.getElementById('gc-mob-drawer');d.classList.toggle('open')">☰</button>
</div></header>
<div id="gc-mob-drawer" class="gc-mob-drawer">
  <a href="/#about">Sobre Mim</a>
  <a href="/#services">Áreas de Atuação</a>
  <a href="/#coverage">Onde Atendo</a>
  <a href="/#faq">Perguntas</a>
  <a href="/#contact">Contato</a>
  <a href="/artigos/"${ativo === 'artigos' ? ' class="on"' : ''}>Artigos</a>
  <a href="/ferramentas/"${ativo === 'ferramentas' || ativo === 'calculadora' ? ' class="on"' : ''}>Ferramentas</a>
  <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram @gabrielcostaadvogado</a>
  <a class="gc-nav-cta" href="${SITE.whatsapp}" target="_blank" rel="noopener">Fale Comigo</a>
</div>`;
}

function rodape() {
  return `<footer><div class="wrap">
  <div><b>Gabriel Costa Advogado</b>${esc(SITE.oab)}<br>${esc(SITE.endereco)}</div>
  <div>WhatsApp: <a href="${SITE.whatsapp}" target="_blank" rel="noopener">${esc(SITE.telefone)}</a><br>E-mail: <a href="mailto:${SITE.email}">${esc(SITE.email)}</a><br>Instagram: <a href="${SITE.instagram}" target="_blank" rel="noopener">@gabrielcostaadvogado</a></div>
  <div><a href="/">Página inicial</a><br><a href="/artigos/">Artigos</a><br><a href="/ferramentas/">Ferramentas</a><br><a href="/artigos/feed.xml">Feed RSS</a></div>
</div></footer>`;
}

function cardAutor() {
  return `<section class="author">
        <img src="${esc(SITE.avatar)}" alt="Gabriel Costa, advogado" width="82" height="82">
        <div><span class="author-label">Sobre o autor</span><b>Gabriel Costa</b><p>Advogado (${esc(SITE.oab)}), pós-graduado em Direito Previdenciário e em Direito das Famílias e Sucessões. Foi aprovado em dois concursos públicos federais para Tribunais Regionais do Trabalho e tem artigos publicados em revistas jurídicas. Atua em Direito Civil, Previdenciário, Trabalhista e Registro de Marcas, com escritório em Camamu/BA e atendimento presencial e on-line.</p><p class="author-links"><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram @gabrielcostaadvogado</a></p></div>
      </section>`;
}

function card(a) {
  return `<a class="card" href="/artigos/${a.slug}/">
  <img src="${esc(a.imagemSrc)}" alt="${esc(a.imagemAlt)}" loading="lazy" width="1200" height="675">
  <div><span>${esc(a.areaNome)}</span><h3>${esc(a.titulo)}</h3><p>${esc(a.descricao)}</p><time datetime="${a.data}">${dataExtenso(a.data)}</time></div>
</a>`;
}

// ---------------------------------------------------------------------
// Página de cada artigo
// ---------------------------------------------------------------------
function paginaArtigo(a, todos) {
  const relacionados = [
    ...todos.filter((o) => o.slug !== a.slug && o.area === a.area),
    ...todos.filter((o) => o.slug !== a.slug && o.area !== a.area),
  ].slice(0, 3);

  const waTexto = `Olá, Dr. Gabriel! Li o artigo "${a.titulo}" no seu site e gostaria de conversar sobre o meu caso.`;
  const waLink = `${SITE.whatsapp}?text=${encodeURIComponent(waTexto)}`;

  const autor = {
    '@type': 'Person',
    name: SITE.autor,
    jobTitle: 'Advogado',
    url: `${SITE_URL}/`,
    image: SITE.foto,
    sameAs: [SITE.instagram],
  };

  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: a.titulo,
      description: a.descricao,
      image: [a.imagemUrl],
      datePublished: `${a.data}T08:00:00-03:00`,
      dateModified: `${a.atualizado}T08:00:00-03:00`,
      inLanguage: 'pt-BR',
      articleSection: a.areaNome,
      mainEntityOfPage: { '@type': 'WebPage', '@id': a.url },
      url: a.url,
      author: autor,
      publisher: {
        '@type': 'LegalService',
        name: SITE.nome,
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: SITE.logo },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Artigos', item: `${SITE_URL}/artigos/` },
        { '@type': 'ListItem', position: 3, name: a.titulo, item: a.url },
      ],
    },
  ];

  const extra = `<meta property="article:published_time" content="${a.data}T08:00:00-03:00">
<meta property="article:modified_time" content="${a.atualizado}T08:00:00-03:00">
<meta property="article:section" content="${esc(a.areaNome)}">`;

  return `${head({ titulo: `${a.titulo} | ${SITE.nome}`, descricao: a.descricao, url: a.url, imagem: a.imagemUrl, tipo: 'article', jsonld, extra })}
<body>
${topo('artigos')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/artigos/">Artigos</a> › <a href="/artigos/?area=${a.area}">${esc(a.areaNome)}</a></nav>
  <article>
    <header class="hero">
      <a class="tag" href="/artigos/?area=${a.area}">${esc(a.areaNome)}</a>
      <h1>${esc(a.titulo)}</h1>
      <p class="lead">${esc(a.descricao)}</p>
      <div class="meta">
        <img src="${esc(SITE.avatar)}" alt="Foto de Gabriel Costa" width="34" height="34">
        <span>Por <strong>${esc(SITE.autor)}</strong> · ${esc(SITE.oab)}</span>
        <span>Publicado em <time datetime="${a.data}">${dataExtenso(a.data)}</time></span>
        ${a.atualizado !== a.data ? `<span>Atualizado em <time datetime="${a.atualizado}">${dataExtenso(a.atualizado)}</time></span>` : ''}
        <span>${a.minutos} min de leitura</span>
      </div>
    </header>
    <figure class="cover"><img src="${esc(a.imagemSrc)}" alt="${esc(a.imagemAlt)}" width="1200" height="675"></figure>
    <div class="layout">
      ${a.sumario.length >= 3 ? `<nav class="toc" aria-label="Sumário"><strong>Neste artigo</strong><ol>${a.sumario.map((s) => `<li><a href="#${s.id}">${esc(s.texto)}</a></li>`).join('')}</ol></nav>` : ''}
      <div class="content">
${a.html}
      </div>
      <p class="note">Este conteúdo tem caráter exclusivamente informativo e não substitui a análise individual do seu caso por um advogado.</p>
      ${cardAutor()}
      <section class="cta">
        <h2>Ficou com alguma dúvida sobre o seu caso?</h2>
        <p>Cada situação tem detalhes próprios. Fale com o escritório e receba uma orientação sobre o seu caso.</p>
        <a class="btn" href="${esc(waLink)}" target="_blank" rel="noopener">Conversar pelo WhatsApp</a>
      </section>
      <div class="back-links">
        <a href="/artigos/">← Todos os artigos</a>
        <a href="/">Voltar para a página inicial →</a>
      </div>
    </div>
  </article>
  ${relacionados.length ? `<section class="related"><h2>Leia também</h2><div class="cards">${relacionados.map(card).join('')}</div></section>` : ''}
</main>
${rodape()}
</body>
</html>`;
}

// ---------------------------------------------------------------------
// Página /artigos/ (lista com filtro por área)
// ---------------------------------------------------------------------
function paginaLista(artigos) {
  const areasUsadas = [...new Set(artigos.map((a) => a.area))];
  const url = `${SITE_URL}/artigos/`;
  const descricao = 'Artigos do advogado Gabriel Costa sobre INSS e aposentadoria, direitos trabalhistas, família, divórcio e direito do consumidor, em linguagem simples.';
  const jsonld = [{
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Artigos | ${SITE.nome}`,
    description: descricao,
    url,
    inLanguage: 'pt-BR',
    hasPart: artigos.map((a) => ({ '@type': 'BlogPosting', headline: a.titulo, url: a.url, datePublished: a.data })),
  }];

  // Filtro por área via ?area= (o HTML completo já traz todos os links para o Google).
  const filtroJs = `<script>(function(){var p=new URLSearchParams(location.search).get('area');if(!p)return;var n=0;document.querySelectorAll('.cards .card').forEach(function(c){var ok=c.getAttribute('data-area')===p;c.style.display=ok?'':'none';if(ok)n++;});document.querySelectorAll('.filters a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-area')===p);});})();</script>`;

  return `${head({ titulo: `Artigos jurídicos | ${SITE.nome}`, descricao, url, imagem: SITE.foto, jsonld })}
<body>
${topo('artigos')}
<section class="page-hero"><div class="wrap">
  <span class="eyebrow">Conteúdo Jurídico</span>
  <h1>Artigos</h1>
  <p>Explicações claras sobre os seus direitos: INSS e aposentadoria, trabalho, família, consumidor e registro de marcas.</p>
</div></section>
<main class="wrap">
  <div class="topbar"><a class="back-home" href="/">← Voltar para o início</a></div>
  ${artigos.length ? `
  <div class="filters" aria-label="Filtrar por área">
    <a href="/artigos/" data-area="" class="on">Todos</a>
    ${areasUsadas.map((ar) => `<a href="/artigos/?area=${ar}" data-area="${ar}">${esc(AREAS[ar])}</a>`).join('\n    ')}
  </div>
  <div class="cards">
    ${artigos.map((a) => card(a).replace('<a class="card"', `<a class="card" data-area="${a.area}"`)).join('\n    ')}
  </div>` : `<div class="empty">Os primeiros artigos estão sendo preparados. Volte em breve.</div>`}
</main>
${rodape()}
${filtroJs}
</body>
</html>`;
}

// ---------------------------------------------------------------------
// Sitemap, robots, feed, índice JSON
// ---------------------------------------------------------------------
const NOVAS_TRABALHISTAS = () => [
  [CALC_FERIAS_SLUG, CALC_FERIAS_ATUALIZADO, 'Calculadora de férias', paginaCalculadoraFerias],
  [CALC_DECIMO_SLUG, CALC_DECIMO_ATUALIZADO, 'Calculadora de 13º salário', paginaCalculadoraDecimo],
  [CALC_FGTS_SLUG, CALC_FGTS_ATUALIZADO, 'Calculadora de FGTS em atraso', paginaCalculadoraFgts],
  [CALC_NOTURNO_SLUG, CALC_NOTURNO_ATUALIZADO, 'Calculadora de adicional noturno', paginaCalculadoraNoturno],
  [SIMULADOR_RURAL_SLUG, SIMULADOR_RURAL_ATUALIZADO, 'Aposentadoria e salário-maternidade rural', paginaSimuladorRural, 'Direito Previdenciário'],
];

function sitemap(artigos) {
  const urls = [`  <url><loc>${SITE_URL}/</loc></url>`];
  if (artigos.length) {
    const maisRecente = artigos.map((a) => a.atualizado).sort().at(-1);
    urls.push(`  <url><loc>${SITE_URL}/artigos/</loc><lastmod>${maisRecente}</lastmod></url>`);
  } else {
    urls.push(`  <url><loc>${SITE_URL}/artigos/</loc></url>`);
  }
  urls.push(`  <url><loc>${SITE_URL}/${FERRAMENTAS_SLUG}/</loc><lastmod>${FERRAMENTAS_ATUALIZADO}</lastmod></url>`);
  urls.push(`  <url><loc>${SITE_URL}/${CALC_SLUG}/</loc><lastmod>${CALC_ATUALIZADO}</lastmod></url>`);
  urls.push(`  <url><loc>${SITE_URL}/${CALC_SEGURO_SLUG}/</loc><lastmod>${CALC_SEGURO_ATUALIZADO}</lastmod></url>`);
  for (const [slug, atualizado] of NOVAS_TRABALHISTAS()) urls.push(`  <url><loc>${SITE_URL}/${slug}/</loc><lastmod>${atualizado}</lastmod></url>`);
  urls.push(`  <url><loc>${SITE_URL}/${CALC_INSS_SLUG}/</loc><lastmod>${CALC_INSS_ATUALIZADO}</lastmod></url>`);
  urls.push(`  <url><loc>${SITE_URL}/${CALC_AGUA_ENERGIA_SLUG}/</loc><lastmod>${CALC_AGUA_ENERGIA_ATUALIZADO}</lastmod></url>`);
  urls.push(`  <url><loc>${SITE_URL}/${SIMULADOR_BPC_SLUG}/</loc><lastmod>${SIMULADOR_BPC_ATUALIZADO}</lastmod></url>`);
  urls.push(`  <url><loc>${SITE_URL}/${MONTADOR_ESCALA_SLUG}/</loc><lastmod>${MONTADOR_ESCALA_ATUALIZADO}</lastmod></url>`);
  for (const a of artigos) urls.push(`  <url><loc>${a.url}</loc><lastmod>${a.atualizado}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

function robots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

function feed(artigos) {
  const itens = artigos.slice(0, 30).map((a) => `  <item>
    <title>${esc(a.titulo)}</title>
    <link>${a.url}</link>
    <guid isPermaLink="true">${a.url}</guid>
    <pubDate>${new Date(`${a.data}T11:00:00Z`).toUTCString()}</pubDate>
    <category>${esc(a.areaNome)}</category>
    <description>${esc(a.descricao)}</description>
  </item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Artigos — ${esc(SITE.nome)}</title>
  <link>${SITE_URL}/artigos/</link>
  <atom:link href="${SITE_URL}/artigos/feed.xml" rel="self" type="application/rss+xml"/>
  <description>Artigos jurídicos do advogado Gabriel Costa (${esc(SITE.oab)}).</description>
  <language>pt-BR</language>
${itens}
</channel>
</rss>
`;
}

// ---------------------------------------------------------------------
// Execução
// ---------------------------------------------------------------------
function main() {
  if (!fs.existsSync(DIST)) throw new Error('Pasta dist/ não encontrada. Rode "vite build" antes.');
  console.log(`\n▶ Gerando artigos para ${SITE_URL}`);

  const artigos = carregarArtigos();
  const pastaArtigos = path.join(DIST, 'artigos');
  fs.mkdirSync(pastaArtigos, { recursive: true });

  for (const a of artigos) {
    const pasta = path.join(pastaArtigos, a.slug);
    fs.mkdirSync(pasta, { recursive: true });
    if (a.imagem) {
      // Imagem própria: URL completa ou caminho dentro de public/ (ex.: /artigos/img/foto.jpg)
      if (!/^https?:\/\//.test(a.imagem) && !fs.existsSync(path.join(PUBLIC_IMG_DIR, a.imagem))) {
        throw new Error(`${a.slug}: imagem "${a.imagem}" não encontrada em public/.`);
      }
      a.imagemUrl = /^https?:\/\//.test(a.imagem) ? a.imagem : `${SITE_URL}${a.imagem.startsWith('/') ? '' : '/'}${a.imagem}`;
    } else {
      gerarCapa(a, path.join(pasta, 'capa.png'));
      a.imagemUrl = `${SITE_URL}/artigos/${a.slug}/capa.png`;
    }
    // Nas tags <img> usa caminho relativo (funciona em qualquer domínio/pré-visualização).
    a.imagemSrc = a.imagemUrl.startsWith(SITE_URL) ? a.imagemUrl.slice(SITE_URL.length) : a.imagemUrl;
  }

  for (const a of artigos) {
    fs.writeFileSync(path.join(pastaArtigos, a.slug, 'index.html'), paginaArtigo(a, artigos));
    console.log(`  ✓ /artigos/${a.slug}/`);
  }

  fs.writeFileSync(path.join(pastaArtigos, 'index.html'), paginaLista(artigos));
  fs.writeFileSync(path.join(pastaArtigos, 'index.json'), JSON.stringify(artigos.map((a) => ({
    slug: a.slug, titulo: a.titulo, descricao: a.descricao, data: a.data, area: a.area, areaNome: a.areaNome, imagem: a.imagemSrc,
  }))));
  fs.writeFileSync(path.join(pastaArtigos, 'feed.xml'), feed(artigos));
  const publicados = new Set(artigos.map((a) => a.slug)); // as calculadoras só criam link para artigo publicado
  fs.mkdirSync(path.join(DIST, CALC_SLUG), { recursive: true });
  gerarCapa({ titulo: 'Calculadora trabalhista', areaNome: 'Direito do Trabalho' }, path.join(DIST, CALC_SLUG, 'capa.png'));
  fs.writeFileSync(path.join(DIST, CALC_SLUG, 'index.html'), paginaCalculadora({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc, publicados }));
  console.log(`  ✓ /${CALC_SLUG}/`);

  fs.mkdirSync(path.join(DIST, CALC_SEGURO_SLUG), { recursive: true });
  gerarCapa({ titulo: 'Calculadora de seguro-desemprego', areaNome: 'Direito do Trabalho' }, path.join(DIST, CALC_SEGURO_SLUG, 'capa.png'));
  fs.writeFileSync(path.join(DIST, CALC_SEGURO_SLUG, 'index.html'), paginaCalculadoraSeguro({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc, publicados }));
  console.log(`  ✓ /${CALC_SEGURO_SLUG}/`);

  for (const [slug, , titulo, pagina, areaNome = 'Direito do Trabalho'] of NOVAS_TRABALHISTAS()) {
    fs.mkdirSync(path.join(DIST, slug), { recursive: true });
    gerarCapa({ titulo, areaNome }, path.join(DIST, slug, 'capa.png'));
    fs.writeFileSync(path.join(DIST, slug, 'index.html'), pagina({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc, publicados }));
    console.log(`  ✓ /${slug}/`);
  }

  fs.mkdirSync(path.join(DIST, CALC_INSS_SLUG), { recursive: true });
  gerarCapa({ titulo: 'Simulador de aposentadoria', areaNome: 'Direito Previdenciário' }, path.join(DIST, CALC_INSS_SLUG, 'capa.png'));
  fs.writeFileSync(path.join(DIST, CALC_INSS_SLUG, 'index.html'), paginaCalculadoraInss({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }));
  console.log(`  ✓ /${CALC_INSS_SLUG}/`);

  fs.mkdirSync(path.join(DIST, CALC_AGUA_ENERGIA_SLUG), { recursive: true });
  gerarCapa({ titulo: 'Conta de água e energia', areaNome: 'Direito do Consumidor' }, path.join(DIST, CALC_AGUA_ENERGIA_SLUG, 'capa.png'));
  fs.writeFileSync(path.join(DIST, CALC_AGUA_ENERGIA_SLUG, 'index.html'), paginaCalculadoraAguaEnergia({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }));
  console.log(`  ✓ /${CALC_AGUA_ENERGIA_SLUG}/`);

  fs.mkdirSync(path.join(DIST, SIMULADOR_BPC_SLUG), { recursive: true });
  gerarCapa({ titulo: 'Simulador de deficiência para o BPC', areaNome: 'Direito Previdenciário' }, path.join(DIST, SIMULADOR_BPC_SLUG, 'capa.png'));
  fs.writeFileSync(path.join(DIST, SIMULADOR_BPC_SLUG, 'index.html'), paginaSimuladorBpc({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }));
  console.log(`  ✓ /${SIMULADOR_BPC_SLUG}/`);

  fs.mkdirSync(path.join(DIST, MONTADOR_ESCALA_SLUG), { recursive: true });
  gerarCapa({ titulo: 'Montador de Escala 5x2 para empresas', areaNome: 'Direito do Trabalho' }, path.join(DIST, MONTADOR_ESCALA_SLUG, 'capa.png'));
  fs.writeFileSync(path.join(DIST, MONTADOR_ESCALA_SLUG, 'index.html'), paginaMontadorEscala({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }));
  console.log(`  ✓ /${MONTADOR_ESCALA_SLUG}/`);

  fs.mkdirSync(path.join(DIST, FERRAMENTAS_SLUG), { recursive: true });
  gerarCapa({ titulo: 'Ferramentas gratuitas', areaNome: 'Trabalhista · Previdenciário · Consumidor' }, path.join(DIST, FERRAMENTAS_SLUG, 'capa.png'));
  fs.writeFileSync(path.join(DIST, FERRAMENTAS_SLUG, 'index.html'), paginaFerramentas({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }));
  console.log(`  ✓ /${FERRAMENTAS_SLUG}/`);

  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap(artigos));
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robots());

  console.log(`✔ ${artigos.length} artigo(s) publicado(s). Sitemap e robots.txt atualizados.\n`);
}

export { head, topo, rodape, cardAutor, SITE, SITE_URL, esc };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error(`\n✖ ERRO AO GERAR ARTIGOS:\n   ${e.message}\n`);
    process.exit(1);
  }
}
