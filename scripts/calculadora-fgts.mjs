// Página /calculadora-fgts/ — FGTS em atraso: meses sem depósito nos últimos 5 anos, valor que falta e multa sobre ele.

import { campo } from './calculadora.mjs';
import { paginaFerramenta, opcoes, DINHEIRO, FONTE } from './ferramenta-trabalhista.mjs';

export const CALC_FGTS_SLUG = 'calculadora-fgts';
export const CALC_FGTS_ATUALIZADO = '2026-12-29';

const PURO = `
  var NOMES_MES = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  /* Depósitos que já venceram e ainda podem, em regra, ser cobrados (5 anos: Súmula 362 do TST).
     Vencimento: dia 7 do mês seguinte até a competência 02/2024 e dia 20 desde 03/2024 (Lei 8.036/1990, art. 15, na redação da Lei 14.438/2022),
     antecipado se cair em fim de semana. Na dispensa sem justa causa e no acordo, os depósitos em aberto vencem em até 10 dias da saída. */
  function vencimentoFgts(ano, mes){
    /* mes de 1 a 12: competência. */
    var d = new Date(Date.UTC(ano, mes, ano * 100 + mes >= 202403 ? 20 : 7)), s = d.getUTCDay();
    return s === 0 ? addDias(d, -2) : (s === 6 ? addDias(d, -1) : d);
  }
  function depositosFgts(admissao, saida, hoje, semDecimoFinal, rescisorio){
    var lista = [], antigos = 0, corte = addMeses(hoje, -60), ate = saida || hoje, fimSaida = saida && rescisorio ? addDias(saida, 10) : null;
    function incluir(item){
      if(fimSaida && item.vence > fimSaida) item.vence = fimSaida;
      if(item.vence >= hoje) return;
      if(item.vence < corte) antigos++; else lista.push(item);
    }
    for(var c = new Date(Date.UTC(admissao.getUTCFullYear(), admissao.getUTCMonth(), 1)); c <= ate; c = addMeses(c, 1)){
      var ult = new Date(Date.UTC(c.getUTCFullYear(), c.getUTCMonth() + 1, 0));
      var a = admissao > c ? admissao : c, b = saida && saida < ult ? saida : ult;
      var dias = a.getUTCDate() === 1 && b.getUTCDate() === ult.getUTCDate() ? 30 : Math.min(30, diffDias(a, b) + 1);
      incluir({ id: c.getUTCFullYear() + '-' + String(c.getUTCMonth() + 1).padStart(2,'0'), ano: c.getUTCFullYear(), mes: c.getUTCMonth() + 1, nome: NOMES_MES[c.getUTCMonth()],
        fracao: dias / 30, vence: vencimentoFgts(c.getUTCFullYear(), c.getUTCMonth() + 1) });
    }
    for(var y = admissao.getUTCFullYear(); y <= ate.getUTCFullYear(); y++){
      var fimAno = new Date(Date.UTC(y, 11, 31)), ultimo = saida && saida < fimAno;
      var avos = avos13NoAno(admissao, y, ultimo ? saida : fimAno);
      if(!avos || (ultimo && semDecimoFinal)) continue;
      /* 13º: o FGTS acompanha cada parcela. A 1ª foi suposta paga em novembro; a 2ª, na competência de dezembro. */
      var nov = new Date(Date.UTC(y, 10, 30));
      if(admissao > nov || (saida && saida <= nov)) incluir({ id: y + '-13', ano: y, mes: 13, ref: saida && ultimo ? saida.getUTCMonth() + 1 : 12, nome: '13º', fracao: avos / 12, vence: vencimentoFgts(y, 12) });
      else {
        var meia = avos / 24;
        incluir({ id: y + '-13a', ano: y, mes: 13, ref: 11, nome: '13º (1ª parcela)', fracao: meia, vence: vencimentoFgts(y, 11) });
        incluir({ id: y + '-13b', ano: y, mes: 14, ref: ultimo ? saida.getUTCMonth() + 1 : 12, nome: '13º (2ª parcela)', fracao: meia, vence: vencimentoFgts(y, 12) });
      }
    }
    lista.sort(function(p, q){ return p.ano - q.ano || p.mes - q.mes; });
    return { lista: lista, antigos: antigos };
  }
  function salarioNaEpoca(inp, item){
    var mes = item.ref || item.mes;
    if(inp.tipoSalario === 'minimo') return salarioMinimoEm(item.ano, mes);
    if(inp.tipoSalario === 'mudou'){
      var chave = item.ano * 12 + mes, v = null;
      inp.anteriores.forEach(function(x){ if(v === null && x.ate.getUTCFullYear() * 12 + x.ate.getUTCMonth() + 1 >= chave) v = x.valor; });
      if(v !== null) return v;
    }
    return inp.salario;
  }
  function calcFgts(inp){
    var hoje = inp.hoje, adm = parseDataISO(inp.admissao), trabalhando = inp.situacao === 'trabalhando', saida = trabalhando ? null : parseDataISO(inp.saida), alertas = [];
    if(!adm) throw erro('Informe a data em que você entrou na empresa.', 'admissao');
    if(adm > hoje || adm.getUTCFullYear() < 1967) throw erro('Confira a data de admissão.', 'admissao');
    if(!trabalhando && !saida) throw erro('Informe a data da saída.', 'saida');
    if(saida && (saida < adm || saida > hoje)) throw erro('Confira a data da saída: ela precisa ser depois da admissão e não pode estar no futuro.', 'saida');
    if(inp.tipoSalario !== 'minimo' && !(inp.salario > 0)) throw erro('Informe o salário bruto, por exemplo 2.400,00.', 'salario');
    if(inp.tipoSalario === 'mudou'){
      if(!inp.anteriores.length) throw erro('Informe pelo menos um salário anterior, com a data e o valor, ou mude a resposta da pergunta sobre o salário.', 'ate1');
      inp.anteriores.sort(function(p, q){ return p.ate - q.ate; });
    }
    var dom = inp.tipo === 'domestico', aliquota = inp.tipo === 'aprendiz' ? 0.02 : 0.08;
    var d = depositosFgts(adm, saida, hoje, inp.situacao === 'justa_causa', inp.situacao === 'sem_justa_causa' || inp.situacao === 'acordo');
    if(!d.lista.length) throw erro('Com essas datas, não há depósito vencido nos últimos 5 anos.', 'admissao');
    var faltantes = d.lista.filter(function(x){ return inp.extrato !== 'alguns' || inp.marcados.indexOf(x.id) > -1; });
    if(!faltantes.length) throw erro('Marque os meses que não aparecem no seu extrato.', 'meses');
    var deposito = inp.extrato === 'menor' ? +inp.deposito : 0;
    if(inp.extrato === 'menor' && !(deposito > 0)) throw erro('Informe quanto a empresa depositava por mês, por exemplo 100,00.', 'deposito');
    var anos = {}, total = 0, devido = 0, qtd = 0;
    faltantes.forEach(function(x){
      var certo = r2(salarioNaEpoca(inp, x) * x.fracao * aliquota), falta = r2(Math.max(0, certo - deposito * x.fracao));
      if(!falta) return;
      var a = anos[x.ano] = anos[x.ano] || { ano: x.ano, itens: [], total: 0, base: 0 };
      a.itens.push(x.nome); a.total = r2(a.total + falta); total = r2(total + falta); devido = r2(devido + certo); qtd++;
    });
    if(!total) alertas.push('O valor que a empresa deposita é igual ou maior que o estimado. Por esta conta, não aparece diferença.');
    var pct = { sem_justa_causa: 0.4, acordo: 0.2 }[inp.situacao] || 0, multa = dom ? 0 : r2(total * pct);
    /* Doméstico: no lugar da multa, depósito mensal de 3,2% (LC 150/2015, art. 22). */
    var indenizacao = dom && inp.situacao === 'sem_justa_causa' ? r2(total / aliquota * 0.032) : 0;
    if(indenizacao) alertas.push('A indenização de 3,2% é um depósito mensal separado. A conta supõe que ele faltou nos mesmos meses e na mesma proporção do FGTS de 8%. Confira cada um no extrato.');
    if(d.antigos) alertas.push('Ficaram de fora ' + d.antigos + ' depósito(s) que venceram há mais de 5 anos. Em regra, eles não podem mais ser cobrados (Súmula 362 do TST e Tema 608 do STF).');
    if(saida){
      var limite = addMeses(saida, 24);
      alertas.push(limite < hoje ? 'Passaram mais de 2 anos da saída (' + fmtData(saida) + '). Em regra, não é mais possível cobrar na Justiça do Trabalho (Constituição, art. 7º, XXIX).'
        : 'A ação para cobrar esses valores deve ser proposta em até 2 anos depois do fim do contrato: até ' + fmtData(limite) + ', se o contrato terminou em ' + fmtData(saida) + '.');
    }
    else if(total > 0) alertas.push('A falta ou a irregularidade dos depósitos pode justificar a rescisão indireta, a "justa causa da empresa" (TST, Tema 70). Antes de parar de trabalhar, vale ter orientação jurídica.');
    return { trabalhando: trabalhando, domestico: dom, aliquota: aliquota, qtd: qtd, anos: Object.keys(anos).map(function(k){ return anos[k]; }), devido: devido, deposito: deposito, total: total,
      pct: pct, multa: multa, indenizacao: indenizacao, geral: r2(total + multa + indenizacao), multaFutura: trabalhando && !dom ? r2(total * 0.4) : 0, alertas: alertas };
  }
`;

