// Página /calculadora-conta-agua-energia/ — Estimativa de cobrança a mais em água e energia.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos do site.
// Todo o cálculo roda no navegador do visitante: nenhum dado preenchido é enviado ao servidor
// nem ao Google Analytics.
//
// As funções de cálculo são exportadas e testadas em calculadora-agua-energia.test.mjs.
// Elas entram na página por .toString(): por isso só podem usar umas às outras, sem imports.

export const CALC_AGUA_ENERGIA_SLUG = 'calculadora-conta-agua-energia';
export const CALC_AGUA_ENERGIA_ATUALIZADO = '2026-12-29';

// Adicional por kWh, sem tributos. Fonte: gov.br/aneel, página "Bandeiras Tarifárias",
// conferida em 26/12/2026 (dezembro/2026 e janeiro/2027: verde). Rever quando a ANEEL publicar novos valores.
export const BANDEIRAS = { verde: 0, amarela: 0.01885, vermelha1: 0.04463, vermelha2: 0.07877 };

/* ===================== Funções puras de cálculo ===================== */

// Lê número digitado à brasileira. Devolve null se vazio e NaN se não der para entender.
// tipo 'preco': um ponto sozinho é sempre decimal (0.805 = 0,805).
export function lerNumero(bruto, tipo) {
  if (bruto === null || bruto === undefined) return null;
  var s = String(bruto).replace(/r\$|kwh|m³|m3|%|\s/gi, '');
  if (!s) return null;
  var virgula = s.lastIndexOf(','), ponto = s.lastIndexOf('.');
  if (virgula > -1 && ponto > -1) {
    s = virgula > ponto ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  } else if (virgula > -1) {
    s = s.replace(',', '.');
  } else if (/^\d{1,3}(\.\d{3}){2,}$/.test(s)) {
    s = s.replace(/\./g, '');
  } else if (tipo !== 'preco' && /^[1-9]\d{0,2}\.\d{3}$/.test(s)) {
    s = s.replace('.', '');
  }
  return /^-?(\d+(\.\d*)?|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
}

export function centavos(v) { return Math.round((v + 1e-9) * 100) / 100; }

// Quanto custa um consumo, sem os valores fixos da conta.
export function custoConsumo(d, consumo) {
  if (d.tipo === 'energia') {
    // Art. 291 da REN ANEEL 1.000/2021: há um consumo mínimo faturável conforme a ligação.
    var kwh = Math.max(consumo, d.minimoKwh || 0);
    // ICMS e PIS/Cofins são cobrados "por dentro": dividem, não somam.
    return kwh * (d.preco + (d.bandeira || 0)) / (1 - (d.impostos || 0) / 100);
  }
  var agua = d.minimoValor > 0
    ? d.minimoValor + Math.max(consumo - d.minimoM3, 0) * d.preco
    : consumo * d.preco;
  return agua * (1 + (d.esgoto || 0) / 100);
}

// d = { tipo, medio, preco|null, bandeira, impostos, minimoKwh, minimoValor, minimoM3, esgoto,
//       fixos, normal|null, motivo: 'consumo'|'valor'|'nao-sei', repetidas,
//       contas: [{ consumo, cobrado, pagou, prazo }] }
// motivo diz qual parte da diferença a pessoa contesta: o consumo registrado, o valor cobrado
// (com o consumo certo) ou as duas. repetidas = contas não detalhadas: viram projeção, fora dos totais.
export function calcularConta(d) {
  var temPreco = d.preco > 0;
  var temNormal = d.normal > 0;
  var fixos = d.fixos || 0;
  var custoMedio = temPreco ? custoConsumo(d, d.medio) : null;
  var esperado = centavos(temNormal ? d.normal : custoMedio + fixos);
  var r = {
    temPreco: temPreco, temNormal: temNormal, custoMedio: custoMedio, esperado: esperado,
    contas: [], quantidade: 0, diferenca: 0, consumo: 0, outros: 0, contestado: 0, pago: 0, aberto: 0, vencido: 0, projecao: 0
  };
  d.contas.forEach(function (c) {
    var dif = centavos(Math.max(c.cobrado - esperado, 0));
    var subiu = c.consumo > d.medio;
    var estimado = temPreco ? centavos(esperado + custoConsumo(d, c.consumo) - custoMedio) : null;
    // Parte ligada ao aumento do consumo e parte que o consumo não explica.
    var parte = !subiu ? 0 : temPreco ? Math.min(dif, centavos(Math.max(estimado - esperado, 0))) : dif;
    var outros = centavos(dif - parte);
    var contestado = d.motivo === 'consumo' ? parte : d.motivo === 'valor' ? outros : dif;
    var vencido = c.pagou && c.prazo && c.prazo.situacao === 'passou';
    r.contas.push({
      consumo: c.consumo, cobrado: c.cobrado, pagou: c.pagou, prazo: c.prazo || null, contestado: contestado,
      excesso: Math.max(c.consumo - d.medio, 0), aumentoPct: (c.consumo / d.medio - 1) * 100,
      estimado: estimado, diferenca: dif, parte: parte, outros: outros
    });
    r.quantidade += 1;
    r.diferenca += dif;
    r.consumo += parte;
    r.outros += outros;
    r.contestado += contestado;
    r[!c.pagou ? 'aberto' : vencido ? 'vencido' : 'pago'] += contestado;
  });
  r.projecao = (d.repetidas || 0) * r.contas[0].contestado;
  ['diferenca', 'consumo', 'outros', 'contestado', 'pago', 'aberto', 'vencido', 'projecao'].forEach(function (k) { r[k] = centavos(r[k]); });
  r.simples = r.pago;
  r.dobro = centavos(r.pago * 2);
  return r;
}

// Prazo geral de 10 anos (Código Civil, art. 205), contado do pagamento. Precisão de mês.
export function prazoDezAnos(mesAno, hoje) {
  var m = /^(\d{2})\/(\d{4})$/.exec(String(mesAno || '').trim());
  if (!m || +m[1] < 1 || +m[1] > 12 || +m[2] < 1990) return null;
  var restam = (+m[2] + 10 - hoje.getFullYear()) * 12 + (+m[1] - 1 - hoje.getMonth());
  if (restam > 120) return null; // pagamento no futuro
  return {
    limite: m[1] + '/' + (+m[2] + 10), restam: restam,
    situacao: restam < 0 ? 'passou' : restam === 0 ? 'mes' : restam <= 12 ? 'perto' : 'dentro'
  };
}

/* ===================== Código que roda na página ===================== */

function cliente(WA) {
  var $ = function (id) { return document.getElementById(id); };
  var num = function (v, max, min) { return v.toLocaleString('pt-BR', { minimumFractionDigits: min || 0, maximumFractionDigits: max }); };
  var reais = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); };
  var preco = function (v) { return 'R$ ' + num(v, 5, 2); };
  var MAX_LINHAS = 12;
  var TIPOS = {
    e: { tipo: 'energia', un: 'kWh', evento: 'calculadora_energia', precoMax: 5, precoEx: '0,95', empresa: 'distribuidora de energia' },
    a: { tipo: 'agua', un: 'm³', evento: 'calculadora_agua', precoMax: 100, precoEx: '9,50', empresa: 'empresa de água' }
  };
  var mensagens = {};   // resumo do WhatsApp de cada aba
  var guardado = {};    // dados do visitante enquanto o exemplo está na tela

  // Contagem: só nome do evento e tipo da ferramenta, nunca o que a pessoa preencheu.
  // O acesso (page_view) e o clique no WhatsApp (generate_lead) já são contados pelo site.
  function contar(evento) {
    var dados = { ferramenta: 'agua_energia' };
    try {
      if (window.gtag) window.gtag('event', evento, dados);
      else (window.dataLayer = window.dataLayer || []).push({ event: evento, ferramenta: dados.ferramenta });
    } catch (e) { /* bloqueador de anúncios: segue sem contar */ }
  }

  /* ----- Erros por campo ----- */
  function limparErros(p) {
    $(p + '-erro').style.display = 'none';
    $('mod-' + TIPOS[p].tipo).querySelectorAll('[aria-invalid]').forEach(function (c) { c.removeAttribute('aria-invalid'); });
  }
  function falhar(p, id, msg) {
    var campo = $(id), caixa = $(p + '-erro');
    esconderResultado(p);
    caixa.textContent = msg;
    caixa.style.display = 'block';
    if (campo) {
      var det = campo.closest('details');
      if (det) det.open = true;
      campo.setAttribute('aria-invalid', 'true');
      campo.focus();
    }
    return null;
  }

  /* ----- Leitura do formulário ----- */
  function ler(p) {
    var t = TIPOS[p], erro = null;
    function campo(nome, rotulo, o) {
      o = o || {};
      var el = $(p + '-' + nome);
      if (erro || !el) return null;
      var v = lerNumero(el.value, o.tipo);
      if (v === null) {
        if (o.obrigatorio) erro = [el.id, 'Falta preencher: ' + rotulo + '.'];
        return null;
      }
      if (isNaN(v)) erro = [el.id, 'Não entendi o número em "' + rotulo + '". Use só números e vírgula, por exemplo: ' + (o.ex || '120,50') + '.'];
      else if (v < (o.min || 0) || (o.positivo && v <= 0)) erro = [el.id, 'Confira "' + rotulo + '": o valor precisa ser maior' + (o.positivo ? '' : ' ou igual') + ' que zero.'];
      else if (o.max && v > o.max) erro = [el.id, o.alto || 'Confira "' + rotulo + '": o valor parece alto demais.'];
      return erro ? null : v;
    }
    var d = { tipo: t.tipo }, social = $(p + '-social').value === 'sim';
    d.motivo = $(p + '-motivo').value;
    if (!d.motivo) erro = [p + '-motivo', 'Diga o que parece errado na conta. Se não souber, escolha "Não sei".'];
    d.medio = campo('medio', 'seu consumo em um mês normal', { obrigatorio: true, positivo: true, max: 100000 });
    d.normal = campo('normal', 'quanto costuma vir a conta', { max: 1000000 });
    var quest = campo('questionado', 'consumo da conta que veio alta', { obrigatorio: true, max: 100000 });
    var cobrado = campo('cobrado', 'valor total da conta que veio alta', { obrigatorio: true, positivo: true, max: 1000000 });
    d.preco = campo('tarifa', 'preço por ' + t.un, {
      tipo: 'preco', ex: t.precoEx, max: t.precoMax,
      alto: 'O preço por ' + t.un + ' parece alto demais. Digite em reais, por exemplo: ' + t.precoEx + '.'
    });
    if (!erro && social) {
      d.preco = null;
      if (!(d.normal > 0)) erro = [p + '-normal', 'Quem tem tarifa social paga preços diferentes por faixa. Informe quanto costuma vir a sua conta em um mês normal.'];
    }
    if (!erro && !(d.preco > 0) && !(d.normal > 0)) {
      erro = [p + '-tarifa', 'Preencha o preço por ' + t.un + ' ou, se não achar, quanto costuma vir a conta em um mês normal.'];
    }
    d.fixos = campo('fixos', 'valores fixos da conta', { max: 1000000 }) || 0;
    if (p === 'e') {
      var cor = $('e-cor').value;
      d.bandeira = cor === 'outro'
        ? campo('bandeira', 'adicional da bandeira por kWh', { tipo: 'preco', ex: '0,01885', max: 0.5, alto: 'O adicional da bandeira é por kWh e fica em centavos. Se a sua conta mostra o valor por 100 kWh, divida por 100: 1,885 vira 0,01885.' }) || 0
        : BANDEIRAS[cor];
      d.impostos = campo('impostos', 'impostos', { max: 60 }) || 0;
      d.minimoKwh = Number($('e-ligacao').value) || 0;
    } else {
      d.esgoto = campo('esgoto', 'percentual de esgoto', { max: 200 }) || 0;
      d.minimoValor = campo('minimo', 'tarifa mínima de água', { max: 10000 }) || 0;
      var m3 = campo('minimo-m3', 'quantos m³ a tarifa mínima inclui', { max: 1000 });
      if (!erro && d.minimoValor > 0 && !(m3 > 0)) erro = ['a-minimo-m3', 'Informe quantos m³ a tarifa mínima inclui. Se não souber, deixe a tarifa mínima em branco.'];
      d.minimoM3 = m3 || 0;
    }
    var pagou = $(p + '-pagou').value;
    if (!erro && !pagou) erro = [p + '-pagou', 'Responda se você já pagou essa conta.'];
    var n = campo('contas', 'quantas contas vieram altas', { obrigatorio: true, max: 120, alto: 'O máximo é de 120 contas (10 anos).' });
    if (!erro && (n < 1 || n % 1)) erro = [p + '-contas', 'Informe a quantidade de contas com um número inteiro, a partir de 1.'];

    function prazoDe(id, foiPaga) {
      var q = $(id).value.trim();
      if (erro || !foiPaga || !q) return null;
      var z = prazoDezAnos(q, new Date());
      if (!z) erro = [id, 'Confira o mês do pagamento. Use mês e ano, por exemplo: 03/2024.'];
      return z;
    }
    d.contas = [{ consumo: quest, cobrado: cobrado, pagou: pagou === 'sim', prazo: prazoDe(p + '-quando', pagou === 'sim') }];
    for (var i = 2; i <= Math.min(n || 1, MAX_LINHAS); i++) {
      var c = campo('consumo-' + i, 'consumo da conta ' + i, { max: 100000 });
      var v = campo('valor-' + i, 'valor da conta ' + i, { positivo: true, max: 1000000 });
      var pg = $(p + '-pago-' + i).value || pagou;
      d.contas.push({ consumo: c === null ? quest : c, cobrado: v === null ? cobrado : v, pagou: pg === 'sim', prazo: prazoDe(p + '-quando-' + i, pg === 'sim') });
    }
    d.repetidas = Math.max((n || 1) - MAX_LINHAS, 0);
    d.prazo = d.contas.reduce(function (m, x) { return x.prazo && (!m || x.prazo.restam < m.restam) ? x.prazo : m; }, null);
    return erro ? falhar(p, erro[0], erro[1]) : d;
  }

  /* ----- Montagem do resultado ----- */
  function linha(item, conta, valor, classe) {
    return '<tr' + (classe ? ' class="' + classe + '"' : '') + '><td>' + item + '</td><td class="mem">' + conta + '</td><td class="val">' + valor + '</td></tr>';
  }
  function linhasEsperado(d, r, un) {
    if (r.temNormal) return linha('Conta esperada (mês normal)', 'valor que você informou', reais(r.esperado), 'destaque');
    var h = '', base, resto;
    if (d.tipo === 'energia') {
      var p = d.preco + d.bandeira, kwh = Math.max(d.medio, d.minimoKwh);
      base = kwh * p;
      h += linha('Preço do kWh com bandeira', preco(d.preco) + ' + ' + preco(d.bandeira), preco(p))
        + linha('Valor esperado pelo consumo normal', num(kwh, 2) + ' kWh × ' + preco(p) + (kwh > d.medio ? ' (consumo mínimo cobrado na sua ligação)' : ''), reais(base))
        + linha('Impostos sobre o esperado', d.impostos ? reais(base) + ' ÷ (1 − ' + num(d.impostos, 2) + '%) − ' + reais(base) : 'já incluídos no preço ou não informados', reais(r.custoMedio - base));
    } else {
      base = r.custoMedio / (1 + d.esgoto / 100);
      resto = Math.max(d.medio - d.minimoM3, 0);
      h += linha('Água pelo consumo normal', d.minimoValor
          ? 'mínimo de ' + reais(d.minimoValor) + ' até ' + num(d.minimoM3, 2) + ' m³ + ' + num(resto, 2) + ' m³ × ' + preco(d.preco)
          : num(d.medio, 2) + ' m³ × ' + preco(d.preco), reais(base))
        + linha('Esgoto sobre o esperado', num(d.esgoto, 2) + '% de ' + reais(base), reais(r.custoMedio - base));
    }
    return h + linha(d.tipo === 'energia' ? 'Iluminação pública e outros valores fixos' : 'Outros valores fixos', d.fixos ? 'informado por você' : 'não informado', reais(d.fixos))
      + linha('Conta esperada (total)', 'soma dos itens acima', reais(r.esperado), 'destaque');
  }
  var NOMES_MOTIVO = { consumo: 'só a parte ligada ao consumo, como você respondeu', valor: 'só a parte que o consumo não explica, como você respondeu', 'nao-sei': 'toda a diferença, porque você não sabe onde está o erro' };
  function linhasConta(d, c, r, un, titulo) {
    return (titulo ? '<tr class="grupo"><td colspan="3">' + titulo + '</td></tr>' : '')
      + linha('Consumo da conta', 'informado por você', num(c.consumo, 2) + ' ' + un)
      + linha('Consumo acima do normal', c.excesso > 0 ? num(c.aumentoPct, 0) + '% a mais que o seu normal' : 'não passou do seu normal', num(c.excesso, 2) + ' ' + un)
      + (c.estimado !== null ? linha('Quanto esse consumo deveria custar', 'mesmo preço, com o consumo que veio na conta', reais(c.estimado)) : '')
      + linha('Valor cobrado', 'informado por você', reais(c.cobrado))
      + linha('Diferença para a conta esperada', c.cobrado < r.esperado ? 'a conta não passou do esperado' : reais(c.cobrado) + ' − ' + reais(r.esperado), reais(c.diferenca), 'destaque')
      + linha('· parte ligada ao consumo', 'só é indevida se o consumo registrado estiver errado', reais(c.parte))
      + linha('· parte que o consumo não explica', 'tarifa, multa, serviço ou outro item a conferir', reais(c.outros))
      + linha('Diferença a conferir', NOMES_MOTIVO[d.motivo], reais(c.contestado), 'destaque')
      + (c.prazo && c.prazo.situacao === 'passou' ? linha('Prazo desta conta', 'paga há mais de 10 anos: fora da estimativa de devolução', 'pode ter passado') : '');
  }
  function textoPrazo(d) {
    var base = d.tipo === 'energia'
      ? 'Para conta de energia, a ANEEL hoje aplica o prazo de 10 anos por causa de uma decisão judicial (Despacho 2.006/2024), que ainda pode mudar.'
      : 'Para conta de água e esgoto, o STJ definiu o prazo de 10 anos para pedir na Justiça a devolução do que foi pago a mais (Tema 932 e Súmula 412).';
    var p = d.prazo;
    if (!p) return base + ' Como regra, contas pagas há mais tempo que isso podem estar prescritas.';
    if (p.situacao === 'passou') return base + ' Pela data que você informou, o prazo da conta mais antiga <strong>pode já ter passado em ' + p.limite + '</strong>. As contas mais novas têm prazo próprio.';
    if (p.situacao === 'mes') return base + ' <strong>Atenção:</strong> pela data que você informou, o prazo da conta mais antiga <strong>termina neste mês (' + p.limite + ') e pode já ter passado</strong>, conforme o dia do pagamento.';
    if (p.situacao === 'perto') return base + ' <strong>Atenção:</strong> pela data que você informou, o prazo da conta mais antiga <strong>pode terminar em ' + p.limite + '</strong>.';
    return base + ' Pela data que você informou, o prazo da conta mais antiga iria até <strong>' + p.limite + '</strong>, aproximadamente.';
  }
  function blocoLei(d, r) {
    var energia = d.tipo === 'energia';
    return '<div class="lei"><strong>O que diz a lei.</strong> O Código de Defesa do Consumidor (art. 42, parágrafo único) prevê a devolução em dobro do que foi pago por cobrança indevida, com correção e juros, salvo engano justificável da empresa. Em 2026, no Tema 929, o STJ definiu que o consumidor não precisa provar má-fé: a devolução em dobro cabe quando a cobrança contraria a boa-fé.'
      + (energia ? '<br><br>Na energia existe ainda uma regra da ANEEL (Resolução 1.000/2021, art. 323): se o erro foi da distribuidora, o valor pago a mais volta em dobro, mesmo sem culpa dela, corrigido pelo IPCA e com juros de 1% ao mês. A devolução só é simples se a distribuidora comprovar que a causa foi exclusivamente do consumidor ou de um terceiro sem ligação com ela. No caso de terceiro, ela também precisa provar que tomou medidas para evitar o problema (§ 3º).' : '')
      + '<br><br><strong>Isso só vale se a cobrança estiver errada.</strong> Consumo alto, sozinho, não prova erro.</div>'
      + '<div class="lei"><strong>Prazo.</strong> ' + (r.pago > 0 || r.vencido > 0 ? textoPrazo(d) : 'Se a conta ainda não foi paga, reclame antes do vencimento. Só deixar de pagar pode levar a multa e corte: pergunte no protocolo como fica o vencimento enquanto a reclamação é analisada.')
      + (r.pago > 0 && r.aberto > 0 ? ' Nas contas ainda não pagas, reclame antes do vencimento e pergunte no protocolo como fica a cobrança durante a análise.' : '') + '</div>';
  }
  function analise(d, r, t) {
    var maior = Math.max.apply(null, r.contas.map(function (c) { return c.aumentoPct; })), s = [];
    if (maior >= 50) {
      s.push('Seu consumo subiu <strong>' + num(maior, 0) + '%</strong>' + (r.contas.length > 1 ? ' na conta mais alta' : '') + '. Se nada mudou na casa, vale conferir a leitura do medidor, um possível defeito nele e se os meses anteriores foram cobrados por média e acertados agora.');
      s.push(d.tipo === 'agua'
        ? 'Verifique também se há vazamento dentro do imóvel: feche tudo e veja se o hidrômetro continua girando. O vazamento interno costuma ser responsabilidade do morador.'
        : 'Verifique também aparelhos novos, ar-condicionado, chuveiro elétrico e fuga de energia na instalação: desligue tudo e veja se o medidor continua contando.');
    } else if (maior > 0) s.push('Seu consumo subiu <strong>' + num(maior, 0) + '%</strong>. Uma variação assim pode ser normal, por calor, visitas ou mais dias entre uma leitura e outra.');
    else s.push('O consumo dessa conta <strong>não passou do seu normal</strong>.');
    if (r.outros > 0) s.push('Há <strong>' + reais(r.outros) + '</strong> que o aumento do consumo não explica. Confira na conta: ' + (d.tipo === 'energia' ? 'iluminação pública, ' : '') + 'multa, juros, parcelamento, reajuste, tarifa mínima'
      + (d.tipo === 'agua' ? ' ou a faixa mais cara de consumo: na água, quanto mais se gasta, mais caro costuma ficar o m³, e essa cobrança por faixas é permitida.' : ' ou impostos não informados.'));
    if (d.tipo === 'agua' && r.temPreco) s.push('A calculadora usa um preço só por m³. Se a sua empresa cobra por faixas, compare com a tabela de tarifas dela antes de concluir que há erro.');
    if (r.temPreco && r.contas.some(function (c) { return c.cobrado < c.estimado * 0.8; })) s.push('<strong>Confira os números:</strong> o valor cobrado é bem menor do que esse consumo custaria pelo preço informado. Pode haver desconto, como a tarifa social, ou algum dado trocado.');
    return s.map(function (x) { return '<p class="calc-res-obs">' + x + '</p>'; }).join('');
  }
  function resumoWhats(d, r, t) {
    return 'Olá, Dr. Gabriel! Usei a calculadora de conta de ' + (d.tipo === 'agua' ? 'água' : 'energia') + ' do site.\n'
      + '- Consumo normal: ' + num(d.medio, 2) + ' ' + t.un + '\n'
      + '- Consumo da conta que veio alta: ' + num(r.contas[0].consumo, 2) + ' ' + t.un + '\n'
      + '- Valor cobrado: ' + reais(r.contas[0].cobrado) + ' (esperado: ' + reais(r.esperado) + ')\n'
      + '- Contas que vieram altas: ' + r.quantidade + '\n'
      + '- O que parece errado: ' + { consumo: 'o consumo registrado', valor: 'o valor cobrado', 'nao-sei': 'não sei' }[d.motivo] + '\n'
      + '- Diferença a conferir: ' + reais(r.contestado) + (r.pago > 0 ? ' (já paguei: ' + reais(r.pago) + ')' : ' (ainda não paguei)') + '\n'
      + 'Gostaria de falar com o especialista sobre o meu caso.';
  }

  function esconderResultado(p) {
    $(p + '-resultado').style.display = 'none';
    $(p + '-resultado').innerHTML = '';
    delete mensagens[p];
  }

  function calcular(p, exemplo) {
    limparErros(p);
    ajustarCampos(p);
    var d = ler(p);
    if (!d) return;
    var t = TIPOS[p], r = calcularConta(d);
    var rotulo, valor, obs, varias0 = r.contas.length > 1;
    if (r.contestado > 0) {
      rotulo = 'Diferença a conferir';
      valor = r.contestado;
      obs = d.motivo === 'consumo'
        ? 'É quanto a mais veio por causa do consumo. Só é cobrança indevida se a leitura ou o medidor estiverem errados.'
        : d.motivo === 'valor' ? 'É a parte do aumento que o seu consumo não explica. Confira na conta de onde saiu esse valor.'
        : 'É quanto ' + (varias0 ? 'as contas vieram' : 'a conta veio') + ' acima do esperado. Uma parte pode ser consumo de verdade: confira a leitura e os itens da conta.';
    } else if (r.diferenca > 0) {
      rotulo = 'Diferença em outra parte da conta';
      valor = r.diferenca;
      obs = d.motivo === 'consumo' ? 'O aumento não veio do consumo. Confira os outros itens da conta e, se quiser, mude a resposta sobre o que parece errado.' : 'O aumento é todo explicado pelo consumo registrado. Se você acha que a leitura está errada, mude a resposta sobre o que parece errado.';
    } else {
      rotulo = 'Diferença a conferir';
      valor = 0;
      obs = 'Pelos dados informados, a conta não passou do esperado para o seu consumo normal. Confira se os números estão certos.';
    }
    var varias = r.contas.length > 1;
    var html = (exemplo ? '<div class="exemplo"><strong>Isto é um exemplo</strong>, com números inventados. <button type="button" class="go-sec" data-voltar="' + p + '">Preencher com os meus dados</button></div>' : '')
      + '<div class="res-head"><span>' + rotulo + '</span><strong>' + reais(valor) + '</strong><p>' + obs + '</p></div>'
      + '<h3 class="res-title">Entenda o resultado</h3>' + analise(d, r, t)
      + '<div class="mod-cta"><a class="btn" href="' + WA + '" data-whats="' + p + '" target="_blank" rel="noopener">Falar com o especialista</a></div>'
      + '<h3 class="res-title">Conta passo a passo</h3>'
      + '<table class="tab"><thead><tr><th>Item</th><th>Como chegamos</th><th class="val">Valor</th></tr></thead><tbody>'
      + linha('Seu consumo em um mês normal', 'informado por você', num(d.medio, 2) + ' ' + t.un)
      + linhasEsperado(d, r, t.un)
      + r.contas.map(function (c, i) {
          return linhasConta(d, c, r, t.un, varias ? 'Conta ' + (i + 1) + (c.pagou ? ' · já paga' : ' · não paga') : '');
        }).join('')
      + (varias ? '<tr class="grupo"><td colspan="3">Soma das ' + r.quantidade + ' contas</td></tr>' : '')
      + linha('Total a conferir', r.quantidade + (r.quantidade > 1 ? ' contas' : ' conta'), reais(r.contestado), 'destaque')
      + (r.vencido > 0 ? linha('Contas pagas há mais de 10 anos', 'o prazo pode ter passado: não entram na devolução abaixo', reais(r.vencido)) : '')
      + (r.pago > 0
        ? linha('Se a cobrança estiver errada: devolução simples', 'a diferença já paga', reais(r.simples), 'tot')
          + linha('Se a cobrança estiver errada: devolução em dobro', reais(r.simples) + ' × 2, sem correção e juros', reais(r.dobro), 'tot')
        : '')
      + (r.aberto > 0 ? linha('Valor a questionar antes de pagar', 'contas ainda não pagas', reais(r.aberto), 'tot') : '')
      + (r.projecao > 0 ? linha('Projeção das outras ' + d.repetidas + ' contas', 'se todas forem iguais à primeira. Não está no total', reais(r.projecao)) : '')
      + '</tbody></table>'
      + blocoLei(d, r)
      + '<p class="calc-res-obs">Estimativa simplificada. Pode não refletir faixas de consumo, tarifa social, impostos, reajuste e bandeira de cada mês: todas as contas usam o mesmo preço. Confira os valores na fatura.</p>'
      + '<div class="mod-cta"><a class="btn" href="' + WA + '" data-whats="' + p + '" target="_blank" rel="noopener">Falar com o especialista</a>'
      + '<button class="btn-print" type="button" data-imprimir>Imprimir resumo</button></div>';
    var box = $(p + '-resultado');
    box.innerHTML = html;
    box.style.display = 'block';
    if (exemplo) delete mensagens[p]; // números inventados nunca vão para o WhatsApp
    else mensagens[p] = resumoWhats(d, r, t);
    box.focus({ preventScroll: true }); // leitor de tela vai para o resultado
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    contar(exemplo ? 'calculadora_exemplo' : t.evento);
  }

  /* ----- Campos que aparecem conforme as respostas ----- */
  function ajustarExtras(p) {
    var t = TIPOS[p], caixa = $(p + '-extras');
    var n = lerNumero($(p + '-contas').value);
    if (!(n >= 1)) return; // campo vazio enquanto a pessoa digita: mantém as linhas
    var querem = Math.max(Math.min(Math.floor(n), MAX_LINHAS) - 1, 0);
    while (caixa.children.length > querem) caixa.removeChild(caixa.lastChild);
    while (caixa.children.length < querem) {
      var i = caixa.children.length + 2, id = p + '-', bloco = document.createElement('fieldset');
      bloco.className = 'extra';
      bloco.innerHTML = '<legend>Conta ' + i + '</legend>'
        + '<div class="f"><label for="' + id + 'consumo-' + i + '">Consumo (' + t.un + ')</label><input id="' + id + 'consumo-' + i + '" inputmode="decimal" autocomplete="off" placeholder="Em branco = igual à primeira"></div>'
        + '<div class="f"><label for="' + id + 'valor-' + i + '">Valor cobrado (R$)</label><input id="' + id + 'valor-' + i + '" inputmode="decimal" autocomplete="off" placeholder="Em branco = igual à primeira"></div>'
        + '<div class="f"><label for="' + id + 'pago-' + i + '">Já pagou?</label><select id="' + id + 'pago-' + i + '"><option value="">Igual à primeira</option><option value="sim">Sim</option><option value="nao">Não</option></select></div>'
        + '<div class="f"><label for="' + id + 'quando-' + i + '">Mês em que pagou (opcional)</label><input id="' + id + 'quando-' + i + '" data-mes inputmode="numeric" maxlength="7" autocomplete="off" placeholder="Ex.: 03/2024"></div>';
      caixa.appendChild(bloco);
    }
    $(p + '-extras-aviso').hidden = n <= MAX_LINHAS;
  }
  function ajustarCampos(p) {
    ajustarExtras(p);
    var paga = $(p + '-pagou').value === 'sim'
      || [].some.call($(p + '-extras').querySelectorAll('select'), function (s) { return s.value === 'sim'; });
    $(p + '-quando-caixa').hidden = !paga;
    if (p === 'e') $('e-bandeira-caixa').hidden = $('e-cor').value !== 'outro';
  }

  /* ----- Exemplo, sem apagar o que a pessoa já digitou ----- */
  function campos(p) { return [].slice.call($('mod-' + TIPOS[p].tipo).querySelectorAll('input[id],select[id]')); }
  function tirarFoto(p) { return campos(p).map(function (c) { return [c.id, c.value]; }); }
  function aplicarFoto(p, foto) {
    campos(p).forEach(function (c) { c.value = c.id === p + '-contas' ? '1' : c.tagName === 'SELECT' ? c.options[0].value : ''; });
    // Duas passadas: a primeira cria as linhas das contas extras, a segunda preenche.
    for (var v = 0; v < 2; v++) {
      foto.forEach(function (x) { if ($(x[0])) $(x[0]).value = x[1]; });
      ajustarCampos(p);
    }
  }
  var EXEMPLOS = {
    e: [['e-motivo', 'consumo'], ['e-medio', '200'], ['e-questionado', '450'], ['e-cobrado', '452,50'], ['e-tarifa', '0,95'], ['e-fixos', '25,00'], ['e-pagou', 'sim'], ['e-contas', '1']],
    a: [['a-motivo', 'consumo'], ['a-medio', '12'], ['a-questionado', '35'], ['a-cobrado', '603,00'], ['a-tarifa', '10,00'], ['a-esgoto', '80'], ['a-minimo', '45,00'], ['a-minimo-m3', '6'], ['a-pagou', 'sim'], ['a-contas', '1']]
  };

  /* ----- Média de consumo ----- */
  function usarMedia(p) {
    var soma = 0, n = 0, ruim = null;
    $(p + '-meses').querySelectorAll('input').forEach(function (c) {
      var v = lerNumero(c.value);
      if (v === null) return;
      if (isNaN(v) || v < 0) ruim = ruim || c; else { soma += v; n++; }
    });
    var aviso = $(p + '-media-aviso');
    if (ruim) { aviso.textContent = 'Confira os números: use só números.'; ruim.focus(); return; }
    if (!n) { aviso.textContent = 'Preencha pelo menos um mês.'; return; }
    $(p + '-medio').value = num(soma / n, 2).replace(/\./g, '');
    aviso.textContent = 'Média de ' + n + (n > 1 ? ' meses' : ' mês') + ': ' + num(soma / n, 2) + ' ' + TIPOS[p].un + '. Já preenchemos para você.';
    limparErros(p);
    esconderResultado(p);
  }

  /* ----- WhatsApp: o link fica sem os dados, que só entram na hora do toque ----- */
  function abrirWhats(ev, p) {
    var msg = mensagens[p];
    if (!msg) return; // sem resultado: segue o link comum
    ev.preventDefault();
    var url = WA + '?text=' + encodeURIComponent(msg);
    var nova = window.open(url, '_blank');
    if (nova) nova.opener = null;
    else window.location.href = url;
  }

  /* ----- Abas ----- */
  function abaAtual() { return $('mod-agua').hidden ? 'e' : 'a'; }
  function ativarAba(qual) {
    ['energia', 'agua'].forEach(function (x) {
      var on = x === qual;
      $('mod-' + x).hidden = !on;
      $('mod-' + x).classList.toggle('is-active', on);
      $('tab-' + x).classList.toggle('is-active', on);
      $('tab-' + x).setAttribute('aria-selected', String(on));
      $('tab-' + x).tabIndex = on ? 0 : -1;
    });
  }
  ['energia', 'agua'].forEach(function (x, i, todas) {
    $('tab-' + x).addEventListener('click', function () {
      ativarAba(x);
      if (history.replaceState) history.replaceState(null, '', '#' + x);
    });
    $('tab-' + x).addEventListener('keydown', function (ev) {
      if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;
      var outra = todas[1 - i];
      ativarAba(outra);
      $('tab-' + outra).focus();
    });
  });
  function abaDoEndereco() {
    var h = location.hash.slice(1);
    if (h === 'agua' || h === 'energia') ativarAba(h);
  }
  window.addEventListener('hashchange', abaDoEndereco);
  abaDoEndereco();

  ['e', 'a'].forEach(function (p) {
    var form = $('mod-' + TIPOS[p].tipo).querySelector('form');
    form.addEventListener('submit', function (ev) { ev.preventDefault(); delete guardado[p]; calcular(p, false); });
    // Mudou algum dado: some o resultado antigo, para ninguém ler nem enviar número velho.
    function mudou(ev) {
      if (ev.target.closest('.media')) return;
      ajustarCampos(p);
      esconderResultado(p);
      limparErros(p);
    }
    form.addEventListener('input', mudou);
    form.addEventListener('input', function (ev) {
      var c = ev.target;
      if (c.id !== p + '-quando' && !c.hasAttribute('data-mes')) return;
      var n = c.value.replace(/\D/g, '').slice(0, 6);
      c.value = n.length > 2 ? n.slice(0, 2) + '/' + n.slice(2) : n;
    });
    $(p + '-usar-media').addEventListener('click', function () { usarMedia(p); });
    $(p + '-exemplo').addEventListener('click', function () {
      if (!guardado[p]) guardado[p] = tirarFoto(p);
      aplicarFoto(p, EXEMPLOS[p]);
      calcular(p, true);
    });
    $(p + '-resultado').addEventListener('click', function (ev) {
      if (ev.target.closest('[data-voltar]')) {
        aplicarFoto(p, guardado[p] || []);
        delete guardado[p];
        esconderResultado(p);
        $(p + '-medio').focus();
      } else if (ev.target.closest('[data-imprimir]')) window.print();
      else if (ev.target.closest('[data-whats]')) abrirWhats(ev, p);
    });
    ajustarCampos(p); // o navegador pode devolver o formulário preenchido ao voltar
  });
  $('cta-final').addEventListener('click', function (ev) { abrirWhats(ev, abaAtual()); });
}

