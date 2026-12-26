// Página /calculadora-conta-agua-energia/ — Estimativa de cobrança a maior em água e energia.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos do site.
// Todo o cálculo roda no navegador do visitante: nenhum dado é enviado ao servidor.

export const CALC_AGUA_ENERGIA_SLUG = 'calculadora-conta-agua-energia';
export const CALC_AGUA_ENERGIA_ATUALIZADO = '2026-12-26';

const CSS_AE = `
.calc-notice{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:8px;padding:14px 18px;margin:20px 0 18px;font-size:14px;line-height:1.58;color:#34423a}
.calc-notice strong,.calc-notice b{color:var(--ink)}
.calc-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:20px 0 0}
.calc-tab{border:1px solid var(--border);background:var(--card);color:var(--ink);font:600 15.5px var(--serif);letter-spacing:.01em;border-radius:8px;padding:13px 10px;cursor:pointer;text-align:center;transition:background .18s,color .18s,border-color .18s;min-height:48px}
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
.acoes{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}
.go{flex:1 1 220px;border:0;cursor:pointer;font:600 16px var(--sans);background:var(--green);color:#fff;border-radius:5px;padding:14px 20px;min-height:48px;transition:background .18s}
.go:hover{background:var(--ink)}
.go-sec{flex:0 1 auto;border:1px solid var(--green);cursor:pointer;font:600 14.5px var(--sans);background:transparent;color:var(--green);border-radius:5px;padding:12px 18px;min-height:48px;transition:background .18s,color .18s}
.go-sec:hover{background:var(--wash);color:var(--ink)}
.err{color:#a3341f;background:#fdf1ee;border:1px solid #ecc6bc;border-radius:6px;padding:11px 14px;font-size:14px;margin:14px 0 0;display:none}
.calc-res{display:none;margin-top:26px;scroll-margin-top:90px}
.res-head{background:var(--ink);color:var(--paper);border-radius:8px;padding:20px 22px}
.res-head span{display:block;font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#dfbb78}
.res-head strong{display:block;font-family:var(--serif);font-size:40px;font-weight:700;color:#fff;line-height:1.15;margin:4px 0 6px}
.res-head p{margin:0;font-size:13.5px;color:#d9d4c7;line-height:1.5}
.res-title{font-family:var(--serif);color:var(--ink);font-size:22px;font-weight:700;margin:20px 0 6px}
.tab{width:100%;border-collapse:collapse;font-size:14.5px;margin:6px 0 12px}
.tab th,.tab td{border-bottom:1px solid var(--border);padding:10px 6px;vertical-align:top;line-height:1.45;color:var(--ink);text-align:left}
.tab th{font-family:var(--serif);font-size:16px;color:var(--green);background:#fbf9f4}
.tab td.mem{color:var(--muted);font-size:12.5px}
.tab td.val,.tab th.val{text-align:right;white-space:nowrap;font-weight:600;color:var(--ink);padding-left:12px;font-variant-numeric:tabular-nums}
.tab tr.destaque td{background:#f7f3ea;color:var(--ink);font-weight:600}
.tab tr.tot td{border-top:2px solid var(--ink);border-bottom:0;font-weight:700;font-size:16px;padding:13px 6px;background:#f4efe4;color:var(--ink)}
.lei{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:0 8px 8px 0;padding:14px 18px;margin:16px 0;font-size:14.5px;line-height:1.58;color:#26312c}
.lei strong{color:var(--ink)}
.calc-res-obs{font-size:13.5px;color:var(--muted);margin:10px 0 0;line-height:1.55}
.mod-cta{margin:16px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.mod-cta .btn{display:inline-block;background:var(--green);color:#fff;font-weight:600;border-radius:5px;font-size:14.5px;padding:12px 20px}
.mod-cta .btn:hover{background:#22513d}
.btn-print{background:transparent;border:1px solid var(--border);color:var(--ink);font:600 13px var(--sans);padding:10px 14px;border-radius:5px;cursor:pointer;min-height:42px}
.btn-print:hover{border-color:var(--gold);color:var(--green)}
.calc-cross{border-top:1px solid var(--border);margin:28px 0 18px;padding-top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;font-size:14px}
.calc-cross span{font-family:var(--serif);font-size:19px;font-weight:700;color:var(--ink)}
.calc-cross a{color:var(--green);font-weight:600;border-bottom:1px solid var(--gold);padding-bottom:2px}
.calc-cross a:hover{color:var(--gold-d)}
.hero{padding-bottom:0}.hero .lead{margin-bottom:0}
@media(max-width:640px){
  .tab thead{display:none}
  .tab tr{display:block;border-bottom:1px solid var(--border);padding:8px 0}
  .tab td{display:block;border:0;padding:2px 4px}
  .tab td.val{text-align:left;padding-left:4px;margin-top:4px;font-size:15px}
  .calc{padding:18px 15px}
  .calc h2{font-size:26px}
  .res-head strong{font-size:30px}
  .hero h1{font-size:32px}
  .hero .lead{font-size:16px}
}
@media print{.gc-header,.gc-mob-drawer,.calc-tabs,.acoes,.mod-cta,.cta,.calc-cross,footer,.crumbs{display:none!important}.calc{border:0;padding:0}}
`;

