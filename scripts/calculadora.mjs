// Página /calculadora-rescisao/ — Calculadora trabalhista completa:
// Rescisão, Insalubridade, Periculosidade e Horas extras.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos dos artigos.
// Todo o cálculo roda no navegador do visitante. A contagem de uso envia só o nome da aba e o ponto do clique.
// Tabelas que mudam todo ano (salário mínimo, INSS, IRRF) ficam em scripts/trabalhista-base.mjs, junto com as contas comuns.
// Testes: node scripts/calculadora.test.mjs

import { PURO_BASE } from './trabalhista-base.mjs';

export const CALC_SLUG = 'calculadora-rescisao';
export const CALC_ATUALIZADO = '2026-12-29';

// Artigos que explicam cada verba e cada tipo de saída. Só vira link o artigo já publicado
// (na pré-visualização do AI Studio, todos aparecem). Assim a página nunca aponta para endereço que não existe.
export const ARTIGOS_CALC = {
  fgts: 'como-consultar-saldo-fgts-fins-rescisorios',
  seguro: 'seguro-desemprego-quem-tem-direito-valor-parcelas',
  saldo: 'saldo-de-salario-o-que-e-como-calcular',
  aviso: 'aviso-previo-trabalhado-indenizado-proporcional',
  decimo: 'decimo-terceiro-salario-tudo-sobre',
  feriasVencidas: 'ferias-vencidas-simples-e-em-dobro',
  feriasProporcionais: 'ferias-proporcionais-mais-um-terco',
  multaFgts: 'multa-de-40-do-fgts-como-calcular',
  multa477: 'rescisao-atrasada-multa-art-477-467',
  sem_justa_causa: 'demissao-sem-justa-causa-quais-direitos',
  pedido_demissao: 'pedir-demissao-o-que-recebo-e-o-que-perco',
  acordo: 'demissao-por-acordo-o-que-recebo',
  justa_causa: 'demissao-por-justa-causa-o-que-recebo',
  rescisao_indireta: 'rescisao-indireta-o-que-e-quando-pedir',
  fim_prazo: 'fim-do-contrato-de-experiencia-quais-direitos',
  antecipado_empresa: 'fim-do-contrato-de-experiencia-quais-direitos',
};

export const CSS_CALC = `
.calc-notice{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:8px;padding:14px 18px;margin:20px 0 18px;font-size:14px;line-height:1.58;color:#34423a}
.calc-notice strong,.calc-notice b{color:var(--ink)}
.calc-notice-inline{margin:0 0 18px}
.calc-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:20px 0 0}
@media(max-width:680px){.calc-tabs{grid-template-columns:repeat(2,1fr)}}
.calc-tab{border:1px solid var(--border);background:var(--card);color:var(--ink);font:600 14.5px var(--serif);letter-spacing:.01em;border-radius:8px;padding:13px 10px;cursor:pointer;text-align:center;transition:background .18s,color .18s,border-color .18s;min-height:48px}
.calc-tab:hover{border-color:var(--gold);color:var(--green);background:#fbf9f4}
.calc-tab.is-active{background:var(--ink);color:#f8f4ea;border-color:var(--ink)}
.calc-tab:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.calc{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:24px;margin:14px 0 26px}
.calc-panel{display:none}
.calc-panel.is-active{display:block}
.calc h2{font-family:var(--serif);color:var(--ink);font-size:30px;line-height:1.15;margin:0 0 4px}
.calc .sub{font-size:14px;color:var(--muted);margin:0 0 18px;line-height:1.5}
.grid{display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
.f label{display:block;font-size:16px;line-height:1.35;font-weight:600;color:var(--ink);margin-bottom:6px}
.f small{display:block;font-size:14px;color:var(--muted);margin-top:4px;line-height:1.4}
.f input,.f select{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.f input:focus,.f select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
.f [aria-invalid=true]{border-color:#a3341f;outline:2px solid #a3341f}
.f input[type=date]{-webkit-appearance:none;appearance:none;min-height:48px;display:block;line-height:1.2}
.full{grid-column:1/-1}
.go{margin-top:20px;width:100%;border:0;cursor:pointer;font:600 16px var(--sans);background:var(--green);color:#fff;border-radius:5px;padding:15px;min-height:48px;transition:background .18s}
.go:hover{background:var(--ink)}
.err{color:#a3341f;background:#fdf1ee;border:1px solid #ecc6bc;border-radius:6px;padding:11px 14px;font-size:15px;margin:14px 0 0;display:none}
.calc-res{display:none;margin-top:26px;scroll-margin-top:90px}
.res-head{background:var(--ink);color:var(--paper);border-radius:8px;padding:20px 22px}
.res-head span{display:block;font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#dfbb78}
.res-head strong{display:block;font-family:var(--serif);font-size:40px;font-weight:700;color:#fff;line-height:1.15;margin:4px 0 6px}
.res-head p{margin:0;font-size:13.5px;color:#d9d4c7;line-height:1.5}
.res-title{font-family:var(--serif);color:var(--ink);font-size:22px;font-weight:700;margin:20px 0 6px}
.tab{width:100%;border-collapse:collapse;font-size:14.5px;margin:4px 0 10px}
.tab td{border-bottom:1px solid var(--border);padding:10px 6px;vertical-align:top;line-height:1.45;color:var(--ink)}
.tab td.val{text-align:right;white-space:nowrap;font-weight:600;color:var(--ink);padding-left:12px}
.tab td small{display:block;color:var(--muted);font-size:13px;font-weight:400;margin-top:2px;line-height:1.4}
.tab tr.sec td{background:var(--wash);color:var(--green);font-weight:700;font-size:12px;letter-spacing:.09em;text-transform:uppercase;padding:8px 8px;border-bottom:1px solid var(--border)}
.tab tr.sub td{background:#f7f3ea;color:var(--ink);font-weight:600}
.tab tr.info-row td{color:#34423a;background:#fcfbf8}
.tab tr.info-row td.val{color:#34423a;font-weight:600}
.tab tr.neg td.val{color:#a3341f}
.tab tr.tot td{border-top:2px solid var(--ink);border-bottom:0;font-weight:700;font-size:16px;padding:13px 6px;background:#f4efe4;color:var(--ink)}
.tab tr.tot-alt td{border-top:1px dashed var(--gold);border-bottom:0;font-weight:600;font-size:14.5px;padding:11px 6px;color:var(--green);background:#fbf9f4}
.info{background:var(--wash);border:1px solid var(--border);border-radius:8px;padding:14px 16px;font-size:14px;line-height:1.58;margin:14px 0;color:#26312c}
.info b{color:var(--ink)}
.alerta{background:#fbf6e9;border-left:4px solid var(--gold)}
.miss{border:1px solid var(--border);background:var(--wash);border-radius:8px;padding:18px 20px;margin:18px 0}
.miss h3{font-family:var(--serif);color:var(--ink);font-size:24px;line-height:1.15;margin:0 0 8px}
.miss ul{margin:0 0 14px;padding-left:20px;font-size:14.5px;line-height:1.58}
.miss .btn{display:inline-block;background:var(--green);color:#fff;font-weight:600;border-radius:5px;font-size:15px;padding:12px 22px}
.miss .btn:hover{background:#22513d}
.mod-cta{margin:16px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.mod-cta .btn{display:inline-block;background:var(--green);color:#fff;font-weight:600;border-radius:5px;font-size:14.5px;padding:12px 20px}
.mod-cta .btn:hover{background:#22513d}
.mod-cta .hint{margin:0;text-align:left}
.hint{font-size:13px;color:var(--muted);text-align:center;margin:10px 0 0}
.tbl{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:10px 0 24px}.tbl table{margin:0;min-width:560px;font-size:14.5px}
.hero{padding-bottom:0}.hero .lead{margin-bottom:0}
.ferias-anos{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}
.ano-chip{position:relative;display:block;cursor:pointer}
.f .ano-chip{margin:0;font-weight:600}
.ano-chip input{position:absolute;opacity:0;width:100%;height:100%;min-height:0;margin:0;cursor:pointer}
.ano-chip span{display:flex;align-items:center;gap:9px;border:1px solid var(--border);border-radius:8px;background:#fdfcf9;padding:10px 14px;min-height:52px;font-size:15.5px;color:var(--ink);line-height:1.25}
.ano-chip svg{width:22px;height:22px;flex-shrink:0;color:var(--gold-d)}
.ano-chip em{display:block;font-style:normal;font-weight:400;font-size:12.5px;color:var(--muted)}
.ano-chip input:checked+span{background:var(--green);border-color:var(--green);color:#fff}
.ano-chip input:checked+span svg,.ano-chip input:checked+span em{color:#f3e6c8}
.ano-chip input:focus-visible+span{outline:2px solid var(--gold);outline-offset:2px}
.ferias-vazio{font-size:14.5px;color:var(--muted);background:#fdfcf9;border:1px dashed var(--border);border-radius:8px;padding:12px 14px;margin:0;line-height:1.5}
.f small a,.verba a,.prox a{color:var(--gold-d);font-weight:600;text-decoration:underline}
.verbas{margin:8px 0 18px}
.verba{border:1px solid var(--border);border-radius:8px;background:#fdfcf9;margin:0 0 8px}
.verba summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 16px;font-weight:600;font-size:15.5px;color:var(--ink);min-height:48px}
.verba summary::-webkit-details-marker{display:none}
.verba summary:after{content:"+";font-size:20px;color:var(--gold-d);line-height:1}
.verba[open] summary:after{content:"\\2212"}
.verba summary b{margin-left:auto;white-space:nowrap;color:var(--green)}
.verba summary:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.verba div{padding:0 16px 14px;font-size:14.5px;line-height:1.6;color:#26312c}
.verba p{margin:0 0 8px}
.verba.nao summary b{color:var(--muted)}
.prox{border:1px solid var(--gold);background:#fbf6e9;border-radius:8px;padding:18px 20px;margin:18px 0}
.prox h3{font-family:var(--serif);color:var(--ink);font-size:23px;line-height:1.15;margin:0 0 6px}
.prox p{margin:0 0 12px;font-size:14.5px;line-height:1.55}
.prox .btn{display:inline-block;background:var(--green);color:#fff;font-weight:600;border-radius:5px;font-size:15px;padding:12px 22px;text-decoration:none}
.prox .btn:hover{background:#22513d}
.calc-res-obs{font-size:13px;color:var(--muted);margin:10px 0 0;line-height:1.5}
.btn-print{margin-top:8px;background:transparent;border:1px solid var(--border);color:var(--ink);font:600 14px var(--sans);padding:12px 16px;min-height:44px;border-radius:5px;cursor:pointer}
.btn-print:hover{border-color:var(--gold);color:var(--green)}
.calc-cross{border-top:1px solid var(--border);margin:28px 0 18px;padding-top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;font-size:14px}
.calc-cross span{font-family:var(--serif);font-size:19px;font-weight:700;color:var(--ink)}
.calc-cross a{color:var(--green);font-weight:600;border-bottom:1px solid var(--gold);padding-bottom:2px}
.calc-cross a:hover{color:var(--gold-d)}
@media(max-width:520px){
  .calc{padding:18px 15px;margin:12px 0 20px}
  .calc h2{font-size:26px}
  .calc-tab{font-size:14px;padding:11px 8px}
  .res-head strong{font-size:30px}
  .tab{font-size:14.5px}
  .ano-chip,.ano-chip span{width:100%}
  .prox .btn,.mod-cta .btn,.miss .btn{display:block;width:100%;text-align:center;font-size:16px;padding:15px}
  .tab td{padding:9px 4px}
  .tab td.val{padding-left:8px}
  .hero h1{font-size:32px}
  .hero .lead{font-size:16px}
  .miss{padding:16px}
}
@media print{.gc-header,.gc-mob-drawer,.calc-tabs,.go,.btn-print,.miss,.cta,.mod-cta,.calc-cross,footer,.crumbs{display:none!important}.calc{border:0;padding:0}}
`;