const TELA = `
  var marcados = {};
  function ajustar(){
    mostrarSe('box-saida', $('situacao').value !== 'trabalhando');
    mostrarSe('box-salario', $('tipo-salario').value !== 'minimo');
    mostrarSe('box-anteriores', $('tipo-salario').value === 'mudou');
    mostrarSe('box-deposito', $('extrato').value === 'menor');
    mostrarSe('box-meses', $('extrato').value === 'alguns');
    if($('extrato').value === 'alguns') montarMeses();
  }
  function montarMeses(){
    var adm = parseDataISO($('admissao').value), saida = $('situacao').value === 'trabalhando' ? null : parseDataISO($('saida').value), hoje = parseDataISO(hojeISO());
    if(!adm || adm > hoje || adm.getUTCFullYear() < 1967 || ($('situacao').value !== 'trabalhando' && (!saida || saida < adm || saida > hoje))){
      $('meses').innerHTML = '<p class="ferias-vazio">Preencha as datas acima para ver os meses.</p>'; return;
    }
    var lista = depositosFgts(adm, saida, hoje, $('situacao').value === 'justa_causa', $('situacao').value === 'sem_justa_causa' || $('situacao').value === 'acordo').lista, anos = {}, h = '';
    lista.forEach(function(x){ (anos[x.ano] = anos[x.ano] || []).push(x); });
    Object.keys(anos).sort().reverse().forEach(function(a){
      h += '<fieldset class="fgts-ano"><legend>' + a + '</legend><div class="fgts-meses">' + anos[a].map(function(x){
        return '<label class="mes"><input type="checkbox" value="' + x.id + '"' + (marcados[x.id] ? ' checked' : '') + ' aria-label="' + x.nome + ' de ' + a + '"><span>' + x.nome + '</span></label>'; }).join('')
        + '</div><button type="button" class="fgts-todos">Marcar ou desmarcar todos de ' + a + '</button></fieldset>';
    });
    $('meses').innerHTML = h || '<p class="ferias-vazio">Com essas datas, não há depósito vencido nos últimos 5 anos.</p>';
  }
  $('meses').addEventListener('change', function(e){ if(e.target.type === 'checkbox') marcados[e.target.value] = e.target.checked; });
  $('meses').addEventListener('click', function(e){
    if(!e.target.classList.contains('fgts-todos')) return;
    var cs = Array.prototype.slice.call(e.target.parentNode.querySelectorAll('input')), marcar = cs.some(function(c){ return !c.checked; });
    cs.forEach(function(c){ c.checked = marcar; marcados[c.value] = marcar; });
    limparErro(); esconder();
  });
  ['situacao','tipo-salario','extrato','admissao','saida'].forEach(function(id){ $(id).addEventListener('change', ajustar); });
  $('btn-mais').addEventListener('click', function(){
    for(var i = 2; i <= 5; i++) if($('ant' + i).style.display === 'none'){ $('ant' + i).style.display = ''; $('ate' + i).focus(); if(i === 5) $('btn-mais').style.display = 'none'; break; }
  });
  ajustar();
  ligar(function(){
    var anteriores = [];
    if($('tipo-salario').value === 'mudou') for(var i = 1; i <= 5; i++){
      var ate = data('ate' + i), v = num('val' + i, 0);
      if(!ate && !v) continue;
      if(!ate) throw erro('Informe até quando você recebeu esse salário.', 'ate' + i);
      if(!(v > 0)) throw erro('Informe o valor desse salário.', 'val' + i);
      anteriores.push({ ate: parseDataISO(ate), valor: v });
    }
    var r = calcFgts({ tipo: $('tipo').value, admissao: data('admissao'), situacao: $('situacao').value, saida: data('saida'), tipoSalario: $('tipo-salario').value,
      salario: $('tipo-salario').value === 'minimo' ? 0 : num('salario', 0), anteriores: anteriores, extrato: $('extrato').value, deposito: $('extrato').value === 'menor' ? num('deposito', 0) : 0,
      marcados: Object.keys(marcados).filter(function(k){ return marcados[k]; }), hoje: parseDataISO(hojeISO()) });
    var p = r.aliquota * 100, h = secRow(r.deposito ? 'Diferença que falta depositar' : 'Depósitos que faltam (' + p + '% do salário)');
    r.anos.forEach(function(a){ h += row(String(a.ano), a.itens.length > 11 ? a.itens.length + ' depósitos' : a.itens.join(', '), a.total); });
    h += row('Total sem depósito', r.qtd + ' depósito(s), sem correção', r.total, 'sub');
    if(r.multa) h += row('Multa de ' + r.pct * 100 + '% sobre o que falta', brl(r.total) + ' × ' + r.pct * 100 + '%', r.multa);
    if(r.indenizacao) h += row('Indenização de 3,2% do doméstico', 'substitui a multa de 40% (LC 150/2015, art. 22)', r.indenizacao);
    h += row('Total estimado', 'sem correção nem juros', r.geral, 'tot');
    if(r.multaFutura) h += row('Se você for dispensado sem justa causa', 'multa de 40% só sobre o que falta. Não está somada', r.multaFutura, 'info-row');
    return { rotulo: 'FGTS que falta, sem correção', total: brl(r.geral), resumo: r.qtd + ' depósito(s) em atraso, no total de ' + brl(r.total) + (r.multa ? ', mais multa de ' + brl(r.multa) : '') + (r.indenizacao ? ', mais indenização de ' + brl(r.indenizacao) : '') + '.',
      tabela: h, alertas: r.alertas,
      mensagem: 'Olá, Dr. Gabriel! Usei a calculadora de FGTS do site.\\nSituação: ' + (r.trabalhando ? 'ainda trabalho na empresa' : 'já saí da empresa') + '\\nDepósitos em atraso: ' + r.qtd + '\\nTotal estimado: ' + brl(r.geral) + '\\nGostaria de conferir o meu caso.' };
  });
`;

