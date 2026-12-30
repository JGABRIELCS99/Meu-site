// Página /montador-escala-5x2/ — Montador de Escala 5x2 para empresas.
// Lê integralmente scripts/montador-escala-5x2.html (fonte da verdade) e
// integra no layout padrão do site (topo, rodapé, cardAutor e navegação).
import fs from 'node:fs';

export const MONTADOR_ESCALA_SLUG = 'montador-escala-5x2';
export const MONTADOR_ESCALA_ATUALIZADO = '2026-12-30';

const FONTE_HTML = fs.readFileSync(new URL('./montador-escala-5x2.html', import.meta.url), 'utf8');

function extrairParte(html, regex, nome) {
  const m = html.match(regex);
  if (!m) throw new Error(`montador-escala-5x2.html: bloco "${nome}" não encontrado.`);
  return m[1];
}

function escoparSeletor(sel) {
  const s = sel.trim();
  if (!s) return '';
  if (s === ':root') return '.escala-app';
  if (s === '*' || s === 'body' || s === 'footer' || s === '.topo' || s.startsWith('.topo ')) return '';
  if (s === '.wrap') return '.escala-app';
  if (s.startsWith('.barra-fixa') || s.startsWith('body.com-resultado') || s.startsWith('body.imprimir-pdf')) return s;
  return `.escala-app ${s}`;
}

function escoparRegras(css) {
  const out = [];
  let i = 0;
  const n = css.length;
  while (i < n) {
    while (i < n && /\s/.test(css[i])) i++;
    if (i >= n) break;
    const abre = css.indexOf('{', i);
    if (abre === -1) break;
    const cab = css.slice(i, abre).trim();
    let prof = 1;
    let j = abre + 1;
    while (j < n && prof > 0) {
      if (css[j] === '{') prof++;
      else if (css[j] === '}') prof--;
      j++;
    }
    const corpo = css.slice(abre + 1, j - 1);
    if (cab.startsWith('@media')) {
      if (/print/.test(cab)) {
        // Mantém @page e @media print adaptados ao cabeçalho/rodapé do site.
        i = j;
        continue;
      }
      const interno = escoparRegras(corpo);
      if (interno.trim()) out.push(`${cab}{${interno}}`);
    } else if (cab.startsWith('@page')) {
      out.push(`${cab}{${corpo}}`);
    } else {
      const sels = cab.split(',').map(escoparSeletor).filter(Boolean);
      if (sels.length) {
        let corpoFinal = corpo;
        if (cab === '#progresso-box') {
          corpoFinal = corpoFinal.replace(/top:\s*0\b/, 'top:76px');
        }
        out.push(`${sels.join(',')}{${corpoFinal}}`);
      }
    }
    i = j;
  }
  return out.join('\n');
}

const CSS_SITE_EXTRAS = `
.hero{padding-bottom:10px}
.hero .lead{margin-bottom:0}
.escala-app{max-width:780px;margin:0 auto;padding:10px 0 6px;font-family:Georgia,'Times New Roman',serif;color:var(--texto);font-size:17px;line-height:1.55}
.escala-app *{box-sizing:border-box}
.escala-app #progresso-box{background:var(--bg)}
.escala-app a{color:var(--verde2)}
.escala-app .acoes .whats,.escala-app .especialista .botao{color:#fff}
.barra-fixa a{text-decoration:none}
@media(max-width:700px){
  body.com-resultado .barra-fixa{z-index:60}
}
@media(max-width:560px){
  .escala-app{font-size:16px;overflow-x:hidden}
}
.calc-cross{max-width:780px;border-top:1px solid var(--border);margin:28px auto 18px;padding-top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;font-size:15px}
.calc-cross span{font-family:var(--serif);font-size:19px;font-weight:700;color:var(--ink)}
.calc-cross a{color:var(--green);font-weight:600;border-bottom:1px solid var(--gold);padding:8px 0 2px;text-decoration:none}
.calc-cross a:hover{color:var(--gold-d)}
.escala-autor-wrap{max-width:780px;margin:28px auto 0}
@media print{
  body.com-resultado{padding:0!important;background:#fff!important;font-size:12px}
  body.com-resultado>header.gc-header,
  body.com-resultado>.gc-mob-drawer,
  body.com-resultado>footer,
  body.com-resultado .barra-fixa,
  body.com-resultado main.wrap>*:not(.escala-app),
  body.com-resultado .escala-app>*:not(#resultado),
  #resultado .acoes,
  #resultado .especialista,
  #etapa-b,
  #pdf-opcoes,
  #print-escala,
  #btn-sair-exemplo{display:none!important}
  main.wrap,.escala-app{max-width:100%!important;padding:0!important;margin:0!important}
  .escala-app .modulo{box-shadow:none;border:0;padding:0}
  .escala-app .tabela-wrap{overflow:visible;border:0}
  .escala-app table.escala{font-size:8.5px;width:100%;table-layout:fixed}
  .escala-app table.escala th,.escala-app table.escala td{min-width:0;padding:3px 1px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .escala-app table.escala td.nome,.escala-app table.escala th:first-child{position:static;min-width:0;width:105px}
  .escala-app table.escala tr,.escala-app .item,.escala-app .conferencia,.escala-app .bloco-escala{break-inside:avoid}
  body.imprimir-pdf{padding:0!important;background:#fff!important}
  body.imprimir-pdf>header.gc-header,
  body.imprimir-pdf>.gc-mob-drawer,
  body.imprimir-pdf>footer,
  body.imprimir-pdf .barra-fixa,
  body.imprimir-pdf main.wrap>*:not(.escala-app),
  body.imprimir-pdf .escala-app>*:not(#print-escala){display:none!important}
  body.imprimir-pdf #print-escala,body.imprimir-pdf.com-resultado .escala-app>#print-escala{display:block!important}
  .escala-app .pdf-pagina{width:100%}
  .escala-app .pdf-cabecalho{padding:3mm 4mm}
  .escala-app .pdf-cabecalho h2{font-size:16pt}
  .escala-app .pdf-sub{padding:1.6mm 3mm;font-size:10pt}
  .escala-app table.pdf-calendario th{padding:1.8mm 1mm;font-size:10.5pt}
  .escala-app table.pdf-calendario tr.pdf-numeros td{height:6.5mm;font-size:10.5pt;padding:.5mm}
  .escala-app table.pdf-calendario tr.pdf-status td{height:14.5mm;font-size:10.5pt;padding:1.5mm 1mm}
  .escala-app .pdf-rodape{font-size:9.5pt;margin-top:2.5mm}
}
`;