/* ===================== Estilos ===================== */

const CSS_AE = `
.calc-notice{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:8px;padding:14px 18px;margin:20px 0 18px;font-size:15px;line-height:1.58;color:#34423a}
.calc-notice strong{color:var(--ink)}
.calc-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:20px 0 0}
.calc-tab{border:1px solid var(--border);background:var(--card);color:var(--ink);font:600 17px var(--serif);letter-spacing:.01em;border-radius:8px;padding:13px 10px;cursor:pointer;text-align:center;transition:background .18s,color .18s,border-color .18s;min-height:48px}
.calc-tab:hover{border-color:var(--gold);color:var(--green);background:#fbf9f4}
.calc-tab.is-active{background:var(--ink);color:#f8f4ea;border-color:var(--ink)}
.calc-tab:focus-visible,.calc summary:focus-visible,.go:focus-visible,.go-sec:focus-visible,.btn-print:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.calc{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:24px;margin:14px 0 26px}
.calc [hidden]{display:none!important}
.calc h2{font-family:var(--serif);color:var(--ink);font-size:30px;line-height:1.15;margin:0 0 4px}
.calc .sub{font-size:15px;color:var(--muted);margin:0 0 18px;line-height:1.5}
.f{margin:0 0 18px}
.f label{display:block;font-size:16px;font-weight:600;line-height:1.35;color:var(--ink);margin-bottom:6px}
.f small{display:block;font-size:14px;color:#55625a;margin-top:6px;line-height:1.45}
.f input,.f select{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:11px 12px;border:1px solid #8d968f;border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.f input:focus,.f select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
.f [aria-invalid]{border:2px solid #a3341f;background:#fdf1ee}
.calc details{border:1px solid var(--border);border-radius:8px;margin:0 0 18px;background:#fbf9f4}
.calc summary{cursor:pointer;font-size:15.5px;font-weight:600;line-height:1.35;color:var(--green);padding:14px;min-height:20px}
.calc details>div{padding:4px 14px 14px}
.calc details p{font-size:14.5px;line-height:1.5;color:#34423a;margin:0 0 14px}
.calc .extra{border:1px solid var(--border);border-radius:8px;margin:0 0 18px;padding:12px 14px 0;min-width:0}
.calc .extra legend{font-family:var(--serif);font-size:19px;font-weight:700;color:var(--ink);padding:0 6px}
.acoes{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}
.go{flex:1 1 220px;border:0;cursor:pointer;font:600 17px var(--sans);background:var(--green);color:#fff;border-radius:5px;padding:14px 20px;min-height:52px;transition:background .18s}
.go:hover{background:var(--ink)}
.go-sec{flex:0 1 auto;border:1px solid var(--green);cursor:pointer;font:600 15px var(--sans);background:transparent;color:var(--green);border-radius:5px;padding:12px 18px;min-height:48px;transition:background .18s,color .18s}
.go-sec:hover{background:var(--wash);color:var(--ink)}
.err{color:#a3341f;background:#fdf1ee;border:1px solid #ecc6bc;border-radius:6px;padding:11px 14px;font-size:15px;line-height:1.45;margin:14px 0 0;display:none}
.calc-res{display:none;outline:0;margin-top:26px;scroll-margin-top:90px}
.exemplo{background:#fbf6e9;border:1px dashed var(--gold);border-radius:8px;padding:14px;margin:0 0 14px;font-size:15px;line-height:1.5;color:var(--ink)}
.exemplo .go-sec{display:block;margin-top:10px}
.res-head{background:var(--ink);color:var(--paper);border-radius:8px;padding:20px 22px}
.res-head span{display:block;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#dfbb78}
.res-head strong{display:block;font-family:var(--serif);font-size:40px;font-weight:700;color:#fff;line-height:1.15;margin:4px 0 6px}
.res-head p{margin:0;font-size:15px;color:#e4dfd3;line-height:1.5}
.res-title{font-family:var(--serif);color:var(--ink);font-size:23px;font-weight:700;margin:20px 0 6px}
.tab{width:100%;border-collapse:collapse;font-size:15px;margin:6px 0 12px}
.tab th,.tab td{border-bottom:1px solid var(--border);padding:10px 6px;vertical-align:top;line-height:1.45;color:var(--ink);text-align:left}
.tab th{font-family:var(--serif);font-size:16px;color:var(--green);background:#fbf9f4}
.tab td.mem{color:#55625a;font-size:14px}
.tab td.val,.tab th.val{text-align:right;white-space:nowrap;font-weight:600;color:var(--ink);padding-left:12px;font-variant-numeric:tabular-nums}
.tab tr.destaque td{background:#f7f3ea;color:var(--ink);font-weight:600}
.tab tr.grupo td{background:var(--green);color:#fff;font-weight:600}
.tab tr.tot td{border-top:2px solid var(--ink);border-bottom:0;font-weight:700;font-size:16px;padding:13px 6px;background:#f4efe4;color:var(--ink)}
.lei{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:0 8px 8px 0;padding:14px 18px;margin:16px 0;font-size:15px;line-height:1.58;color:#26312c}
.lei strong{color:var(--ink)}
.calc-res-obs{font-size:15px;color:#34423a;margin:10px 0 0;line-height:1.55}
.mod-cta{margin:18px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.mod-cta .btn{display:inline-block;background:var(--green);color:#fff;font-weight:600;border-radius:5px;font-size:17px;padding:14px 22px;min-height:52px;box-sizing:border-box;text-align:center}
.mod-cta .btn:hover{background:#22513d}
.btn-print{background:transparent;border:1px solid var(--border);color:var(--ink);font:600 15px var(--sans);padding:12px 16px;border-radius:5px;cursor:pointer;min-height:48px}
.btn-print:hover{border-color:var(--gold);color:var(--green)}
.calc-cross{border-top:1px solid var(--border);margin:28px 0 18px;padding-top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;font-size:15px}
.calc-cross span{font-family:var(--serif);font-size:19px;font-weight:700;color:var(--ink)}
.calc-cross a{color:var(--green);font-weight:600;border-bottom:1px solid var(--gold);padding:8px 0 2px}
.calc-cross a:hover{color:var(--gold-d)}
.hero{padding-bottom:0}.hero .lead{margin-bottom:0}
@media(max-width:640px){
  .tab thead{display:none}
  .tab tr{display:block;border-bottom:1px solid var(--border);padding:8px 0}
  .tab td{display:block;border:0;padding:2px 6px}
  .tab tr.tot td{border:0;padding:3px 6px}
  .tab tr.grupo td{padding:8px}
  .tab td.val{text-align:left;padding-left:6px;margin-top:2px;font-size:17px}
  .calc{padding:18px 15px}
  .calc h2{font-size:26px}
  .res-head strong{font-size:34px}
  .hero h1{font-size:32px}
  .hero .lead{font-size:16px}
  .mod-cta .btn,.btn-print,.acoes .go-sec{width:100%}
}
@media print{.gc-header,.gc-mob-drawer,.calc-tabs,.calc form,.calc-notice,.exemplo,.mod-cta,.cta,.author,.calc-cross,.content,footer,.crumbs{display:none!important}.calc{border:0;padding:0}.tab tr{break-inside:avoid}}
`;