const faq = [
  ['Quanto a empresa deve depositar de FGTS?', '8% da remuneração de cada mês, inclusive sobre o 13º. Para o jovem aprendiz, são 2%. O valor não é descontado do seu salário.'],
  ['Como sei se o FGTS foi depositado?', 'Pelo extrato no aplicativo FGTS, da Caixa. Confira se há um depósito para cada mês trabalhado e se o valor bate com 8% do salário bruto.'],
  ['Até quando posso cobrar o FGTS atrasado?', 'Em regra, os depósitos dos últimos 5 anos, em ação proposta até 2 anos depois do fim do contrato (Súmula 362 do TST e Tema 608 do STF).'],
  ['O dinheiro é pago direto para mim?', 'Em regra, não. O TST decidiu que o FGTS e a multa cobrados na Justiça devem ser depositados na conta do FGTS do trabalhador (Tema 68). O saque depende das regras do Fundo.'],
  ['Trabalhei sem carteira assinada. Tenho direito ao FGTS?', 'Se o vínculo de emprego for reconhecido, a empresa deve depositar o FGTS do período, dentro do prazo de cobrança.'],
  ['Falta de FGTS permite sair com todos os direitos?', 'Pode permitir. O TST entende que a falta ou a irregularidade dos depósitos justifica a rescisão indireta (Tema 70). Ela costuma ser pedida na Justiça.'],
];

