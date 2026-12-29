// Página /ferramentas/ — Catálogo de ferramentas gratuitas do escritório com filtro por categoria.
// Gerada pelo build-articles.mjs e servida na preview pelo vite.config.ts.

export const FERRAMENTAS_SLUG = 'ferramentas';
export const FERRAMENTAS_ATUALIZADO = '2026-12-29';

export const CATEGORIAS_FERRAMENTAS = [
  { id: 'trabalhista', nome: 'Trabalhista' },
  { id: 'previdenciario', nome: 'Previdenciário' },
  { id: 'consumidor', nome: 'Consumidor' },
];

export const FERRAMENTAS = [
  {
    id: 'rescisao',
    titulo: 'Calculadora de rescisão',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-rescisao/?aba=rescisao',
    descricao: 'Simule saldo de salário, aviso prévio, 13º proporcional, férias proporcionais e vencidas e multa do FGTS, com memória de cálculo e a explicação de cada verba.',
    detalhe: 'Abre na aba Rescisão',
  },
  {
    id: 'seguro-desemprego',
    titulo: 'Calculadora de seguro-desemprego',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-seguro-desemprego/',
    descricao: 'Veja se você cumpre os requisitos, quantas parcelas pode receber, o valor estimado de cada uma e até quando pode fazer o pedido.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'ferias',
    titulo: 'Calculadora de férias',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-ferias/',
    descricao: 'Calcule as férias com 1/3, a venda de 10 dias, as férias em dobro, os descontos e até quando a empresa deve pagar.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'decimo-terceiro',
    titulo: 'Calculadora de 13º salário',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-decimo-terceiro/',
    descricao: 'Veja o valor do 13º inteiro ou proporcional, da primeira e da segunda parcelas e os descontos de INSS e Imposto de Renda.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'fgts',
    titulo: 'Calculadora de FGTS em atraso',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-fgts/',
    descricao: 'Marque os meses sem depósito no extrato e veja quanto falta, a multa sobre esse valor e o prazo para cobrar.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'adicional-noturno',
    titulo: 'Calculadora de adicional noturno',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-adicional-noturno/',
    descricao: 'Informe o seu horário, na cidade ou no campo, e veja o adicional com a hora reduzida, os reflexos e o FGTS.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'insalubridade',
    titulo: 'Calculadora de insalubridade',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-rescisao/?aba=insalubridade',
    descricao: 'Estime o adicional de 10%, 20% ou 40% e os reflexos do período. Pela lei, a base padrão é o salário mínimo (art. 192 da CLT), podendo a norma coletiva prever outra base.',
    detalhe: 'Abre na aba Insalubridade',
  },
  {
    id: 'periculosidade',
    titulo: 'Calculadora de periculosidade',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-rescisao/?aba=periculosidade',
    descricao: 'Estime o adicional de 30% sobre o salário base (art. 193, § 1º, da CLT), eventuais diferenças mensais e reflexos proporcionais do período.',
    detalhe: 'Abre na aba Periculosidade',
  },
  {
    id: 'horas-extras',
    titulo: 'Calculadora de horas extras',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/calculadora-rescisao/?aba=horas-extras',
    descricao: 'Estime horas extras a 50% e 100%, reflexo no descanso semanal remunerado (DSR), 13º, férias + 1/3 e FGTS do período informado.',
    detalhe: 'Abre na aba Horas extras',
  },
  {
    id: 'montador-escala-5x2',
    titulo: 'Montador de Escala 5x2 para empresas',
    categoria: 'trabalhista',
    categoriaNome: 'Trabalhista',
    href: '/montador-escala-5x2/',
    descricao: 'Monte a escala 5x2 da equipe por setor com jornadas de 42h e 40h, folgas, domingos, feriados, intervalos e diagnóstico completo item a item.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'inss',
    titulo: 'Simulador de aposentadoria',
    categoria: 'previdenciario',
    categoriaNome: 'Previdenciário',
    href: '/calculadora-beneficio-inss/',
    descricao: 'Estime idade, tempo de contribuição, carência, leitura das regras de transição de 2026, coeficiente e valor aproximado considerando piso e teto.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'rural',
    titulo: 'Aposentadoria e salário-maternidade rural',
    categoria: 'previdenciario',
    categoriaNome: 'Previdenciário',
    href: '/simulador-aposentadoria-salario-maternidade-rural/',
    descricao: 'Para quem vive da roça ou da pesca: responda perguntas simples e veja os requisitos, o que falta e os documentos para o seu caso.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'bpc-deficiencia',
    titulo: 'Simulador de deficiência para BPC',
    categoria: 'previdenciario',
    categoriaNome: 'Previdenciário',
    href: '/simulador-bpc-deficiencia/',
    descricao: 'Triagem indicativa inspirada na avaliação biopsicossocial: limitação funcional por domínio, duração do impedimento, renda familiar por pessoa e CadÚnico.',
    detalhe: 'Página dedicada',
  },
  {
    id: 'agua-energia',
    titulo: 'Conta de água e energia',
    categoria: 'consumidor',
    categoriaNome: 'Consumidor',
    href: '/calculadora-conta-agua-energia/',
    descricao: 'Compare a fatura cobrada com a sua média de consumo e veja a estimativa da diferença paga a mais em cobranças de água ou energia elétrica.',
    detalhe: 'Página dedicada',
  },
];