function scriptCalc(whatsapp, artigos) {
  return `<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(whatsapp)};
  var ARTIGOS = ${JSON.stringify(artigos)};
  var MSG_GERAL = 'Olá, Dr. Gabriel! Vim pela calculadora trabalhista do site e gostaria de conferir o cálculo completo do meu caso.';
  var $ = function(id){ return document.getElementById(id); };

  /*PURO-INICIO*/
${PURO_BASE}
  var REGRAS = {
    sem_justa_causa:   { aviso:1,   multa:0.40, saque:1 },
    rescisao_indireta: { aviso:1,   multa:0.40, saque:1 },
    acordo:            { aviso:0.5, multa:0.20, saque:0.8 },
    pedido_demissao:   { aviso:0,   multa:0,    saque:0 },
    fim_prazo:         { aviso:0,   multa:0,    saque:1 },
    antecipado_empresa:{ aviso:0,   multa:0.40, saque:1 },
    justa_causa:       { aviso:0,   multa:0,    saque:0 }
  };

  function calcRescisao(inp){
    var regra = REGRAS[inp.motivo];
    if(!regra) throw erro('Escolha como o contrato terminou.', 'r-motivo');
    var salario = +inp.salario || 0, fixos = Math.max(0, +inp.adicionaisFixos || 0), media = Math.max(0, +inp.mediaVariavel || 0);
    var salarioMes = salario + fixos, base = salarioMes + media;
    var admissao = parseDataISO(inp.admissao), desligamento = parseDataISO(inp.desligamento);
    if(salario <= 0) throw erro('Informe o último salário bruto, por exemplo 3.000,00.', 'r-salario');
    if(!admissao) throw erro('Informe a data de admissão.', 'r-admissao');
    if(!desligamento) throw erro('Informe o último dia de trabalho.', 'r-desligamento');
    if(admissao.getUTCFullYear() < 1950) throw erro('Confira o ano da data de admissão.', 'r-admissao');
    if(desligamento.getUTCFullYear() > 2100) throw erro('Confira o ano do último dia de trabalho.', 'r-desligamento');
    if(desligamento < admissao) throw erro('O último dia de trabalho não pode ser antes da admissão.', 'r-desligamento');

    var anos = anosCompletos(admissao, desligamento), alertas = [];
    var simples = +inp.feriasVencidasSimples || 0, dobro = +inp.feriasVencidasDobro || 0;
    if(simples % 1 || dobro % 1) throw erro('Confira os períodos de férias marcados.', 'r-admissao');
    if(simples + dobro > anos) throw erro('Pelas datas, você completou ' + anos + ' período(s) de férias até a saída, mas informou ' + (simples + dobro) + '. O período incompleto já é calculado sozinho.', 'r-admissao');

    var diasSaldo = diasSaldoSalario(admissao, desligamento);
    var saldoSalario = r2(salarioMes / 30 * diasSaldo);

    /* Aviso prévio */
    var diasAviso = diasAvisoPrevio(anos), diasPagos = 0, avisoAlem30 = 0;
    var comClausula = inp.motivo === 'antecipado_empresa' && inp.clausula481 === 'sim';
    if(comClausula) diasPagos = diasAviso;
    if(regra.aviso > 0){
      if(inp.motivo === 'rescisao_indireta' || inp.aviso === 'indenizado') diasPagos = diasAviso;
      else if(inp.motivo === 'sem_justa_causa' && inp.aviso === 'trabalhado_30') diasPagos = diasAviso - 30;
      if(inp.motivo === 'sem_justa_causa' && inp.aviso === 'trabalhado_total' && diasAviso > 30)
        avisoAlem30 = r2(base / 30 * (diasAviso - 30));
      var ultimoAniversario = addMeses(admissao, anos * 12);
      if(inp.motivo === 'sem_justa_causa' && inp.aviso !== 'indenizado' && anos > 0 && diffDias(ultimoAniversario, desligamento) < 90)
        alertas.push('Você completou mais um ano de empresa em ' + fmtData(ultimoAniversario) + '. Se a dispensa foi comunicada antes dessa data, a empresa pode ter contado 3 dias a menos de aviso. Confira a data que está no seu aviso prévio.');
    }
    var valorAviso = r2(base / 30 * diasPagos * (comClausula ? 1 : regra.aviso));
    var diasNaoCumpridos = 0;
    if(inp.motivo === 'pedido_demissao'){
      if(inp.aviso === 'nao_cumprido') diasNaoCumpridos = 30;
      if(inp.aviso === 'parcial'){
        diasNaoCumpridos = +inp.diasNaoCumpridos || 0;
        if(!(diasNaoCumpridos >= 1 && diasNaoCumpridos <= 29) || diasNaoCumpridos % 1) throw erro('Informe quantos dias do aviso faltaram, de 1 a 29.', 'r-dias-aviso');
      }
    }
    var descontoAviso = r2(salarioMes / 30 * diasNaoCumpridos);
    var fimEfetivo = addDias(desligamento, diasPagos);

    /* Contrato a prazo encerrado antes pela empresa: art. 479 da CLT */
    var diasRestantes = 0, indenizacao479 = 0;
    if(inp.motivo === 'antecipado_empresa'){
      var fimPrevisto = parseDataISO(inp.fimPrevisto);
      if(!fimPrevisto) throw erro('Informe a data em que o contrato deveria terminar.', 'r-fim-previsto');
      if(fimPrevisto <= desligamento) throw erro('A data prevista para o fim do contrato precisa ser depois do último dia de trabalho.', 'r-fim-previsto');
      if(fimPrevisto > addMeses(admissao, 24)) throw erro('Contrato a prazo tem, em regra, limite de 2 anos. Confira a data prevista.', 'r-fim-previsto');
      diasRestantes = diffDias(desligamento, fimPrevisto);
      if(comClausula) diasRestantes = 0;
      else indenizacao479 = r2(base / 30 * diasRestantes / 2);
    }

    /* 13º e férias */
    var devido = inp.motivo !== 'justa_causa';
    var anoSaida = desligamento.getUTCFullYear(), avosAno = 0, avosProx = 0, avosSemAviso = 0, avosFer = 0, periodosAviso = 0;
    if(devido){
      avosAno = avos13NoAno(admissao, anoSaida, fimEfetivo);
      avosProx = avos13NoAno(admissao, anoSaida + 1, fimEfetivo);
      avosSemAviso = avos13NoAno(admissao, anoSaida, desligamento);
      avosFer = avosFerias(admissao, desligamento, fimEfetivo);
      /* O aviso indenizado pode completar mais um ano de férias: ele vira período inteiro, e não 13/12. */
      periodosAviso = Math.min(Math.floor(avosFer / 12), anosCompletos(admissao, fimEfetivo) - anos);
      avosFer -= 12 * periodosAviso;
    }
    if(simples > 0 && diasPagos > 0 && addDias(addMeses(admissao, 12 * (anos + 1)), -1) < fimEfetivo)
      alertas.push('O prazo da empresa para conceder as férias que você marcou termina durante o aviso prévio. Pode haver discussão sobre o pagamento em dobro.');
    var avos13 = avosAno + avosProx;
    var decimoTerceiro = r2(base * avos13 / 12);
    var feriasProp = r2(base * avosFer / 12), tercoFeriasProp = r2(base * avosFer / 36);
    var feriasAviso = r2(base * periodosAviso), tercoFeriasAviso = r2(base * periodosAviso / 3);
    var feriasSimples = r2(base * simples), tercoFeriasSimples = r2(base * simples / 3);
    var feriasDobro = r2(base * dobro * 2), tercoFeriasDobro = r2(base * dobro * 2 / 3);

    /* FGTS: o depósito de 8% incide também sobre aviso e 13º (Súmula 305 do TST);
       a multa NÃO incide sobre o aviso indenizado nem sobre a projeção dele (OJ 42, II, da SDI-1; IRR 255 do TST). */
    var adiantamento13 = Math.max(0, +inp.adiantamento13 || 0);
    var informouFgts = inp.saldoFgts !== null && inp.saldoFgts !== undefined && inp.saldoFgts !== '';
    var saldoFgts = informouFgts ? Math.max(0, +inp.saldoFgts || 0) : 0, fgtsEstimado = !informouFgts, mf = mesesFgts(admissao, desligamento);
    /* Estimativa: meses + 13º de anos anteriores + 1/3 das férias já tiradas. */
    var feriasTiradas = Math.max(0, anos - simples - dobro);
    if(fgtsEstimado) saldoFgts = r2(base * 0.08 * (mf.meses + mf.avos13 / 12 + feriasTiradas / 3));
    if(informouFgts && saldoFgts === 0) alertas.push('Você informou FGTS zerado. Se a empresa não fez os depósitos, eles podem ser cobrados, e a multa também incide sobre o que deveria ter sido depositado.');
    var jaInclui = informouFgts && inp.fgtsInclui === 'sim';
    var abate13 = fgtsEstimado ? 0 : adiantamento13; /* a 1ª parcela já depositada está no saldo informado */
    var fgtsVerbas = jaInclui ? 0 : r2(0.08 * (saldoSalario + valorAviso + Math.max(0, decimoTerceiro - abate13)));
    var fgtsVerbasMulta = jaInclui ? 0 : r2(0.08 * (saldoSalario + Math.max(0, base * avosSemAviso / 12 - abate13)));
    var baseMulta = r2(saldoFgts + fgtsVerbasMulta), multa = r2(baseMulta * regra.multa);
    /* Saque: usa o saldo de hoje. O valor para fins rescisórios inclui o que já foi sacado, por isso não serve. */
    var informouDisponivel = inp.saldoDisponivel !== null && inp.saldoDisponivel !== undefined && inp.saldoDisponivel !== '';
    var saqueConhecido = informouDisponivel || fgtsEstimado;
    var fgtsTotal = r2((informouDisponivel ? Math.max(0, +inp.saldoDisponivel || 0) : saldoFgts) + fgtsVerbas);
    var bloqueado = inp.saqueAniversario === 'sim' && regra.saque > 0;
    var saqueFgts = bloqueado || !saqueConhecido ? 0 : r2(fgtsTotal * regra.saque);
    var multa477 = 0, pagamento = inp.pagamento ? parseDataISO(inp.pagamento) : null;
    /* Conta do último dia trabalhado (8ª Turma do TST). Outras turmas contam do fim da projeção do aviso: o resultado traz a ressalva. */
    var multa477Diverge = false;
    if(pagamento && pagamento > addDias(desligamento, 10)){ multa477 = base; multa477Diverge = pagamento <= addDias(fimEfetivo, 10); }

    /* Totais */
    var outros = Math.max(0, +inp.outrosDescontos || 0);
    var verbas = r2(saldoSalario + valorAviso + indenizacao479 + decimoTerceiro + feriasProp + tercoFeriasProp + feriasAviso + tercoFeriasAviso
      + feriasSimples + tercoFeriasSimples + feriasDobro + tercoFeriasDobro);
    var descontos = r2(descontoAviso + adiantamento13 + outros);
    var saldoVerbas = r2(verbas - descontos), totalVerbas = Math.max(0, saldoVerbas);
    if(saldoVerbas < 0) alertas.push('Os descontos informados passaram das verbas, por isso o total das verbas ficou em R$ 0,00. A lei limita a compensação na rescisão a um mês de remuneração (CLT, art. 477, § 5º): vale conferir esses descontos.');
    else if(descontoAviso + outros > base) alertas.push('Os descontos passam de um mês de remuneração, que é o limite de compensação na rescisão (CLT, art. 477, § 5º). Vale conferir.');

    /* INSS e IRRF: só saldo de salário e 13º. Aviso indenizado, férias indenizadas, art. 479 e multa ficam fora. */
    var calculaDescontos = anoSaida >= TABELAS_ANO;
    var inssSaldo = 0, inss13 = 0, irSaldo = 0, ir13 = 0;
    if(calculaDescontos){
      inssSaldo = calcInss(saldoSalario); inss13 = calcInss(decimoTerceiro);
      irSaldo = calcIrrf(saldoSalario, inssSaldo);
      /* O 13º gerado pelo aviso indenizado tem INSS, mas não tem Imposto de Renda (eSocial, rubrica 3010). */
      var normal13 = r2(base * avosSemAviso / 12);
      ir13 = calcIrrf(normal13, calcInss(normal13));
      /* Quem recebeu mais da metade já teve a 2ª parcela, com os descontos: cobra só a diferença. */
      if(adiantamento13 > base / 2 + 0.01){
        inss13 = Math.max(0, r2(inss13 - calcInss(adiantamento13)));
        ir13 = Math.max(0, r2(ir13 - calcIrrf(adiantamento13, calcInss(adiantamento13))));
      }
      if(anoSaida > TABELAS_ANO) alertas.push('INSS e Imposto de Renda foram estimados com as tabelas de ' + TABELAS_ANO + '. Os valores de ' + anoSaida + ' podem ser diferentes.');
    }
    else alertas.push('Para saídas antes de ' + TABELAS_ANO + ', a calculadora não estima INSS nem Imposto de Renda: os valores são brutos.');
    var tributos = r2(inssSaldo + inss13 + irSaldo + ir13);

    return {
      motivo: inp.motivo, aviso: inp.aviso, salario: salario, adicionaisFixos: fixos, salarioMes: salarioMes, mediaVariavel: media, base: base, comClausula: comClausula, diasNaoCumpridos: diasNaoCumpridos,
      avisoAlem30: avisoAlem30, multa477: multa477, multa477Diverge: multa477Diverge, periodosAviso: periodosAviso, feriasAviso: feriasAviso, tercoFeriasAviso: tercoFeriasAviso, saqueConhecido: saqueConhecido, jaInclui: jaInclui, anosCompletos: anos,
      diasAviso: diasAviso, diasPagos: diasPagos, diasSaldo: diasSaldo, fimEfetivo: fimEfetivo, anoSaida: anoSaida,
      saldoSalario: saldoSalario, valorAviso: valorAviso, descontoAviso: descontoAviso,
      diasRestantes: diasRestantes, indenizacao479: indenizacao479,
      avosAno: avosAno, avosProx: avosProx, avos13: avos13, decimoTerceiro: decimoTerceiro,
      avosFerias: avosFer, feriasProp: feriasProp, tercoFeriasProp: tercoFeriasProp,
      periodosSimples: simples, feriasSimples: feriasSimples, tercoFeriasSimples: tercoFeriasSimples,
      periodosDobro: dobro, feriasDobro: feriasDobro, tercoFeriasDobro: tercoFeriasDobro,
      saldoFgts: saldoFgts, fgtsEstimado: fgtsEstimado, mesesFgts: mf.meses, avos13Fgts: mf.avos13, feriasTiradas: feriasTiradas,
      fgtsVerbas: fgtsVerbas, fgtsVerbasMulta: fgtsVerbasMulta, baseMulta: baseMulta, pctMulta: regra.multa, multa: multa,
      fgtsTotal: fgtsTotal, pctSaque: regra.saque, saqueFgts: saqueFgts, bloqueado: bloqueado,
      adiantamento13: adiantamento13, outrosDescontos: outros, verbas: verbas, descontos: descontos,
      totalVerbas: totalVerbas, total: r2(totalVerbas + multa),
      calculaDescontos: calculaDescontos, inssSaldo: inssSaldo, inss13: inss13, irSaldo: irSaldo, ir13: ir13,
      tributos: tributos, liquido: Math.max(0, r2(totalVerbas - tributos)), alertas: alertas
    };
  }

  function calcInsalubridade(inp){
    var grau = +inp.grau || 0, recebido = Math.max(0, +inp.recebidoMensal || 0), recPct = +inp.recebidoPct || 0, alertas = [];
    if([10,20,40].indexOf(grau) < 0) throw erro('Escolha o grau: 10%, 20% ou 40%.', 'i-grau');
    var meses = validarMeses(+inp.meses || 0, 'i-meses', alertas);
    var fim = parseDataISO(inp.fim);
    if(!fim) throw erro('Informe a data final do período.', 'i-fim');
    if(!(+inp.base > 0) && addMeses(new Date(Date.UTC(fim.getUTCFullYear(), fim.getUTCMonth(), 1)), 1 - meses) < parseDataISO(SALARIO_MINIMO[0][0] + '-01'))
      throw erro('A calculadora tem o salário mínimo a partir de 2021. Reduza os meses ou confira a data final.', 'i-meses');
    avisarPrescricao(fim, meses, inp.hoje, alertas);
    var fixa = +inp.base || 0, faixas = [], periodo = 0, mensal = 0;
    for(var k = meses - 1; k >= 0; k--){
      var d = new Date(Date.UTC(fim.getUTCFullYear(), fim.getUTCMonth() - k, 1));
      var b = fixa > 0 ? fixa : salarioMinimoEm(d.getUTCFullYear(), d.getUTCMonth() + 1);
      var ult = faixas[faixas.length - 1];
      if(!ult || ult.base !== b){
        ult = { base: b, meses: 0, mensal: r2(b * grau / 100) };
        ult.recebido = recPct > 0 ? r2(b * recPct / 100) : recebido;
        ult.diferenca = r2(Math.max(0, ult.mensal - ult.recebido));
        faixas.push(ult);
      }
      ult.meses++;
      mensal = ult.mensal;
    }
    faixas.forEach(function(f){ f.total = r2(f.diferenca * f.meses); periodo = r2(periodo + f.total); });
    var r = reflexos(periodo), ultima = faixas[faixas.length - 1];
    recebido = ultima.recebido;
    if(recebido >= mensal && recebido > 0) alertas.push('O valor que você já recebe é igual ou maior que o estimado. Por esta conta, não aparece diferença no mês mais recente.');
    return { grau: grau, meses: meses, baseFixa: fixa > 0, base: ultima.base, faixas: faixas, mensal: mensal,
      recebidoMensal: recebido, diferencaMensal: ultima.diferenca, periodo: periodo,
      reflexo13: r.reflexo13, reflexoFerias: r.reflexoFerias, fgts: r.fgts, total: r.total, alertas: alertas };
  }

  function calcPericulosidade(inp){
    var salario = +inp.salarioBase || 0, recebido = Math.max(0, +inp.recebidoMensal || 0), alertas = [];
    if(salario <= 0) throw erro('Informe o salário base, por exemplo 2.500,00.', 'p-salario');
    var meses = validarMeses(+inp.meses || 0, 'p-meses', alertas);
    if(inp.fim) avisarPrescricao(inp.fim, meses, inp.hoje, alertas);
    var mensal = r2(salario * 0.30), diferenca = r2(Math.max(0, mensal - recebido));
    var grau = +inp.grauInsalubridade || 0, sm = +inp.salarioMinimo || 0, insal = r2(sm * grau / 100);
    if(grau > 0){
      alertas.push(insal > mensal
        ? 'Os dois adicionais não se somam. No seu caso, a insalubridade estimada (' + brl(insal) + ' por mês) é maior que a periculosidade (' + brl(mensal) + '). Vale fazer a conta também na aba Insalubridade.'
        : 'Os dois adicionais não se somam. No seu caso, a periculosidade estimada (' + brl(mensal) + ' por mês) é ' + (insal === mensal ? 'igual à' : 'maior que a') + ' insalubridade (' + brl(insal) + ').');
    }
    if(recebido >= mensal) alertas.push('O valor que você já recebe é igual ou maior que o estimado. Por esta conta, não aparece diferença.');
    var periodo = r2(diferenca * meses), r = reflexos(periodo);
    return { base: salario, meses: meses, mensal: mensal, insalubridadeMensal: insal,
      faixas: [{ base: salario, meses: meses, mensal: mensal, diferenca: diferenca, total: periodo }],
      recebidoMensal: recebido, diferencaMensal: diferenca, periodo: periodo,
      reflexo13: r.reflexo13, reflexoFerias: r.reflexoFerias, fgts: r.fgts, total: r.total, alertas: alertas };
  }

  function calcHorasExtras(inp){
    var salario = +inp.salario || 0, adicionais = Math.max(0, +inp.adicionais || 0), alertas = [];
    if(salario <= 0) throw erro('Informe o salário mensal, por exemplo 2.200,00.', 'h-salario');
    var divisor = 0;
    if(inp.jornada !== 'auto'){
      divisor = inp.jornada === 'outro' ? (+inp.divisor || 0) : (+inp.jornada || 0);
      if(divisor < 60 || divisor > 220) throw erro('O divisor é o total de horas do mês e fica, em regra, entre 60 e 220. Não use as horas da semana.', 'h-divisor');
    }
    var qtd50 = Math.max(0, +inp.qtd50 || 0), qtd100 = Math.max(0, +inp.qtd100 || 0);
    if(qtd50 <= 0 && qtd100 <= 0) throw erro('Informe quantas horas extras você fazia por mês.', 'h-qtd50');
    if(qtd50 + qtd100 > 400) throw erro('A quantidade de horas extras por mês está alta demais. Confira se você informou o total do mês.', 'h-qtd50');
    var pct50 = inp.pct50 === undefined ? 50 : +inp.pct50, pct100 = inp.pct100 === undefined ? 100 : +inp.pct100;
    if(!(pct50 >= 50)) throw erro('O adicional de hora extra não pode ser menor que 50% (Constituição, art. 7º, XVI).', 'h-pct50');
    if(!(pct100 >= 50)) throw erro('Confira o adicional das horas em dia de folga. O mais comum é 100%.', 'h-pct100');
    if(pct100 < 100 && qtd100 > 0) alertas.push('Trabalho em domingo ou feriado sem folga compensatória é, em regra, pago em dobro (100%). Você usou um percentual menor.');
    var uteis = inp.diasUteis === undefined ? 25 : +inp.diasUteis, domingos = inp.domingosFeriados === undefined ? 5 : +inp.domingosFeriados;
    if(!(uteis >= 1) || uteis % 1 || domingos % 1 || uteis + domingos > 31) throw erro('Confira os dias úteis e os domingos e feriados: use números inteiros que, juntos, não passem de 31.', 'h-uteis');
    var meses = validarMeses(+inp.meses || 0, 'h-meses', alertas);
    var fim = parseDataISO(inp.fim);
    if(!fim) throw erro('Informe a data final do período.', 'h-fim');

    var baseHora = salario + adicionais, periodo = 0, baseReflexo = 0, partes = dividirPeriodo(fim, meses);
    avisarPrescricao(fim, meses, inp.hoje, alertas);
    if(partes.length > 1) alertas.push('O período passa por mais de uma regra. A conta supõe que as horas extras foram feitas de modo parecido em todos os meses.');
    partes.forEach(function(p){
      if(divisor) p.divisor = divisor;
      p.valorHora = baseHora / p.divisor;
      p.valor50 = r2(p.valorHora * (1 + pct50 / 100) * qtd50);
      p.valor100 = r2(p.valorHora * (1 + pct100 / 100) * qtd100);
      p.subtotal = r2(p.valor50 + p.valor100);
      p.dsr = r2(p.novo ? p.subtotal / 6 : p.subtotal / uteis * domingos);
      p.totalMensal = r2(p.subtotal + p.dsr);
      p.total = r2(p.totalMensal * p.meses);
      periodo = r2(periodo + p.total);
      baseReflexo = r2(baseReflexo + (p.semReflexoDsr ? p.subtotal * p.meses : p.total));
    });
    var r = reflexos(periodo, baseReflexo);
    return { salario: salario, adicionais: adicionais, baseHora: baseHora, qtd50: qtd50, pct50: pct50, qtd100: qtd100, pct100: pct100,
      uteis: uteis, domingos: domingos, meses: meses, partes: partes, baseReflexo: baseReflexo, mediaMensal: r2(periodo / meses), periodo: periodo,
      reflexo13: r.reflexo13, reflexoFerias: r.reflexoFerias, fgts: r.fgts, total: r.total, alertas: alertas };
  }

  /* Explicação de cada verba, com a conta do próprio usuário. Devolve { nome, valor, texto, conta, art } ou { nome, nao, texto, art }. */
  function explicarVerbas(r){
    var L = [], m = r.motivo, b = brl(r.base), acordo = m === 'acordo', justa = m === 'justa_causa';
    var comMedia = r.mediaVariavel > 0 || r.adicionaisFixos > 0 ? ' (salário + adicionais e média dos variáveis)' : '';
    function sim(nome, valor, texto, conta, art){ L.push({ nome: nome, valor: valor, texto: texto, conta: conta, art: art || '' }); }
    function nao(nome, texto, art){ L.push({ nome: nome, nao: true, texto: texto, art: art || '' }); }

    sim('Saldo de salário', r.saldoSalario, 'É o pagamento dos dias que você trabalhou no mês da saída. É devido em qualquer tipo de saída, até na justa causa.',
      (r.adicionaisFixos > 0 ? 'Salário e adicionais fixos de ' : 'Salário de ') + brl(r.salarioMes) + ' ÷ 30 = ' + brl(r.salarioMes / 30) + ' por dia × ' + r.diasSaldo + ' dia(s) = ' + brl(r.saldoSalario) + '.', 'saldo');

    if(r.valorAviso > 0) sim('Aviso prévio indenizado', r.valorAviso,
      'É o valor pago quando a empresa encerra o contrato sem deixar o empregado trabalhar todo o aviso. São 30 dias, mais 3 dias por ano completo de empresa, até 90 dias (Lei 12.506/2011). Esse tempo também conta para o 13º e as férias.' + (acordo ? ' Na saída por acordo, o aviso indenizado é pago pela metade.' : ''),
      r.anosCompletos + ' ano(s) completo(s) dão ' + r.diasAviso + ' dias de aviso' + (r.diasPagos !== r.diasAviso ? ', dos quais ' + r.diasPagos + ' não foram trabalhados' : '') + '. ' + b + comMedia + ' ÷ 30 × ' + r.diasPagos + (acordo ? ' ÷ 2' : '') + ' = ' + brl(r.valorAviso) + '.', 'aviso');
    else if(r.descontoAviso > 0) nao('Aviso prévio', 'Quem pede demissão e não cumpre o aviso pode ter os dias que faltaram descontados: ' + r.diasNaoCumpridos + ' dia(s), ' + brl(r.descontoAviso) + ' (CLT, art. 487, § 2º). Se a empresa dispensou você de cumprir, o desconto não é devido.', 'aviso');
    else if(m === 'sem_justa_causa' || acordo) nao('Aviso prévio indenizado', 'Pelo que você informou, o aviso foi trabalhado. Os dias trabalhados são pagos como salário.' + (r.avisoAlem30 > 0 ? ' O TST tem decidido que a empresa só pode exigir 30 dias: os outros ' + (r.diasAviso - 30) + ' podem ser cobrados, no valor aproximado de ' + brl(r.avisoAlem30) + '.' : ''), 'aviso');
    else if(m === 'pedido_demissao') nao('Aviso prévio indenizado', 'Quem pede demissão não recebe aviso prévio indenizado: é o empregado que deve o aviso à empresa.', 'aviso');
    else if(justa) nao('Aviso prévio', 'Na justa causa, o contrato termina na hora e não há aviso prévio.', 'aviso');
    else nao('Aviso prévio', 'No contrato com data para acabar, em regra não há aviso prévio. A exceção é o contrato com cláusula que permite a saída antecipada dos dois lados (CLT, art. 481).', 'aviso');

    if(r.indenizacao479 > 0) sim('Indenização pelo fim antecipado do contrato', r.indenizacao479,
      'Se a empresa encerra o contrato de experiência ou a prazo antes da data combinada, sem justa causa, deve pagar metade do que você receberia até o fim (CLT, art. 479).',
      'Faltavam ' + r.diasRestantes + ' dia(s). ' + b + ' ÷ 30 × ' + r.diasRestantes + ' ÷ 2 = ' + brl(r.indenizacao479) + '.', 'antecipado_empresa');

    if(justa) nao('13º salário proporcional', 'Na justa causa, em regra não é devido o 13º proporcional do ano da saída (Lei 4.090/1962, art. 3º). O TST ainda vai fixar uma tese sobre o assunto (Tema 96). O 13º de anos anteriores que não foi pago continua devido.', 'decimo');
    else if(r.decimoTerceiro > 0) sim('13º salário proporcional', r.decimoTerceiro,
      'É a parte do 13º que você ganhou no ano da saída. Cada mês com 15 dias ou mais de trabalho vale 1/12' + (r.diasPagos > 0 ? ', e o aviso prévio indenizado também conta' : '') + '.',
      b + comMedia + ' ÷ 12 = ' + brl(r.base / 12) + ' por mês × ' + r.avos13 + ' = ' + brl(r.decimoTerceiro) + '.' + (r.adiantamento13 > 0 ? ' Os ' + brl(r.adiantamento13) + ' que você já recebeu foram descontados.' : ''), 'decimo');
    else nao('13º salário proporcional', 'Nenhum mês do ano da saída chegou a 15 dias de trabalho, por isso não há fração de 13º.', 'decimo');

    if(r.periodosSimples > 0) sim('Férias vencidas no prazo + 1/3', r2(r.feriasSimples + r.tercoFeriasSimples),
      'São as férias de um ano já completo que você não tirou, quando a empresa ainda estava no prazo de 12 meses para conceder. São pagas em qualquer tipo de saída, com o acréscimo de 1/3 da Constituição.',
      r.periodosSimples + ' período × ' + b + ' = ' + brl(r.feriasSimples) + ', mais 1/3 (' + brl(r.tercoFeriasSimples) + ').', 'feriasVencidas');
    if(r.periodosDobro > 0) sim('Férias vencidas em dobro + 1/3', r2(r.feriasDobro + r.tercoFeriasDobro),
      'Quando a empresa deixa passar os 12 meses que tinha para conceder as férias, deve pagar em dobro (CLT, art. 137). O 1/3 é calculado sobre o valor já dobrado.',
      r.periodosDobro + ' período(s) × ' + b + ' × 2 = ' + brl(r.feriasDobro) + ', mais 1/3 (' + brl(r.tercoFeriasDobro) + ').', 'feriasVencidas');
    if(r.periodosAviso > 0) sim('Férias completadas no aviso + 1/3', r2(r.feriasAviso + r.tercoFeriasAviso),
      'O aviso prévio indenizado conta como tempo de serviço. Com ele, você completou mais um ano de férias, que é pago inteiro, com 1/3.',
      r.periodosAviso + ' período × ' + b + ' = ' + brl(r.feriasAviso) + ', mais 1/3 (' + brl(r.tercoFeriasAviso) + ').', 'feriasProporcionais');
    if(!r.periodosSimples && !r.periodosDobro) nao('Férias vencidas', 'Você não marcou nenhum ano de férias vencidas. Se deixou de tirar férias em algum ano, volte e marque: elas são devidas até na justa causa.', 'feriasVencidas');

    if(justa) nao('Férias proporcionais + 1/3', 'Na justa causa, em regra não são devidas (CLT, art. 146, parágrafo único, e Súmula 171 do TST). Há decisões da 2ª Turma do TST em sentido contrário, e o tribunal ainda vai fixar uma tese para todos os casos (Tema 96).', 'feriasProporcionais');
    else if(r.feriasProp > 0) sim('Férias proporcionais + 1/3', r2(r.feriasProp + r.tercoFeriasProp),
      'São as férias do ano que ainda não tinha se completado. A contagem começa no aniversário da sua admissão, e não em janeiro. Cada mês com 15 dias ou mais vale 1/12.',
      b + comMedia + ' ÷ 12 × ' + r.avosFerias + ' = ' + brl(r.feriasProp) + ', mais 1/3 (' + brl(r.tercoFeriasProp) + ').', 'feriasProporcionais');
    else nao('Férias proporcionais + 1/3', 'Desde o último aniversário da sua admissão, nenhum mês chegou a 15 dias, por isso não há fração de férias.', 'feriasProporcionais');

    if(r.multa > 0) sim('Multa do FGTS (' + Math.round(r.pctMulta * 100) + '%)', r.multa,
      acordo ? 'Na saída por acordo, a multa cai pela metade: 20% dos depósitos do FGTS (CLT, art. 484-A). O valor vai para a sua conta do FGTS.'
        : 'É a compensação pela saída sem justa causa: 40% de tudo o que a empresa depositou, ou deveria ter depositado, no seu FGTS durante o contrato, mesmo que você já tenha sacado uma parte (Lei 8.036/1990, art. 18, § 1º). O valor vai para a sua conta do FGTS.',
      'FGTS do contrato ' + brl(r.saldoFgts) + (r.fgtsEstimado ? ' (estimado)' : ' (informado por você)') + (r.jaInclui ? ', já com os depósitos da rescisão' : ' + depósito do saldo de salário e do 13º ' + brl(r.fgtsVerbasMulta)) + ' = ' + brl(r.baseMulta) + ' × ' + Math.round(r.pctMulta * 100) + '% = ' + brl(r.multa) + '.', 'multaFgts');
    else nao('Multa do FGTS', m === 'fim_prazo' ? 'Quando o contrato termina na data combinada, não há multa. O saldo do FGTS pode ser sacado.' : 'Nesse tipo de saída não há multa do FGTS. O saldo continua na conta, em seu nome.', 'multaFgts');
    return L;
  }
  /*PURO-FIM*/

  /* ===== Contagem de uso =====
     Usa o Google Analytics (gtag) já instalado no site; sem ele, deixa o evento no dataLayer para o GTM.
     Só envia o nome da aba e o ponto do clique: nunca valores, datas, motivo ou texto preenchido. */
  function contar(evento, extra){
    var dados = { ferramenta: 'calculadora_trabalhista' };
    if(extra && extra.aba) dados.aba = extra.aba;
    if(extra && extra.local) dados.local = extra.local;
    try {
      if(typeof window.gtag === 'function') window.gtag('event', evento, dados);
      else {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: evento, ferramenta: dados.ferramenta, aba: dados.aba, local: dados.local });
      }
    } catch(e){}
  }

  /* ===== Tela ===== */
  function escHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function row(nome, mem, valor, cls, neg){
    return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + escHtml(nome) + (mem ? '<small>' + escHtml(mem) + '</small>' : '')
      + '</td><td class="val">' + (neg && valor > 0 ? '- ' : '') + brl(valor) + '</td></tr>';
  }
  function secRow(t){ return '<tr class="sec"><td colspan="2">' + escHtml(t) + '</td></tr>'; }
  function alertasHtml(lista){ return lista.map(function(a){ return '<p class="info alerta">' + escHtml(a) + '</p>'; }).join(''); }
  function hojeISO(){
    var h = new Date();
    return h.getFullYear() + '-' + String(h.getMonth() + 1).padStart(2,'0') + '-' + String(h.getDate()).padStart(2,'0');
  }
  function dataOuHoje(id){ return $(id).value || hojeISO(); }
  /* Campo vazio usa o padrão; texto que não é número vira erro, nunca zero em silêncio. */
  function num(id, padrao){
    var el = $(id), v = lerNumero(el.value);
    if(v === null || (el.validity && el.validity.badInput)) throw erro('Não entendi o valor "' + el.value + '". Escreva só o número, por exemplo 1.500,00.', id);
    return isNaN(v) ? padrao : v;
  }
  /* Cada aba guarda o seu resumo: o botão do WhatsApp leva sempre o da aba que está aberta. */
  var mensagens = {};
  function abaAberta(){ var b = document.querySelector('.calc-tab.is-active'); return b ? b.getAttribute('data-tab') : 'rescisao'; }
  function aplicarMensagem(){
    var msg = mensagens[abaAberta()] || MSG_GERAL;
    document.querySelectorAll('.wa-res').forEach(function(a){ a.href = WA + '?text=' + encodeURIComponent(msg); });
  }
  function definirMensagem(msg){ mensagens[abaAberta()] = msg; aplicarMensagem(); }
  function limparErro(aba){
    $('erro-' + aba).textContent = ''; $('erro-' + aba).style.display = 'none';
    document.querySelectorAll('#panel-' + aba + ' [aria-invalid]').forEach(function(c){ c.removeAttribute('aria-invalid'); });
  }
  function esconderResultado(aba){ $('res-' + aba).style.display = 'none'; mensagens[aba] = ''; aplicarMensagem(); }
  function mostrarResultado(aba){
    var res = $('res-' + aba), suave = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    res.style.display = 'block';
    res.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
    contar('calc_resultado', { aba: aba });
  }
  function ligar(aba, calcular){
    var botao = $('btn-' + aba), painel = $('panel-' + aba);
    botao.addEventListener('click', function(){
      limparErro(aba);
      try { calcular(); mostrarResultado(aba); }
      catch(e){
        esconderResultado(aba);
        $('erro-' + aba).textContent = e.campo !== undefined ? e.message : 'Não foi possível calcular. Confira os dados e tente de novo.';
        $('erro-' + aba).style.display = 'block';
        if(e.campo && $(e.campo)){ $(e.campo).setAttribute('aria-invalid','true'); $(e.campo).focus(); }
      }
    });
    /* Mudou um dado: o resultado antigo e o resumo do WhatsApp deixam de valer. */
    painel.addEventListener('input', function(){ limparErro(aba); esconderResultado(aba); });
    painel.addEventListener('keydown', function(e){ if(e.key === 'Enter' && e.target.tagName === 'INPUT'){ e.preventDefault(); botao.click(); } });
  }

  /* ===== Abas ===== */
  var abas = document.querySelectorAll('.calc-tab'), paineis = document.querySelectorAll('.calc-panel');
  function ativarAba(nome){
    abas.forEach(function(b){
      var ativa = b.getAttribute('data-tab') === nome;
      b.classList.toggle('is-active', ativa);
      b.setAttribute('aria-selected', ativa ? 'true' : 'false');
    });
    paineis.forEach(function(p){ var ativo = p.id === 'panel-' + nome; p.classList.toggle('is-active', ativo); p.hidden = !ativo; });
    aplicarMensagem();
  }
  function normalizarAba(raw){
    var s = String(raw || '').toLowerCase().trim();
    if(s === 'horas-extras' || s === 'horas') return 'horas';
    return ['rescisao','insalubridade','periculosidade'].indexOf(s) > -1 ? s : '';
  }
  abas.forEach(function(b){
    b.addEventListener('click', function(){
      var nome = b.getAttribute('data-tab');
      ativarAba(nome);
      try { /* mantém os outros parâmetros do endereço, como os de campanha (utm) */
        var u = new URL(location.href);
        u.searchParams.set('aba', nome === 'horas' ? 'horas-extras' : nome);
        history.replaceState(null, '', u.pathname + u.search);
      } catch(e){}
    });
  });
  var abaInicial = '';
  try { abaInicial = normalizarAba(new URLSearchParams(location.search).get('aba')); } catch(e){}
  abaInicial = abaInicial || normalizarAba((location.hash || '').replace(/^#/, ''));
  if(abaInicial) ativarAba(abaInicial);

  /* ===== 1. RESCISÃO ===== */
  var MOT = {
    sem_justa_causa: 'Dispensa sem justa causa', pedido_demissao: 'Pedido de demissão',
    acordo: 'Acordo entre as partes (art. 484-A da CLT)', rescisao_indireta: 'Rescisão indireta (falta grave da empresa)',
    fim_prazo: 'Fim do contrato de experiência ou a prazo', antecipado_empresa: 'Contrato a prazo encerrado antes pela empresa',
    justa_causa: 'Dispensa por justa causa'
  };
  var AVISOS = {
    sem_justa_causa: [['indenizado','Não trabalhei o aviso (saí na hora)'],['trabalhado_30','Trabalhei 30 dias de aviso'],['trabalhado_total','Trabalhei todos os dias do aviso, inclusive os que passam de 30']],
    pedido_demissao: [['trabalhado','Cumpri o aviso'],['nao_cumprido','Não cumpri nenhum dia do aviso'],['parcial','Cumpri só uma parte do aviso'],['dispensado','A empresa me dispensou de cumprir']],
    acordo: [['indenizado','Não trabalhei o aviso (pago pela metade)'],['trabalhado','Trabalhei o aviso']]
  };
  function ajustarMotivo(){
    var mot = $('r-motivo').value, ops = AVISOS[mot] || [], sel = $('r-aviso');
    sel.innerHTML = '';
    ops.forEach(function(o){ var e = document.createElement('option'); e.value = o[0]; e.textContent = o[1]; sel.appendChild(e); });
    $('box-aviso').style.display = ops.length ? '' : 'none';
    $('box-fim-previsto').style.display = mot === 'antecipado_empresa' ? '' : 'none';
    ajustarAviso();
  }
  function ajustarAviso(){ $('box-dias-aviso').style.display = $('r-motivo').value === 'pedido_demissao' && $('r-aviso').value === 'parcial' ? '' : 'none'; }
  function ajustarFgts(){ $('box-fgts').style.display = $('r-fgts').value.trim() ? '' : 'none'; }
  $('r-motivo').addEventListener('change', ajustarMotivo);
  $('r-aviso').addEventListener('change', ajustarAviso);
  $('r-fgts').addEventListener('input', ajustarFgts);
  ajustarMotivo(); ajustarFgts();
  /* Férias vencidas: um botão por ano ainda não prescrito, já separado entre no prazo e fora do prazo. */
  var ICONE_ANO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
  function chipAno(p){
    return '<label class="ano-chip"><input type="checkbox" data-tipo="' + (p.dobro ? 'dobro' : 'simples') + '" value="' + p.id + '"><span>' + ICONE_ANO
      + '<i style="font-style:normal">' + p.inicio.getUTCFullYear() + '/' + p.fim.getUTCFullYear() + '<em>trabalhado de ' + fmtData(p.inicio) + ' a ' + fmtData(p.fim) + '</em></i></span></label>';
  }
  function marcados(tipo){ return document.querySelectorAll('#panel-rescisao .ano-chip input[data-tipo="' + tipo + '"]:checked').length; }
  function montarFerias(){
    var a = parseDataISO($('r-admissao').value), d = parseDataISO($('r-desligamento').value), antes = {};
    document.querySelectorAll('#panel-rescisao .ano-chip input:checked').forEach(function(c){ antes[c.value] = true; });
    var simples = $('r-ferias-simples'), dobro = $('r-ferias-dobro'), dica = $('r-ferias-dica');
    function vazio(t){ return '<p class="ferias-vazio">' + t + '</p>'; }
    dica.style.display = 'none';
    if(!a || !d || d < a || a.getUTCFullYear() < 1950 || d.getUTCFullYear() > 2100){
      simples.innerHTML = dobro.innerHTML = vazio('Preencha as datas de entrada e de saída, lá em cima, para os anos aparecerem aqui.');
      return;
    }
    var todos = periodosFerias(a, d, parseDataISO(hojeISO()));
    var vivos = todos.filter(function(p){ return !p.prescrito; }), presc = todos.filter(function(p){ return p.prescrito; });
    var s = vivos.filter(function(p){ return !p.dobro; }), v = vivos.filter(function(p){ return p.dobro; });
    if(!todos.length) simples.innerHTML = vazio('Pelas datas, você não completou um ano de empresa. As férias proporcionais são calculadas sozinhas.');
    else simples.innerHTML = s.length ? s.map(chipAno).join('') : vazio('Nenhum ano nessa situação.');
    dobro.innerHTML = v.length ? v.map(chipAno).join('') : vazio('Nenhum ano nessa situação.');
    document.querySelectorAll('#panel-rescisao .ano-chip input').forEach(function(c){ if(antes[c.value]) c.checked = true; });
    if(presc.length){
      dica.innerHTML = '<b>' + (presc.length > 1 ? 'Férias de ' + presc[0].inicio.getUTCFullYear() + ' a ' + presc[presc.length - 1].fim.getUTCFullYear() : 'Férias de ' + presc[0].inicio.getUTCFullYear() + '/' + presc[0].fim.getUTCFullYear())
        + ':</b> não aparecem porque, em regra, já prescreveram. A cobrança alcança 5 anos, contados do fim do prazo que a empresa tinha para conceder (CLT, art. 149). Existem exceções.';
      dica.style.display = 'block';
    }
  }
  $('r-admissao').addEventListener('input', montarFerias);
  $('r-desligamento').addEventListener('input', montarFerias);
  montarFerias();

  ligar('rescisao', function(){
    var mot = $('r-motivo').value;
    var r = calcRescisao({
      salario: num('r-salario', 0), adicionaisFixos: num('r-fixos', 0), mediaVariavel: num('r-media', 0), motivo: mot, clausula481: $('r-clausula').value,
      diasNaoCumpridos: $('r-aviso').value === 'parcial' ? num('r-dias-aviso', 0) : 0, pagamento: $('r-pagamento').value, aviso: $('r-aviso').value,
      admissao: $('r-admissao').value, desligamento: $('r-desligamento').value, fimPrevisto: $('r-fim-previsto').value,
      feriasVencidasSimples: marcados('simples'), feriasVencidasDobro: marcados('dobro'),
      saldoFgts: num('r-fgts', null), fgtsInclui: $('r-fgts-inclui').value, saldoDisponivel: $('r-fgts').value.trim() ? num('r-fgts-saldo', null) : null, saqueAniversario: $('r-saque-aniversario').value,
      adiantamento13: num('r-adiant13', 0), outrosDescontos: num('r-descontos', 0)
    });
    var proj = r.diasPagos > 0 ? ', contando o aviso até ' + fmtData(r.fimEfetivo) : '';
    var h = secRow('Verbas rescisórias (valores brutos)');
    if(r.base > r.salario) h += row('Base de cálculo', 'salário ' + brl(r.salario) + (r.adicionaisFixos > 0 ? ' + adicionais fixos ' + brl(r.adicionaisFixos) : '') + (r.mediaVariavel > 0 ? ' + média dos variáveis ' + brl(r.mediaVariavel) : '') + ': usada para aviso prévio, 13º e férias', r.base, 'sub');
    h += row('Saldo de salário', brl(r.salarioMes) + ' ÷ 30 × ' + r.diasSaldo + ' dia(s)', r.saldoSalario);
    if(r.valorAviso > 0) h += row(
      mot === 'acordo' ? 'Aviso prévio indenizado (metade)' : (r.aviso === 'trabalhado_30' ? 'Aviso prévio: dias além dos 30 trabalhados' : 'Aviso prévio indenizado'),
      brl(r.base) + ' ÷ 30 × ' + r.diasPagos + ' dias' + (mot === 'acordo' ? ' ÷ 2' : '') + '. Aviso total: ' + r.diasAviso + ' dias (30 + 3 por ano completo: ' + r.anosCompletos + ' ano(s), máximo de 90)', r.valorAviso);
    if(r.indenizacao479 > 0) h += row('Indenização pelo fim antecipado (art. 479 da CLT)', 'metade de ' + r.diasRestantes + ' dia(s) que faltavam: ' + brl(r.base) + ' ÷ 30 × ' + r.diasRestantes + ' ÷ 2', r.indenizacao479);
    if(r.decimoTerceiro > 0) h += row('13º salário proporcional',
      (r.avosProx > 0 ? r.avosAno + '/12 de ' + r.anoSaida + ' + ' + r.avosProx + '/12 de ' + (r.anoSaida + 1) : r.avosAno + '/12') + ' × ' + brl(r.base) + proj, r.decimoTerceiro);
    if(r.feriasProp > 0){
      h += row('Férias proporcionais', r.avosFerias + '/12 × ' + brl(r.base) + proj, r.feriasProp);
      h += row('Terço das férias proporcionais', '1/3 × ' + brl(r.feriasProp), r.tercoFeriasProp);
    }
    if(r.periodosAviso > 0){
      h += row('Férias completadas no aviso prévio', r.periodosAviso + ' período × ' + brl(r.base) + proj, r.feriasAviso);
      h += row('Terço dessas férias', '1/3 × ' + brl(r.feriasAviso), r.tercoFeriasAviso);
    }
    if(r.periodosSimples > 0){
      h += row('Férias vencidas simples', r.periodosSimples + ' período(s) × ' + brl(r.base), r.feriasSimples);
      h += row('Terço das férias vencidas simples', '1/3 × ' + brl(r.feriasSimples), r.tercoFeriasSimples);
    }
    if(r.periodosDobro > 0){
      h += row('Férias vencidas em dobro (art. 137 da CLT)', r.periodosDobro + ' período(s) × ' + brl(r.base) + ' × 2', r.feriasDobro);
      h += row('Terço das férias vencidas em dobro', '1/3 × ' + brl(r.feriasDobro), r.tercoFeriasDobro);
    }
    if(r.descontos > 0){
      h += secRow('Descontos informados');
      if(r.descontoAviso > 0) h += row('Aviso prévio não cumprido', r.diasNaoCumpridos + ' dia(s) de salário', r.descontoAviso, 'neg', true);
      if(r.adiantamento13 > 0) h += row('13º já recebido', 'valor informado', r.adiantamento13, 'neg', true);
      if(r.outrosDescontos > 0) h += row('Outros descontos', 'valor informado', r.outrosDescontos, 'neg', true);
    }
    h += row('Total bruto das verbas (sem a multa do FGTS)', r.descontos > 0 ? brl(r.verbas) + ' − ' + brl(r.descontos) : 'soma das verbas acima', r.totalVerbas, 'sub');

    if(r.calculaDescontos){
      h += secRow('INSS e Imposto de Renda (estimativa)');
      h += row('INSS sobre o saldo de salário', 'tabela progressiva de ' + TABELAS_ANO, r.inssSaldo, 'neg', true);
      if(r.decimoTerceiro > 0) h += row('INSS sobre o 13º', r.adiantamento13 > r.base / 2 ? 'só a diferença: a 2ª parcela já teve desconto' : 'calculado separado do salário', r.inss13, 'neg', true);
      h += row('Imposto de Renda', 'saldo de salário ' + brl(r.irSaldo) + ' + 13º ' + brl(r.ir13) + ', sem dependentes', r.irSaldo + r.ir13, 'neg', true);
      h += row('Líquido estimado das verbas', 'aviso indenizado, férias indenizadas e multa do FGTS ficaram sem desconto', r.liquido, 'sub');
    }

    h += secRow('FGTS e multa');
    h += row('Saldo do FGTS' + (r.fgtsEstimado ? ' (estimado)' : ' (informado)'),
      r.fgtsEstimado ? '8% × ' + brl(r.base) + ' × (' + fmtNum(r.mesesFgts) + ' mês(es) até o mês anterior à saída + ' + r.avos13Fgts + '/12 de 13º de anos anteriores + 1/3 de ' + r.feriasTiradas + ' férias tiradas), com o salário atual e sem correção' : 'valor informado por você', r.saldoFgts, 'info-row');
    if(!r.jaInclui) h += row('FGTS de 8% sobre as verbas da rescisão', 'saldo de salário, aviso indenizado e 13º. Férias indenizadas não entram', r.fgtsVerbas, 'info-row');
    if(r.pctMulta > 0){
      var pct = Math.round(r.pctMulta * 100);
      h += row('Multa do FGTS (' + pct + '%)', pct + '% × ' + (r.jaInclui ? brl(r.saldoFgts) + ', já com os depósitos da rescisão' : '(' + brl(r.saldoFgts) + ' + 8% do saldo de salário e do 13º ' + brl(r.fgtsVerbasMulta) + ')') + '. O aviso indenizado não entra na base da multa (TST, OJ 42 da SDI-1)', r.multa);
    }
    h += row('Total estimado', r.pctMulta > 0 ? 'pago pela empresa ' + brl(r.totalVerbas) + ' + multa depositada no FGTS ' + brl(r.multa) + '. Antes de INSS e Imposto de Renda e sem o saldo do FGTS' : 'verbas depois dos descontos informados, antes de INSS e Imposto de Renda', r.total, 'tot');
    if(r.avisoAlem30 > 0) h += row('Possível diferença: aviso trabalhado além de 30 dias', brl(r.base) + ' ÷ 30 × ' + (r.diasAviso - 30) + ' dia(s). Não está no total: segue decisões do TST e pode ser contestada', r.avisoAlem30, 'tot-alt');
    if(r.multa477 > 0) h += row('Possível multa por atraso no pagamento', r.multa477Diverge ? 'pagamento mais de 10 dias depois do último dia trabalhado (CLT, art. 477, § 8º). Ressalva: há decisões do TST que contam os 10 dias só do fim do aviso indenizado, e por elas não haveria multa. Não está no total' : 'pagamento depois de 10 dias (CLT, art. 477, § 8º). Não está no total', r.multa477, 'tot-alt');
    if(r.saqueFgts > 0) h += row('Referência: total + saque do FGTS', brl(r.total) + ' + ' + Math.round(r.pctSaque * 100) + '% de ' + brl(r.fgtsTotal), r2(r.total + r.saqueFgts), 'tot-alt');

    $('r-tabela').innerHTML = h;
    $('r-verbas').innerHTML = explicarVerbas(r).map(function(v){
      var url = ARTIGOS[v.art];
      return '<details class="verba' + (v.nao ? ' nao' : '') + '"><summary>' + escHtml(v.nome) + '<b>' + (v.nao ? 'não entra' : brl(v.valor)) + '</b></summary><div><p>' + escHtml(v.texto) + '</p>'
        + (v.conta ? '<p><b>A sua conta:</b> ' + escHtml(v.conta) + '</p>' : '') + (url ? '<p><a href="' + url + '">Ler o artigo completo</a></p>' : '') + '</div></details>';
    }).join('');
    var artMotivo = ARTIGOS[mot];
    $('r-artigo').innerHTML = artMotivo ? 'Quer entender melhor esse tipo de saída? <a href="' + artMotivo + '">' + MOT[mot] + ': veja todos os direitos</a>.' : '';
    $('r-artigo').style.display = artMotivo ? '' : 'none';
    var temSeguro = ['sem_justa_causa','rescisao_indireta','antecipado_empresa'].indexOf(mot) > -1;
    $('r-seguro-texto').textContent = temSeguro
      ? 'Nesse tipo de saída, pode haver seguro-desemprego. Ele não está somado no total acima. Veja se você cumpre os requisitos, quantas parcelas são e o valor de cada uma.'
      : 'Em regra, esse tipo de saída não dá direito ao seguro-desemprego. A calculadora explica o motivo e em quais casos ele é pago.';
    $('r-alertas').innerHTML = alertasHtml(r.alertas);
    $('r-total').textContent = brl(r.total);
    $('r-resumo').textContent = MOT[mot] + ' · ' + r.anosCompletos + ' ano(s) completo(s) de empresa' + '. Pago pela empresa: ' + brl(r.totalVerbas) + (r.calculaDescontos ? ' (cerca de ' + brl(r.liquido) + ' depois de INSS e Imposto de Renda)' : '') + (r.multa > 0 ? '. Depositado na conta do FGTS: multa de ' + brl(r.multa) + '.' : '.');

    var saque;
    if(r.pctSaque === 0) saque = 'Nesse tipo de saída, em regra, não há saque imediato do FGTS nem multa.';
    else if(r.bloqueado) saque = 'Como você aderiu ao saque-aniversário, em regra o saldo do FGTS fica bloqueado nessa saída' + (r.multa > 0 ? ' e só a multa, estimada em ' + brl(r.multa) + ', pode ser sacada.' : '.');
    else if(!r.saqueConhecido) saque = 'Em regra, você pode sacar ' + (r.pctSaque < 1 ? 'até 80% do saldo' : 'o saldo') + ' que estiver na conta desse contrato. O valor para fins rescisórios não serve para isso, porque inclui o que você já sacou.' + (r.multa > 0 ? ' A multa é estimada em ' + brl(r.multa) + '.' : '');
    else saque = 'Em regra, você pode sacar ' + (r.pctSaque < 1 ? 'até 80% do' : 'o') + ' FGTS desse contrato, estimado em ' + brl(r.saqueFgts) + (r.multa > 0 ? ', além da multa de ' + brl(r.multa) + '.' : '.');
    var seguro = ['sem_justa_causa','rescisao_indireta','antecipado_empresa'].indexOf(mot) > -1
      ? ' Também pode haver direito ao <b>seguro-desemprego</b>, se você cumprir os requisitos.' : ' Em regra, não há seguro-desemprego.';
    if(mot === 'rescisao_indireta') seguro += ' A rescisão indireta, em regra, precisa ser reconhecida pela Justiça ou aceita pela empresa.';
    if(mot === 'antecipado_empresa') seguro += ' Se o contrato tiver cláusula que permite a saída antecipada dos dois lados, a regra pode ser a do aviso prévio (art. 481 da CLT).';
    $('r-fgtsinfo').innerHTML = '<b>FGTS e seguro-desemprego:</b> ' + escHtml(saque) + seguro;

    var limite = addMeses(r.fimEfetivo, 24), dl = fmtData(limite);
    $('r-prazo').innerHTML = parseDataISO(hojeISO()) > limite
      ? '<b>Atenção ao prazo:</b> o prazo de 2 anos para cobrar diferenças na Justiça terminou, em regra, em ' + dl + '. Há exceções, e ainda pode ser possível buscar o reconhecimento do tempo para a aposentadoria.'
      : '<b>Prazo para cobrar diferenças:</b> em regra, até ' + dl + ' (2 anos depois do fim do contrato' + (r.diasPagos > 0 ? ', contando o aviso prévio' : '') + '). A ação alcança, em regra, os últimos 5 anos.';
    definirMensagem('Olá, Dr. Gabriel! Usei a calculadora de rescisão do site.\\n'
      + 'Motivo: ' + MOT[mot] + '\\nTempo de empresa: ' + r.anosCompletos + ' ano(s) completo(s)\\n'
      + 'Total estimado: ' + brl(r.total) + (r.multa > 0 ? ' (com multa do FGTS de ' + brl(r.multa) + ')' : '')
      + '\\nGostaria de conferir o cálculo completo.');
  });

  /* Na impressão, abre todas as explicações. */
  window.addEventListener('beforeprint', function(){ document.querySelectorAll('.verba').forEach(function(d){ d.open = true; }); });

  /* ===== 2 e 3. INSALUBRIDADE E PERICULOSIDADE ===== */
  function renderAdicional(aba, titulo, r, memoria, msg){
    var h = secRow('Cálculo mensal' + (r.faixas.length > 1 ? ' (mês mais recente)' : ''));
    h += row(titulo + ' por mês', memoria, r.mensal);
    if(r.recebidoMensal > 0){
      h += row('Valor que você já recebe', 'informado', r.recebidoMensal, 'neg', true);
      h += row('Diferença por mês', brl(r.mensal) + ' − ' + brl(r.recebidoMensal) + ', nunca menor que zero', r.diferencaMensal, 'sub');
    }
    h += secRow('Período de ' + r.meses + ' mês(es) e reflexos');
    r.faixas.forEach(function(f){ h += row(f.meses + ' mês(es)' + (r.faixas.length > 1 ? ' com base de ' + brl(f.base) : ''), f.meses + ' × ' + brl(f.diferenca), f.total); });
    if(r.faixas.length > 1) h += row('Total do adicional no período', 'soma das linhas acima', r.periodo, 'sub');
    h += row('Reflexo no 13º salário', brl(r.periodo) + ' ÷ 12', r.reflexo13);
    h += row('Reflexo nas férias + 1/3', brl(r.periodo) + ' ÷ 12 × 4/3', r.reflexoFerias);
    h += row('FGTS (8%)', '8% × (' + brl(r.periodo) + ' + ' + brl(r.reflexo13) + ')', r.fgts);
    h += row('Total estimado do período', 'adicional + reflexos + FGTS', r.total, 'tot');
    $(aba + '-tabela').innerHTML = h;
    $(aba + '-alertas').innerHTML = alertasHtml(r.alertas);
    $(aba + '-total').textContent = brl(r.mensal) + ' / mês';
    $(aba + '-resumo').textContent = (r.recebidoMensal > 0 ? 'Diferença por mês: ' + brl(r.diferencaMensal) + ' · ' : '') + 'Total estimado em ' + r.meses + ' mês(es), com reflexos e FGTS: ' + brl(r.total);
    definirMensagem(msg);
  }
  function ajustarRecebe(){ $('box-i-recebido').style.display = $('i-recebe').value === 'valor' ? '' : 'none'; }
  $('i-recebe').addEventListener('change', ajustarRecebe);
  ajustarRecebe();
  ligar('insalubridade', function(){
    var r = calcInsalubridade({ base: num('i-base', 0), grau: $('i-grau').value, meses: num('i-meses', 0), fim: dataOuHoje('i-fim'), hoje: parseDataISO(hojeISO()),
      recebidoPct: /^\\d+$/.test($('i-recebe').value) ? $('i-recebe').value : 0, recebidoMensal: $('i-recebe').value === 'valor' ? num('i-recebido', 0) : 0 });
    renderAdicional('insalubridade', 'Adicional de insalubridade', r,
      r.grau + '% × ' + brl(r.base) + (r.baseFixa ? ' (base informada por você)' : ' (salário mínimo da época)'),
      'Olá, Dr. Gabriel! Usei a calculadora de insalubridade do site.\\nGrau: ' + r.grau + '%\\nPeríodo: ' + r.meses + ' mês(es)\\nValor mensal estimado: ' + brl(r.mensal)
      + '\\nTotal estimado com reflexos: ' + brl(r.total) + '\\nGostaria de analisar o meu caso.');
  });
  ligar('periculosidade', function(){
    var hoje = parseDataISO(hojeISO());
    var r = calcPericulosidade({ salarioBase: num('p-salario', 0), meses: num('p-meses', 0), recebidoMensal: num('p-recebido', 0),
      grauInsalubridade: $('p-insal').value, salarioMinimo: salarioMinimoEm(hoje.getUTCFullYear(), hoje.getUTCMonth() + 1) });
    renderAdicional('periculosidade', 'Adicional de periculosidade', r, '30% × ' + brl(r.base) + ' (salário base)',
      'Olá, Dr. Gabriel! Usei a calculadora de periculosidade do site.\\nSalário base: ' + brl(r.base) + '\\nPeríodo: ' + r.meses + ' mês(es)\\nValor mensal estimado: ' + brl(r.mensal)
      + '\\nTotal estimado com reflexos: ' + brl(r.total) + '\\nGostaria de analisar o meu caso.');
  });

  /* ===== 4. HORAS EXTRAS ===== */
  function ajustarDivisor(){ $('box-divisor').style.display = $('h-jornada').value === 'outro' ? '' : 'none'; }
  $('h-jornada').addEventListener('change', ajustarDivisor);
  ajustarDivisor();
  ligar('horas', function(){
    var r = calcHorasExtras({
      salario: num('h-salario', 0), adicionais: num('h-adicionais', 0), jornada: $('h-jornada').value, divisor: $('h-jornada').value === 'outro' ? num('h-divisor', 0) : 0, hoje: parseDataISO(hojeISO()),
      qtd50: num('h-qtd50', 0), pct50: num('h-pct50', 50), qtd100: num('h-qtd100', 0), pct100: num('h-pct100', 100),
      diasUteis: num('h-uteis', 25), domingosFeriados: num('h-domingos', 5), meses: num('h-meses', 0), fim: dataOuHoje('h-fim')
    });
    var h = '';
    if(r.adicionais > 0) h += row('Base da hora (salário + adicionais fixos)', brl(r.salario) + ' + ' + brl(r.adicionais), r.baseHora, 'sub');
    r.partes.forEach(function(p){
      h += secRow(p.nome);
      h += row('Valor da hora normal', brl(r.baseHora) + ' ÷ ' + fmtNum(p.divisor), p.valorHora, 'info-row');
      if(r.qtd50 > 0) h += row('Horas extras com ' + fmtNum(r.pct50) + '% (por mês)', fmtNum(r.qtd50) + ' h × ' + brl(p.valorHora) + ' + ' + fmtNum(r.pct50) + '%', p.valor50);
      if(r.qtd100 > 0) h += row('Horas em dia de folga com ' + fmtNum(r.pct100) + '% (por mês)', fmtNum(r.qtd100) + ' h × ' + brl(p.valorHora) + ' + ' + fmtNum(r.pct100) + '%', p.valor100);
      h += row('Reflexo no descanso semanal (DSR)', p.novo ? '1/6 de ' + brl(p.subtotal) + ' (Portaria MTE 2.041/2026, art. 11, § 7º)' : brl(p.subtotal) + ' ÷ ' + fmtNum(r.uteis) + ' dias úteis × ' + fmtNum(r.domingos) + ' domingos e feriados', p.dsr);
      h += row('Total por mês (extras + DSR)', '', p.totalMensal, 'sub');
      h += row('Total nesta fase', brl(p.totalMensal) + ' × ' + fmtNum(p.meses) + ' mês(es)', p.total);
    });
    h += secRow('Período de ' + r.meses + ' mês(es) e reflexos');
    h += row('Horas extras + DSR no período', '', r.periodo, 'sub');
    var notaDsr = r.baseReflexo < r.periodo ? '. Antes de 20/03/2023, o DSR não entra (TST, OJ 394 da SDI-1)' : '';
    h += row('Reflexo no 13º salário', brl(r.baseReflexo) + ' ÷ 12' + notaDsr, r.reflexo13);
    h += row('Reflexo nas férias + 1/3', brl(r.baseReflexo) + ' ÷ 12 × 4/3', r.reflexoFerias);
    h += row('FGTS (8%)', '8% × (' + brl(r.periodo) + ' + ' + brl(r.reflexo13) + ')', r.fgts);
    h += row('Total geral estimado', 'extras + DSR + reflexos + FGTS', r.total, 'tot');
    $('horas-tabela').innerHTML = h;
    var extra = r.partes.some(function(p){ return p.novo; })
      ? ['Desde 16/12/2026, o DSR foi calculado em 1/6, como diz a Portaria MTE 2.041/2026, que trata os dois dias de descanso como um só para essa conta. Há quem defenda um reflexo maior, e o tema ainda pode mudar na Justiça.'] : [];
    $('horas-alertas').innerHTML = alertasHtml(r.alertas.concat(extra));
    $('horas-total').textContent = brl(r.mediaMensal) + ' / mês';
    $('horas-resumo').textContent = (r.partes.length > 1 ? 'Média do período. ' : '') + 'Total em ' + r.meses + ' mês(es), com reflexos e FGTS: ' + brl(r.total);
    definirMensagem('Olá, Dr. Gabriel! Usei a calculadora de horas extras do site.\\nSalário: ' + brl(r.salario) + '\\nHoras extras por mês: ' + fmtNum(r.qtd50 + r.qtd100)
      + '\\nPeríodo: ' + r.meses + ' mês(es)\\nMédia mensal estimada com DSR: ' + brl(r.mediaMensal) + '\\nTotal estimado com reflexos: ' + brl(r.total) + '\\nGostaria de conferir o meu caso.');
  });

  /* ===== Contagem: acesso e cliques no WhatsApp desta página ===== */
  contar('calc_acesso', { aba: abaInicial || 'rescisao' });
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('main a') : null;
    if(!a || a.href.indexOf(WA) !== 0) return;
    var ativa = document.querySelector('.calc-tab.is-active');
    contar('calc_whatsapp', { aba: ativa ? ativa.getAttribute('data-tab') : '', local: a.getAttribute('data-local') || 'pagina' });
  });
})();
</script>`;
}

