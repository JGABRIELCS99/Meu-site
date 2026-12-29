// Molde das calculadoras trabalhistas de um assunto só (férias, 13º, FGTS e adicional noturno):
// cabeçalho, formulário, resultado, perguntas frequentes, fontes e botões do WhatsApp.
// Cada calculadora informa só os seus campos, a sua conta e o seu texto.

import { CSS_CALC, ARTIGOS_CALC } from './calculadora.mjs';
import { PURO_BASE } from './trabalhista-base.mjs';

const CSS_FERRAMENTA = `
.linha2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.sub-grid{display:grid;gap:14px}
.fgts-ano{border:1px solid var(--border);border-radius:8px;background:#fdfcf9;padding:12px 14px;margin:0 0 10px;min-width:0}
.fgts-ano legend{font-weight:700;color:var(--ink);font-size:16px;padding:0 6px}
.fgts-todos{border:0;background:none;color:var(--gold-d);font:600 14px var(--sans);text-decoration:underline;cursor:pointer;padding:8px 0;min-height:44px}
.fgts-meses{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px}
.f .mes{position:relative;display:block;margin:0;cursor:pointer}
.mes input{position:absolute;opacity:0;width:100%;height:100%;min-height:0;margin:0;cursor:pointer}
.mes span{display:block;text-align:center;border:1px solid var(--border);border-radius:6px;background:#fff;padding:10px 4px;font-size:15px;font-weight:600;line-height:1.3;color:var(--ink)}
.mes input:checked+span{background:#a3341f;border-color:#a3341f;color:#fff}
.mes input:focus-visible+span{outline:2px solid var(--gold);outline-offset:2px}
.btn-mais{background:transparent;border:1px dashed var(--gold);color:var(--gold-d);font:600 15px var(--sans);border-radius:6px;padding:12px 14px;min-height:48px;width:100%;cursor:pointer}
@media(max-width:360px){.linha2{grid-template-columns:1fr}}
`;

// Funções de tela comuns. "calcular" monta o resultado na página e devolve o texto da mensagem do WhatsApp.
const TELA_BASE = `
  function contar(evento, extra){
    var dados = { ferramenta: FERRAMENTA };
    if(extra && extra.local) dados.local = extra.local;
    try {
      if(typeof window.gtag === 'function') window.gtag('event', evento, dados);
      else { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: evento, ferramenta: dados.ferramenta, local: dados.local }); }
    } catch(e){}
  }
  function escHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function row(nome, mem, valor, cls, neg){
    return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + escHtml(nome) + (mem ? '<small>' + escHtml(mem) + '</small>' : '')
      + '</td><td class="val">' + (typeof valor === 'string' ? escHtml(valor) : (neg && valor > 0 ? '- ' : '') + brl(valor)) + '</td></tr>';
  }
  function secRow(t){ return '<tr class="sec"><td colspan="2">' + escHtml(t) + '</td></tr>'; }
  function hojeISO(){ var h = new Date(); return h.getFullYear() + '-' + String(h.getMonth() + 1).padStart(2,'0') + '-' + String(h.getDate()).padStart(2,'0'); }
  function num(id, padrao){
    var el = $(id), v = lerNumero(el.value);
    if(v === null) throw erro('Não entendi o valor "' + el.value + '". Escreva só o número, por exemplo 1.500,00.', id);
    return isNaN(v) ? padrao : v;
  }
  function data(id){
    if($(id).validity && $(id).validity.badInput) throw erro('Confira esta data.', id);
    return $(id).value;
  }
  function mostrarSe(id, sim){ $(id).style.display = sim ? '' : 'none'; }
  function definirMensagem(msg){ document.querySelectorAll('.wa-res').forEach(function(a){ a.href = WA + '?text=' + encodeURIComponent(msg); }); }
  function limparErro(){
    $('erro').textContent = ''; $('erro').style.display = 'none';
    document.querySelectorAll('#painel [aria-invalid]').forEach(function(c){ c.removeAttribute('aria-invalid'); });
  }
  function esconder(){ $('res').style.display = 'none'; definirMensagem(MSG_GERAL); }
  function resultado(r){
    $('res-rotulo').textContent = r.rotulo; $('res-total').textContent = r.total; $('res-resumo').textContent = r.resumo;
    $('res-tabela').innerHTML = r.tabela;
    $('res-alertas').innerHTML = r.alertas.map(function(a){ return '<p class="info alerta">' + escHtml(a) + '</p>'; }).join('');
    definirMensagem(r.mensagem);
  }
  function ligar(calcular){
    $('btn-calc').addEventListener('click', function(){
      limparErro();
      try {
        resultado(calcular());
        var suave = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        $('res').style.display = 'block';
        $('res').scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
        contar('calc_resultado');
      } catch(e){
        esconder();
        $('erro').textContent = e.campo !== undefined ? e.message : 'Não foi possível calcular. Confira os dados e tente de novo.';
        $('erro').style.display = 'block';
        if(e.campo && $(e.campo)){ $(e.campo).setAttribute('aria-invalid','true'); $(e.campo).focus(); }
      }
    });
    /* Mudou um dado: o resultado antigo e a mensagem do WhatsApp deixam de valer. */
    $('campos').addEventListener('input', function(){ limparErro(); esconder(); });
    $('campos').addEventListener('keydown', function(e){ if(e.key === 'Enter' && e.target.tagName === 'INPUT'){ e.preventDefault(); $('btn-calc').click(); } });
  }
`;