const CSS_FERRAMENTAS = `
.tools-filters{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0 24px}
.tools-filters a{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;border:1px solid var(--border);background:var(--card);border-radius:5px;padding:9px 15px;color:var(--ink);cursor:pointer;transition:background .18s,color .18s,border-color .18s;text-decoration:none}
.tools-filters a.on,.tools-filters a:hover{background:var(--ink);color:#f8f4ea;border-color:var(--ink)}
.tools-filters a:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.tools-filters .cnt{font-size:11.5px;font-weight:500;opacity:.72}
.tools-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:18px;margin:0 0 28px}
.tool-card{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:22px 22px 20px;display:flex;flex-direction:column;text-decoration:none;transition:border-color .2s,transform .2s;position:relative}
.tool-card:hover{border-color:var(--gold);transform:translateY(-2px)}
.tool-card:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.tool-card[hidden]{display:none}
.tool-card .tool-cat{display:inline-block;align-self:flex-start;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#795d2e;background:var(--wash);border:1px solid var(--border);border-radius:4px;padding:4px 9px;margin-bottom:12px}
.tool-card h3{font-family:var(--serif);font-size:26px;font-weight:700;line-height:1.14;color:var(--ink);margin:0 0 10px}
.tool-card:hover h3{color:var(--gold-d)}
.tool-card p{font-size:14px;line-height:1.58;color:#34423a;margin:0 0 16px;flex:1}
.tool-card .tool-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid var(--border);padding-top:12px;font-size:12.5px;color:var(--muted)}
.tool-card .tool-go{font-weight:600;color:var(--green);white-space:nowrap}
.tool-card:hover .tool-go{color:var(--gold-d)}
.tools-empty{display:none;background:var(--card);border:1px dashed var(--border);border-radius:8px;padding:28px;text-align:center;color:var(--muted);margin:0 0 28px}
.tools-note{margin:6px 0 48px}
@media(max-width:520px){
  .tools-filters{gap:7px}
  .tools-filters a{padding:8px 12px;font-size:12.5px}
  .tool-card{padding:18px 18px 16px}
  .tool-card h3{font-size:24px}
}
`;

