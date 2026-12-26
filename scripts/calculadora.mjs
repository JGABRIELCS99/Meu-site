// Página /calculadora-rescisao/ — Calculadora trabalhista completa:
// Rescisão, Insalubridade, Periculosidade e Horas extras.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos dos artigos.
// Todo o cálculo roda no navegador do visitante: nenhum dado é enviado ao servidor.

export const CALC_SLUG = 'calculadora-rescisao';
export const CALC_ATUALIZADO = '2026-12-26';

const CSS_CALC = `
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
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 18px}
@media(max-width:640px){.grid{grid-template-columns:1fr}}
.f label{display:block;font-size:14px;font-weight:600;color:var(--ink);margin-bottom:6px}
.f small{display:block;font-size:12px;color:var(--muted);margin-top:4px;line-height:1.4}
.f input,.f select{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.f input:focus,.f select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
.f input[type=date]{-webkit-appearance:none;appearance:none;min-height:48px;display:block;line-height:1.2}
.full{grid-column:1/-1}
.go{margin-top:20px;width:100%;border:0;cursor:pointer;font:600 16px var(--sans);background:var(--green);color:#fff;border-radius:5px;padding:15px;min-height:48px;transition:background .18s}
.go:hover{background:var(--ink)}
.err{color:#a3341f;background:#fdf1ee;border:1px solid #ecc6bc;border-radius:6px;padding:11px 14px;font-size:14px;margin:14px 0 0;display:none}
.calc-res{display:none;margin-top:26px;scroll-margin-top:90px}
.res-head{background:var(--ink);color:var(--paper);border-radius:8px;padding:20px 22px}
.res-head span{display:block;font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#dfbb78}
.res-head strong{display:block;font-family:var(--serif);font-size:40px;font-weight:700;color:#fff;line-height:1.15;margin:4px 0 6px}
.res-head p{margin:0;font-size:13.5px;color:#d9d4c7;line-height:1.5}
.res-title{font-family:var(--serif);color:var(--ink);font-size:22px;font-weight:700;margin:20px 0 6px}
.tab{width:100%;border-collapse:collapse;font-size:14.5px;margin:4px 0 10px}
.tab td{border-bottom:1px solid var(--border);padding:10px 6px;vertical-align:top;line-height:1.45;color:var(--ink)}
.tab td.val{text-align:right;white-space:nowrap;font-weight:600;color:var(--ink);padding-left:12px}
.tab td small{display:block;color:var(--muted);font-size:12px;font-weight:400;margin-top:2px;line-height:1.4}
.tab tr.sec td{background:var(--wash);color:var(--green);font-weight:700;font-size:12px;letter-spacing:.09em;text-transform:uppercase;padding:8px 8px;border-bottom:1px solid var(--border)}
.tab tr.sub td{background:#f7f3ea;color:var(--ink);font-weight:600}
.tab tr.info-row td{color:#34423a;background:#fcfbf8}
.tab tr.info-row td.val{color:#34423a;font-weight:600}
.tab tr.neg td.val{color:#a3341f}
.tab tr.tot td{border-top:2px solid var(--ink);border-bottom:0;font-weight:700;font-size:16px;padding:13px 6px;background:#f4efe4;color:var(--ink)}
.tab tr.tot-alt td{border-top:1px dashed var(--gold);border-bottom:0;font-weight:600;font-size:14.5px;padding:11px 6px;color:var(--green);background:#fbf9f4}
.info{background:var(--wash);border:1px solid var(--border);border-radius:8px;padding:14px 16px;font-size:14px;line-height:1.58;margin:14px 0;color:#26312c}
.info b{color:var(--ink)}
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
.calc-res-obs{font-size:13px;color:var(--muted);margin:10px 0 0;line-height:1.5}
.btn-print{margin-top:8px;background:transparent;border:1px solid var(--border);color:var(--ink);font:600 13px var(--sans);padding:8px 14px;border-radius:5px;cursor:pointer}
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
  .tab{font-size:13.5px}
  .tab td{padding:9px 4px}
  .tab td.val{padding-left:8px}
  .hero h1{font-size:32px}
  .hero .lead{font-size:16px}
  .miss{padding:16px}
}
@media print{.gc-header,.gc-mob-drawer,.calc-tabs,.go,.btn-print,.miss,.cta,.mod-cta,.calc-cross,footer,.crumbs{display:none!important}.calc{border:0;padding:0}}
`;