/* ===================== HTML ===================== */

function scriptAguaEnergia(whatsapp) {
  const funcoes = [lerNumero, centavos, custoConsumo, calcularConta, prazoDezAnos, cliente].map(String).join('\n');
  return `<script>
(function(){
"use strict";
var BANDEIRAS = ${JSON.stringify(BANDEIRAS)};
${funcoes}
cliente(${JSON.stringify(whatsapp)});
})();
</script>`;
}

const campo = (id, rotulo, exemplo, ajuda = '', attrs = 'inputmode="decimal"') => `
          <div class="f">
            <label for="${id}">${rotulo}</label>
            <input id="${id}" ${attrs} autocomplete="off" placeholder="Ex.: ${exemplo}"${ajuda ? ` aria-describedby="${id}-ajuda"` : ''}>
            ${ajuda ? `<small id="${id}-ajuda">${ajuda}</small>` : ''}
          </div>`;

const selecao = (id, rotulo, opcoes, ajuda = '') => `
          <div class="f">
            <label for="${id}">${rotulo}</label>
            <select id="${id}"${ajuda ? ` aria-describedby="${id}-ajuda"` : ''}>${opcoes.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>
            ${ajuda ? `<small id="${id}-ajuda">${ajuda}</small>` : ''}
          </div>`;

