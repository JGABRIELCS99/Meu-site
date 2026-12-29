// Página /calculadora-seguro-desemprego/ — Simulador de seguro-desemprego:
// requisitos, número de parcelas, valor de cada uma e prazo para pedir.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos da calculadora trabalhista.
// Todo o cálculo roda no navegador do visitante.
// Tabelas que mudam todo ano (faixas, teto e salário mínimo) ficam no bloco TABELAS, dentro de scriptSeguro.

import { CSS_CALC, campo, ARTIGOS_CALC } from './calculadora.mjs';

export const CALC_SEGURO_SLUG = 'calculadora-seguro-desemprego';
export const CALC_SEGURO_ATUALIZADO = '2026-12-29';

const CSS_SEGURO = `
.reqs{list-style:none;margin:6px 0 16px;padding:0}
.reqs li{display:flex;gap:10px;align-items:flex-start;border-bottom:1px solid var(--border);padding:10px 4px;font-size:15px;line-height:1.5;color:var(--ink)}
.reqs i{flex-shrink:0;width:22px;height:22px;border-radius:50%;font-style:normal;font-weight:700;font-size:13px;line-height:22px;text-align:center;color:#fff;background:var(--green)}
.reqs li.nao i{background:#a3341f}
.reqs li.ver i{background:var(--gold-d)}
.res-head.nao{background:#5a2a20}
`;