function scriptCalc(whatsapp) {
  return `<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(whatsapp)};
  var $ = function(id){ return document.getElementById(id); };
  var brl = function(v){
    var n = Number(v) || 0;
    return n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  };
  var fmtNum = function(v, casas){
    return (Number(v) || 0).toLocaleString('pt-BR',{minimumFractionDigits:casas,maximumFractionDigits:casas});
  };

  function parseBRL(raw){
    if(raw === null || raw === undefined) return NaN;
    var s = String(raw).replace(/[R$\\s]/gi,'').trim();
    if(!s) return NaN;
    if(s.indexOf(',') > -1){
      s = s.replace(/\\./g,'').replace(',','.');
    } else if(/^\\d{1,3}(\\.\\d{3})+$/.test(s)){
      s = s.replace(/\\./g,'');
    }
    var v = parseFloat(s);
    return isNaN(v) ? NaN : v;
  }
  function parseBRLOrZero(id){
    var v = parseBRL($(id).value);
    return isNaN(v) ? 0 : Math.max(0, v);
  }
  function parseIntOrZero(id){
    var raw = String($(id).value).replace(/[^0-9-]/g,'');
    var v = parseInt(raw, 10);
    return isNaN(v) ? 0 : Math.max(0, v);
  }
  function parseDecOrZero(id){
    var v = parseBRL($(id).value);
    return isNaN(v) ? 0 : Math.max(0, v);
  }
  function escHtml(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function row(nome, mem, valor, cls, neg){
    var c = cls ? ' class="' + cls + '"' : '';
    var valStr = (neg && valor > 0 ? '- ' : '') + brl(neg ? Math.abs(valor) : valor);
    return '<tr' + c + '><td>' + escHtml(nome) +
      (mem ? '<small>' + escHtml(mem) + '</small>' : '') +
      '</td><td class="val">' + valStr + '</td></tr>';
  }
  function secRow(titulo){
    return '<tr class="sec"><td colspan="2">' + escHtml(titulo) + '</td></tr>';
  }
  function setErr(id, msg){
    var el = $(id);
    if(!msg){ el.textContent=''; el.style.display='none'; return; }
    el.textContent = msg;
    el.style.display = 'block';
  }
  function waLink(msg){
    return WA + '?text=' + encodeURIComponent(msg);
  }

  /* ===== Funções puras de cálculo (réplica fiel da referência) ===== */
  function parseDataISO(s){
    if(!s) return null;
    var p = String(s).split('-');
    if(p.length !== 3) return null;
    var d = new Date(Date.UTC(+p[0], +p[1]-1, +p[2]));
    return isNaN(d.getTime()) ? null : d;
  }
  function addDias(d, n){
    var x = new Date(d.getTime());
    x.setUTCDate(x.getUTCDate() + n);
    return x;
  }
  function addMeses(d, n){
    var x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
    var ultimoDia = new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate();
    x.setUTCDate(Math.min(d.getUTCDate(), ultimoDia));
    return x;
  }
  function diffDias(a, b){
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }
  function anosCompletos(admissao, desligamento){
    var anos = desligamento.getUTCFullYear() - admissao.getUTCFullYear();
    if(addMeses(admissao, anos * 12) > desligamento) anos--;
    return Math.max(0, anos);
  }
  /* Lei 12.506/2011: 30 dias + 3 por ano completo, teto de 90. */
  function diasAvisoPrevio(anos){
    return Math.min(90, 30 + 3 * anos);
  }
  function avosDecimoTerceiro(admissao, desligamento, fimEfetivo){
    var inicioAno = new Date(Date.UTC(desligamento.getUTCFullYear(), 0, 1));
    var inicio = admissao > inicioAno ? admissao : inicioAno;
    var avos = 0;
    var cursor = new Date(Date.UTC(inicio.getUTCFullYear(), inicio.getUTCMonth(), 1));
    while(cursor <= fimEfetivo){
      var fimMes = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 0));
      var segInicio = inicio > cursor ? inicio : cursor;
      var segFim = fimEfetivo < fimMes ? fimEfetivo : fimMes;
      if(segFim >= segInicio && diffDias(segInicio, segFim) + 1 >= 15) avos++;
      cursor = addMeses(cursor, 1);
    }
    return avos;
  }
  function avosFeriasProporcionais(admissao, fimEfetivo){
    var anos = anosCompletos(admissao, fimEfetivo);
    var inicioPeriodo = addMeses(admissao, anos * 12);
    var avos = 0;
    for(var k = 0; k < 12; k++){
      var segInicio = addMeses(inicioPeriodo, k);
      if(segInicio > fimEfetivo) break;
      var segFim = addDias(addMeses(inicioPeriodo, k + 1), -1);
      if(segFim > fimEfetivo) segFim = fimEfetivo;
      if(diffDias(segInicio, segFim) + 1 >= 15) avos++;
    }
    return avos;
  }

  function calcRescisao(inp){
    var salario = +inp.salario || 0;
    var media = Math.max(0, +inp.mediaVariavel || 0);
    var base = salario + media;
    var admissao = parseDataISO(inp.admissao);
    var desligamento = parseDataISO(inp.desligamento);
    var motivo = inp.motivo, aviso = inp.aviso;
    if(salario <= 0) throw new Error('Informe um salário maior que zero.');
    if(!admissao || !desligamento) throw new Error('Informe as datas de admissão e do último dia de trabalho.');
    if(desligamento < admissao) throw new Error('A data de saída não pode ser anterior à data de admissão.');

    var anos = anosCompletos(admissao, desligamento);
    var diasAviso = diasAvisoPrevio(anos);
    var diasSaldo = Math.min(30, desligamento.getUTCDate());
    var saldoSalario = salario / 30 * diasSaldo;

    var valorAviso = 0, descontoAviso = 0, diasProjecao = 0;
    if(aviso === 'indenizado' && (motivo === 'sem_justa_causa' || motivo === 'acordo')){
      valorAviso = base / 30 * diasAviso;
      if(motivo === 'acordo') valorAviso = valorAviso / 2; /* CLT art. 484-A */
      diasProjecao = diasAviso;
    }
    if(aviso === 'nao_cumprido' && motivo === 'pedido_demissao') descontoAviso = salario;
    var fimEfetivo = addDias(desligamento, diasProjecao);

    var avos13 = 0, decimoTerceiro = 0;
    if(motivo !== 'justa_causa'){
      avos13 = avosDecimoTerceiro(admissao, desligamento, fimEfetivo);
      decimoTerceiro = base * avos13 / 12;
    }
    var avosFerias = 0, feriasProp = 0, tercoFeriasProp = 0;
    if(motivo !== 'justa_causa'){
      avosFerias = avosFeriasProporcionais(admissao, fimEfetivo);
      feriasProp = base * avosFerias / 12;
      tercoFeriasProp = feriasProp / 3;
    }
    var periodosSimples = Math.max(0, Math.floor(+inp.feriasVencidasSimples || 0));
    var feriasSimples = base * periodosSimples;
    var tercoFeriasSimples = feriasSimples / 3;

    var periodosDobro = Math.max(0, Math.floor(+inp.feriasVencidasDobro || 0));
    var feriasDobro = base * periodosDobro * 2;
    var tercoFeriasDobro = feriasDobro / 3;

    var mesesContrato = Math.max(1, Math.round(diffDias(admissao, fimEfetivo) / 30.44));
    var fgtsEstimado = false, saldoFgts = +inp.saldoFgts || 0;
    if(!(saldoFgts > 0)){ saldoFgts = base * 0.08 * mesesContrato; fgtsEstimado = true; }
    var pctMulta = motivo === 'sem_justa_causa' ? 0.40 : (motivo === 'acordo' ? 0.20 : 0);

    var baseFgtsVerbas = saldoSalario + valorAviso + decimoTerceiro;
    var fgtsVerbas = 0.08 * baseFgtsVerbas;
    var baseMultaTotal = saldoFgts + fgtsVerbas;
    var multaFgts = saldoFgts * pctMulta;
    var multaFgtsVerbas = fgtsVerbas * pctMulta;
    var multaTotal = multaFgts + multaFgtsVerbas;

    var adiantamento13 = Math.max(0, +inp.adiantamento13 || 0);
    var outrosDescontos = Math.max(0, +inp.outrosDescontos || 0);
    var verbas = saldoSalario + valorAviso + decimoTerceiro + feriasProp + tercoFeriasProp
               + feriasSimples + tercoFeriasSimples + feriasDobro + tercoFeriasDobro;
    var descontos = descontoAviso + adiantamento13 + outrosDescontos;
    var totalVerbas = verbas - descontos;
    var totalRescisaoComMulta = Math.max(0, totalVerbas + multaTotal);
    var saqueFgts = motivo === 'sem_justa_causa' ? baseMultaTotal : (motivo === 'acordo' ? baseMultaTotal * 0.8 : 0);
    var totalComSaqueFgts = totalRescisaoComMulta + saqueFgts;

    return {
      salario: salario, mediaVariavel: media, base: base,
      anosCompletos: anos, diasAviso: diasAviso, diasProjecao: diasProjecao, diasSaldo: diasSaldo,
      fimEfetivo: fimEfetivo, mesesContrato: mesesContrato,
      saldoSalario: saldoSalario, valorAviso: valorAviso, descontoAviso: descontoAviso,
      avos13: avos13, decimoTerceiro: decimoTerceiro,
      avosFerias: avosFerias, feriasProp: feriasProp, tercoFeriasProp: tercoFeriasProp,
      periodosSimples: periodosSimples, feriasSimples: feriasSimples, tercoFeriasSimples: tercoFeriasSimples,
      periodosDobro: periodosDobro, feriasDobro: feriasDobro, tercoFeriasDobro: tercoFeriasDobro,
      saldoFgts: saldoFgts, fgtsEstimado: fgtsEstimado, pctMulta: pctMulta,
      baseFgtsVerbas: baseFgtsVerbas, fgtsVerbas: fgtsVerbas,
      baseMultaTotal: baseMultaTotal, multaFgts: multaFgts, multaFgtsVerbas: multaFgtsVerbas, multaTotal: multaTotal,
      saqueFgts: saqueFgts,
      adiantamento13: adiantamento13, outrosDescontos: outrosDescontos,
      verbas: verbas, descontos: descontos,
      totalVerbas: totalVerbas,
      totalRescisaoComMulta: totalRescisaoComMulta,
      totalComSaqueFgts: totalComSaqueFgts
    };
  }

  function reflexosAdicional(mensalDevido, meses){
    var periodo = mensalDevido * meses;
    var reflexo13 = mensalDevido * meses / 12;
    var reflexoFerias = mensalDevido * meses / 12 * 4 / 3;
    var fgts = 0.08 * (periodo + reflexo13);
    return { periodo: periodo, reflexo13: reflexo13, reflexoFerias: reflexoFerias,
             fgts: fgts, total: periodo + reflexo13 + reflexoFerias + fgts };
  }

  function calcInsalubridade(inp){
    var base = +inp.base || 0, grau = +inp.grau || 0;
    var meses = Math.max(0, +inp.meses || 0);
    var recebido = Math.max(0, +inp.recebidoMensal || 0);
    if(base <= 0) throw new Error('Informe uma base de cálculo maior que zero.');
    if([10,20,40].indexOf(grau) < 0) throw new Error('O grau de insalubridade deve ser 10%, 20% ou 40%.');
    if(meses <= 0) throw new Error('Informe os meses de exposição no período.');
    var mensal = base * grau / 100;
    var diferencaMensal = Math.max(0, mensal - recebido);
    var r = reflexosAdicional(diferencaMensal, meses);
    return { base: base, grau: grau, meses: meses, mensal: mensal,
             recebidoMensal: recebido, diferencaMensal: diferencaMensal,
             periodo: r.periodo, reflexo13: r.reflexo13, reflexoFerias: r.reflexoFerias,
             fgts: r.fgts, total: r.total };
  }

  function calcPericulosidade(inp){
    var salarioBase = +inp.salarioBase || 0;
    var meses = Math.max(0, +inp.meses || 0);
    var recebido = Math.max(0, +inp.recebidoMensal || 0);
    if(salarioBase <= 0) throw new Error('Informe um salário base maior que zero.');
    if(meses <= 0) throw new Error('Informe os meses de exposição no período.');
    var mensal = salarioBase * 0.30;
    var diferencaMensal = Math.max(0, mensal - recebido);
    var r = reflexosAdicional(diferencaMensal, meses);
    return { salarioBase: salarioBase, meses: meses, mensal: mensal,
             recebidoMensal: recebido, diferencaMensal: diferencaMensal,
             periodo: r.periodo, reflexo13: r.reflexo13, reflexoFerias: r.reflexoFerias,
             fgts: r.fgts, total: r.total };
  }

  function calcHorasExtras(inp){
    var salario = +inp.salario || 0;
    var jornada = +inp.jornadaMensal || 0;
    if(salario <= 0) throw new Error('Informe um salário maior que zero.');
    if(jornada <= 0) throw new Error('Informe uma jornada mensal (divisor) maior que zero.');
    var qtd50 = Math.max(0, +inp.qtd50 || 0), pct50 = Math.max(0, +inp.pct50 || 0);
    var qtd100 = Math.max(0, +inp.qtd100 || 0), pct100 = Math.max(0, +inp.pct100 || 0);
    if(qtd50 <= 0 && qtd100 <= 0) throw new Error('Informe a quantidade de horas extras por mês (normais ou em domingo/feriado).');
    var valorHora = salario / jornada;
    var valorHoraExtra50 = valorHora * (1 + pct50 / 100);
    var valorHoraExtra100 = valorHora * (1 + pct100 / 100);
    var valor50 = valorHoraExtra50 * qtd50;
    var valor100 = valorHoraExtra100 * qtd100;
    var subtotal = valor50 + valor100;
    var uteis = Math.max(1, +inp.diasUteis || 25);
    var domingos = Math.max(0, +inp.domingosFeriados || 0);
    var reflexoDsr = subtotal / uteis * domingos;
    var totalMensal = subtotal + reflexoDsr;
    var meses = Math.max(1, +inp.meses || 1);
    var totalPeriodo = totalMensal * meses;
    var reflexo13Periodo = totalMensal * meses / 12;
    var reflexoFeriasPeriodo = totalMensal * meses / 12 * 4 / 3;
    var fgtsPeriodo = 0.08 * (totalPeriodo + reflexo13Periodo);
    return {
      salario: salario, jornada: jornada,
      qtd50: qtd50, pct50: pct50, qtd100: qtd100, pct100: pct100,
      uteis: uteis, domingos: domingos, meses: meses,
      valorHora: valorHora,
      valorHoraExtra50: valorHoraExtra50, valorHoraExtra100: valorHoraExtra100,
      valor50: valor50, valor100: valor100, subtotal: subtotal,
      reflexoDsr: reflexoDsr, totalMensal: totalMensal,
      totalPeriodo: totalPeriodo,
      reflexo13Periodo: reflexo13Periodo,
      reflexoFeriasPeriodo: reflexoFeriasPeriodo,
      fgtsPeriodo: fgtsPeriodo,
      totalGeral: totalPeriodo + reflexo13Periodo + reflexoFeriasPeriodo + fgtsPeriodo,
      reflexo13Anual: totalMensal,
      reflexoFeriasAnual: totalMensal * 4 / 3
    };
  }

  /* ===== Controle de abas ===== */
  var tabButtons = document.querySelectorAll('.calc-tab');
  var tabPanels = document.querySelectorAll('.calc-panel');
  function ativarAba(nome){
    tabButtons.forEach(function(b){
      var ativa = b.getAttribute('data-tab') === nome;
      b.classList.toggle('is-active', ativa);
      b.setAttribute('aria-selected', ativa ? 'true' : 'false');
    });
    tabPanels.forEach(function(p){
      var ativo = p.id === 'panel-' + nome;
      p.classList.toggle('is-active', ativo);
      p.hidden = !ativo;
    });
  }
  function normalizarAba(raw){
    var s = String(raw || '').toLowerCase().trim();
    if(s === 'horas-extras' || s === 'horas') return 'horas';
    if(['rescisao','insalubridade','periculosidade'].indexOf(s) > -1) return s;
    return '';
  }
  function parametroUrlAba(nome){
    return nome === 'horas' ? 'horas-extras' : nome;
  }
  tabButtons.forEach(function(b){
    b.addEventListener('click', function(){
      var nome = b.getAttribute('data-tab');
      ativarAba(nome);
      if(history.replaceState) history.replaceState(null, '', '?aba=' + parametroUrlAba(nome));
    });
  });
  var abaParam = '';
  try {
    abaParam = normalizarAba(new URLSearchParams(location.search).get('aba'));
  } catch(e){}
  var hashInicial = normalizarAba((location.hash || '').replace(/^#/, ''));
  if(abaParam || hashInicial){
    ativarAba(abaParam || hashInicial);
  }

  /* ===== 1. RESCISÃO ===== */
  var MOT = {
    sem_justa_causa: 'Dispensa sem justa causa',
    pedido_demissao: 'Pedido de demissão',
    acordo: 'Acordo entre as partes (art. 484-A da CLT)',
    justa_causa: 'Dispensa por justa causa'
  };
  function ajustaAviso(){
    var mot = $('r-motivo').value, sel = $('r-aviso'), box = $('box-aviso');
    var ops = {
      sem_justa_causa: [
        ['indenizado','Indenizado (fui dispensado na hora)'],
        ['trabalhado','Trabalhado (cumpri o aviso)']
      ],
      pedido_demissao: [
        ['trabalhado','Cumpri o aviso'],
        ['nao_cumprido','Não cumpri o aviso'],
        ['dispensado','A empresa me dispensou de cumprir']
      ],
      acordo: [
        ['indenizado','Indenizado pela metade (regra do acordo)']
      ],
      justa_causa: []
    };
    sel.innerHTML = '';
    (ops[mot] || []).forEach(function(o){
      var e = document.createElement('option');
      e.value = o[0]; e.textContent = o[1];
      sel.appendChild(e);
    });
    box.style.display = (ops[mot] && ops[mot].length) ? '' : 'none';
  }
  $('r-motivo').addEventListener('change', ajustaAviso);
  ajustaAviso();

  function formatUTCDate(d){
    var dia = String(d.getUTCDate()).padStart(2,'0');
    var mes = String(d.getUTCMonth() + 1).padStart(2,'0');
    return dia + '/' + mes + '/' + d.getUTCFullYear();
  }

  $('btn-rescisao').addEventListener('click', function(){
    setErr('erro-rescisao', '');
    try {
      var sal = parseBRL($('r-salario').value);
      var mot = $('r-motivo').value;
      var av = $('r-aviso').value || 'trabalhado';
      var r = calcRescisao({
        salario: isNaN(sal) ? 0 : sal,
        mediaVariavel: parseBRLOrZero('r-media'),
        motivo: mot,
        aviso: av,
        admissao: $('r-admissao').value,
        desligamento: $('r-desligamento').value,
        feriasVencidasSimples: parseIntOrZero('r-ferias-simples'),
        feriasVencidasDobro: parseIntOrZero('r-ferias-dobro'),
        saldoFgts: parseBRLOrZero('r-fgts'),
        adiantamento13: parseBRLOrZero('r-adiant13'),
        outrosDescontos: parseBRLOrZero('r-descontos')
      });

      var h = '';
      h += secRow('Verbas rescisórias (valores brutos)');
      if(r.mediaVariavel > 0){
        h += row('Base de cálculo (salário + média de variáveis)',
          brl(r.salario) + ' + ' + brl(r.mediaVariavel) + ' — usada para aviso prévio, 13º e férias',
          r.base, 'sub');
      }
      h += row('Saldo de salário',
        brl(r.salario) + ' ÷ 30 × ' + r.diasSaldo + ' dia(s)',
        r.saldoSalario);

      if(r.valorAviso > 0){
        var memAviso = brl(r.base) + ' ÷ 30 × ' + r.diasAviso + ' dias (30 + 3 × ' + r.anosCompletos + ' ano(s) completo(s))';
        if(mot === 'acordo') memAviso += ' ÷ 2 (regra do acordo, art. 484-A)';
        h += row(mot === 'acordo' ? 'Aviso prévio indenizado (metade)' : 'Aviso prévio indenizado',
          memAviso, r.valorAviso);
      }

      if(r.decimoTerceiro > 0){
        var mem13 = r.avos13 + '/12 × ' + brl(r.base);
        if(r.diasProjecao > 0) mem13 += ' (com projeção de ' + r.diasProjecao + ' dias do aviso até ' + formatUTCDate(r.fimEfetivo) + ')';
        h += row('13º salário proporcional', mem13, r.decimoTerceiro);
      }

      if(r.feriasProp > 0){
        var memFerias = r.avosFerias + '/12 × ' + brl(r.base);
        if(r.diasProjecao > 0) memFerias += ' (com projeção do aviso até ' + formatUTCDate(r.fimEfetivo) + ')';
        h += row('Férias proporcionais', memFerias, r.feriasProp);
        h += row('Terço constitucional das férias proporcionais',
          '1/3 × ' + brl(r.feriasProp), r.tercoFeriasProp);
      }

      if(r.periodosSimples > 0){
        h += row('Férias vencidas simples',
          r.periodosSimples + ' período(s) × ' + brl(r.base), r.feriasSimples);
        h += row('Terço das férias vencidas simples',
          '1/3 × ' + brl(r.feriasSimples), r.tercoFeriasSimples);
      }

      if(r.periodosDobro > 0){
        h += row('Férias vencidas em dobro (art. 137 da CLT)',
          r.periodosDobro + ' período(s) × ' + brl(r.base) + ' × 2', r.feriasDobro);
        h += row('Terço das férias vencidas em dobro',
          '1/3 × ' + brl(r.feriasDobro) + ' (calculado sobre o valor em dobro)', r.tercoFeriasDobro);
      }

      if(r.descontos > 0){
        h += secRow('Descontos');
        if(r.descontoAviso > 0){
          h += row('Desconto do aviso prévio não cumprido',
            '30 dias × (' + brl(r.salario) + ' ÷ 30)', r.descontoAviso, 'neg', true);
        }
        if(r.adiantamento13 > 0){
          h += row('Desconto do adiantamento de 13º salário',
            'valor já adiantado informado', r.adiantamento13, 'neg', true);
        }
        if(r.outrosDescontos > 0){
          h += row('Outros descontos',
            'valor informado', r.outrosDescontos, 'neg', true);
        }
      }

      h += row('Total das verbas rescisórias (sem multa do FGTS)',
        r.descontos > 0 ? brl(r.verbas) + ' − ' + brl(r.descontos) : 'soma das verbas brutas acima',
        r.totalVerbas, 'sub');

      h += secRow('FGTS e multa rescisória');
      h += row('Saldo do FGTS' + (r.fgtsEstimado ? ' (estimado)' : ' (informado)'),
        r.fgtsEstimado
          ? '8% × ' + brl(r.base) + ' × ' + r.mesesContrato + ' mês(es) de contrato, sem correção'
          : 'saldo anterior informado no campo acima',
        r.saldoFgts, 'info-row');

      var memBaseFgtsVerbas = '8% × (' + brl(r.saldoSalario);
      if(r.valorAviso > 0) memBaseFgtsVerbas += ' + aviso ' + brl(r.valorAviso);
      if(r.decimoTerceiro > 0) memBaseFgtsVerbas += ' + 13º ' + brl(r.decimoTerceiro);
      memBaseFgtsVerbas += ' = ' + brl(r.baseFgtsVerbas) + ') — férias indenizadas e 1/3 não entram';
      h += row('FGTS de 8% sobre as verbas rescisórias (depósito estimado)',
        memBaseFgtsVerbas, r.fgtsVerbas, 'info-row');

      if(r.pctMulta > 0){
        var pctLabel = Math.round(r.pctMulta * 100);
        h += row('Multa do FGTS (' + pctLabel + '%)',
          pctLabel + '% × (saldo ' + brl(r.saldoFgts) + ' + depósito 8% sobre verbas ' + brl(r.fgtsVerbas) + ' = ' + brl(r.baseMultaTotal) + ') — '
          + brl(r.multaFgts) + ' sobre o saldo + ' + brl(r.multaFgtsVerbas) + ' sobre os 8% das verbas',
          r.multaTotal);
      }

      h += row('Total estimado da rescisão',
        r.pctMulta > 0
          ? 'verbas rescisórias (' + brl(r.totalVerbas) + ') + multa do FGTS (' + brl(r.multaTotal) + ') — sem incluir o saque do saldo'
          : 'verbas rescisórias brutas após descontos, sem INSS e IR',
        r.totalRescisaoComMulta, 'tot');

      if(r.saqueFgts > 0){
        h += row(
          mot === 'acordo' ? 'Referência: total + saque de até 80% do FGTS' : 'Referência: total + saque integral do FGTS',
          brl(r.totalRescisaoComMulta) + ' + ' + (mot === 'acordo' ? '80%' : '100%') + ' de ' + brl(r.baseMultaTotal) + ' (' + brl(r.saqueFgts) + ')',
          r.totalComSaqueFgts, 'tot-alt');
      }

      $('r-tabela').innerHTML = h;
      $('r-total').textContent = brl(r.totalRescisaoComMulta);
      var resumo = MOT[mot] + ' · ' + r.anosCompletos + ' ano(s) completo(s) de empresa · salário de ' + brl(r.salario);
      if(r.mediaVariavel > 0) resumo += ' + média de variáveis ' + brl(r.mediaVariavel);
      $('r-resumo').textContent = resumo;

      var saqueTxt = mot === 'sem_justa_causa'
        ? 'Você pode sacar o FGTS total estimado: ' + brl(r.baseMultaTotal) + ' (saldo ' + brl(r.saldoFgts) + ' + depósito de 8% sobre as verbas ' + brl(r.fgtsVerbas) + '), além da multa de 40% (' + brl(r.multaTotal) + ').'
        : mot === 'acordo'
        ? 'No acordo (art. 484-A), você pode sacar até 80% do FGTS total estimado: ' + brl(r.saqueFgts) + ' (80% de ' + brl(r.baseMultaTotal) + '), além da multa de 20% (' + brl(r.multaTotal) + ').'
        : 'Nesse tipo de saída, em regra, não há saque imediato do FGTS nem multa rescisória.';
      var seguroTxt = mot === 'sem_justa_causa'
        ? ' Você pode ter direito ao <b>seguro-desemprego</b>, se cumprir os requisitos.'
        : ' Nesse tipo de saída, não há direito ao seguro-desemprego.';
      $('r-fgtsinfo').innerHTML = '<b>FGTS e seguro-desemprego:</b> ' + saqueTxt + seguroTxt;

      var fim = r.fimEfetivo;
      var limite = new Date(fim.getUTCFullYear() + 2, fim.getUTCMonth(), fim.getUTCDate());
      var hoje = new Date(); hoje.setHours(0,0,0,0);
      var dl = limite.toLocaleDateString('pt-BR');
      $('r-prazo').innerHTML = hoje > limite
        ? '<b>Atenção ao prazo:</b> o prazo de 2 anos para cobrar diferenças da rescisão na Justiça terminou em ' + dl + '. Ainda pode ser possível buscar o reconhecimento do tempo para a aposentadoria.'
        : '<b>Prazo para cobrar diferenças:</b> até ' + dl + ' (2 anos após o fim do contrato' + (r.diasProjecao > 0 ? ', considerando a projeção do aviso prévio' : '') + '). Na ação, é possível cobrar valores dos últimos 5 anos.';

      var msg = 'Olá, Dr. Gabriel! Usei a calculadora de rescisão do site. Motivo: ' + MOT[mot]
        + '. Tempo de empresa: ' + r.anosCompletos + ' ano(s). Estimativa da rescisão: ' + brl(r.totalRescisaoComMulta)
        + '. Gostaria de conferir o cálculo completo.';
      document.querySelectorAll('.wa-res').forEach(function(a){ a.href = waLink(msg); });

      $('res-rescisao').style.display = 'block';
      $('res-rescisao').scrollIntoView({behavior:'smooth', block:'start'});
      if(window.gtag){ try{ gtag('event','calculadora_rescisao',{motivo:mot}); }catch(e){} }
    } catch(e){
      setErr('erro-rescisao', e.message);
      $('res-rescisao').style.display = 'none';
    }
  });

  /* ===== 2 & 3. INSALUBRIDADE E PERICULOSIDADE ===== */
  function renderAdicional(prefixo, titulo, r, memMensal, extraMsg, evento){
    var h = '';
    h += secRow('Cálculo mensal');
    h += row(titulo + ' devido por mês', memMensal, r.mensal);
    if(r.recebidoMensal > 0){
      h += row('Valor mensal já recebido', 'informado no campo acima', r.recebidoMensal, 'neg', true);
      h += row('Diferença devida por mês',
        'máximo entre R$ 0,00 e (' + brl(r.mensal) + ' − ' + brl(r.recebidoMensal) + ')',
        r.diferencaMensal, 'sub');
    }
    h += secRow('Período e reflexos estimados (' + r.meses + ' mês(es))');
    h += row('Total do adicional no período',
      brl(r.diferencaMensal) + ' × ' + r.meses + ' mês(es)', r.periodo);
    h += row('Reflexo estimado no 13º salário',
      brl(r.diferencaMensal) + ' × ' + r.meses + '/12', r.reflexo13);
    h += row('Reflexo estimado nas férias + 1/3',
      brl(r.diferencaMensal) + ' × ' + r.meses + '/12 × 4/3', r.reflexoFerias);
    h += row('FGTS estimado (8%)',
      '8% × (adicional do período ' + brl(r.periodo) + ' + reflexo no 13º ' + brl(r.reflexo13) + ' = ' + brl(r.periodo + r.reflexo13) + ')',
      r.fgts);
    h += row('Total estimado do período (com reflexos e FGTS)',
      brl(r.periodo) + ' + ' + brl(r.reflexo13) + ' + ' + brl(r.reflexoFerias) + ' + ' + brl(r.fgts),
      r.total, 'tot');

    $(prefixo + '-tabela').innerHTML = h;
    $(prefixo + '-total').textContent = brl(r.mensal) + ' / mês';
    var resumo = (r.recebidoMensal > 0 ? 'Diferença mensal: ' + brl(r.diferencaMensal) + ' · ' : '')
      + 'Total estimado em ' + r.meses + ' mês(es) com reflexos e FGTS: ' + brl(r.total);
    $(prefixo + '-resumo').textContent = resumo;
    $(prefixo + '-wa').href = waLink(extraMsg);
    $('res-' + prefixo).style.display = 'block';
    $('res-' + prefixo).scrollIntoView({behavior:'smooth', block:'start'});
    if(window.gtag){ try{ gtag('event', evento, {meses:r.meses}); }catch(e){} }
  }

  $('btn-insalubridade').addEventListener('click', function(){
    setErr('erro-insalubridade', '');
    try {
      var base = parseBRL($('i-base').value);
      var grau = parseInt($('i-grau').value, 10);
      var meses = parseIntOrZero('i-meses');
      var recebido = parseBRLOrZero('i-recebido');
      var r = calcInsalubridade({
        base: isNaN(base) ? 0 : base,
        grau: grau,
        meses: meses,
        recebidoMensal: recebido
      });
      var mem = r.grau + '% × ' + brl(r.base) + ' (base de cálculo informada)';
      var msg = 'Olá, Dr. Gabriel! Usei a calculadora de insalubridade do site (grau ' + r.grau + '%, base ' + brl(r.base)
        + ', ' + r.meses + ' meses). Valor mensal estimado: ' + brl(r.mensal)
        + '. Total do período com reflexos: ' + brl(r.total) + '. Gostaria de analisar o meu caso.';
      renderAdicional('insalubridade', 'Adicional de insalubridade', r, mem, msg, 'calculadora_insalubridade');
    } catch(e){
      setErr('erro-insalubridade', e.message);
      $('res-insalubridade').style.display = 'none';
    }
  });

  $('btn-periculosidade').addEventListener('click', function(){
    setErr('erro-periculosidade', '');
    try {
      var salBase = parseBRL($('p-salario').value);
      var meses = parseIntOrZero('p-meses');
      var recebido = parseBRLOrZero('p-recebido');
      var r = calcPericulosidade({
        salarioBase: isNaN(salBase) ? 0 : salBase,
        meses: meses,
        recebidoMensal: recebido
      });
      var mem = '30% × ' + brl(r.salarioBase) + ' (salário base informado)';
      var msg = 'Olá, Dr. Gabriel! Usei a calculadora de periculosidade do site (salário base ' + brl(r.salarioBase)
        + ', ' + r.meses + ' meses). Valor mensal estimado: ' + brl(r.mensal)
        + '. Total do período com reflexos: ' + brl(r.total) + '. Gostaria de analisar o meu caso.';
      renderAdicional('periculosidade', 'Adicional de periculosidade', r, mem, msg, 'calculadora_periculosidade');
    } catch(e){
      setErr('erro-periculosidade', e.message);
      $('res-periculosidade').style.display = 'none';
    }
  });

  /* ===== 4. HORAS EXTRAS ===== */
  $('btn-horas').addEventListener('click', function(){
    setErr('erro-horas', '');
    try {
      var sal = parseBRL($('h-salario').value);
      var jornada = parseDecOrZero('h-jornada');
      var r = calcHorasExtras({
        salario: isNaN(sal) ? 0 : sal,
        jornadaMensal: jornada,
        qtd50: parseDecOrZero('h-qtd50'),
        pct50: parseDecOrZero('h-pct50'),
        qtd100: parseDecOrZero('h-qtd100'),
        pct100: parseDecOrZero('h-pct100'),
        diasUteis: parseIntOrZero('h-uteis') || 25,
        domingosFeriados: parseIntOrZero('h-domingos'),
        meses: parseIntOrZero('h-meses') || 1
      });

      var h = '';
      h += secRow('Cálculo da hora e das horas extras mensais');
      h += row('Valor da hora normal',
        brl(r.salario) + ' ÷ ' + fmtNum(r.jornada, r.jornada % 1 ? 2 : 0) + 'h',
        r.valorHora);

      if(r.qtd50 > 0){
        var fator50 = 1 + r.pct50 / 100;
        h += row('Valor da hora extra (+' + fmtNum(r.pct50, r.pct50 % 1 ? 1 : 0) + '%)',
          brl(r.valorHora) + ' × ' + fmtNum(fator50, 2),
          r.valorHoraExtra50, 'info-row');
        h += row('Horas extras com adicional de ' + fmtNum(r.pct50, r.pct50 % 1 ? 1 : 0) + '%',
          fmtNum(r.qtd50, r.qtd50 % 1 ? 1 : 0) + 'h × ' + brl(r.valorHora) + ' × ' + fmtNum(fator50, 2),
          r.valor50);
      }

      if(r.qtd100 > 0){
        var fator100 = 1 + r.pct100 / 100;
        h += row('Valor da hora em domingo/feriado (+' + fmtNum(r.pct100, r.pct100 % 1 ? 1 : 0) + '%)',
          brl(r.valorHora) + ' × ' + fmtNum(fator100, 2),
          r.valorHoraExtra100, 'info-row');
        h += row('Horas em domingo/feriado (+' + fmtNum(r.pct100, r.pct100 % 1 ? 1 : 0) + '%)',
          fmtNum(r.qtd100, r.qtd100 % 1 ? 1 : 0) + 'h × ' + brl(r.valorHora) + ' × ' + fmtNum(fator100, 2),
          r.valor100);
      }

      if(r.qtd50 > 0 && r.qtd100 > 0){
        h += row('Subtotal mensal das horas extras (sem DSR)',
          brl(r.valor50) + ' + ' + brl(r.valor100),
          r.subtotal, 'info-row');
      }

      h += row('DSR sobre as horas extras',
        brl(r.subtotal) + ' ÷ ' + r.uteis + ' dias úteis × ' + r.domingos + ' domingo(s)/feriado(s)',
        r.reflexoDsr);
      h += row('Total mensal (horas extras + DSR)',
        brl(r.subtotal) + ' + ' + brl(r.reflexoDsr),
        r.totalMensal, 'sub');

      h += secRow('Período e reflexos estimados (' + r.meses + ' mês(es))');
      h += row('Total de horas extras + DSR no período',
        brl(r.totalMensal) + ' × ' + r.meses + ' mês(es)',
        r.totalPeriodo);
      h += row('Reflexo estimado no 13º salário',
        brl(r.totalMensal) + ' × ' + r.meses + '/12' + (r.meses !== 12 ? ' (média anual: ' + brl(r.reflexo13Anual) + ')' : ''),
        r.reflexo13Periodo);
      h += row('Reflexo estimado nas férias + 1/3',
        brl(r.totalMensal) + ' × ' + r.meses + '/12 × 4/3' + (r.meses !== 12 ? ' (média anual: ' + brl(r.reflexoFeriasAnual) + ')' : ''),
        r.reflexoFeriasPeriodo);
      h += row('FGTS estimado (8%)',
        '8% × (total do período ' + brl(r.totalPeriodo) + ' + reflexo no 13º ' + brl(r.reflexo13Periodo) + ' = ' + brl(r.totalPeriodo + r.reflexo13Periodo) + ')',
        r.fgtsPeriodo);
      h += row('Total geral estimado (período + reflexos + FGTS)',
        brl(r.totalPeriodo) + ' + ' + brl(r.reflexo13Periodo) + ' + ' + brl(r.reflexoFeriasPeriodo) + ' + ' + brl(r.fgtsPeriodo),
        r.totalGeral, 'tot');

      $('horas-tabela').innerHTML = h;
      $('horas-total').textContent = brl(r.totalMensal) + ' / mês';
      $('horas-resumo').textContent = 'Total no período (' + r.meses + ' mês(es), extras + DSR): ' + brl(r.totalPeriodo)
        + ' · Total geral com reflexos e FGTS: ' + brl(r.totalGeral);
      var msg = 'Olá, Dr. Gabriel! Usei a calculadora de horas extras do site (salário ' + brl(r.salario)
        + ', divisor ' + r.jornada + 'h, ' + r.meses + ' mês(es)). Estimativa mensal com DSR: ' + brl(r.totalMensal)
        + '. Total geral com reflexos: ' + brl(r.totalGeral) + '. Gostaria de conferir o meu caso.';
      $('horas-wa').href = waLink(msg);
      $('res-horas').style.display = 'block';
      $('res-horas').scrollIntoView({behavior:'smooth', block:'start'});
      if(window.gtag){ try{ gtag('event','calculadora_horas_extras',{meses:r.meses}); }catch(e){} }
    } catch(e){
      setErr('erro-horas', e.message);
      $('res-horas').style.display = 'none';
    }
  });
})();
</script>`;
}