const media = (p, un) => `
          <details class="media">
            <summary>Não sei meu consumo normal: calcular a média</summary>
            <div id="${p}-meses">
              <p>Copie o consumo de alguns meses normais. <strong>Não inclua a conta que veio alta</strong>, porque ela puxa a média para cima.</p>${[1, 2, 3, 4, 5, 6].map((i) => `
              <div class="f"><label for="${p}-mes-${i}">Mês ${i} (${un})</label><input id="${p}-mes-${i}" inputmode="decimal" autocomplete="off"></div>`).join('')}
              <button class="go-sec" type="button" id="${p}-usar-media">Usar esta média</button>
              <p id="${p}-media-aviso" role="status" style="margin:12px 0 0"></p>
            </div>
          </details>`;

// Perguntas do fim, iguais nas duas abas.
const fim = (p) => `${selecao(`${p}-pagou`, 'Você já pagou essa conta?', [['', 'Escolha uma opção'], ['sim', 'Sim, já paguei'], ['nao', 'Não, ainda não paguei']])}${campo(`${p}-contas`, 'Quantas contas vieram altas assim?', '1', 'Se foi mais de uma, vamos perguntar o consumo e o valor de cada uma.', 'inputmode="numeric" value="1"')}
          <div id="${p}-extras"></div>
          <p class="sub" id="${p}-extras-aviso" hidden>Você pode detalhar até 12 contas. As demais aparecem só como projeção, fora do total.</p>
          <div id="${p}-quando-caixa" hidden>${campo(`${p}-quando`, 'Em que mês você pagou essa conta? (opcional)', '03/2024', 'Mês e ano. Serve para estimar o prazo para pedir a devolução.', 'inputmode="numeric" maxlength="7"')}
          </div>
          <div class="acoes">
            <button class="go" id="${p}-calcular" type="submit">Calcular estimativa</button>
            <button class="go-sec" id="${p}-exemplo" type="button">Ver um exemplo</button>
          </div>
        </form>
        <div class="err" id="${p}-erro" role="alert"></div>
        <div class="calc-res" id="${p}-resultado" role="region" tabindex="-1" aria-label="Resultado da estimativa"></div>`;