const FIM_TELA = `
  definirMensagem(MSG_GERAL);
  contar('calc_acesso');
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('main a') : null;
    if(a && a.href.indexOf(WA) === 0) contar('calc_whatsapp', { local: a.getAttribute('data-local') || 'pagina' });
  });
`;

export const opcoes = (id, rotulo, lista, ajuda) => `<div class="f">
            <label for="${id}">${rotulo}</label>
            <select id="${id}"${ajuda ? ` aria-describedby="${id}-ajuda"` : ''}>
              ${lista.map(([v, t]) => `<option value="${v}">${t}</option>`).join('\n              ')}
            </select>${ajuda ? `
            <small id="${id}-ajuda">${ajuda}</small>` : ''}
          </div>`;

export const DINHEIRO = 'inputmode="decimal" autocomplete="off"';
export const INTEIRO = 'inputmode="numeric" autocomplete="off"';
export const DEPENDENTES = ['dependentes', 'Quantos dependentes você declara no Imposto de Renda?', `${INTEIRO} placeholder="Ex.: 1"`, 'Opcional. Em branco, a conta usa zero. Só faz diferença para salários mais altos.'];

const OUTRAS = [
  ['/calculadora-rescisao/?aba=rescisao', 'Rescisão'],
  ['/calculadora-ferias/', 'Férias'],
  ['/calculadora-decimo-terceiro/', '13º salário'],
  ['/calculadora-fgts/', 'FGTS em atraso'],
  ['/calculadora-adicional-noturno/', 'Adicional noturno'],
  ['/calculadora-rescisao/?aba=horas-extras', 'Horas extras'],
  ['/calculadora-seguro-desemprego/', 'Seguro-desemprego'],
];