const TITULO_HTML = extrairParte(FONTE_HTML, /<title>([\s\S]*?)<\/title>/i, 'title').trim();
const DESCRICAO_HTML = extrairParte(FONTE_HTML, /<meta\s+name="description"\s+content="([^"]*)"/i, 'description').trim();
const CSS_ORIG = extrairParte(FONTE_HTML, /<style>([\s\S]*?)<\/style>/i, 'style');
const MAIN_INNER = extrairParte(FONTE_HTML, /<main\s+class="wrap">([\s\S]*?)<\/main>/i, 'main');
const BARRA_FIXA = extrairParte(FONTE_HTML, /(<div\s+class="barra-fixa">[\s\S]*?<\/div>)/i, 'barra-fixa');
const SCRIPT_ORIG = extrairParte(FONTE_HTML, /(<script>[\s\S]*?<\/script>)/i, 'script');

const CSS_ESCOPADO = `${escoparRegras(CSS_ORIG)}\n${CSS_SITE_EXTRAS}`;

export function paginaMontadorEscala({ head, topo, rodape, cardAutor, SITE, SITE_URL }) {
  const url = `${SITE_URL}/${MONTADOR_ESCALA_SLUG}/`;
  const nome = 'Montador de Escala 5x2 para empresas';
  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: nome,
      description: DESCRICAO_HTML,
      url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      inLanguage: 'pt-BR',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
      author: { '@type': 'Person', name: SITE.autor },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: `${SITE_URL}/ferramentas/` },
        { '@type': 'ListItem', position: 3, name: nome, item: url },
      ],
    },
  ];

  return `${head({
    titulo: `${TITULO_HTML} | ${SITE.nome}`,
    descricao: DESCRICAO_HTML,
    url,
    imagem: `${SITE_URL}/${MONTADOR_ESCALA_SLUG}/capa.png`,
    jsonld,
    extra: `<style>${CSS_ESCOPADO}</style>`,
  })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › <span>Montador de Escala 5x2</span></nav>
  <header class="hero">
    <span class="tag">Direito do Trabalho</span>
    <h1>Montador de Escala 5x2</h1>
    <p class="lead">Para a empresa montar a escala da equipe &middot; 42h agora, 40h em 2027 &middot; Diagnóstico completo</p>
  </header>
  <div class="escala-app">
${MAIN_INNER}
  </div>
  <div class="escala-autor-wrap">
    ${cardAutor()}
  </div>
  <div class="calc-cross" aria-label="Outras ferramentas do site">
    <span>Outras ferramentas:</span>
    <a href="/ferramentas/">Todas as ferramentas</a>
    <a href="/calculadora-rescisao/">Calculadora trabalhista</a>
    <a href="/calculadora-beneficio-inss/">Simulador de aposentadoria</a>
    <a href="/simulador-bpc-deficiencia/">Simulador de deficiência (BPC)</a>
    <a href="/calculadora-conta-agua-energia/">Conta de água e energia</a>
  </div>
</main>
${BARRA_FIXA}
${rodape()}
${SCRIPT_ORIG}
</body>
</html>`;
}