const reaisKwh = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 5 });

export function paginaCalculadoraAguaEnergia({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }) {
  const url = `${SITE_URL}/${CALC_AGUA_ENERGIA_SLUG}/`;
  const titulo = 'Calculadora de Conta de Água e Energia — cobrança indevida (estimativa)';
  const descricao = 'Estime quanto a conta de água ou energia veio acima do seu consumo normal, veja quanto pode ser devolvido se houver erro, onde reclamar e qual é o prazo.';
  const waGeral = `${SITE.whatsapp}?text=${encodeURIComponent('Olá, Dr. Gabriel! Vim pela calculadora de conta de água e energia do site e gostaria de analisar o meu caso.')}`;
  const atualizado = CALC_AGUA_ENERGIA_ATUALIZADO.split('-').reverse().join('/');

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora de Conta de Água e Energia', url, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', dateModified: CALC_AGUA_ENERGIA_ATUALIZADO, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: SITE.autor } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: `${SITE_URL}/ferramentas/` }, { '@type': 'ListItem', position: 3, name: 'Conta de água e energia', item: url }] },
  ];

  return `${head({ titulo: `${titulo} | ${SITE.nome}`, descricao, url, imagem: `${SITE_URL}/${CALC_AGUA_ENERGIA_SLUG}/capa.png`, jsonld, extra: `<style>${CSS_AE.replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › Conta de água e energia</nav>
  <header class="hero">
    <span class="tag">Direito do Consumidor</span>
    <h1>Calculadora de conta de água e energia</h1>
    <p class="lead">Sua conta veio muito acima do normal? Com a conta na mão, estime a diferença e veja o que fazer.</p>
  </header>

  <div class="layout">
    <div class="calc-tabs" role="tablist" aria-label="Tipo de conta">
      <button type="button" class="calc-tab is-active" id="tab-energia" role="tab" aria-selected="true" aria-controls="mod-energia">Energia</button>
      <button type="button" class="calc-tab" id="tab-agua" role="tab" aria-selected="false" aria-controls="mod-agua" tabindex="-1">Água</button>
    </div>

    <section class="calc" aria-label="Calculadora de conta de água e energia">
      <noscript><p class="sub">Para calcular, ative o JavaScript do seu navegador. As orientações sobre onde reclamar estão logo abaixo.</p></noscript>

      <!-- ENERGIA -->
      <div class="calc-panel is-active" id="mod-energia" role="tabpanel" aria-labelledby="tab-energia">
        <h2>Conta de energia</h2>
        <p class="sub">Vamos comparar a conta que veio alta com o seu consumo normal.</p>
        <form novalidate>${selecao('e-motivo', 'O que parece errado na conta?', [['', 'Escolha uma opção'], ['consumo', 'O consumo: não gastei tudo isso'], ['valor', 'O valor: o consumo está certo, mas cobraram demais'], ['nao-sei', 'Não sei']], 'Gastar mais, sozinho, não é erro da empresa. A resposta define qual parte da diferença entra na conta.')}${campo('e-medio', 'Qual é o seu consumo em um mês normal? (kWh)', '200', 'Veja o histórico de consumo impresso na conta.')}${media('e', 'kWh')}${campo('e-questionado', 'Qual consumo veio na conta alta? (kWh)', '450')}${campo('e-cobrado', 'Qual foi o valor total dessa conta? (R$)', '520,00')}${campo('e-tarifa', 'Qual é o preço do kWh? (R$)', '0,95', 'Na conta, procure "preço unitário com tributos". Se houver duas linhas de consumo (TE e TUSD), some as duas. Não achou? Responda a próxima pergunta.')}${campo('e-normal', 'Quanto costuma vir a conta em um mês normal? (R$, opcional)', '215,00', 'Se você souber, a estimativa fica mais próxima, porque já considera impostos e valores fixos.')}
          <details>
            <summary>Deixar a estimativa mais precisa (opcional)</summary>
            <div>${selecao('e-cor', 'Qual era a bandeira da conta alta?', [
              ['verde', 'Verde ou não sei (sem adicional)'],
              ['amarela', `Amarela (R$ ${reaisKwh(BANDEIRAS.amarela)} por kWh)`],
              ['vermelha1', `Vermelha 1 (R$ ${reaisKwh(BANDEIRAS.vermelha1)} por kWh)`],
              ['vermelha2', `Vermelha 2 (R$ ${reaisKwh(BANDEIRAS.vermelha2)} por kWh)`],
              ['outro', 'Digitar o valor da minha conta'],
            ], `Valores da ANEEL sem tributos, conferidos em ${atualizado}. Em contas antigas, o valor pode ser outro.`)}
              <div id="e-bandeira-caixa" hidden>${campo('e-bandeira', 'Adicional da bandeira por kWh (R$)', '0,01885', 'Se a conta mostrar o valor por 100 kWh, divida por 100.')}
              </div>${campo('e-fixos', 'Iluminação pública e outros valores fixos (R$)', '25,00', 'Some o que não depende do consumo: iluminação pública, parcelamento, multa, seguro.')}${campo('e-impostos', 'Impostos embutidos no preço (%)', '25', 'Só preencha se o preço do kWh que você digitou for sem tributos. Some ICMS, PIS e Cofins.')}${selecao('e-ligacao', 'Qual é o tipo de ligação?', [
              ['', 'Não sei'], ['30', 'Monofásica (mínimo de 30 kWh)'], ['50', 'Bifásica (mínimo de 50 kWh)'], ['100', 'Trifásica (mínimo de 100 kWh)'],
            ], 'Vem escrito na conta. Importa quando o consumo é baixo, porque existe um mínimo cobrado. Bifásica com só 2 fios: escolha monofásica.')}
            </div>
          </details>${selecao('e-social', 'Você tem Tarifa Social de Energia?', [['nao', 'Não ou não sei'], ['sim', 'Sim']], 'Se tiver, a conta é feita com o valor que você costuma pagar, porque o desconto muda conforme a faixa de consumo.')}${fim('e')}
      </div>

      <!-- ÁGUA -->
      <div class="calc-panel" id="mod-agua" role="tabpanel" aria-labelledby="tab-agua" hidden>
        <h2>Conta de água</h2>
        <p class="sub">Vamos comparar a conta que veio alta com o seu consumo normal.</p>
        <form novalidate>${selecao('a-motivo', 'O que parece errado na conta?', [['', 'Escolha uma opção'], ['consumo', 'O consumo: não gastei tudo isso'], ['valor', 'O valor: o consumo está certo, mas cobraram demais'], ['nao-sei', 'Não sei']], 'Gastar mais, sozinho, não é erro da empresa. A resposta define qual parte da diferença entra na conta.')}${campo('a-medio', 'Qual é o seu consumo em um mês normal? (m³)', '12', 'Veja o histórico de consumo impresso na conta.')}${media('a', 'm³')}${campo('a-questionado', 'Qual consumo veio na conta alta? (m³)', '35')}${campo('a-cobrado', 'Qual foi o valor total dessa conta? (R$)', '420,00')}${campo('a-tarifa', 'Qual é o preço do m³ de água? (R$)', '9,50', 'Use o preço da faixa em que o seu consumo normal costuma ficar. Não achou? Responda a próxima pergunta.')}${campo('a-normal', 'Quanto costuma vir a conta em um mês normal? (R$, opcional)', '130,00', 'Se você souber, a estimativa fica mais próxima, porque já considera tarifa mínima, faixas e esgoto.')}
          <details>
            <summary>Deixar a estimativa mais precisa (opcional)</summary>
            <div>${campo('a-esgoto', 'Esgoto (% sobre o valor da água)', '80', 'Se não houver cobrança de esgoto, deixe em branco.')}${campo('a-minimo', 'Tarifa mínima de água (R$)', '46,54', 'Valor fixo cobrado mesmo de quem gasta pouco.')}${campo('a-minimo-m3', 'Quantos m³ a tarifa mínima inclui?', '6')}${campo('a-fixos', 'Outros valores fixos da conta (R$)', '10,00', 'Parcelamento, multa, serviços.')}
            </div>
          </details>${selecao('a-social', 'Você tem tarifa social de água?', [['nao', 'Não ou não sei'], ['sim', 'Sim']], 'Se tiver, a conta é feita com o valor que você costuma pagar, porque o desconto muda conforme a faixa de consumo.')}${fim('a')}
      </div>
    </section>

    <div class="calc-notice" role="note">
      <strong>Aviso importante:</strong> esta calculadora é uma <strong>estimativa informativa</strong>, feita com os dados que você informar. Ela não prova, sozinha, que a cobrança foi indevida, não substitui a análise das faturas e do histórico de consumo e <strong>não é promessa de devolução ou de valor</strong>.
    </div>

    <div class="content">
      <h2>Onde reclamar se a conta vier acima do normal</h2>
      <p>Separe as contas dos últimos meses, os comprovantes de pagamento e uma foto do medidor com a data. Depois, siga esta ordem:</p>
      <ol>
        <li><strong>Empresa de água ou de energia.</strong> Peça a revisão da conta e a verificação do medidor. Pergunte antes se há custo caso nenhum defeito seja encontrado. Anote o protocolo. Se não resolver, reclame na ouvidoria da própria empresa.</li>
        <li><strong>Agência reguladora.</strong> Na energia, é a <a href="https://www.gov.br/aneel/pt-br/consumidores/como-resolver" target="_blank" rel="noopener">ANEEL</a>. Na água e no esgoto, é a agência do estado ou do município: o nome costuma vir na conta.</li>
        <li><strong>Procon.</strong> O da sua cidade ou do estado recebe a reclamação e pode chamar a empresa para um acordo.</li>
        <li><strong><a href="https://www.reclameaqui.com.br/" target="_blank" rel="noopener">Reclame Aqui</a>.</strong> Conte o que aconteceu e informe o protocolo. A reclamação fica pública: não escreva CPF, endereço nem telefone.</li>
        <li><strong><a href="https://www.consumidor.gov.br/" target="_blank" rel="noopener">Consumidor.gov.br</a>.</strong> É a plataforma oficial do governo. Veja se a empresa está cadastrada. As cadastradas têm até 10 dias para responder.</li>
      </ol>
      <h2>Qual é o prazo para pedir o dinheiro de volta?</h2>
      <p>Como regra, o prazo para pedir a devolução do que foi pago a mais é de <strong>10 anos</strong>. Na água e no esgoto, foi o que definiu o STJ (Tema 932). Na energia, a ANEEL aplica hoje esse prazo por causa de uma decisão judicial (Despacho 2.006/2024), que ainda pode mudar. Mesmo com prazo longo, reclame logo: fica mais fácil conferir o medidor e reunir provas.</p>
      <p class="note">Conteúdo informativo, sem promessa de resultado. Atualizado em ${atualizado}.</p>
    </div>

    ${cardAutor()}
    <section class="cta">
      <h2>Precisa avaliar uma cobrança indevida?</h2>
      <p>O especialista Dr. Gabriel Costa analisa as suas faturas, o histórico de consumo e os protocolos para orientar o melhor caminho.</p>
      <a class="btn" id="cta-final" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a>
    </section>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas:</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      <a href="/calculadora-rescisao/">Calculadora trabalhista</a>
      <a href="/calculadora-beneficio-inss/">Simulador de aposentadoria</a>
      <a href="/simulador-bpc-deficiencia/">Simulador de deficiência (BPC)</a>
    </div>
  </div>
</main>
${rodape()}
${scriptAguaEnergia(SITE.whatsapp)}
</body>
</html>`;
}