// Um campo por linha: rótulo em forma de pergunta, entrada e explicação curta.
export const campo = (id, rotulo, atributos, ajuda) => `<div class="f">
            <label for="${id}">${rotulo}</label>
            <input id="${id}" ${atributos}${ajuda ? ` aria-describedby="${id}-ajuda"` : ''}>${ajuda ? `
            <small id="${id}-ajuda">${ajuda}</small>` : ''}
          </div>`;

export function paginaCalculadora({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc, publicados }) {
  const art = Object.fromEntries(Object.entries(ARTIGOS_CALC)
    .filter(([, slug]) => !publicados || publicados.has(slug))
    .map(([chave, slug]) => [chave, `/artigos/${slug}/`]));
  const linkArt = (chave, texto) => (art[chave] ? `<a href="${art[chave]}">${texto}</a>` : texto);
  const url = `${SITE_URL}/${CALC_SLUG}/`;
  const titulo = 'Calculadora trabalhista grátis — Rescisão, Insalubridade, Periculosidade e Horas Extras';
  const descricao = 'Calculadora trabalhista grátis: simule rescisão (com férias vencidas simples e em dobro), insalubridade, periculosidade e horas extras com a jornada de 42 horas, item a item com memória de cálculo.';
  const wa = (texto) => `${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;
  const waGeral = wa('Olá, Dr. Gabriel! Vim pela calculadora trabalhista do site e gostaria de conferir o cálculo completo do meu caso.');
  const waTrct = wa('Olá, Dr. Gabriel! Vim pela calculadora trabalhista do site e gostaria de enviar meu termo de rescisão para conferir se os valores estão corretos.');

  const faq = [
    ['A calculadora mostra o valor exato que tenho a receber?', 'Não. Ela faz uma estimativa das principais verbas, com base no que você preencheu. Adicionais não informados, convenção coletiva, faltas, médias e documentos do contrato podem mudar bastante o resultado.'],
    ['Qual o prazo para a empresa pagar a rescisão?', 'A empresa deve pagar as verbas e entregar os documentos em até 10 dias contados do último dia trabalhado. Se atrasar, em regra deve pagar ao empregado uma multa no valor de um salário (CLT, art. 477, §§ 6º e 8º). Para o TST, essa multa considera todas as parcelas de natureza salarial, e não só o salário-base (Tema 142).'],
    ['Qual a diferença entre férias vencidas simples e em dobro?', 'As férias simples são o período aquisitivo completo ainda não gozado dentro do prazo legal de concessão (12 meses seguintes). Já quando esse prazo passa sem que o empregado tire as férias, elas são pagas em dobro (art. 137 da CLT), com o terço constitucional calculado sobre o valor em dobro.'],
    ['Quanto tempo tenho para reclamar diferenças na Justiça?', 'Em regra, o prazo para entrar com ação trabalhista é de 2 anos depois do fim do contrato, cobrando valores dos últimos 5 anos (Constituição, art. 7º, XXIX).'],
    ['Posso receber insalubridade e periculosidade ao mesmo tempo?', 'Não. Pela CLT (art. 193, § 2º), os dois adicionais não se acumulam: se houver exposição às duas condições, o empregado deve optar pelo adicional mais vantajoso.'],
    ['Os valores já têm desconto de INSS e Imposto de Renda?', 'O total principal é bruto. Na rescisão, para saídas a partir de 2026, a calculadora também mostra uma estimativa do valor líquido, com INSS e Imposto de Renda sobre o saldo de salário e o 13º. As outras abas mostram valores brutos.'],
    ['O que mudou nas horas extras com a jornada de 42 horas?', 'Desde 16/12/2026, a jornada normal é de até 42 horas por semana, com dois dias de descanso, e passa para 40 horas em 16/12/2027 (EC 141/2026). O salário não pode diminuir. Por isso, na jornada comum, o valor da hora passou a ser o salário dividido por 210, e não mais por 220 (Decreto 13.173/2026). Horas feitas antes de 16/12/2026 continuam com a regra anterior.'],
    ['A multa de 40% do FGTS incide sobre o aviso prévio indenizado?', 'Em regra, não. Para o Tribunal Superior do Trabalho, a multa é calculada sobre os depósitos do FGTS, sem contar o aviso prévio indenizado (Orientação Jurisprudencial 42 da SDI-1).'],
  ];

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora Trabalhista', url, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: SITE.autor } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Calculadora trabalhista', item: url }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];

  return `${head({ titulo: `${titulo} | ${SITE.nome}`, descricao, url, imagem: `${SITE_URL}/${CALC_SLUG}/capa.png`, jsonld, extra: `<style>${CSS_CALC.replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › Calculadora trabalhista</nav>
  <header class="hero">
    <span class="tag">Direito do Trabalho</span>
    <h1>Calculadora trabalhista</h1>
    <p class="lead">Simule de graça rescisão (com férias vencidas simples e em dobro), insalubridade, periculosidade e horas extras, com resultado discriminado item a item e memória de cálculo.</p>
  </header>

  <div class="layout">
    <div class="calc-notice" role="note">
      <strong>Aviso importante:</strong> os valores são uma <strong>estimativa</strong>. O resultado não é promessa de direito nem de valor a receber: cada caso depende de documentos, convenção coletiva e análise concreta. Conteúdo apenas informativo.
    </div>

    <div class="calc-tabs" role="tablist" aria-label="Módulos da calculadora trabalhista">
      <button type="button" class="calc-tab is-active" role="tab" aria-selected="true" aria-controls="panel-rescisao" data-tab="rescisao">Rescisão</button>
      <button type="button" class="calc-tab" role="tab" aria-selected="false" aria-controls="panel-insalubridade" data-tab="insalubridade">Insalubridade</button>
      <button type="button" class="calc-tab" role="tab" aria-selected="false" aria-controls="panel-periculosidade" data-tab="periculosidade">Periculosidade</button>
      <button type="button" class="calc-tab" role="tab" aria-selected="false" aria-controls="panel-horas" data-tab="horas">Horas extras</button>
    </div>

    <section class="calc" aria-label="Calculadora trabalhista">
      <!-- ABA 1: RESCISÃO -->
      <div id="panel-rescisao" class="calc-panel is-active" role="tabpanel">
        <h2>Rescisão trabalhista</h2>
        <p class="sub">Leva cerca de 2 minutos. Só os quatro primeiros campos são obrigatórios: o que não souber, deixe em branco. Não serve para empregado doméstico nem para aprendiz, que têm regras próprias de FGTS.</p>
        <div class="grid">
          ${campo('r-salario', 'Qual era o seu último salário bruto? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 3.000,00"', 'É o salário antes dos descontos, como aparece no contracheque.')}
          ${campo('r-admissao', 'Quando você entrou na empresa?', 'type="date"')}
          ${campo('r-desligamento', 'Qual foi o último dia de trabalho?', 'type="date"', 'Se você trabalhou o aviso, use o último dia do aviso trabalhado.')}
          <div class="f">
            <label for="r-motivo">Como o contrato terminou?</label>
            <select id="r-motivo">
              <option value="sem_justa_causa">Fui dispensado sem justa causa</option>
              <option value="pedido_demissao">Pedi demissão</option>
              <option value="acordo">Saí por acordo com a empresa</option>
              <option value="justa_causa">Fui dispensado por justa causa</option>
              <option value="fim_prazo">Acabou o prazo do contrato (experiência ou prazo determinado)</option>
              <option value="antecipado_empresa">A empresa encerrou o contrato de experiência antes do prazo</option>
              <option value="rescisao_indireta">Saí por falta grave da empresa (rescisão indireta)</option>
            </select>
          </div>
          <div class="f" id="box-aviso">
            <label for="r-aviso">O que aconteceu com o aviso prévio?</label>
            <select id="r-aviso"></select>
          </div>
          <div id="box-fim-previsto" style="display:none">
          ${campo('r-fim-previsto', 'Quando o contrato deveria terminar?', 'type="date"', 'A data final escrita no contrato de experiência ou a prazo.')}
          <div class="f" style="margin-top:20px">
            <label for="r-clausula">O contrato diz que os dois lados podem encerrar antes do prazo?</label>
            <select id="r-clausula"><option value="nao">Não ou não sei</option><option value="sim">Sim</option></select>
            <small>Se houver essa cláusula, em vez da metade dos dias que faltavam, vale o aviso prévio (art. 481 da CLT).</small>
          </div>
          </div>
          <div id="box-dias-aviso" style="display:none">
          ${campo('r-dias-aviso', 'Quantos dias do aviso você deixou de cumprir?', 'inputmode="numeric" autocomplete="off" placeholder="Ex.: 10"', 'De 1 a 29. Só esses dias podem ser descontados.')}
          </div>
          ${campo('r-fixos', 'Você recebia algum adicional fixo todo mês? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 324,20"', 'Opcional. Insalubridade, periculosidade ou gratificação fixa. Não repita o salário.')}
          ${campo('r-media', 'Quanto você recebia, em média, de valores variáveis por mês? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 400,00"', '<b>Não inclua o salário que você já informou lá em cima.</b> Aqui vai só o que mudava de um mês para o outro: comissões, horas extras frequentes ou adicional noturno. Entra no aviso, no 13º e nas férias. Se não recebia, deixe em branco.')}
          <div class="f" role="group" aria-labelledby="r-ferias-simples-rotulo">
            <label id="r-ferias-simples-rotulo">Férias vencidas ainda no prazo: marque o ano que você não tirou</label>
            <div class="ferias-anos" id="r-ferias-simples"></div>
            <small>Você completou o ano de trabalho, não tirou as férias e a empresa ainda estava no prazo de 12 meses para conceder.</small>
          </div>
          <div class="f" role="group" aria-labelledby="r-ferias-dobro-rotulo">
            <label id="r-ferias-dobro-rotulo">Férias vencidas fora do prazo: marque os anos que você não tirou</label>
            <div class="ferias-anos" id="r-ferias-dobro"></div>
            <small>O prazo de 12 meses para a empresa conceder já tinha passado. Em regra, são pagas em dobro (art. 137 da CLT). Marque só os anos em que você não tirou nem recebeu as férias.</small>
          </div>
          <p class="info" id="r-ferias-dica" style="display:none;margin:0"></p>
          ${campo('r-adiant13', 'Quanto você já recebeu de 13º neste ano? (R$)', 'inputmode="decimal" autocomplete="off" value="0"', '<b>Se ainda não recebeu nada de 13º neste ano, deixe 0.</b> Se recebeu, some a 1ª e a 2ª parcela, no valor bruto (antes dos descontos). Vale o ano da saída.')}
          ${campo('r-fgts', 'Qual é o valor do FGTS para fins rescisórios? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 10.000,00"', `Opcional. Aparece no extrato do FGTS e inclui o que você já sacou durante o contrato. Em branco, a calculadora estima.${art.fgts ? ` <a href="${art.fgts}" target="_blank" rel="noopener">Não sabe onde achar? Veja o passo a passo com imagens</a>.` : ''}`)}
          <div id="box-fgts" class="grid" style="display:none">
          <div class="f">
            <label for="r-fgts-inclui">Esse valor já inclui os depósitos da rescisão?</label>
            <select id="r-fgts-inclui"><option value="nao">Não ou não sei</option><option value="sim">Sim</option></select>
            <small>Se você tirou o extrato antes de a empresa depositar o FGTS do último mês e do 13º, responda Não.</small>
          </div>
          ${campo('r-fgts-saldo', 'E qual é o saldo do FGTS hoje? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 6.000,00"', 'Opcional. É o dinheiro que está na conta. Serve para estimar o saque, porque o valor para fins rescisórios inclui o que você já retirou.')}
          </div>
          <div class="f">
            <label for="r-saque-aniversario">Você aderiu ao saque-aniversário do FGTS?</label>
            <select id="r-saque-aniversario">
              <option value="nao">Não ou não sei</option>
              <option value="sim">Sim</option>
            </select>
          </div>
          ${campo('r-descontos', 'Há outros descontos na rescisão? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 200,00"', 'Opcional. Vale-transporte, adiantamento de salário ou outro desconto comprovado. Não inclua INSS e Imposto de Renda.')}
          ${campo('r-pagamento', 'Quando a empresa pagou a rescisão?', 'type="date"', 'Opcional. A calculadora mostra se pode haver multa por atraso.')}
        </div>
        <button class="go" id="btn-rescisao" type="button">Calcular minha rescisão</button>
        <p class="err" id="erro-rescisao" role="alert"></p>

        <div id="res-rescisao" class="calc-res">
          <div class="res-head" aria-live="polite">
            <span>Total estimado, antes de INSS e Imposto de Renda</span>
            <strong id="r-total">R$ 0,00</strong>
            <p id="r-resumo"></p>
          </div>
          <div class="mod-cta"><a class="btn wa-res" data-local="rescisao_topo" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a></div>
          <div id="r-alertas"></div>
          <h3 class="res-title">Resultado item a item e memória de cálculo</h3>
          <table class="tab"><tbody id="r-tabela"></tbody></table>
          <h3 class="res-title">O que é cada verba e como ela foi calculada</h3>
          <p class="calc-res-obs" style="margin:0 0 10px">Toque em cada uma para ver a explicação e a sua conta.</p>
          <div class="verbas" id="r-verbas"></div>
          <p class="info" id="r-artigo"></p>
          <p class="info" id="r-fgtsinfo"></p>
          <p class="info" id="r-prazo"></p>
          <p class="info">Os valores são <b>aproximados</b>. A multa do FGTS é depositada na conta do FGTS, e não paga junto com as outras verbas. Os descontos de INSS e Imposto de Renda são estimados e podem mudar conforme dependentes, outras rendas e a folha da empresa.</p>
          <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar resultado</button>
          <div class="miss">
            <h3>O que esta simulação não considera</h3>
            <ul>
              <li>horas extras, insalubridade ou periculosidade que não foram pagas (use as outras abas para estimar);</li>
              <li>FGTS que a empresa deixou de depositar ao longo do contrato;</li>
              <li>período trabalhado sem carteira assinada;</li>
              <li>faltas sem justificativa e afastamentos, que podem reduzir férias e 13º;</li>
              <li>estabilidades, como a da gestante e a de quem sofreu acidente de trabalho;</li>
              <li>indenização de um salário para quem é dispensado nos 30 dias antes da data-base da categoria;</li>
              <li>reajustes de salário ao longo do contrato, quando o FGTS é estimado;</li>
              <li>regras próprias do empregado doméstico e de convenção coletiva.</li>
            </ul>
            <p style="font-size:15px;margin:0 0 14px">Se algum desses pontos acontece no seu caso, o valor pode ser bem diferente. O especialista <b>Dr. Gabriel Costa</b> pode conferir o cálculo completo e explicar cada verba.</p>
            <a class="btn wa-res" data-local="rescisao_fim" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a>
            <p class="hint">A mensagem já vai com o resumo da sua simulação.</p>
          </div>
          <div class="prox">
            <h3>E o seguro-desemprego?</h3>
            <p id="r-seguro-texto"></p>
            <a class="btn" href="/calculadora-seguro-desemprego/">Calcular o seguro-desemprego</a>
          </div>
        </div>
      </div>

      <!-- ABA 2: INSALUBRIDADE -->
      <div id="panel-insalubridade" class="calc-panel" role="tabpanel" hidden>
        <h2>Adicional de insalubridade</h2>
        <p class="sub">Para quem trabalha exposto a agentes que fazem mal à saúde, como ruído alto, produtos químicos ou lixo.</p>
        <div class="calc-notice calc-notice-inline" role="note">
          <strong>Base de cálculo:</strong> em regra, é o salário mínimo, e não o seu salário (art. 192 da CLT). A convenção coletiva ou a lei da categoria pode prever outra base, como o piso. Se for o seu caso, preencha o último campo.
        </div>
        <div class="grid">
          <div class="f">
            <label for="i-grau">Qual é o grau de insalubridade?</label>
            <select id="i-grau">
              <option value="10">Mínimo: 10%</option>
              <option value="20" selected>Médio: 20%</option>
              <option value="40">Máximo: 40%</option>
            </select>
            <small>Se não souber, use o médio só para ter uma ideia. Quem define o grau é a perícia.</small>
          </div>
          ${campo('i-meses', 'Quantos meses você trabalhou nessa condição?', 'inputmode="numeric" autocomplete="off" value="12"', 'A conta usa meses inteiros. Não conte os meses de férias: eles entram nos reflexos.')}
          ${campo('i-fim', 'Até quando você trabalhou assim?', 'type="date"', 'Em branco, vale até hoje. A data serve para usar o salário mínimo de cada época.')}
          <div class="f">
            <label for="i-recebe">Você já recebe esse adicional?</label>
            <select id="i-recebe">
              <option value="nao">Não recebo</option>
              <option value="10">Sim, de 10%</option>
              <option value="20">Sim, de 20%</option>
              <option value="valor">Sim, outro valor</option>
            </select>
            <small>Se a empresa já paga uma parte, a calculadora mostra só a diferença.</small>
          </div>
          <div id="box-i-recebido" style="display:none">
          ${campo('i-recebido', 'Quanto você já recebe por mês? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="0,00"', 'O mesmo valor é usado em todos os meses.')}
          </div>
          ${campo('i-base', 'A sua categoria tem outra base de cálculo? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Em branco: salário mínimo"', 'Só preencha se houver previsão em convenção coletiva ou lei. O salário mínimo é de R$ 1.621,00 em 2026 e de R$ 1.743,00 a partir de 01/01/2027.')}
        </div>
        <button class="go" id="btn-insalubridade" type="button">Calcular insalubridade</button>
        <p class="err" id="erro-insalubridade" role="alert"></p>

        <div id="res-insalubridade" class="calc-res">
          <div class="res-head" aria-live="polite">
            <span>Adicional de insalubridade estimado</span>
            <strong id="insalubridade-total">R$ 0,00 / mês</strong>
            <p id="insalubridade-resumo"></p>
          </div>
          <div class="mod-cta"><a class="btn wa-res" data-local="insalubridade_topo" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a></div>
          <div id="insalubridade-alertas"></div>
          <h3 class="res-title">Resultado item a item e memória de cálculo</h3>
          <table class="tab"><tbody id="insalubridade-tabela"></tbody></table>
          <p class="calc-res-obs">Valores brutos. O direito ao adicional e o grau dependem de perícia e da NR-15. Na dispensa sem justa causa, pode haver ainda reflexo no aviso prévio e na multa do FGTS, que não estão nesta conta. O FGTS também não foi calculado sobre o reflexo das férias: ele é devido quando as férias foram tiradas durante o contrato.</p>
          <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar</button>
        </div>
      </div>

      <!-- ABA 3: PERICULOSIDADE -->
      <div id="panel-periculosidade" class="calc-panel" role="tabpanel" hidden>
        <h2>Adicional de periculosidade</h2>
        <p class="sub">Para quem trabalha com risco de vida, como inflamáveis, explosivos, eletricidade, segurança patrimonial ou motocicleta, conforme a NR-16. São 30% do salário base (art. 193, § 1º, da CLT).</p>
        <div class="calc-notice calc-notice-inline" role="note">
          <strong>Atenção:</strong> insalubridade e periculosidade <strong>não se somam</strong>. Quem tem direito às duas escolhe a mais vantajosa (art. 193, § 2º, da CLT).
        </div>
        <div class="grid">
          ${campo('p-salario', 'Qual é o seu salário base? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 2.500,00"', 'O salário do contrato, sem gratificações, prêmios ou participação nos lucros.')}
          ${campo('p-meses', 'Quantos meses você trabalhou nessa condição?', 'inputmode="numeric" autocomplete="off" value="12"', 'Não conte os meses de férias: eles entram nos reflexos.')}
          <div class="f">
            <label for="p-insal">Você também trabalha em condição insalubre?</label>
            <select id="p-insal">
              <option value="0">Não ou não sei</option>
              <option value="10">Sim, grau mínimo (10%)</option>
              <option value="20">Sim, grau médio (20%)</option>
              <option value="40">Sim, grau máximo (40%)</option>
            </select>
            <small>Serve para comparar qual dos dois adicionais é maior.</small>
          </div>
          ${campo('p-recebido', 'Quanto você já recebe por mês de periculosidade ou insalubridade? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="0,00"', 'Como os dois não se somam, o que você já recebe é descontado da conta.')}
        </div>
        <button class="go" id="btn-periculosidade" type="button">Calcular periculosidade</button>
        <p class="err" id="erro-periculosidade" role="alert"></p>

        <div id="res-periculosidade" class="calc-res">
          <div class="res-head" aria-live="polite">
            <span>Adicional de periculosidade estimado</span>
            <strong id="periculosidade-total">R$ 0,00 / mês</strong>
            <p id="periculosidade-resumo"></p>
          </div>
          <div class="mod-cta"><a class="btn wa-res" data-local="periculosidade_topo" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a></div>
          <div id="periculosidade-alertas"></div>
          <h3 class="res-title">Resultado item a item e memória de cálculo</h3>
          <table class="tab"><tbody id="periculosidade-tabela"></tbody></table>
          <p class="calc-res-obs">Valores brutos, com o mesmo salário em todos os meses. O direito depende da atividade, de perícia e da NR-16. Na dispensa sem justa causa, pode haver ainda reflexo no aviso prévio e na multa do FGTS, que não estão nesta conta. O FGTS também não foi calculado sobre o reflexo das férias: ele é devido quando as férias foram tiradas durante o contrato.</p>
          <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar</button>
        </div>
      </div>

      <!-- ABA 4: HORAS EXTRAS -->
      <div id="panel-horas" class="calc-panel" role="tabpanel" hidden>
        <h2>Horas extras</h2>
        <p class="sub">Calcula a hora extra, o reflexo no descanso semanal (DSR), no 13º, nas férias e no FGTS.</p>
        <div class="calc-notice calc-notice-inline" role="note">
          <strong>Jornada nova:</strong> desde 16/12/2026, o limite é de 42 horas por semana, com duas folgas. Em 16/12/2027, passa para 40 horas (EC 141/2026). A calculadora separa as horas de cada fase. Na transição, a jornada de até 8h24 por dia, em 5 dias, pode ser válida sem hora extra pelos 24 minutos, conforme decisão do STF de 15/12/2026.
        </div>
        <div class="grid">
          ${campo('h-salario', 'Qual é o seu salário mensal? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 2.200,00"')}
          ${campo('h-adicionais', 'Você recebe adicionais fixos todo mês? (R$)', 'inputmode="decimal" autocomplete="off" placeholder="0,00"', 'Opcional. Insalubridade, periculosidade ou gratificação fixa entram no valor da hora (Súmula 264 do TST).')}
          <div class="f">
            <label for="h-jornada">Qual é a sua jornada normal?</label>
            <select id="h-jornada">
              <option value="auto">A jornada comum da lei (44, 42 ou 40 horas por semana)</option>
              <option value="200">Já era de 40 horas por semana (divisor 200)</option>
              <option value="180">36 horas por semana ou bancário de 6 horas (divisor 180)</option>
              <option value="150">30 horas por semana (divisor 150)</option>
              <option value="outro">Outra: quero informar o divisor</option>
            </select>
            <small>Na jornada comum, o valor da hora usa 220 até 15/12/2026, 210 até 15/12/2027 e 200 depois.</small>
          </div>
          <div id="box-divisor" style="display:none">
          ${campo('h-divisor', 'Qual é o divisor? (horas do mês)', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 180"', 'É o total de horas do mês, e não da semana. Costuma vir na convenção coletiva.')}
          </div>
          ${campo('h-qtd50', 'Quantas horas extras você faz por mês em dias comuns?', 'inputmode="decimal" autocomplete="off" placeholder="Ex.: 20"', 'A média do mês. Use vírgula para meia hora: 20,5.')}
          ${campo('h-pct50', 'Qual é o adicional dessas horas? (%)', 'inputmode="decimal" autocomplete="off" value="50"', 'O mínimo é 50%. A convenção coletiva pode prever mais.')}
          ${campo('h-qtd100', 'Quantas horas por mês em domingo, feriado ou outra folga?', 'inputmode="decimal" autocomplete="off" placeholder="0"', 'Só as horas sem folga compensatória.')}
          ${campo('h-pct100', 'Qual é o adicional dessas horas? (%)', 'inputmode="decimal" autocomplete="off" value="100"', 'O mais comum é 100% (pagamento em dobro).')}
          ${campo('h-meses', 'Quantos meses você fez horas extras?', 'inputmode="numeric" autocomplete="off" value="6"', 'Não conte os meses de férias: eles entram nos reflexos.')}
          ${campo('h-fim', 'Até quando você fez essas horas extras?', 'type="date"', 'Em branco, vale até hoje.')}
          ${campo('h-uteis', 'Quantos dias úteis tinha o mês?', 'inputmode="numeric" autocomplete="off" value="25"', 'Usado só para horas feitas até 15/12/2026. Na dúvida, deixe 25.')}
          ${campo('h-domingos', 'Quantos domingos e feriados tinha o mês?', 'inputmode="numeric" autocomplete="off" value="5"', 'Usado só para horas feitas até 15/12/2026. Na dúvida, deixe 5.')}
        </div>
        <button class="go" id="btn-horas" type="button">Calcular horas extras</button>
        <p class="err" id="erro-horas" role="alert"></p>

        <div id="res-horas" class="calc-res">
          <div class="res-head" aria-live="polite">
            <span>Horas extras com DSR (por mês)</span>
            <strong id="horas-total">R$ 0,00 / mês</strong>
            <p id="horas-resumo"></p>
          </div>
          <div class="mod-cta"><a class="btn wa-res" data-local="horas_topo" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a></div>
          <div id="horas-alertas"></div>
          <h3 class="res-title">Resultado item a item e memória de cálculo</h3>
          <table class="tab"><tbody id="horas-tabela"></tbody></table>
          <p class="calc-res-obs">Valores brutos, com o mesmo salário em todos os meses e para horas extras frequentes. Quem trabalha em escala 12x36 ou tem outra jornada especial pode ter regras diferentes. O FGTS não foi calculado sobre o reflexo das férias. Não inclui adicional noturno, intervalo não concedido, banco de horas, aviso prévio, multa do FGTS nem regras de convenção coletiva.</p>
          <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar</button>
        </div>
      </div>
    </section>

    <div class="content">
      <h2 id="rescisao-paga">Já recebeu a rescisão? Confira se está certa</h2>
      <p>Podem existir erros no aviso prévio, nas férias vencidas, nas médias de valores variáveis, nas horas extras e no FGTS. Em regra, assinar o termo de rescisão (TRCT) não impede de cobrar diferenças depois, dentro do prazo de 2 anos.</p>
      <p>Se quiser, envie o seu termo de rescisão e os contracheques para uma análise com o especialista.</p>
      <p><a class="btn" data-local="termo_rescisao" href="${esc(waTrct)}" target="_blank" rel="noopener">Enviar minha rescisão para análise</a></p>

      <h2 id="por-motivo">O que muda conforme o motivo da saída</h2>
      <div class="tbl"><table>
        <thead><tr><th>Verba</th><th>Sem justa causa</th><th>Pedido de demissão</th><th>Acordo</th><th>Justa causa</th></tr></thead>
        <tbody>
          <tr><td>${linkArt('saldo', 'Saldo de salário')}</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr>
          <tr><td>${linkArt('aviso', 'Aviso prévio indenizado')}</td><td>Sim, se não trabalhado</td><td>Não (pode ser descontado se não cumprir)</td><td>Metade</td><td>Não</td></tr>
          <tr><td>${linkArt('decimo', '13º proporcional')}</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Em regra, não</td></tr>
          <tr><td>${linkArt('feriasProporcionais', 'Férias proporcionais + 1/3')}</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Em regra, não</td></tr>
          <tr><td>${linkArt('feriasVencidas', 'Férias vencidas simples e em dobro + 1/3')}</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr>
          <tr><td>${linkArt('multaFgts', 'Multa do FGTS')}</td><td>40%</td><td>Não</td><td>20%</td><td>Não</td></tr>
          <tr><td>Saque do FGTS (quem não aderiu ao saque-aniversário)</td><td>Sim</td><td>Não</td><td>Até 80%</td><td>Não</td></tr>
          <tr><td>${linkArt('seguro', 'Seguro-desemprego')}</td><td>Se cumprir os requisitos</td><td>Não</td><td>Não</td><td>Não</td></tr>
        </tbody>
      </table></div>
      <p>No pedido de demissão, o 13º proporcional e as férias proporcionais são devidos mesmo com menos de 1 ano de empresa (Súmulas 157 e 261 do TST). Na justa causa, em regra as férias proporcionais não são devidas (Súmula 171 do TST), mas o tribunal ainda vai fixar uma tese sobre isso (Tema 96). No acordo, o aviso prévio indenizado e a multa do FGTS são pagos pela metade, as demais verbas são pagas por inteiro, o saque do FGTS fica limitado a 80% e não há seguro-desemprego (CLT, art. 484-A). A multa do FGTS incide sobre os depósitos do contrato, inclusive os 8% do saldo de salário e do 13º, mas não sobre o aviso prévio indenizado (OJ 42 da SDI-1 do TST).</p>
      <p>Quem aderiu ao saque-aniversário, em regra, não pode sacar o saldo do FGTS na dispensa, só a multa. No fim do contrato de experiência, em regra não há aviso prévio nem multa do FGTS. Se a empresa encerrar esse contrato antes do prazo, pode dever metade dos dias que faltavam (CLT, art. 479) e a multa de 40%. Na rescisão indireta, reconhecida a falta grave da empresa, as verbas são, em regra, as mesmas da dispensa sem justa causa.</p>

      ${art.sem_justa_causa ? `<h3>Leia o artigo do seu tipo de saída</h3>
      <ul>
        ${[['sem_justa_causa', 'Dispensa sem justa causa'], ['pedido_demissao', 'Pedido de demissão'], ['acordo', 'Saída por acordo'], ['justa_causa', 'Justa causa'], ['rescisao_indireta', 'Rescisão indireta'], ['fim_prazo', 'Contrato de experiência ou a prazo'], ['multa477', 'Rescisão paga com atraso']].filter(([k]) => art[k]).map(([k, t]) => `<li><a href="${art[k]}">${t}</a></li>`).join('\n        ')}
      </ul>` : ''}

      <h2 id="duvidas">Perguntas frequentes</h2>
      ${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n      ')}
      <p>Trabalhou sem registro? Leia também: <a href="/artigos/trabalhei-sem-carteira-assinada-quais-meus-direitos/">Trabalhei sem carteira assinada: quais são os meus direitos?</a></p>

      <hr>
      <h3>Fontes</h3>
      <ul>
        <li>Consolidação das Leis do Trabalho, arts. 59, 134, 137, 146, 147, 149, 192, 193, 477, 479, 481, 483, 484-A e 487 — <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm" target="_blank" rel="noopener">texto no Planalto</a>.</li>
        <li>Lei nº 12.506/2011 (aviso prévio proporcional) — <a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm" target="_blank" rel="noopener">texto no Planalto</a>.</li>
        <li>Lei nº 4.090/1962 (13º salário), Lei nº 605/1949 (DSR) e Lei nº 8.036/1990, art. 18, § 1º (multa do FGTS).</li>
        <li>Decreto nº 12.797/2025 (salário mínimo de R$ 1.621,00 em 2026) e Decreto nº 13.219/2026 (R$ 1.743,00 a partir de 01/01/2027).</li>
        <li>Emenda Constitucional nº 141/2026, Decreto nº 13.173/2026 (divisores 210 e 200) e Portaria MTE nº 2.041/2026 (reflexo no descanso semanal).</li>
        <li>Portaria Interministerial MPS/MF nº 13/2026 (INSS), Lei nº 15.191/2025 e Lei nº 15.270/2025 (Imposto de Renda na fonte).</li>
        <li>Constituição Federal, art. 7º, XVI, XVII e XXIX.</li>
        <li>Tribunal Superior do Trabalho, Súmulas 146, 157, 171, 172, 261, 264 e 305, Orientações Jurisprudenciais 42 e 394 da SDI-1 e Temas 142, 236 e 255 — <a href="https://jurisprudencia.tst.jus.br/?tipoJuris=SUM&orgao=TST&pesquisar=1" target="_blank" rel="noopener">pesquisa oficial do TST</a>.</li>
      </ul>
    </div>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      <a href="/calculadora-seguro-desemprego/">Calculadora de seguro-desemprego</a>
      <a href="/calculadora-ferias/">Férias</a>
      <a href="/calculadora-decimo-terceiro/">13º salário</a>
      <a href="/calculadora-fgts/">FGTS em atraso</a>
      <a href="/calculadora-adicional-noturno/">Adicional noturno</a>
      <a href="/calculadora-beneficio-inss/">Simulador de aposentadoria</a>
      <a href="/calculadora-conta-agua-energia/">Conta de água e energia</a>
      <a href="/simulador-bpc-deficiencia/">Simulador de deficiência (BPC)</a>
    </div>

    <p class="note">A calculadora tem caráter exclusivamente informativo, apresenta valores estimados e não substitui a análise individual do seu caso por um advogado.</p>
    ${cardAutor()}
    <section class="cta">
      <h2>Quer conferir o seu cálculo com um advogado?</h2>
      <p>O especialista Dr. Gabriel Costa pode analisar os seus documentos e explicar cada verba do seu caso.</p>
      <a class="btn wa-res" data-local="fim_da_pagina" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a>
    </section>
  </div>
</main>
${rodape()}
${scriptCalc(SITE.whatsapp, art)}
</body>
</html>`;
}