function scriptFiltros() {
  return `<script>
(function(){
  "use strict";
  var validas = ['trabalhista','previdenciario','consumidor'];
  var botoes = document.querySelectorAll('.tools-filters a');
  var cards = document.querySelectorAll('.tools-grid .tool-card');
  var vazio = document.getElementById('tools-empty');

  function aplicar(cat, atualizarUrl){
    var ativa = validas.indexOf(cat) > -1 ? cat : '';
    var visiveis = 0;
    cards.forEach(function(c){
      var ok = !ativa || c.getAttribute('data-categoria') === ativa;
      c.hidden = !ok;
      c.style.display = ok ? '' : 'none';
      if(ok) visiveis++;
    });
    botoes.forEach(function(b){
      var on = (b.getAttribute('data-categoria') || '') === ativa;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if(vazio) vazio.style.display = visiveis === 0 ? 'block' : 'none';
    if(atualizarUrl && history.replaceState){
      var destino = ativa ? '/ferramentas/?categoria=' + encodeURIComponent(ativa) : '/ferramentas/';
      history.replaceState(null, '', destino);
    }
  }

  botoes.forEach(function(b){
    b.addEventListener('click', function(ev){
      ev.preventDefault();
      aplicar(b.getAttribute('data-categoria') || '', true);
    });
  });

  var inicial = '';
  try {
    inicial = (new URLSearchParams(location.search).get('categoria') || '').toLowerCase();
  } catch(e){}
  aplicar(inicial, false);
})();
</script>`;
}

export function paginaFerramentas({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }) {
  const url = `${SITE_URL}/${FERRAMENTAS_SLUG}/`;
  const titulo = 'Ferramentas | Gabriel Costa Advocacia';
  const descricao = 'Calculadoras e simuladores informativos organizados por área — Trabalhista, Previdenciário e Consumidor — para apoiar a leitura inicial de direitos e valores estimados.';

  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: titulo,
      description: descricao,
      url,
      inLanguage: 'pt-BR',
      hasPart: FERRAMENTAS.map((f) => ({
        '@type': 'WebApplication',
        name: f.titulo,
        url: `${SITE_URL}${f.href}`,
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        inLanguage: 'pt-BR',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: url },
      ],
    },
  ];

  const total = FERRAMENTAS.length;
  const contagens = CATEGORIAS_FERRAMENTAS.reduce((acc, c) => {
    acc[c.id] = FERRAMENTAS.filter((f) => f.categoria === c.id).length;
    return acc;
  }, {});

  const chips = [
    `<a href="/ferramentas/" data-categoria="" class="on" aria-pressed="true">Todas <span class="cnt">(${total})</span></a>`,
    ...CATEGORIAS_FERRAMENTAS.map((c) => `<a href="/ferramentas/?categoria=${c.id}" data-categoria="${c.id}" aria-pressed="false">${esc(c.nome)} <span class="cnt">(${contagens[c.id]})</span></a>`),
  ].join('\n    ');

  const cards = FERRAMENTAS.map((f) => `<a class="tool-card" href="${esc(f.href)}" data-categoria="${esc(f.categoria)}">
      <span class="tool-cat">${esc(f.categoriaNome)}</span>
      <h3>${esc(f.titulo)}</h3>
      <p>${esc(f.descricao)}</p>
      <div class="tool-foot">
        <span>${esc(f.detalhe)}</span>
        <span class="tool-go">Abrir →</span>
      </div>
    </a>`).join('\n    ');

  return `${head({ titulo, descricao, url, imagem: `${SITE_URL}/${FERRAMENTAS_SLUG}/capa.png`, jsonld, extra: `<style>${CSS_FERRAMENTAS.replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<section class="page-hero"><div class="wrap">
  <span class="eyebrow">Apoio informativo</span>
  <h1>Ferramentas</h1>
  <p>Calculadoras e simuladores gratuitos organizados por área — Trabalhista, Previdenciário e Consumidor. Os dados ficam apenas no seu aparelho.</p>
</div></section>
<main class="wrap">
  <div class="topbar"><a class="back-home" href="/">← Voltar para o início</a></div>
  <div class="tools-filters" role="group" aria-label="Filtrar ferramentas por categoria">
    ${chips}
  </div>
  <div class="tools-grid" aria-live="polite">
    ${cards}
  </div>
  <div id="tools-empty" class="tools-empty">Nenhuma ferramenta encontrada nesta categoria.</div>
  <p class="note tools-note"><strong>Aviso importante:</strong> os resultados exibidos por estas ferramentas são estimativas meramente informativas e não substituem a análise individual do caso concreto por um advogado, nem a conferência de documentos, laudos ou normas coletivas.</p>
</main>
${rodape()}
${scriptFiltros()}
</body>
</html>`;
}