function scriptAguaEnergia(whatsapp) {
  return `<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(whatsapp)};
  var $ = function(id){ return document.getElementById(id); };
  var fmt = function(v){ return (Number(v) || 0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); };
  var num = function(v, d){ return (Number(v) || 0).toLocaleString('pt-BR',{minimumFractionDigits:d||0,maximumFractionDigits:d||0}); };

  function parseVal(raw){
    if(raw === null || raw === undefined) return null;
    var s = String(raw).replace(/[R$\\s]/gi,'').trim();
    if(!s) return null;
    if(s.indexOf(',') > -1){
      s = s.replace(/\\./g,'').replace(',','.');
    } else if(/^\\d{1,3}(\\.\\d{3})+$/.test(s)){
      s = s.replace(/\\./g,'');
    }
    var v = parseFloat(s);
    return isNaN(v) ? null : v;
  }
  var val = function(id){ return parseVal($(id).value); };
  var val0 = function(id){ var v = val(id); return v === null ? 0 : v; };

  /* ===== Funções puras de cálculo (réplica fiel da referência) ===== */
  function calcEnergia(e){
    var base = e.tarifa + (e.bandeira || 0);
    var esperadoSub = e.medio * base;
    var esperadoImp = esperadoSub * (e.impostos || 0) / 100;
    var esperado = esperadoSub + esperadoImp;
    var questionadoSub = e.questionado * base;
    var questionadoImp = questionadoSub * (e.impostos || 0) / 100;
    var questionadoEst = questionadoSub + questionadoImp;
    var excessoConsumo = Math.max(e.questionado - e.medio, 0);
    var aumentoPct = e.medio > 0 ? (e.questionado / e.medio - 1) * 100 : 0;
    var diferenca = Math.max(e.cobrado - esperado, 0);
    var contas = Math.max(Math.round(e.contas || 1), 1);
    var excessoTotal = diferenca * contas;
    var devolucaoSimples = e.pagou ? excessoTotal : 0;
    var devolucaoDobro = e.pagou ? excessoTotal * 2 : 0;
    return {
      base:base, esperadoSub:esperadoSub, esperadoImp:esperadoImp, esperado:esperado,
      questionadoSub:questionadoSub, questionadoImp:questionadoImp, questionadoEst:questionadoEst,
      excessoConsumo:excessoConsumo, aumentoPct:aumentoPct, diferenca:diferenca, contas:contas,
      excessoTotal:excessoTotal, devolucaoSimples:devolucaoSimples, devolucaoDobro:devolucaoDobro
    };
  }
  function calcAgua(a){
    var fatorEsgoto = 1 + (a.esgoto || 0) / 100;
    var esperadoAgua = a.medio * a.tarifa;
    var esperadoEsgoto = esperadoAgua * (a.esgoto || 0) / 100;
    var esperado = esperadoAgua + esperadoEsgoto;
    var questionadoAgua = a.questionado * a.tarifa;
    var questionadoEsgoto = questionadoAgua * (a.esgoto || 0) / 100;
    var questionadoEst = questionadoAgua + questionadoEsgoto;
    var excessoConsumo = Math.max(a.questionado - a.medio, 0);
    var aumentoPct = a.medio > 0 ? (a.questionado / a.medio - 1) * 100 : 0;
    var diferenca = Math.max(a.cobrado - esperado, 0);
    var contas = Math.max(Math.round(a.contas || 1), 1);
    var excessoTotal = diferenca * contas;
    var devolucaoSimples = a.pagou ? excessoTotal : 0;
    var devolucaoDobro = a.pagou ? excessoTotal * 2 : 0;
    return {
      fatorEsgoto:fatorEsgoto, esperadoAgua:esperadoAgua, esperadoEsgoto:esperadoEsgoto,
      esperado:esperado, questionadoAgua:questionadoAgua, questionadoEsgoto:questionadoEsgoto,
      questionadoEst:questionadoEst, excessoConsumo:excessoConsumo, aumentoPct:aumentoPct,
      diferenca:diferenca, contas:contas, excessoTotal:excessoTotal,
      devolucaoSimples:devolucaoSimples, devolucaoDobro:devolucaoDobro
    };
  }

  function mostrarErro(id, msg){ var e = $(id); e.textContent = msg; e.style.display = 'block'; }
  function limparErro(id){ var e = $(id); e.textContent = ''; e.style.display = 'none'; }
  function linha(item, memoria, valor, classe){
    return '<tr' + (classe ? ' class="' + classe + '"' : '') + '><td>' + item
      + '</td><td class="mem">' + memoria + '</td><td class="val">' + valor + '</td></tr>';
  }
  function blocoLei(pagou){
    return '<div class="lei"><strong>Veja o que a lei diz:</strong> o Código de Defesa do Consumidor, no art. 42, parágrafo único, prevê que o consumidor cobrado em quantia indevida tem direito à devolução do dobro do que pagou em excesso, com correção monetária e juros, salvo hipótese de engano justificável da empresa. A jurisprudência do Superior Tribunal de Justiça entende que o dobro cabe quando a cobrança é contrária à boa-fé objetiva, e que cabe à empresa demonstrar o engano justificável. '
      + (pagou
        ? 'Como você já pagou, a estimativa acima mostra a devolução simples e a em dobro, sem correção e juros. Se precisar reclamar, procure primeiro a concessionária e, se não resolver, o Reclame Aqui e o Consumidor.gov.br.'
        : 'Como você ainda não pagou, não há devolução a estimar: o valor a contestar é a diferença, antes do vencimento, na concessionária e, se não resolver, no Reclame Aqui e no Consumidor.gov.br.')
      + '</div>';
  }

  function calcularEnergia(){
    limparErro('e-erro');
    var medio = val('e-medio'), quest = val('e-questionado'), tarifa = val('e-tarifa'), cobrado = val('e-cobrado');
    if(medio === null || quest === null || tarifa === null || cobrado === null){
      $('e-resultado').style.display = 'none';
      return mostrarErro('e-erro', 'Preencha consumo médio, consumo questionado, tarifa e valor cobrado para calcular.');
    }
    if(medio <= 0 || quest < 0 || tarifa <= 0 || cobrado < 0){
      $('e-resultado').style.display = 'none';
      return mostrarErro('e-erro', 'Confira os valores: consumo médio e tarifa precisam ser maiores que zero.');
    }
    var e = {
      medio: medio, questionado: quest, tarifa: tarifa,
      bandeira: val0('e-bandeira'), impostos: val0('e-impostos'), cobrado: cobrado,
      pagou: $('e-pagou').value === 'sim', contas: val0('e-contas') || 1
    };
    var r = calcEnergia(e);
    var headValor = e.pagou ? fmt(r.devolucaoDobro) : fmt(r.excessoTotal);
    var headRotulo = e.pagou ? 'Devolução em dobro estimada' : 'Valor a contestar antes de pagar';
    var headObs = e.pagou
      ? 'Devolução simples: ' + fmt(r.devolucaoSimples) + ' · Diferença por conta: ' + fmt(r.diferenca)
      : 'Diferença por conta: ' + fmt(r.diferenca) + ' × ' + num(r.contas) + ' conta(s)';

    var html = '<div class="res-head"><span>' + headRotulo + '</span><strong>' + headValor + '</strong><p>' + headObs + '</p></div>'
      + '<h3 class="res-title">Resultado discriminado — energia</h3>'
      + '<p class="calc-res-obs">O consumo questionado é <strong>' + num(Math.max(r.aumentoPct, 0)) + '% maior</strong> que a sua média'
      + (r.aumentoPct >= 50 ? ' — um salto dessa ordem, sem mudança de hábito ou de aparelhos, é o indício clássico de erro de leitura, medidor ou vazamento de energia.' : '.') + '</p>'
      + '<table class="tab"><thead><tr><th>Item</th><th>Memória de cálculo</th><th class="val">Valor</th></tr></thead><tbody>'
      + linha('Consumo médio mensal', num(e.medio) + ' kWh', num(e.medio) + ' kWh')
      + linha('Consumo da conta questionada', num(e.questionado) + ' kWh', num(e.questionado) + ' kWh')
      + linha('Excesso de consumo', num(e.questionado) + ' − ' + num(e.medio) + ' kWh', num(r.excessoConsumo) + ' kWh')
      + linha('Preço do kWh com bandeira', fmt(e.tarifa) + ' + ' + fmt(e.bandeira), fmt(r.base))
      + linha('Valor esperado pelo consumo médio', num(e.medio) + ' kWh × ' + fmt(r.base), fmt(r.esperadoSub))
      + linha('Impostos e taxas sobre o esperado', num(e.impostos) + '% de ' + fmt(r.esperadoSub), fmt(r.esperadoImp))
      + linha('Conta esperada (total)', fmt(r.esperadoSub) + ' + ' + fmt(r.esperadoImp), fmt(r.esperado), 'destaque')
      + linha('Valor estimado do consumo questionado', num(e.questionado) + ' kWh × ' + fmt(r.base) + ' + ' + num(e.impostos) + '%', fmt(r.questionadoEst))
      + linha('Valor cobrado na conta', 'informado por você', fmt(e.cobrado))
      + linha('Diferença cobrada a maior (por conta)', fmt(e.cobrado) + ' − ' + fmt(r.esperado), fmt(r.diferenca), 'destaque')
      + linha('Contas afetadas', num(r.contas) + ' conta(s)', '× ' + num(r.contas))
      + linha('Total cobrado a maior', fmt(r.diferenca) + ' × ' + num(r.contas), fmt(r.excessoTotal), 'destaque')
      + (e.pagou
        ? linha('Devolução simples estimada', 'o que foi pago a maior', fmt(r.devolucaoSimples))
          + linha('Devolução em dobro estimada', fmt(r.excessoTotal) + ' × 2, sem correção e juros (depende de ausência de engano justificável — CDC, art. 42, parágrafo único)', fmt(r.devolucaoDobro), 'tot')
        : linha('Valor a contestar antes de pagar', 'diferença total estimada', fmt(r.excessoTotal), 'tot'))
      + '</tbody></table>'
      + blocoLei(e.pagou)
      + '<p class="calc-res-obs">Estimativa simplificada: não considera tarifa mínima, faixas de consumo, desconto social, parcelamentos nem outros itens da conta. Confira os valores na fatura.</p>'
      + '<div class="mod-cta">'
      + '<a class="btn" href="' + WA + '?text=' + encodeURIComponent('Olá, Dr. Gabriel! Usei a calculadora de conta de energia do site (esperado ' + fmt(r.esperado) + ', cobrado ' + fmt(e.cobrado) + ', diferença ' + fmt(r.excessoTotal) + '). Gostaria de analisar o meu caso.') + '" target="_blank" rel="noopener">Analisar meu caso no WhatsApp</a>'
      + '<button class="btn-print" type="button" onclick="window.print()">Imprimir resumo</button></div>';

    var box = $('e-resultado');
    box.innerHTML = html;
    box.style.display = 'block';
    box.scrollIntoView({behavior:'smooth', block:'start'});
    if(window.gtag){ try{ gtag('event','calculadora_energia',{contas:r.contas}); }catch(err){} }
  }

  function calcularAgua(){
    limparErro('a-erro');
    var medio = val('a-medio'), quest = val('a-questionado'), tarifa = val('a-tarifa'), cobrado = val('a-cobrado');
    if(medio === null || quest === null || tarifa === null || cobrado === null){
      $('a-resultado').style.display = 'none';
      return mostrarErro('a-erro', 'Preencha consumo médio, consumo questionado, tarifa e valor cobrado para calcular.');
    }
    if(medio <= 0 || quest < 0 || tarifa <= 0 || cobrado < 0){
      $('a-resultado').style.display = 'none';
      return mostrarErro('a-erro', 'Confira os valores: consumo médio e tarifa precisam ser maiores que zero.');
    }
    var a = {
      medio: medio, questionado: quest, tarifa: tarifa,
      esgoto: val0('a-esgoto'), cobrado: cobrado,
      pagou: $('a-pagou').value === 'sim', contas: val0('a-contas') || 1
    };
    var r = calcAgua(a);
    var headValor = a.pagou ? fmt(r.devolucaoDobro) : fmt(r.excessoTotal);
    var headRotulo = a.pagou ? 'Devolução em dobro estimada' : 'Valor a contestar antes de pagar';
    var headObs = a.pagou
      ? 'Devolução simples: ' + fmt(r.devolucaoSimples) + ' · Diferença por conta: ' + fmt(r.diferenca)
      : 'Diferença por conta: ' + fmt(r.diferenca) + ' × ' + num(r.contas) + ' conta(s)';

    var html = '<div class="res-head"><span>' + headRotulo + '</span><strong>' + headValor + '</strong><p>' + headObs + '</p></div>'
      + '<h3 class="res-title">Resultado discriminado — água</h3>'
      + '<p class="calc-res-obs">O consumo questionado é <strong>' + num(Math.max(r.aumentoPct, 0)) + '% maior</strong> que a sua média'
      + (r.aumentoPct >= 50 ? ' — um salto dessa ordem, sem mudança de hábito, é o indício clássico de erro de leitura, medidor ou vazamento. Verifique também se há vazamento interno, porque ele costuma ser responsabilidade do morador.' : '.') + '</p>'
      + '<table class="tab"><thead><tr><th>Item</th><th>Memória de cálculo</th><th class="val">Valor</th></tr></thead><tbody>'
      + linha('Consumo médio mensal', num(a.medio) + ' m³', num(a.medio) + ' m³')
      + linha('Consumo da conta questionada', num(a.questionado) + ' m³', num(a.questionado) + ' m³')
      + linha('Excesso de consumo', num(a.questionado) + ' − ' + num(a.medio) + ' m³', num(r.excessoConsumo) + ' m³')
      + linha('Água pelo consumo médio', num(a.medio) + ' m³ × ' + fmt(a.tarifa), fmt(r.esperadoAgua))
      + linha('Esgoto sobre o esperado', num(a.esgoto) + '% de ' + fmt(r.esperadoAgua), fmt(r.esperadoEsgoto))
      + linha('Conta esperada (total)', fmt(r.esperadoAgua) + ' + ' + fmt(r.esperadoEsgoto), fmt(r.esperado), 'destaque')
      + linha('Valor estimado do consumo questionado', num(a.questionado) + ' m³ × ' + fmt(a.tarifa) + ' + ' + num(a.esgoto) + '% de esgoto', fmt(r.questionadoEst))
      + linha('Valor cobrado na conta', 'informado por você', fmt(a.cobrado))
      + linha('Diferença cobrada a maior (por conta)', fmt(a.cobrado) + ' − ' + fmt(r.esperado), fmt(r.diferenca), 'destaque')
      + linha('Contas afetadas', num(r.contas) + ' conta(s)', '× ' + num(r.contas))
      + linha('Total cobrado a maior', fmt(r.diferenca) + ' × ' + num(r.contas), fmt(r.excessoTotal), 'destaque')
      + (a.pagou
        ? linha('Devolução simples estimada', 'o que foi pago a maior', fmt(r.devolucaoSimples))
          + linha('Devolução em dobro estimada', fmt(r.excessoTotal) + ' × 2, sem correção e juros (depende de ausência de engano justificável — CDC, art. 42, parágrafo único)', fmt(r.devolucaoDobro), 'tot')
        : linha('Valor a contestar antes de pagar', 'diferença total estimada', fmt(r.excessoTotal), 'tot'))
      + '</tbody></table>'
      + blocoLei(a.pagou)
      + '<p class="calc-res-obs">Estimativa simplificada: não considera tarifa mínima, faixas progressivas de consumo, tarifa social nem outros itens da conta. Confira os valores na fatura.</p>'
      + '<div class="mod-cta">'
      + '<a class="btn" href="' + WA + '?text=' + encodeURIComponent('Olá, Dr. Gabriel! Usei a calculadora de conta de água do site (esperado ' + fmt(r.esperado) + ', cobrado ' + fmt(a.cobrado) + ', diferença ' + fmt(r.excessoTotal) + '). Gostaria de analisar o meu caso.') + '" target="_blank" rel="noopener">Analisar meu caso no WhatsApp</a>'
      + '<button class="btn-print" type="button" onclick="window.print()">Imprimir resumo</button></div>';

    var box = $('a-resultado');
    box.innerHTML = html;
    box.style.display = 'block';
    box.scrollIntoView({behavior:'smooth', block:'start'});
    if(window.gtag){ try{ gtag('event','calculadora_agua',{contas:r.contas}); }catch(err){} }
  }

  function ativarAba(qual){
    var isEnergia = qual === 'energia';
    $('mod-energia').classList.toggle('is-active', isEnergia);
    $('mod-energia').hidden = !isEnergia;
    $('mod-agua').classList.toggle('is-active', !isEnergia);
    $('mod-agua').hidden = isEnergia;
    $('tab-energia').classList.toggle('is-active', isEnergia);
    $('tab-energia').setAttribute('aria-selected', isEnergia ? 'true' : 'false');
    $('tab-agua').classList.toggle('is-active', !isEnergia);
    $('tab-agua').setAttribute('aria-selected', !isEnergia ? 'true' : 'false');
  }
  $('tab-energia').addEventListener('click', function(){
    ativarAba('energia');
    if(history.replaceState) history.replaceState(null, '', '#energia');
  });
  $('tab-agua').addEventListener('click', function(){
    ativarAba('agua');
    if(history.replaceState) history.replaceState(null, '', '#agua');
  });
  if((location.hash || '').replace(/^#/, '') === 'agua'){
    ativarAba('agua');
  }

  $('e-calcular').addEventListener('click', calcularEnergia);
  $('a-calcular').addEventListener('click', calcularAgua);
  $('e-exemplo').addEventListener('click', function(){
    $('e-medio').value = '200';
    $('e-questionado').value = '450';
    $('e-tarifa').value = '0,80';
    $('e-bandeira').value = '0,05';
    $('e-impostos').value = '25';
    $('e-cobrado').value = '520,00';
    $('e-pagou').value = 'sim';
    $('e-contas').value = '1';
    calcularEnergia();
  });
  $('a-exemplo').addEventListener('click', function(){
    $('a-medio').value = '12';
    $('a-questionado').value = '35';
    $('a-tarifa').value = '6,00';
    $('a-esgoto').value = '80';
    $('a-cobrado').value = '420,00';
    $('a-pagou').value = 'sim';
    $('a-contas').value = '1';
    calcularAgua();
  });
})();
</script>`;
}