function scriptSeguro(whatsapp) {
  return `<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(whatsapp)};
  var MSG_GERAL = 'Olá, Dr. Gabriel! Vim pela calculadora de seguro-desemprego do site e gostaria de tirar uma dúvida sobre o meu caso.';
  var $ = function(id){ return document.getElementById(id); };

  /*PURO-INICIO*/
  /* ===== TABELAS: atualizar aqui quando o Ministério do Trabalho divulgar valores novos ===== */
  /* Faixas em vigor desde 11/01/2026 (Ministério do Trabalho e Emprego). As de 2027 saem depois do INPC de dezembro. */
  var FAIXAS = { ano: 2026, ate1: 2222.17, ate2: 3703.99, soma: 1777.74, teto: 2518.65 };
  var FAIXAS_VALEM_ATE = '2027-01-11';
  /* Salário mínimo = menor valor da parcela. 2026: Decreto 12.797/2025. 2027: Decreto 13.219/2026. */
  var SALARIO_MINIMO = [['2026-01',1621],['2027-01',1743]];

  var MOTIVOS_COM_DIREITO = ['sem_justa_causa','rescisao_indireta','antecipado_empresa'];
  /* Meses de salário exigidos em cada pedido (Lei 7.998/1990, art. 3º, I) */
  var EXIGIDOS = { 1: { minimo: 12, janela: 18 }, 2: { minimo: 9, janela: 12 }, 3: { minimo: 6, janela: 6 } };

  function erro(msg, campo){ var e = new Error(msg); e.campo = campo || ''; return e; }
  function r2(v){ return Math.round((v + 1e-9) * 100) / 100; }
  function brl(v){ return (Number(v) || 0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
  function lerNumero(raw){
    var s = String(raw === null || raw === undefined ? '' : raw).replace(/R\\$|\\s/gi,'');
    if(!s) return NaN;
    if(/^\\d{1,3}(\\.\\d{3})+(,\\d{1,2})?$/.test(s)) return parseFloat(s.replace(/\\./g,'').replace(',','.'));
    if(/^\\d+(,\\d{1,2})?$/.test(s)) return parseFloat(s.replace(',','.'));
    if(/^\\d+\\.\\d{1,2}$/.test(s)) return parseFloat(s);
    return null;
  }
  function parseDataISO(s){
    var m = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(String(s || ''));
    if(!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2]-1, +m[3]));
    return (d.getUTCMonth() === +m[2]-1 && d.getUTCDate() === +m[3]) ? d : null;
  }
  function addDias(d, n){ return new Date(d.getTime() + n * 86400000); }
  function addMeses(d, n){
    var x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
    x.setUTCDate(Math.min(d.getUTCDate(), new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate()));
    return x;
  }
  function fmtData(d){ return String(d.getUTCDate()).padStart(2,'0') + '/' + String(d.getUTCMonth() + 1).padStart(2,'0') + '/' + d.getUTCFullYear(); }

  /* Parcela liberada até o dia 10 usa o salário mínimo do mês anterior (Resolução CODEFAT 957/2022, art. 18). */
  function pisoEm(data){
    var ref = new Date(Date.UTC(data.getUTCFullYear(), data.getUTCMonth() - (data.getUTCDate() <= 10 ? 1 : 0), 1));
    var chave = ref.getUTCFullYear() + '-' + String(ref.getUTCMonth() + 1).padStart(2,'0'), v = SALARIO_MINIMO[0][1];
    SALARIO_MINIMO.forEach(function(x){ if(x[0] <= chave) v = x[1]; });
    return v;
  }
  /* Valor pela média salarial, antes do piso. Centavos sobem para o real inteiro (Lei 7.998/1990, art. 4º, § 4º). */
  function valorPelaMedia(media){
    if(media > FAIXAS.ate2) return { faixa: 3, conta: FAIXAS.teto, valor: FAIXAS.teto };
    var c = media <= FAIXAS.ate1 ? r2(media * 0.8) : r2(FAIXAS.soma + (media - FAIXAS.ate1) * 0.5);
    return { faixa: media <= FAIXAS.ate1 ? 1 : 2, conta: c, valor: Math.min(FAIXAS.teto, Math.ceil(c - 1e-9)) };
  }
  /* Número de parcelas (Lei 7.998/1990, art. 4º, § 2º) */
  function numeroParcelas(vez, meses36){
    if(meses36 >= 24) return 5;
    if(meses36 >= 12) return 4;
    if(vez === 2 && meses36 >= 9) return 3;
    if(vez >= 3 && meses36 >= 6) return 3;
    return 0;
  }

  function calcSeguro(inp){
    var dom = !!inp.domestico, vez = +inp.vez || 1, hoje = inp.hoje;
    var dispensa = parseDataISO(inp.dispensa);
    if(!dispensa) throw erro('Informe a data da dispensa.', 's-dispensa');
    if(dispensa.getUTCFullYear() < 2015 || dispensa.getUTCFullYear() > 2100) throw erro('Confira o ano da data da dispensa.', 's-dispensa');
    var regra = dom ? { minimo: 15, janela: 24 } : EXIGIDOS[Math.min(3, vez)];
    var mj = inp.mesesJanela, m36 = inp.meses36;
    if(!(mj >= 0) || mj % 1) throw erro('Informe em quantos meses você recebeu salário, por exemplo 12.', 's-meses-janela');
    if(mj > regra.janela) throw erro('Esse número não pode passar de ' + regra.janela + ' meses.', 's-meses-janela');
    var media = 0, usados = [];
    if(!dom){
      if(!(m36 >= 0) || m36 % 1) throw erro('Informe o total de meses trabalhados nos últimos 3 anos, por exemplo 20.', 's-meses36');
      if(m36 > 36) throw erro('Esse número não pode passar de 36 meses.', 's-meses36');
      if(m36 < mj) throw erro('O total dos últimos 36 meses não pode ser menor que ' + mj + ', que você informou no campo anterior.', 's-meses36');
      var qtd = Math.min(3, Math.max(1, +inp.qtdSalarios || 3));
      for(var q = 0; q < qtd; q++) if(!(inp.salarios[q] > 0)) throw erro('Informe esse salário bruto. Se você não trabalhou nesse mês, mude a resposta da pergunta anterior.', 's-sal' + (q + 1));
      usados = inp.salarios.slice(0, qtd);
      media = r2(usados.reduce(function(a, v){ return a + v; }, 0) / usados.length);
    }

    var reqs = [], ok = true, falta = false;
    function req(passa, texto){ reqs.push({ estado: passa === null ? 'ver' : (passa ? 'sim' : 'nao'), texto: texto }); if(passa === false) ok = false; if(passa === null) falta = true; }
    /* resposta 'nao sei' vira pendência, nunca requisito cumprido */
    function resposta(v, campo, bom){ if(v !== 'sim' && v !== 'nao' && v !== 'nao_sei') throw erro('Responda esta pergunta para continuar.', campo); return v === 'nao_sei' ? null : v === bom; }
    var direitoMotivo = MOTIVOS_COM_DIREITO.indexOf(inp.motivo) > -1;
    var PORQUE = { pedido_demissao: 'Quem pede demissão não tem direito: o benefício é para o desemprego involuntário.',
      acordo: 'A saída por acordo não dá direito ao seguro-desemprego (CLT, art. 484-A, § 2º).',
      justa_causa: 'A dispensa por justa causa não dá direito ao seguro-desemprego.',
      fim_prazo: 'O fim normal do contrato de experiência ou a prazo não é dispensa sem justa causa, por isso não dá direito.' };
    req(direitoMotivo, direitoMotivo ? (inp.motivo === 'rescisao_indireta' ? 'Rescisão indireta: dá direito quando é reconhecida pela Justiça ou aceita pela empresa.' : 'O tipo de saída dá direito ao benefício.') : PORQUE[inp.motivo]);
    req(mj >= regra.minimo, (dom ? 'Meses como empregado doméstico: você informou ' : 'Meses com salário: você informou ') + mj + ' nos últimos ' + regra.janela + ' meses. São exigidos pelo menos ' + regra.minimo + '.');
    var liberado16 = null;
    if(vez > 1 || (dom && inp.ultimaDispensa)){
      var ult = parseDataISO(inp.ultimaDispensa);
      if(!ult) req(null, 'Intervalo de 16 meses: confira se já passaram 16 meses entre a dispensa que gerou o último seguro e esta.');
      else {
        if(ult >= dispensa) throw erro('A dispensa anterior precisa ser antes da atual.', 's-ultima');
        liberado16 = addMeses(ult, 16);
        req(dispensa >= liberado16, dispensa >= liberado16 ? 'Já passaram 16 meses desde a dispensa que gerou o último seguro.'
          : 'Ainda não tinham passado 16 meses desde a dispensa que gerou o último seguro (completaria em ' + fmtData(liberado16) + '). Não abre um pedido novo, mas pode ser possível receber parcelas que sobraram do anterior.');
      }
    }
    var futura = dispensa > hoje, d = futura ? null : resposta(inp.desempregado, 's-desempregado', 'sim');
    req(d, futura ? 'A dispensa ainda não aconteceu. No dia do pedido, você precisa estar sem emprego.' : (d === null ? 'Confirme se você está sem emprego: quem já trabalha em outro lugar não recebe.' : (d ? 'Você está sem emprego.' : 'Quem já está em outro emprego não recebe o benefício.')));
    var bn = resposta(inp.beneficio, 's-beneficio', 'nao');
    req(bn, bn ? 'Você não recebe benefício do INSS que impeça o seguro.' : (bn === null ? 'Confirme se o benefício que você recebe do INSS impede o seguro. Pensão por morte e auxílio-acidente, por exemplo, não impedem.' : 'Quem recebe benefício continuado do INSS, como aposentadoria ou auxílio-doença, em regra não recebe o seguro. Há exceções, como pensão por morte e auxílio-acidente.'));
    var rd = resposta(inp.renda, 's-renda', 'nao');
    req(rd, rd ? 'Você não tem renda própria suficiente para o sustento.' : (rd === null ? 'Confirme se você tem outra renda que sustente a família.' : 'Quem tem renda própria suficiente para sustentar a si e à família não tem direito.'));

    var inicio = addDias(dispensa, 7), fimPrazo = addDias(dispensa, dom ? 90 : 120), jaPediu = inp.dataPedido ? parseDataISO(inp.dataPedido) : null;
    if(jaPediu && (jaPediu < inicio || jaPediu > hoje)) throw erro('Confira a data do pedido: ele só pode ser feito a partir de ' + fmtData(inicio) + '.', 's-pedido');
    var perdido = jaPediu ? jaPediu > fimPrazo : hoje > fimPrazo;
    var pedido = jaPediu || (hoje > inicio && !perdido ? hoje : inicio);
    var n = dom ? 3 : numeroParcelas(Math.min(3, vez), m36), v = dom ? null : valorPelaMedia(media), lista = [], total = 0;
    for(var i = 1; i <= n; i++){
      var data = addDias(pedido, 30 * i), piso = pisoEm(data), valor = dom ? piso : Math.max(piso, v.valor);
      lista.push({ n: i, data: data, valor: valor, noPiso: valor === piso });
      total = r2(total + valor);
    }
    var alertas = [];
    if(perdido) alertas.push('O prazo para pedir terminou em ' + fmtData(fimPrazo) + '. Se você não pediu porque a empresa não entregou os documentos ou não registrou o contrato, o caso pode ser discutido na Justiça.');
    if(ok && lista.some(function(p){ return p.data >= parseDataISO(FAIXAS_VALEM_ATE); }) && !dom)
      alertas.push('O valor usa as faixas de ' + FAIXAS.ano + '. Até 29/12/2026, as faixas e o teto de 2027 não tinham sido divulgados: eles dependem do INPC de dezembro. Se o seu benefício for concedido depois da atualização, o valor pode mudar. O mínimo de R$ 1.743,00 já foi considerado nas parcelas de 2027.');
    if(futura) alertas.push('A data informada ainda não chegou. O resultado é uma projeção: vale se a dispensa acontecer nessa data e se você cumprir os requisitos no dia do pedido.');
    return { apto: ok, condicional: ok && falta, jaPediu: !!jaPediu, reqs: reqs, domestico: dom, vez: vez, media: media, usados: usados, valor: v, parcelas: lista, total: total,
      inicio: inicio, fimPrazo: fimPrazo, perdido: perdido, pedido: pedido, meses36: m36, alertas: alertas };
  }
  /*PURO-FIM*/

  function contar(evento, extra){
    var dados = { ferramenta: 'calculadora_seguro_desemprego' };
    if(extra && extra.local) dados.local = extra.local;
    try {
      if(typeof window.gtag === 'function') window.gtag('event', evento, dados);
      else { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: evento, ferramenta: dados.ferramenta, local: dados.local }); }
    } catch(e){}
  }
  function escHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function row(nome, mem, valor, cls){ return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + escHtml(nome) + (mem ? '<small>' + escHtml(mem) + '</small>' : '') + '</td><td class="val">' + brl(valor) + '</td></tr>'; }
  function secRow(t){ return '<tr class="sec"><td colspan="2">' + escHtml(t) + '</td></tr>'; }
  function hoje(){ var h = new Date(); return new Date(Date.UTC(h.getFullYear(), h.getMonth(), h.getDate())); }
  function num(id, padrao){
    var v = lerNumero($(id).value);
    if(v === null) throw erro('Não entendi o valor "' + $(id).value + '". Escreva só o número, por exemplo 1.500,00.', id);
    return isNaN(v) ? padrao : v;
  }
  function definirMensagem(msg){ document.querySelectorAll('.wa-res').forEach(function(a){ a.href = WA + '?text=' + encodeURIComponent(msg); }); }
  function limparErro(){
    $('erro-seguro').textContent = ''; $('erro-seguro').style.display = 'none';
    document.querySelectorAll('#painel-seguro [aria-invalid]').forEach(function(c){ c.removeAttribute('aria-invalid'); });
  }
  function esconder(){ $('res-seguro').style.display = 'none'; definirMensagem(MSG_GERAL); }

  function ajustar(){
    var dom = $('s-domestico').value === 'sim', vez = $('s-vez').value;
    var regra = dom ? { minimo: 15, janela: 24 } : EXIGIDOS[vez];
    $('s-janela-num').textContent = regra.janela;
    $('s-meses-janela-ajuda').textContent = 'São exigidos pelo menos ' + regra.minimo + '. Mês com 15 dias ou mais de trabalho conta inteiro.';
    $('box-formal').style.display = dom ? 'none' : '';
    $('box-ultima').style.display = vez === '1' ? 'none' : '';
    $('s-janela-tipo').textContent = dom ? 'você trabalhou como empregado doméstico registrado' : 'você recebeu salário com carteira assinada';
    $('box-sal2').style.display = +$('s-qtd-sal').value > 1 ? '' : 'none';
    $('box-sal3').style.display = +$('s-qtd-sal').value > 2 ? '' : 'none';
  }
  ['s-domestico','s-vez','s-qtd-sal'].forEach(function(id){ $(id).addEventListener('change', ajustar); });
  ajustar();

  $('btn-seguro').addEventListener('click', function(){
    limparErro();
    try {
      var r = calcSeguro({ motivo: $('s-motivo').value, domestico: $('s-domestico').value === 'sim', dispensa: $('s-dispensa').value, vez: $('s-vez').value,
        ultimaDispensa: $('s-ultima').value, mesesJanela: num('s-meses-janela', NaN), meses36: $('s-domestico').value === 'sim' ? NaN : num('s-meses36', NaN),
        dataPedido: $('s-pedido').value, qtdSalarios: $('s-qtd-sal').value,
        salarios: $('s-domestico').value === 'sim' ? [] : ['s-sal1','s-sal2','s-sal3'].slice(0, +$('s-qtd-sal').value).map(function(id){ return num(id, 0); }),
        beneficio: $('s-beneficio').value, renda: $('s-renda').value, desempregado: $('s-desempregado').value, hoje: hoje() });
      mostrar(r);
    } catch(e){
      esconder();
      $('erro-seguro').textContent = e.campo !== undefined ? e.message : 'Não foi possível calcular. Confira os dados e tente de novo.';
      $('erro-seguro').style.display = 'block';
      if(e.campo && $(e.campo)){ $(e.campo).setAttribute('aria-invalid','true'); $(e.campo).focus(); }
    }
  });
  $('painel-seguro').addEventListener('input', function(){ limparErro(); esconder(); });
  $('painel-seguro').addEventListener('keydown', function(e){ if(e.key === 'Enter' && e.target.tagName === 'INPUT'){ e.preventDefault(); $('btn-seguro').click(); } });

  function mostrar(r){
    var n = r.parcelas.length, igual = n && r.parcelas.every(function(p){ return p.valor === r.parcelas[0].valor; });
    var faixa = n ? (igual ? n + ' parcelas de ' + brl(r.parcelas[0].valor) : n + ' parcelas, de ' + brl(Math.min.apply(null, r.parcelas.map(function(p){ return p.valor; }))) + ' a ' + brl(Math.max.apply(null, r.parcelas.map(function(p){ return p.valor; })))) : '';
    var pode = r.apto && n > 0 && !r.perdido;
    $('s-cabeca').className = 'res-head' + (pode ? '' : ' nao');
    $('s-rotulo').textContent = pode ? 'Estimativa do seguro-desemprego' : 'Pelo que você informou';
    if(pode && r.condicional) $('s-rotulo').textContent = 'Estimativa, se os pontos em dúvida forem confirmados';
    $('s-total').textContent = pode ? faixa : (r.apto && r.perdido ? 'O prazo para pedir já passou' : 'Não preenche todos os requisitos');
    $('s-resumo').textContent = pode ? 'Total estimado: ' + brl(r.total) + (r.condicional ? '. Falta confirmar os itens marcados com ? na lista abaixo.' : '.') + (r.jaPediu ? '' : ' O pedido pode ser feito de ' + fmtData(r.inicio) + ' a ' + fmtData(r.fimPrazo) + '.') : r.apto && r.perdido ? 'O último dia era ' + fmtData(r.fimPrazo) + '. Veja o aviso abaixo.' : 'Veja abaixo qual requisito faltou. A resposta final é do Ministério do Trabalho.';
    $('s-reqs').innerHTML = r.reqs.map(function(q){ return '<li class="' + q.estado + '"><i aria-hidden="true">' + (q.estado === 'sim' ? '✓' : (q.estado === 'nao' ? '✕' : '?')) + '</i><span>' + escHtml(q.texto) + '</span></li>'; }).join('');
    $('s-alertas').innerHTML = r.alertas.map(function(a){ return '<p class="info alerta">' + escHtml(a) + '</p>'; }).join('');
    $('s-conta').style.display = pode ? '' : 'none';
    if(pode){
      var h = '';
      if(r.domestico) h += secRow('Empregado doméstico: 1 salário mínimo, até 3 parcelas');
      else {
        h += secRow('Como o valor foi calculado');
        h += row('Média dos últimos salários', (r.usados.length > 1 ? '(' + r.usados.map(brl).join(' + ') + ') ÷ ' + r.usados.length : 'só um salário informado'), r.media);
        h += row('Valor pela tabela de ' + FAIXAS.ano, r.valor.faixa === 1 ? '80% de ' + brl(r.media) : (r.valor.faixa === 2 ? brl(FAIXAS.soma) + ' + 50% do que passa de ' + brl(FAIXAS.ate1) + ' (' + brl(r.media - FAIXAS.ate1) + ')' : 'média acima de ' + brl(FAIXAS.ate2) + ': valor fixo, que é o teto'), r.valor.conta);
        h += secRow(r.parcelas.length + ' parcelas: ' + r.meses36 + ' meses trabalhados nos últimos 36');
      }
      r.parcelas.forEach(function(p){ h += row(p.n + 'ª parcela', 'por volta de ' + fmtData(p.data) + (p.noPiso ? ', no valor do salário mínimo' : ''), p.valor); });
      h += row('Total estimado', 'pedido feito em ' + fmtData(r.pedido), r.total, 'tot');
      $('s-tabela').innerHTML = h;
    }
    definirMensagem('Olá, Dr. Gabriel! Usei a calculadora de seguro-desemprego do site.\\n' + (pode ? 'Resultado' + (r.condicional ? ' (com pontos a confirmar)' : '') + ': ' + faixa + ' (total estimado de ' + brl(r.total) + ')' : (r.apto && r.perdido ? 'Resultado: o prazo para pedir já passou' : 'Resultado: não preenche todos os requisitos')) + '\\nGostaria de conferir o meu caso.');
    var res = $('res-seguro'), suave = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    res.style.display = 'block';
    res.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
    contar('calc_resultado');
  }
  definirMensagem(MSG_GERAL);
  contar('calc_acesso');
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('main a') : null;
    if(a && a.href.indexOf(WA) === 0) contar('calc_whatsapp', { local: a.getAttribute('data-local') || 'pagina' });
  });
})();
</script>`;
}