export function paginaCalculadora({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }) {
  const url = `${SITE_URL}/${CALC_SLUG}/`;
  const titulo = 'Calculadora trabalhista grátis — Rescisão, Insalubridade, Periculosidade e Horas Extras';
  const descricao = 'Calculadora trabalhista grátis: simule rescisão (com férias vencidas simples e em dobro), insalubridade, periculosidade e horas extras, item a item com memória de cálculo.';
  const wa = (texto) => `${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;
  const waGeral = wa('Olá, Dr. Gabriel! Vim pela calculadora trabalhista do site e gostaria de conferir o cálculo completo do meu caso.');
  const waTrct = wa('Olá, Dr. Gabriel! Vim pela calculadora trabalhista do site e gostaria de enviar meu termo de rescisão para conferir se os valores estão corretos.');

  const faq = [
    ['A calculadora mostra o valor exato que tenho a receber?', 'Não. Ela faz uma estimativa bruta das principais verbas, com base nas informações preenchidas. Adicionais não lançados, convenção coletiva, descontos de INSS e IR, faltas, médias variáveis e documentos do contrato podem mudar bastante o resultado.'],
    ['Qual o prazo para a empresa pagar a rescisão?', 'A empresa deve pagar as verbas e entregar os documentos em até 10 dias contados do fim do contrato. Se atrasar, deve pagar uma multa no valor de um salário do empregado (CLT, art. 477, §§ 6º e 8º).'],
    ['Qual a diferença entre férias vencidas simples e em dobro?', 'As férias simples são o período aquisitivo completo ainda não gozado dentro do prazo legal de concessão (12 meses seguintes). Já quando esse prazo passa sem que o empregado tire as férias, elas são pagas em dobro (art. 137 da CLT), com o terço constitucional calculado sobre o valor em dobro.'],
    ['Quanto tempo tenho para reclamar diferenças na Justiça?', 'O prazo para entrar com ação trabalhista é de 2 anos depois do fim do contrato, cobrando valores dos últimos 5 anos (Constituição, art. 7º, XXIX).'],
    ['Posso receber insalubridade e periculosidade ao mesmo tempo?', 'Não. Pela CLT (art. 193, § 2º), os dois adicionais não se acumulam: se houver exposição às duas condições, o empregado deve optar pelo adicional mais vantajoso.'],
    ['Os valores já têm desconto de INSS e Imposto de Renda?', 'Não. A calculadora mostra valores brutos. Algumas verbas têm desconto de INSS e, conforme o valor, de Imposto de Renda.'],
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
      <strong>Aviso importante:</strong> os valores calculados são uma <strong>estimativa</strong>, em valores brutos, sem desconto de INSS e Imposto de Renda. O resultado não é promessa de direito nem de valor a receber: cada caso depende de documentos, convenção coletiva e análise concreta. Conteúdo apenas informativo.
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
        <p class="sub">Leva menos de 1 minuto. Os dados ficam só no seu celular ou computador: nada é enviado ou guardado.</p>
        <div class="grid">
          <div class="f">
            <label for="r-salario">Último salário bruto (R$)</label>
            <input id="r-salario" inputmode="decimal" placeholder="Ex.: 3.000,00">
            <small>O valor do salário na carteira, antes dos descontos.</small>
          </div>
          <div class="f">
            <label for="r-media">Média mensal de valores variáveis (R$)</label>
            <input id="r-media" inputmode="decimal" value="0" placeholder="Ex.: 400,00">
            <small>Comissões, horas extras habituais e outros valores variáveis. Soma à base do aviso prévio, do 13º e das férias.</small>
          </div>
          <div class="f">
            <label for="r-admissao">Data de admissão</label>
            <input id="r-admissao" type="date">
          </div>
          <div class="f">
            <label for="r-desligamento">Último dia de trabalho</label>
            <input id="r-desligamento" type="date">
          </div>
          <div class="f full">
            <label for="r-motivo">Como o contrato terminou?</label>
            <select id="r-motivo">
              <option value="sem_justa_causa">Fui dispensado sem justa causa</option>
              <option value="pedido_demissao">Pedi demissão</option>
              <option value="acordo">Saí por acordo com a empresa (art. 484-A da CLT)</option>
              <option value="justa_causa">Fui dispensado por justa causa</option>
            </select>
          </div>
          <div class="f full" id="box-aviso">
            <label for="r-aviso">Aviso prévio</label>
            <select id="r-aviso"></select>
          </div>
          <div class="f">
            <label for="r-ferias-simples">Férias vencidas simples (períodos)</label>
            <input id="r-ferias-simples" type="number" min="0" step="1" value="0" inputmode="numeric">
            <small>Período completo não gozado, ainda dentro do prazo legal de concessão.</small>
          </div>
          <div class="f">
            <label for="r-ferias-dobro">Férias vencidas em dobro (períodos)</label>
            <input id="r-ferias-dobro" type="number" min="0" step="1" value="0" inputmode="numeric">
            <small>Período com prazo de concessão vencido sem gozo (art. 137 da CLT): pago em dobro, com terço sobre o dobro.</small>
          </div>
          <div class="f">
            <label for="r-fgts">Saldo do FGTS (R$, opcional)</label>
            <input id="r-fgts" inputmode="decimal" placeholder="Se souber, ex.: 10.000,00">
            <small>Está no app do FGTS. Se deixar em branco, a calculadora estima.</small>
          </div>
          <div class="f">
            <label for="r-adiant13">Adiantamento de 13º já recebido (R$)</label>
            <input id="r-adiant13" inputmode="decimal" value="0" placeholder="Ex.: 0,00">
            <small>Se a empresa já pagou a 1ª parcela do 13º no ano.</small>
          </div>
          <div class="f full">
            <label for="r-descontos">Outros descontos (R$)</label>
            <input id="r-descontos" inputmode="decimal" value="0" placeholder="Ex.: 0,00">
            <small>Vale-transporte, adiantamento salarial ou outros descontos rescisórios comprovados.</small>
          </div>
        </div>
        <button class="go" id="btn-rescisao" type="button">Calcular minha rescisão</button>
        <p class="err" id="erro-rescisao" role="alert"></p>

        <div id="res-rescisao" class="calc-res" aria-live="polite">
          <div class="res-head">
            <span>Estimativa da sua rescisão</span>
            <strong id="r-total">R$ 0,00</strong>
            <p id="r-resumo"></p>
          </div>
          <h3 class="res-title">Resultado discriminado e memória de cálculo</h3>
          <table class="tab"><tbody id="r-tabela"></tbody></table>
          <p class="info" id="r-fgtsinfo"></p>
          <p class="info" id="r-prazo"></p>
          <p class="info">Valores <b>brutos e aproximados</b>, sem descontos de INSS e Imposto de Renda. O depósito de 8% sobre as verbas rescisórias compõe o FGTS e serve de base junto ao saldo anterior para o cálculo da multa rescisória.</p>
          <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar resultado</button>
          <div class="miss">
            <h3>O que esta simulação não considera</h3>
            <ul>
              <li>horas extras, insalubridade ou periculosidade não lançados (use as outras abas para estimar);</li>
              <li>FGTS que a empresa deixou de depositar ao longo do contrato;</li>
              <li>período trabalhado sem carteira assinada;</li>
              <li>multa por atraso no pagamento da rescisão (art. 477 da CLT) e estabilidades (gestante, acidente de trabalho);</li>
              <li>descontos de INSS, Imposto de Renda e benefícios específicos de convenção coletiva.</li>
            </ul>
            <p style="font-size:14.5px;margin:0 0 14px">Se algum desses pontos acontece no seu caso, o valor real pode ser bem diferente. O especialista <b>Dr. Gabriel Costa</b> faz o cálculo completo e explica cada verba para você.</p>
            <a class="btn wa-res" href="${esc(waGeral)}" target="_blank" rel="noopener">Quero o cálculo completo</a>
            <p class="hint">A mensagem já vai com o resumo da sua simulação.</p>
          </div>
        </div>
      </div>

      <!-- ABA 2: INSALUBRIDADE -->
      <div id="panel-insalubridade" class="calc-panel" role="tabpanel" hidden>
        <h2>Adicional de insalubridade</h2>
        <p class="sub">Graus de 10%, 20% e 40%, com cálculo da diferença mensal e reflexos estimados discriminados.</p>
        <div class="calc-notice calc-notice-inline" role="note">
          <strong>Base de cálculo:</strong> pela lei, o adicional de insalubridade é calculado sobre o salário mínimo, e não sobre o salário base do empregado (art. 192 da CLT). É diferente da periculosidade, que é de 30% sobre o salário base (art. 193, § 1º, da CLT). A convenção ou o acordo coletivo da categoria pode estabelecer critério diferente e mais favorável, como o piso da categoria ou o próprio salário base: se for o seu caso, altere o campo da base de cálculo para o valor previsto na norma coletiva.
        </div>
        <div class="grid">
          <div class="f">
            <label for="i-grau">Grau de insalubridade</label>
            <select id="i-grau">
              <option value="10">Mínimo — 10%</option>
              <option value="20" selected>Médio — 20%</option>
              <option value="40">Máximo — 40%</option>
            </select>
          </div>
          <div class="f">
            <label for="i-base">Base de cálculo (R$)</label>
            <input id="i-base" inputmode="decimal" value="1.621,00">
            <small>Padrão legal: salário mínimo de 2026, R$ 1.621,00 (Decreto nº 12.797/2025). Altere se a norma coletiva previr outra base.</small>
          </div>
          <div class="f">
            <label for="i-meses">Meses de exposição no período</label>
            <input id="i-meses" type="number" min="1" step="1" value="12" inputmode="numeric">
          </div>
          <div class="f">
            <label for="i-recebido">Valor já recebido por mês (R$)</label>
            <input id="i-recebido" inputmode="decimal" value="0" placeholder="Ex.: 0,00">
            <small>Se já recebo algum valor a título de insalubridade, a calculadora mostra a diferença devida.</small>
          </div>
        </div>
        <button class="go" id="btn-insalubridade" type="button">Calcular insalubridade</button>
        <p class="err" id="erro-insalubridade" role="alert"></p>

        <div id="res-insalubridade" class="calc-res" aria-live="polite">
          <div class="res-head">
            <span>Adicional de insalubridade estimado</span>
            <strong id="insalubridade-total">R$ 0,00 / mês</strong>
            <p id="insalubridade-resumo"></p>
          </div>
          <h3 class="res-title">Resultado discriminado e memória de cálculo</h3>
          <table class="tab"><tbody id="insalubridade-tabela"></tbody></table>
          <p class="calc-res-obs">Reflexos estimados proporcionais aos meses informados. O direito ao adicional e o respectivo grau dependem de análise técnica/perícia e das Normas Regulamentadoras (NR-15).</p>
          <div class="mod-cta">
            <a class="btn" id="insalubridade-wa" href="${esc(waGeral)}" target="_blank" rel="noopener">Quero analisar meu caso no WhatsApp</a>
            <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar</button>
          </div>
        </div>
      </div>

      <!-- ABA 3: PERICULOSIDADE -->
      <div id="panel-periculosidade" class="calc-panel" role="tabpanel" hidden>
        <h2>Adicional de periculosidade</h2>
        <p class="sub">30% sobre o salário base, sem gratificações, prêmios ou participação nos lucros (art. 193, § 1º, da CLT e NR-16), com reflexos estimados.</p>
        <div class="calc-notice calc-notice-inline" role="note">
          <strong>Atenção:</strong> insalubridade e periculosidade <strong>não se acumulam</strong>. Havendo direito aos dois adicionais, o empregado deve optar pelo mais vantajoso (art. 193, § 2º, da CLT).
        </div>
        <div class="grid">
          <div class="f full">
            <label for="p-salario">Salário base mensal (R$)</label>
            <input id="p-salario" inputmode="decimal" placeholder="Ex.: 2.500,00">
            <small>Salário contratual sem gratificações, prêmios ou participação nos lucros.</small>
          </div>
          <div class="f">
            <label for="p-meses">Meses de exposição no período</label>
            <input id="p-meses" type="number" min="1" step="1" value="12" inputmode="numeric">
          </div>
          <div class="f">
            <label for="p-recebido">Valor já recebido por mês (R$)</label>
            <input id="p-recebido" inputmode="decimal" value="0" placeholder="Ex.: 0,00">
            <small>Se já recebo algum valor a título de periculosidade, a calculadora mostra a diferença devida.</small>
          </div>
        </div>
        <button class="go" id="btn-periculosidade" type="button">Calcular periculosidade</button>
        <p class="err" id="erro-periculosidade" role="alert"></p>

        <div id="res-periculosidade" class="calc-res" aria-live="polite">
          <div class="res-head">
            <span>Adicional de periculosidade estimado</span>
            <strong id="periculosidade-total">R$ 0,00 / mês</strong>
            <p id="periculosidade-resumo"></p>
          </div>
          <h3 class="res-title">Resultado discriminado e memória de cálculo</h3>
          <table class="tab"><tbody id="periculosidade-tabela"></tbody></table>
          <p class="calc-res-obs">Reflexos estimados proporcionais aos meses informados. O enquadramento de periculosidade depende das atividades exercidas, de laudo/perícia e das normas regulamentadoras (NR-16).</p>
          <div class="mod-cta">
            <a class="btn" id="periculosidade-wa" href="${esc(waGeral)}" target="_blank" rel="noopener">Quero analisar meu caso no WhatsApp</a>
            <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar</button>
          </div>
        </div>
      </div>

      <!-- ABA 4: HORAS EXTRAS -->
      <div id="panel-horas" class="calc-panel" role="tabpanel" hidden>
        <h2>Horas extras</h2>
        <p class="sub">Valor da hora normal e da hora extra, DSR sobre as horas extras e reflexos estimados em 13º, férias + 1/3 e FGTS.</p>
        <div class="grid">
          <div class="f">
            <label for="h-salario">Salário mensal (R$)</label>
            <input id="h-salario" inputmode="decimal" placeholder="Ex.: 2.200,00">
          </div>
          <div class="f">
            <label for="h-jornada">Jornada / divisor mensal (horas)</label>
            <input id="h-jornada" inputmode="decimal" value="220">
            <small>220h é o padrão para 44h semanais (210h para 42h; 200h para 40h; bancários e professores têm divisor próprio).</small>
          </div>
          <div class="f">
            <label for="h-qtd50">Horas extras por mês</label>
            <input id="h-qtd50" inputmode="decimal" value="0" placeholder="Ex.: 20">
            <small>Quantidade média mensal de horas extras em dias comuns.</small>
          </div>
          <div class="f">
            <label for="h-pct50">Adicional das horas extras (%)</label>
            <input id="h-pct50" inputmode="decimal" value="50">
            <small>Mínimo constitucional de 50%; convenção coletiva pode prever percentual maior.</small>
          </div>
          <div class="f">
            <label for="h-qtd100">Horas em domingo/feriado por mês</label>
            <input id="h-qtd100" inputmode="decimal" value="0" placeholder="Ex.: 0">
            <small>Opcional. Horas extras em domingos e feriados não compensados.</small>
          </div>
          <div class="f">
            <label for="h-pct100">Adicional de domingo/feriado (%)</label>
            <input id="h-pct100" inputmode="decimal" value="100">
          </div>
          <div class="f">
            <label for="h-uteis">Dias úteis no mês</label>
            <input id="h-uteis" type="number" min="1" step="1" value="25" inputmode="numeric">
          </div>
          <div class="f">
            <label for="h-domingos">Domingos e feriados no mês</label>
            <input id="h-domingos" type="number" min="0" step="1" value="5" inputmode="numeric">
          </div>
          <div class="f full">
            <label for="h-meses">Meses no período</label>
            <input id="h-meses" type="number" min="1" step="1" value="6" inputmode="numeric">
          </div>
        </div>
        <button class="go" id="btn-horas" type="button">Calcular horas extras</button>
        <p class="err" id="erro-horas" role="alert"></p>

        <div id="res-horas" class="calc-res" aria-live="polite">
          <div class="res-head">
            <span>Horas extras com DSR (por mês)</span>
            <strong id="horas-total">R$ 0,00 / mês</strong>
            <p id="horas-resumo"></p>
          </div>
          <h3 class="res-title">Resultado discriminado e memória de cálculo</h3>
          <table class="tab"><tbody id="horas-tabela"></tbody></table>
          <p class="calc-res-obs">Estimativa em valores brutos, sem adicional noturno, intervalo intrajornada nem regras específicas de convenção coletiva.</p>
          <div class="mod-cta">
            <a class="btn" id="horas-wa" href="${esc(waGeral)}" target="_blank" rel="noopener">Quero analisar meu caso no WhatsApp</a>
            <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar</button>
          </div>
        </div>
      </div>
    </section>

    <div class="content">
      <h2 id="rescisao-paga">Já recebeu a rescisão? Confira se está certa</h2>
      <p>Muitos trabalhadores assinam o termo de rescisão (TRCT) sem saber se os valores estão corretos. Erros no aviso prévio, nas férias vencidas simples ou em dobro, nas médias de variáveis, nas horas extras e no FGTS são comuns. Assinar o termo não impede de cobrar diferenças depois, dentro do prazo de 2 anos.</p>
      <p>Se quiser, envie o seu termo de rescisão e os contracheques para uma análise com o especialista.</p>
      <p><a class="btn" href="${esc(waTrct)}" target="_blank" rel="noopener">Enviar minha rescisão para análise</a></p>

      <h2 id="por-motivo">O que muda conforme o motivo da saída</h2>
      <div class="tbl"><table>
        <thead><tr><th>Verba</th><th>Sem justa causa</th><th>Pedido de demissão</th><th>Acordo</th><th>Justa causa</th></tr></thead>
        <tbody>
          <tr><td>Saldo de salário</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr>
          <tr><td>Aviso prévio indenizado</td><td>Sim, se não trabalhado</td><td>Não (pode ser descontado se não cumprir)</td><td>Metade</td><td>Não</td></tr>
          <tr><td>13º proporcional</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Não</td></tr>
          <tr><td>Férias proporcionais + 1/3</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Não</td></tr>
          <tr><td>Férias vencidas simples e em dobro + 1/3</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr>
          <tr><td>Multa do FGTS</td><td>40%</td><td>Não</td><td>20%</td><td>Não</td></tr>
          <tr><td>Saque do FGTS</td><td>Sim</td><td>Não</td><td>Até 80%</td><td>Não</td></tr>
          <tr><td>Seguro-desemprego</td><td>Se cumprir os requisitos</td><td>Não</td><td>Não</td><td>Não</td></tr>
        </tbody>
      </table></div>
      <p>No pedido de demissão, o 13º proporcional e as férias proporcionais são devidos mesmo com menos de 1 ano de empresa (Súmulas 157 e 261 do TST). Na justa causa, as férias proporcionais não são devidas (Súmula 171 do TST). No acordo, o aviso prévio indenizado e a multa do FGTS são pagos pela metade, as demais verbas são pagas por inteiro, o saque do FGTS fica limitado a 80% e não há seguro-desemprego (CLT, art. 484-A). A multa rescisória do FGTS incide sobre o saldo anterior somado ao depósito de 8% sobre as verbas rescisórias salariais (saldo, aviso e 13º).</p>

      <h2 id="duvidas">Perguntas frequentes</h2>
      ${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n      ')}
      <p>Trabalhou sem registro? Leia também: <a href="/artigos/trabalhei-sem-carteira-assinada-quais-meus-direitos/">Trabalhei sem carteira assinada: quais são os meus direitos?</a></p>

      <hr>
      <h3>Fontes</h3>
      <ul>
        <li>Consolidação das Leis do Trabalho, arts. 59, 137, 146, 147, 192, 193, 477, 484-A e 487 — <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm" target="_blank" rel="noopener">texto no Planalto</a>.</li>
        <li>Lei nº 12.506/2011 (aviso prévio proporcional) — <a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm" target="_blank" rel="noopener">texto no Planalto</a>.</li>
        <li>Lei nº 4.090/1962 (13º salário), Lei nº 605/1949 (DSR) e Lei nº 8.036/1990, art. 18, § 1º (multa do FGTS).</li>
        <li>Decreto nº 12.797/2025 (salário mínimo de R$ 1.621,00 em 2026).</li>
        <li>Constituição Federal, art. 7º, XVI, XVII e XXIX.</li>
        <li>Tribunal Superior do Trabalho, Súmulas 157, 171, 172 e 261.</li>
      </ul>
    </div>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      <a href="/calculadora-beneficio-inss/">Estimativa de benefício do INSS</a>
      <a href="/calculadora-conta-agua-energia/">Conta de água e energia</a>
      <a href="/simulador-bpc-deficiencia/">Simulador de deficiência (BPC)</a>
    </div>

    <p class="note">A calculadora tem caráter exclusivamente informativo, apresenta valores estimados e brutos e não substitui a análise individual do seu caso por um advogado.</p>
    ${cardAutor()}
    <section class="cta">
      <h2>Quer ter certeza do valor dos seus direitos?</h2>
      <p>O especialista Dr. Gabriel Costa faz o cálculo completo com os seus documentos e explica cada verba, para você saber exatamente o que tem a receber.</p>
      <a class="btn wa-res" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a>
    </section>
  </div>
</main>
${rodape()}
${scriptCalc(SITE.whatsapp)}
</body>
</html>`;
}