// f: slug, id, nome (com maiúscula), curto (migalha), titulo, descricao, lead, sub, campos, botao, obs, puro, tela, faq, artigo [chave, texto], texto, fontes, prox, ctaTitulo
export function paginaFerramenta(f, { head, topo, rodape, cardAutor, SITE, SITE_URL, esc, publicados }) {
  const url = `${SITE_URL}/${f.slug}/`;
  const msg = `Olá, Dr. Gabriel! Vim pela ${f.nome.toLowerCase().replace('fgts', 'FGTS')} do site e gostaria de tirar uma dúvida sobre o meu caso.`;
  const wa = `${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const artigos = f.artigos.filter(([chave]) => !publicados || publicados.has(ARTIGOS_CALC[chave]));
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: f.nome, url, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: SITE.autor } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: `${SITE_URL}/ferramentas/` }, { '@type': 'ListItem', position: 3, name: f.nome, item: url }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: f.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return `${head({ titulo: `${f.titulo} | ${SITE.nome}`, descricao: f.descricao, url, imagem: `${SITE_URL}/${f.slug}/capa.png`, jsonld, extra: `<style>${(CSS_CALC + CSS_FERRAMENTA).replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › ${f.curto}</nav>
  <header class="hero">
    <span class="tag">${f.area || 'Direito do Trabalho'}</span>
    <h1>${f.nome}</h1>
    <p class="lead">${f.lead}</p>
  </header>

  <div class="layout">
    <div class="calc-notice" role="note">
      <strong>Aviso importante:</strong> ${f.aviso || 'o resultado é uma <strong>estimativa</strong>, feita com os dados que você informar. A convenção coletiva da sua categoria pode prever mais. Conteúdo apenas informativo.'}
    </div>

    <section class="calc" id="painel" aria-label="${f.nome}">
      <h2>${f.curto}</h2>
      <p class="sub">${f.sub}</p>
      <div class="grid" id="campos">
          ${f.campos}
      </div>
      <button class="go" id="btn-calc" type="button">${f.botao}</button>
      <p class="err" id="erro" role="alert"></p>

      <div id="res" class="calc-res">
        <div class="res-head" aria-live="polite">
          <span id="res-rotulo"></span>
          <strong id="res-total"></strong>
          <p id="res-resumo"></p>
        </div>
        <div id="res-alertas"></div>
        <h3 class="res-title">${f.tituloResultado || 'Memória de cálculo'}</h3>
        <table class="tab"><tbody id="res-tabela"></tbody></table>
        <p class="calc-res-obs">${f.obs}</p>
        <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar resultado</button>
        <div class="mod-cta"><a class="btn wa-res" data-local="${f.id}_resultado" href="${esc(wa)}" target="_blank" rel="noopener">Falar com o especialista</a></div>
        <div class="prox">
          <h3>${f.prox.titulo}</h3>
          <p>${f.prox.texto}</p>
          <a class="btn" href="${f.prox.href}">${f.prox.botao}</a>
        </div>
      </div>
    </section>

    <div class="content">
      ${artigos.length ? `<p>Quer entender as regras com calma? Leia ${artigos.map(([chave, texto]) => `<a href="/artigos/${ARTIGOS_CALC[chave]}/">${texto}</a>`).join(' e ')}.</p>` : ''}
      ${f.texto}

      <h2 id="duvidas">Perguntas frequentes</h2>
      ${f.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n      ')}

      <hr>
      <h3>Fontes</h3>
      <ul>
        ${f.fontes.map((x) => `<li>${x}</li>`).join('\n        ')}
      </ul>
    </div>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      ${(f.outras || OUTRAS).filter(([h]) => h !== `/${f.slug}/`).map(([h, t]) => `<a href="${h}">${t}</a>`).join('\n      ')}
    </div>
    <p class="note">${f.nota || 'A calculadora tem caráter exclusivamente informativo, apresenta valores estimados e não substitui a análise individual do seu caso por um advogado.'}</p>
    ${cardAutor()}
    <section class="cta">
      <h2>${f.ctaTitulo}</h2>
      <p>O especialista Dr. Gabriel Costa pode analisar os documentos e explicar os caminhos do seu caso.</p>
      <a class="btn wa-res" data-local="fim_da_pagina" href="${esc(wa)}" target="_blank" rel="noopener">Falar com o especialista</a>
    </section>
  </div>
</main>
${rodape()}
<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(SITE.whatsapp)}, FERRAMENTA = ${JSON.stringify(f.id)}, MSG_GERAL = ${JSON.stringify(msg)};
  var $ = function(id){ return document.getElementById(id); };
  /*PURO-INICIO*/
${PURO_BASE}
${f.puro}
  /*PURO-FIM*/
${TELA_BASE}
${f.tela}
${FIM_TELA}
})();
</script>
</body>
</html>`;
}

const externo = (href, texto) => `<a href="${href}" target="_blank" rel="noopener">${texto}</a>`;
export const FONTE = {
  clt: externo('https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html', 'texto atualizado na Câmara dos Deputados'),
  cf: externo('https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', 'texto no Planalto'),
  sumulas: externo('https://jurisprudencia.tst.jus.br/?tipoJuris=SUM&orgao=TST&pesquisar=1', 'pesquisa oficial de súmulas do TST'),
  ojs: externo('https://jurisprudencia.tst.jus.br/?tipoJuris=OJ&orgao=TST&pesquisar=1', 'pesquisa oficial de orientações jurisprudenciais do TST'),
  temas: externo('https://www.tst.jus.br/en/nugep-sp/recursos-repetitivos/tabela-completa', 'tabela oficial do TST, com situação e acórdãos'),
  planalto: (caminho) => externo(`https://www.planalto.gov.br/ccivil_03/${caminho}`, 'texto no Planalto'),
  externo,
};
export const FONTE_TRIBUTOS = [
  'Portaria Interministerial MPS/MF nº 13/2026 (tabela do INSS de 2026).',
  `Lei nº 15.191/2025 (tabela do Imposto de Renda) e Lei nº 15.270/2025 (redução para quem ganha até R$ 7.350,00) — ${FONTE.planalto('_Ato2023-2026/2025/Lei/L15270.htm')}.`,
];