export function paginaCalculadoraSeguro({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc, publicados }) {
  const url = `${SITE_URL}/${CALC_SEGURO_SLUG}/`;
  const titulo = 'Calculadora de seguro-desemprego 2026: valor e parcelas';
  const descricao = 'Veja se você tem direito ao seguro-desemprego, quantas parcelas recebe, o valor de cada uma e até quando pode pedir. Grátis e sem cadastro.';
  const wa = (t) => `${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
  const waGeral = wa('Olá, Dr. Gabriel! Vim pela calculadora de seguro-desemprego do site e gostaria de tirar uma dúvida sobre o meu caso.');
  const temArtigo = !publicados || publicados.has(ARTIGOS_CALC.seguro);

  const faq = [
    ['Qual é o valor do seguro-desemprego?', 'Depende da média dos seus três últimos salários. Na tabela em vigor desde 11/01/2026, vai de R$ 1.621,00 (o salário mínimo) a R$ 2.518,65. Em 2027, o mínimo sobe para R$ 1.743,00 e o teto será atualizado pelo INPC.'],
    ['Qual é o prazo para pedir?', 'Do 7º ao 120º dia depois da dispensa. Para o empregado doméstico, do 7º ao 90º dia.'],
    ['Quem pede demissão ou faz acordo recebe?', 'Não. O seguro-desemprego é para quem perdeu o emprego sem querer: dispensa sem justa causa ou rescisão indireta reconhecida.'],
    ['Quem tem MEI pode receber?', 'Ter MEI aberto não impede por si só. A lei diz que o registro como MEI não prova renda suficiente, a não ser que a declaração anual mostre isso (Lei 7.998/1990, art. 3º, § 4º).'],
    ['O que acontece se eu arrumar outro emprego?', 'O pagamento é suspenso. Se você for dispensado de novo sem justa causa dentro do mesmo período de 16 meses, pode voltar a receber as parcelas que sobraram.'],
  ];
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora de seguro-desemprego', url, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: SITE.autor } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: `${SITE_URL}/ferramentas/` }, { '@type': 'ListItem', position: 3, name: 'Calculadora de seguro-desemprego', item: url }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  const simNao = (id, rotulo, padrao, ajuda) => `<div class="f">
            <label for="${id}">${rotulo}</label>
            <select id="${id}">${padrao ? '' : `
              <option value="">Escolha uma opção</option>`}
              <option value="nao"${padrao === 'nao' ? ' selected' : ''}>Não</option>
              <option value="sim"${padrao === 'sim' ? ' selected' : ''}>Sim</option>${padrao ? '' : `
              <option value="nao_sei">Não sei</option>`}
            </select>${ajuda ? `<small>${ajuda}</small>` : ''}
          </div>`;
  const valor = 'inputmode="decimal" autocomplete="off"';

  return `${head({ titulo: `${titulo} | ${SITE.nome}`, descricao, url, imagem: `${SITE_URL}/${CALC_SEGURO_SLUG}/capa.png`, jsonld, extra: `<style>${(CSS_CALC + CSS_SEGURO).replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › Seguro-desemprego</nav>
  <header class="hero">
    <span class="tag">Direito do Trabalho</span>
    <h1>Calculadora de seguro-desemprego</h1>
    <p class="lead">Veja se você cumpre os requisitos, quantas parcelas pode receber, o valor de cada uma e o prazo para pedir.</p>
  </header>

  <div class="layout">
    <div class="calc-notice" role="note">
      <strong>Aviso importante:</strong> o resultado é uma <strong>estimativa</strong>. Quem decide é o Ministério do Trabalho e Emprego, com os dados do seu cadastro. Conteúdo apenas informativo.
    </div>

    <section class="calc" id="painel-seguro" aria-label="Calculadora de seguro-desemprego">
      <h2>Seguro-desemprego</h2>
      <p class="sub">Leva cerca de 2 minutos. Tenha em mãos a carteira de trabalho e os três últimos contracheques.</p>
      <div class="grid">
          <div class="f">
            <label for="s-motivo">Como o contrato terminou?</label>
            <select id="s-motivo">
              <option value="sem_justa_causa">Fui dispensado sem justa causa</option>
              <option value="rescisao_indireta">Saí por falta grave da empresa (rescisão indireta)</option>
              <option value="antecipado_empresa">A empresa encerrou o contrato de experiência antes do prazo</option>
              <option value="fim_prazo">Acabou o prazo do contrato (experiência ou prazo determinado)</option>
              <option value="acordo">Saí por acordo com a empresa</option>
              <option value="pedido_demissao">Pedi demissão</option>
              <option value="justa_causa">Fui dispensado por justa causa</option>
            </select>
          </div>
          ${simNao('s-domestico', 'Você era empregado doméstico?', 'nao', 'Trabalhava na casa de uma pessoa ou família. As regras são diferentes.')}
          ${campo('s-dispensa', 'Qual foi a data da dispensa?', 'type="date"', 'A data em que a empresa encerrou o contrato, como está no termo de rescisão.')}
          <div class="f">
            <label for="s-vez">Este é o seu primeiro pedido de seguro-desemprego?</label>
            <select id="s-vez">
              <option value="1">Sim, é o primeiro</option>
              <option value="2">Não, é o segundo</option>
              <option value="3">Não, é o terceiro ou mais</option>
            </select>
            <small>Se um pedido antigo foi negado ou cancelado, confira o seu histórico na Carteira de Trabalho Digital.</small>
          </div>
          <div id="box-ultima" style="display:none">
          ${campo('s-ultima', 'Quando foi a dispensa que gerou o último seguro?', 'type="date"', 'É preciso um intervalo de 16 meses entre uma dispensa e outra. Se não lembrar, deixe em branco.')}
          </div>
          <div class="f">
            <label for="s-meses-janela">Nos <span id="s-janela-num">18</span> meses antes da dispensa, em quantos <span id="s-janela-tipo">você recebeu salário com carteira assinada</span>?</label>
            <input id="s-meses-janela" inputmode="numeric" autocomplete="off" placeholder="Ex.: 14" aria-describedby="s-meses-janela-ajuda">
            <small id="s-meses-janela-ajuda"></small>
          </div>
          <div id="box-formal" class="grid">
          ${campo('s-meses36', 'E nos últimos 3 anos (36 meses), quantos meses no total?', 'inputmode="numeric" autocomplete="off" placeholder="Ex.: 20"', 'Some os empregos com carteira nesse período, <b>menos os que já contaram para um seguro-desemprego anterior</b>: a lei não deixa usar o mesmo emprego duas vezes. É isso que define o número de parcelas.')}
          <div class="f">
            <label for="s-qtd-sal">Quantos salários você recebeu nos 3 meses antes da dispensa?</label>
            <select id="s-qtd-sal">
              <option value="3">Três</option>
              <option value="2">Só dois</option>
              <option value="1">Só um</option>
            </select>
          </div>
          ${campo('s-sal1', 'Último salário bruto (R$)', `${valor} placeholder="Ex.: 2.000,00"`, 'O valor antes dos descontos. Inclua comissões, horas extras e adicionais.')}
          <div id="box-sal2">${campo('s-sal2', 'Penúltimo salário bruto (R$)', `${valor} placeholder="Ex.: 2.000,00"`)}</div>
          <div id="box-sal3">${campo('s-sal3', 'Antepenúltimo salário bruto (R$)', `${valor} placeholder="Ex.: 2.000,00"`)}</div>
          </div>
          ${simNao('s-desempregado', 'Você está sem emprego hoje?', '')}
          ${simNao('s-beneficio', 'Você recebe aposentadoria, auxílio-doença ou outro benefício do INSS?', '', 'Responda Não se for só pensão por morte ou auxílio-acidente. Há outras exceções: na dúvida, marque Não sei.')}
          ${simNao('s-renda', 'Você tem outra renda que sustente você e sua família?', '')}
          ${campo('s-pedido', 'Já fez o pedido? Em que data?', 'type="date"', 'Opcional. Se ainda não pediu, deixe em branco.')}
      </div>
      <button class="go" id="btn-seguro" type="button">Calcular seguro-desemprego</button>
      <p class="err" id="erro-seguro" role="alert"></p>

      <div id="res-seguro" class="calc-res">
        <div class="res-head" id="s-cabeca" aria-live="polite">
          <span id="s-rotulo"></span>
          <strong id="s-total" style="font-size:30px"></strong>
          <p id="s-resumo"></p>
        </div>
        <h3 class="res-title">Requisitos</h3>
        <ul class="reqs" id="s-reqs"></ul>
        <div id="s-alertas"></div>
        <div id="s-conta">
          <h3 class="res-title">Parcelas e memória de cálculo</h3>
          <table class="tab"><tbody id="s-tabela"></tbody></table>
          <p class="calc-res-obs">As datas são aproximadas: a primeira parcela sai cerca de 30 dias depois do pedido, e as outras, a cada 30 dias.</p>
        </div>
        <button type="button" class="btn-print" onclick="window.print()">Imprimir / salvar resultado</button>
        <div class="mod-cta"><a class="btn wa-res" data-local="seguro_resultado" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a></div>
        <div class="prox">
          <h3>Já conferiu a sua rescisão?</h3>
          <p>O seguro-desemprego é separado do que a empresa deve pagar. Calcule também o saldo de salário, o aviso prévio, o 13º, as férias e a multa do FGTS.</p>
          <a class="btn" href="/calculadora-rescisao/?aba=rescisao">Calcular a rescisão</a>
        </div>
      </div>
    </section>

    <div class="content">
      ${temArtigo ? `<p>Quer entender as regras com calma? Leia <a href="/artigos/${ARTIGOS_CALC.seguro}/">Seguro-desemprego: quem tem direito, valor e quantas parcelas</a>.</p>` : ''}
      <h2 id="parcelas">Quantas parcelas são?</h2>
      <div class="tbl"><table>
        <thead><tr><th>Pedido</th><th>Mínimo de meses com salário</th><th>3 parcelas</th><th>4 parcelas</th><th>5 parcelas</th></tr></thead>
        <tbody>
          <tr><td>Primeiro</td><td>12 nos últimos 18 meses</td><td>Não se aplica</td><td>12 a 23 meses</td><td>24 meses ou mais</td></tr>
          <tr><td>Segundo</td><td>9 nos últimos 12 meses</td><td>9 a 11 meses</td><td>12 a 23 meses</td><td>24 meses ou mais</td></tr>
          <tr><td>Terceiro em diante</td><td>Cada um dos últimos 6 meses</td><td>6 a 11 meses</td><td>12 a 23 meses</td><td>24 meses ou mais</td></tr>
        </tbody>
      </table></div>
      <p>O número de parcelas depende dos meses trabalhados nos 36 meses antes da dispensa (Lei 7.998/1990, art. 4º). Os empregos que já contaram para um seguro anterior não entram de novo.</p>

      <h2 id="valor">Como é calculado o valor?</h2>
      <div class="tbl"><table>
        <thead><tr><th>Média dos 3 últimos salários</th><th>Valor da parcela em 2026</th></tr></thead>
        <tbody>
          <tr><td>Até R$ 2.222,17</td><td>80% da média</td></tr>
          <tr><td>De R$ 2.222,18 a R$ 3.703,99</td><td>R$ 1.777,74 + 50% do que passar de R$ 2.222,17</td></tr>
          <tr><td>Acima de R$ 3.703,99</td><td>R$ 2.518,65 (teto)</td></tr>
        </tbody>
      </table></div>
      <p>A parcela nunca é menor que o salário mínimo. O empregado doméstico recebe um salário mínimo, por até 3 meses.</p>

      <h2 id="duvidas">Perguntas frequentes</h2>
      ${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n      ')}

      <hr>
      <h3>Fontes</h3>
      <ul>
        <li>Lei nº 7.998/1990, arts. 3º a 8º — <a href="https://www.planalto.gov.br/ccivil_03/leis/l7998.htm" target="_blank" rel="noopener">texto no Planalto</a>.</li>
        <li>Resolução CODEFAT nº 957/2022, arts. 11, 12, 17, 18, 35 a 41 — <a href="https://www.legisweb.com.br/legislacao/?id=436595" target="_blank" rel="noopener">texto na LegisWeb</a>.</li>
        <li>Lei Complementar nº 150/2015, arts. 26 a 30 (empregado doméstico) — <a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm" target="_blank" rel="noopener">texto no Planalto</a>.</li>
        <li>Agência Gov, <a href="https://agenciagov.ebc.com.br/noticias/202601/mte-reajusta-valores-do-beneficio-seguro-desemprego" target="_blank" rel="noopener">tabela em vigor desde 11/01/2026</a>.</li>
        <li>Portal gov.br, <a href="https://www.gov.br/pt-br/temas/perguntas-frequentes-seguro-desemprego" target="_blank" rel="noopener">perguntas frequentes</a> e <a href="https://www.gov.br/pt-br/servicos/solicitar-o-seguro-desemprego" target="_blank" rel="noopener">como solicitar</a>.</li>
        <li>CLT, art. 484-A, § 2º — <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm" target="_blank" rel="noopener">texto no Planalto</a>.</li>
      </ul>
    </div>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      <a href="/calculadora-rescisao/?aba=rescisao">Calculadora de rescisão</a>
      <a href="/calculadora-rescisao/?aba=horas-extras">Horas extras</a>
      <a href="/calculadora-beneficio-inss/">Simulador de aposentadoria</a>
    </div>
    <p class="note">A calculadora tem caráter exclusivamente informativo, apresenta valores estimados e não substitui a análise individual do seu caso por um advogado.</p>
    ${cardAutor()}
    <section class="cta">
      <h2>O seguro foi negado ou a empresa não entregou os documentos?</h2>
      <p>O especialista Dr. Gabriel Costa pode analisar os documentos e explicar os caminhos do seu caso.</p>
      <a class="btn wa-res" data-local="fim_da_pagina" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a>
    </section>
  </div>
</main>
${rodape()}
${scriptSeguro(SITE.whatsapp)}
</body>
</html>`;
}