const anterior = (i) => `<div class="linha2" id="ant${i}"${i > 1 ? ' style="display:none"' : ''}>
            ${campo(`ate${i}`, 'Até quando?', 'type="date"')}
            ${campo(`val${i}`, 'Salário (R$)', `${DINHEIRO} placeholder="Ex.: 1.800,00"`)}
          </div>`;

export function paginaCalculadoraFgts(ctx) {
  return paginaFerramenta({
    slug: CALC_FGTS_SLUG, id: 'calculadora_fgts', nome: 'Calculadora de FGTS em atraso', curto: 'FGTS em atraso',
    titulo: 'Calculadora de FGTS em atraso: quanto a empresa deve',
    descricao: 'Marque os meses sem depósito no extrato e veja quanto falta de FGTS, a multa sobre o que falta e o prazo para cobrar.',
    lead: 'A empresa não depositou o FGTS? Veja quanto falta, a multa sobre esse valor e até quando dá para cobrar.',
    sub: 'Leva cerca de 2 minutos. Tenha em mãos o extrato do aplicativo FGTS.',
    campos: [
      opcoes('tipo', 'Qual é o seu tipo de contrato?', [['comum', 'Empregado urbano ou rural (8%)'], ['domestico', 'Empregado doméstico (8%)'], ['aprendiz', 'Jovem aprendiz (2%)']]),
      campo('admissao', 'Quando você entrou na empresa?', 'type="date"', 'Se começou a trabalhar antes de assinar a carteira, use a data em que começou de verdade.'),
      opcoes('situacao', 'Você ainda trabalha lá?', [['trabalhando', 'Sim, ainda trabalho'], ['sem_justa_causa', 'Não, fui dispensado sem justa causa ou tive rescisão indireta'], ['acordo', 'Não, saí por acordo'], ['pedido_demissao', 'Não, pedi demissão ou o contrato a prazo acabou'], ['justa_causa', 'Não, fui dispensado por justa causa']]),
      `<div id="box-saida" style="display:none">${campo('saida', 'Qual foi o último dia de trabalho?', 'type="date"')}</div>`,
      opcoes('tipo-salario', 'Como foi o seu salário nos últimos 5 anos?', [['mesmo', 'Sempre o mesmo valor'], ['mudou', 'Mudou, e quero informar os valores'], ['minimo', 'Sempre um salário mínimo']]),
      `<div id="box-salario">${campo('salario', 'Qual é o salário bruto atual, ou o último? (R$)', `${DINHEIRO} placeholder="Ex.: 2.400,00"`, 'Inclua a média de comissões, horas extras e adicionais.')}</div>`,
      `<div id="box-anteriores" class="grid" style="display:none">
          <p class="ferias-vazio">Informe os salários <b>anteriores</b> ao atual: até que data você recebeu e o valor.</p>
          ${[1, 2, 3, 4, 5].map(anterior).join('\n          ')}
          <button type="button" class="btn-mais" id="btn-mais">+ Adicionar outro salário</button>
          </div>`,
      opcoes('extrato', 'O que aparece no extrato do FGTS?', [['nenhum', 'Nenhum depósito'], ['alguns', 'Faltam alguns meses'], ['menor', 'Há depósitos, mas o valor é menor que o certo']]),
      `<div id="box-deposito" style="display:none">${campo('deposito', 'Quanto a empresa depositava por mês, em média? (R$)', `${DINHEIRO} placeholder="Ex.: 100,00"`)}</div>`,
      `<div id="box-meses" class="f" style="display:none"><label id="meses-rotulo">Marque os meses que <b>não</b> aparecem no extrato</label>
          <div id="meses" role="group" tabindex="-1" aria-labelledby="meses-rotulo"></div></div>`,
    ].join('\n          '),
    botao: 'Calcular o FGTS que falta',
    obs: 'Valores sem correção nem juros, que são acrescentados na cobrança. Não entram o FGTS sobre o 1/3 das férias tiradas nem sobre o aviso prévio indenizado, que também são devidos. A conta supõe depósito obrigatório em todos os meses do contrato: períodos sem salário, como licença não remunerada, em regra ficam de fora. A multa mostrada é só sobre o que falta: a dos valores já depositados é calculada à parte.',
    puro: PURO, tela: TELA, faq,
    artigos: [['fgts', 'Como consultar o extrato do FGTS'], ['rescisao_indireta', 'Rescisão indireta: o que é e quando pedir']],
    texto: `<h2 id="conta">Como é feita a conta?</h2>
      <p>Para cada mês sem depósito, são 8% do salário bruto da época. <strong>Exemplo com salário de R$ 2.400,00 e 12 meses sem depósito, mais o 13º:</strong></p>
      <div class="tbl"><table>
        <thead><tr><th>O que falta</th><th>Conta</th><th>Valor</th></tr></thead>
        <tbody>
          <tr><td>12 meses</td><td>R$ 192,00 × 12</td><td>R$ 2.304,00</td></tr>
          <tr><td>13º salário</td><td>8% de R$ 2.400,00</td><td>R$ 192,00</td></tr>
          <tr><td>Multa de 40%, se houver dispensa sem justa causa</td><td>40% de R$ 2.496,00</td><td>R$ 998,40</td></tr>
          <tr><td><strong>Total</strong></td><td></td><td><strong>R$ 3.494,40</strong></td></tr>
        </tbody>
      </table></div>`,
    fontes: [
      `Lei nº 8.036/1990, arts. 15, 18, 22 e 25 — ${FONTE.planalto('leis/l8036consol.htm')}.`,
      `Lei Complementar nº 150/2015, arts. 22 e 34 (empregado doméstico) — ${FONTE.planalto('leis/lcp/lcp150.htm')}.`,
      `Constituição Federal, art. 7º, III e XXIX — ${FONTE.cf}.`,
      `CLT, arts. 477, § 6º, e 484-A — ${FONTE.clt}.`,
      `TST, Súmulas 362 (prescrição) e 461 (a empresa deve provar os depósitos) — ${FONTE.sumulas}.`,
      `TST, Orientação Jurisprudencial 302 da SDI-1 (correção) — ${FONTE.ojs}.`,
      `TST, Temas julgados 68 (RRAg-0000003-65.2023.5.05.0201) e 70 (RRAg-1000063-90.2024.5.02.0032) — ${FONTE.temas}.`,
      'STF, Tema 608 da repercussão geral (ARE 709.212/DF).',
      `Lei nº 14.438/2022 (vencimento no dia 20) — ${FONTE.planalto('_ato2019-2022/2022/lei/l14438.htm')}.`,
      'Decreto nº 12.797/2025 (salário mínimo de R$ 1.621,00 em 2026) e Decreto nº 13.219/2026 (R$ 1.743,00 a partir de 01/01/2027).',
    ],
    prox: { titulo: 'Quer ver tudo o que receberia na saída?', texto: 'A calculadora de rescisão soma o saldo de salário, o aviso, o 13º, as férias e a multa do FGTS.', href: '/calculadora-rescisao/?aba=rescisao', botao: 'Calcular a rescisão' },
    ctaTitulo: 'A empresa não deposita o seu FGTS?',
  }, ctx);
}