export function paginaCalculadoraAguaEnergia({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }) {
  const url = `${SITE_URL}/${CALC_AGUA_ENERGIA_SLUG}/`;
  const titulo = 'Calculadora de Conta de Água e Energia — cobrança indevida (estimativa)';
  const descricao = 'Estime quanto a conta de água ou energia veio acima do seu consumo médio e quanto pode ser devolvido, de forma simples ou em dobro (CDC, art. 42, parágrafo único).';
  const waGeral = `${SITE.whatsapp}?text=${encodeURIComponent('Olá, Dr. Gabriel! Vim pela calculadora de conta de água e energia do site e gostaria de analisar o meu caso.')}`;

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora de Conta de Água e Energia', url, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: SITE.autor } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Conta de água e energia', item: url }] },
  ];

  return `${head({ titulo: `${titulo} | ${SITE.nome}`, descricao, url, imagem: `${SITE_URL}/${CALC_AGUA_ENERGIA_SLUG}/capa.png`, jsonld, extra: `<style>${CSS_AE.replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › Conta de água e energia</nav>
  <header class="hero">
    <span class="tag">Direito do Consumidor</span>
    <h1>Calculadora de conta de água e energia</h1>
    <p class="lead">Sua conta veio muito acima do consumo de sempre? Estime quanto foi cobrado a maior e quanto pode ser devolvido.</p>
  </header>

  <div class="layout">
    <div class="calc-notice" role="note">
      <strong>Aviso importante:</strong> esta calculadora é uma <strong>estimativa informativa</strong>, feita a partir do seu consumo médio e da tarifa que você informar. Ela não prova, sozinha, que a cobrança foi indevida, não substitui a análise das faturas e do histórico de consumo e <strong>não é promessa de devolução ou de valor</strong>. A devolução em dobro depende do pagamento do excesso e da análise do caso concreto, inclusive da hipótese de engano justificável da concessionária.
    </div>

    <div class="calc-tabs" role="tablist" aria-label="Tipo de conta">
      <button type="button" class="calc-tab is-active" id="tab-energia" role="tab" aria-selected="true" aria-controls="mod-energia">Energia</button>
      <button type="button" class="calc-tab" id="tab-agua" role="tab" aria-selected="false" aria-controls="mod-agua">Água</button>
    </div>

    <section class="calc" aria-label="Calculadora de conta de água e energia">
      <!-- ENERGIA -->
      <div class="calc-panel is-active" id="mod-energia" role="tabpanel">
        <h2>Conta de energia</h2>
        <p class="sub">Compare o consumo da conta questionada com a sua média dos últimos meses.</p>
        <div class="grid">
          <div class="f">
            <label for="e-medio">Consumo médio mensal (kWh)</label>
            <input id="e-medio" inputmode="decimal" placeholder="Ex.: 200">
            <small>Média dos últimos meses, impressa na própria conta ou somando as contas anteriores e dividindo.</small>
          </div>
          <div class="f">
            <label for="e-questionado">Consumo da conta questionada (kWh)</label>
            <input id="e-questionado" inputmode="decimal" placeholder="Ex.: 450">
          </div>
          <div class="f">
            <label for="e-tarifa">Tarifa por kWh (R$)</label>
            <input id="e-tarifa" inputmode="decimal" placeholder="Ex.: 0,80">
            <small>Some o valor do kWh de energia e o de distribuição que aparecem na conta.</small>
          </div>
          <div class="f">
            <label for="e-bandeira">Bandeira tarifária por kWh (R$, se houver)</label>
            <input id="e-bandeira" inputmode="decimal" placeholder="Ex.: 0,05">
            <small>Valor adicional da bandeira amarela ou vermelha. Se for bandeira verde, deixe em branco.</small>
          </div>
          <div class="f">
            <label for="e-impostos">Impostos e taxas (%)</label>
            <input id="e-impostos" inputmode="decimal" placeholder="Ex.: 25">
            <small>Percentual aproximado de ICMS, PIS/Cofins e iluminação pública sobre o consumo. Se a tarifa já incluir tudo, deixe em branco.</small>
          </div>
          <div class="f">
            <label for="e-cobrado">Valor total cobrado na conta (R$)</label>
            <input id="e-cobrado" inputmode="decimal" placeholder="Ex.: 520,00">
          </div>
          <div class="f">
            <label for="e-pagou">Você já pagou essa conta?</label>
            <select id="e-pagou">
              <option value="sim">Sim, já paguei</option>
              <option value="nao">Não, ainda não paguei</option>
            </select>
            <small>A devolução em dobro é sobre o que foi pago em excesso.</small>
          </div>
          <div class="f">
            <label for="e-contas">Quantas contas vieram assim?</label>
            <input id="e-contas" type="number" min="1" step="1" inputmode="numeric" value="1">
          </div>
        </div>
        <div class="acoes">
          <button class="go" id="e-calcular" type="button">Calcular estimativa</button>
          <button class="go-sec" id="e-exemplo" type="button">Ver um exemplo</button>
        </div>
        <div class="err" id="e-erro" role="alert"></div>
        <div class="calc-res" id="e-resultado" aria-live="polite"></div>
      </div>

      <!-- ÁGUA -->
      <div class="calc-panel" id="mod-agua" role="tabpanel" hidden>
        <h2>Conta de água</h2>
        <p class="sub">Compare o consumo da conta questionada com a sua média dos últimos meses.</p>
        <div class="grid">
          <div class="f">
            <label for="a-medio">Consumo médio mensal (m³)</label>
            <input id="a-medio" inputmode="decimal" placeholder="Ex.: 12">
            <small>Média dos últimos meses, impressa na própria conta ou somando as contas anteriores e dividindo.</small>
          </div>
          <div class="f">
            <label for="a-questionado">Consumo da conta questionada (m³)</label>
            <input id="a-questionado" inputmode="decimal" placeholder="Ex.: 35">
          </div>
          <div class="f">
            <label for="a-tarifa">Tarifa por m³ (R$)</label>
            <input id="a-tarifa" inputmode="decimal" placeholder="Ex.: 6,00">
            <small>Valor do metro cúbico na sua faixa de consumo, impresso na conta.</small>
          </div>
          <div class="f">
            <label for="a-esgoto">Esgoto (% sobre a água)</label>
            <input id="a-esgoto" inputmode="decimal" placeholder="Ex.: 80">
            <small>Percentual da taxa de esgoto. Se não houver rede de esgoto ou a tarifa já incluir, deixe em branco.</small>
          </div>
          <div class="f">
            <label for="a-cobrado">Valor total cobrado na conta (R$)</label>
            <input id="a-cobrado" inputmode="decimal" placeholder="Ex.: 420,00">
          </div>
          <div class="f">
            <label for="a-pagou">Você já pagou essa conta?</label>
            <select id="a-pagou">
              <option value="sim">Sim, já paguei</option>
              <option value="nao">Não, ainda não paguei</option>
            </select>
            <small>A devolução em dobro é sobre o que foi pago em excesso.</small>
          </div>
          <div class="f">
            <label for="a-contas">Quantas contas vieram assim?</label>
            <input id="a-contas" type="number" min="1" step="1" inputmode="numeric" value="1">
          </div>
        </div>
        <div class="acoes">
          <button class="go" id="a-calcular" type="button">Calcular estimativa</button>
          <button class="go-sec" id="a-exemplo" type="button">Ver um exemplo</button>
        </div>
        <div class="err" id="a-erro" role="alert"></div>
        <div class="calc-res" id="a-resultado" aria-live="polite"></div>
      </div>
    </section>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas:</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      <a href="/calculadora-rescisao/">Calculadora trabalhista</a>
      <a href="/calculadora-beneficio-inss/">Estimativa de benefício do INSS</a>
      <a href="/simulador-bpc-deficiencia/">Simulador de deficiência (BPC)</a>
    </div>

    <div class="content">
      <h2>Onde reclamar se a conta vier acima da sua média</h2>
      <p>Guarde as contas dos últimos meses, os comprovantes de pagamento e os protocolos de atendimento — são as provas do caso. Para contestar a cobrança, registre a reclamação nestes canais:</p>
      <ul>
        <li><strong>Concessionária</strong> (empresa de água ou de energia elétrica), guardando o número do protocolo;</li>
        <li><strong>Reclame Aqui</strong>, relatando o histórico de consumo e anexando os dados da fatura;</li>
        <li><strong>Consumidor.gov.br</strong>, plataforma oficial de solução de conflitos de consumo.</li>
      </ul>
      <p class="note">Conteúdo informativo, sem promessa de resultado. Guarde as contas dos últimos meses, os comprovantes de pagamento e os protocolos de reclamação na concessionária — são as provas do caso.</p>
    </div>

    ${cardAutor()}
    <section class="cta">
      <h2>Precisa avaliar uma cobrança indevida?</h2>
      <p>O especialista Dr. Gabriel Costa analisa as suas faturas, o histórico de consumo e os protocolos para orientar o melhor caminho.</p>
      <a class="btn" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a>
    </section>
  </div>
</main>
${rodape()}
${scriptAguaEnergia(SITE.whatsapp)}
</body>
</html>`;
}
