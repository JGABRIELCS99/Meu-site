// Página /calculadora-adicional-noturno/ — adicional noturno urbano, doméstico e rural, com hora reduzida,
// horas depois das 5h, descanso semanal, 13º, férias e FGTS.

import { campo } from './calculadora.mjs';
import { paginaFerramenta, opcoes, DINHEIRO, INTEIRO, FONTE } from './ferramenta-trabalhista.mjs';

export const CALC_NOTURNO_SLUG = 'calculadora-adicional-noturno';
export const CALC_NOTURNO_ATUALIZADO = '2026-12-29';

const PURO = `
  /* Horário noturno: CLT, art. 73; LC 150/2015, art. 14; Lei 5.889/1973, art. 7º (campo, sem hora reduzida). */
  var TIPOS = {
    urbano:    { ini: 22, fim: 5, pct: 20, reduzida: true,  nome: '22h às 5h' },
    domestico: { ini: 22, fim: 5, pct: 20, reduzida: true,  nome: '22h às 5h' },
    lavoura:   { ini: 21, fim: 5, pct: 25, reduzida: false, nome: '21h às 5h' },
    pecuaria:  { ini: 20, fim: 4, pct: 25, reduzida: false, nome: '20h às 4h' }
  };
  function minutos(s){ var m = /^(\\d{2}):(\\d{2})/.exec(String(s || '')); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; }
  function fmtHoras(min){ var m = Math.round(min), r = m % 60; return Math.floor(m / 60) + 'h' + (r ? String(r).padStart(2,'0') : ''); }

  /* Minutos dentro do horário noturno e, se a noite foi cumprida inteira, também os que vêm depois (Súmula 60, II, do TST). */
  function horasNoturnas(tipo, entrada, saida, pausa, escala12){
    var t = TIPOS[tipo], e = entrada, s = saida <= entrada ? saida + 1440 : saida, a = t.ini * 60, b = t.fim * 60 + 1440;
    function dentro(x, y){ return Math.max(0, Math.min(s, y) - Math.max(e, x)); }
    var noite = dentro(a, b) + dentro(a - 1440, b - 1440), inteira = e <= a && s >= b, fimNoite = e < b - 1440 ? b - 1440 : b;
    var depois = noite ? Math.max(0, s - Math.max(e, fimNoite)) : 0;
    var prorroga = t.reduzida && inteira && !escala12 ? depois : 0;
    var relogio = Math.max(0, noite + prorroga - pausa);
    return { jornada: s - e - pausa, noite: noite, inteira: inteira, depois: depois, prorroga: prorroga, relogio: relogio, horas: t.reduzida ? relogio / 52.5 : relogio / 60 };
  }

  function calcNoturno(inp){
    var t = TIPOS[inp.tipo], salario = +inp.salario || 0, base = r2(salario + Math.max(0, +inp.adicionais || 0)), alertas = [];
    if(salario <= 0) throw erro('Informe o salário bruto, por exemplo 2.200,00.', 'salario');
    var entrada = minutos(inp.entrada), saida = minutos(inp.saida), pausa = Math.max(0, +inp.pausa || 0), escala12 = !!inp.escala12;
    if(entrada === null) throw erro('Informe a hora em que você começava a trabalhar.', 'entrada');
    if(saida === null) throw erro('Informe a hora em que você terminava.', 'saida');
    if(entrada === saida) throw erro('A hora de entrada e a de saída não podem ser iguais.', 'saida');
    var hn = horasNoturnas(inp.tipo, entrada, saida, pausa, escala12);
    if(!hn.noite) throw erro('Esse horário não passa pelo período noturno, que vai das ' + t.nome + '.', 'entrada');
    if(pausa >= hn.noite) throw erro('A pausa informada é maior que o tempo trabalhado à noite. Informe só a pausa feita dentro do horário noturno, em minutos.', 'pausa');
    var pct = inp.pct === undefined || isNaN(inp.pct) ? t.pct : +inp.pct;
    if(pct < t.pct || pct > 200) throw erro('O adicional noturno não pode ser menor que ' + t.pct + '% nesse tipo de trabalho.', 'pct');
    var noites = +inp.noites || 0;
    if(!(noites > 0) || noites > 31 || noites % 1) throw erro('Informe quantas noites você trabalhava por mês, de 1 a 31.', 'noites');
    var meses = validarMeses(+inp.meses || 0, 'meses', alertas), fim = parseDataISO(inp.fim), recebido = Math.max(0, +inp.recebido || 0);
    if(!fim) throw erro('Confira a data final do período.', 'fim');
    var divisor = +inp.divisor || 0;
    if(divisor && (divisor < 60 || divisor > 220)) throw erro('O divisor é o total de horas do mês e fica, em regra, entre 60 e 220.', 'divisor');
    avisarPrescricao(fim, meses, inp.hoje, alertas);

    var horasMes = hn.horas * noites, periodo = 0, baseReflexo = 0, partes = dividirPeriodo(fim, meses);
    if(partes.length > 1) alertas.push('O período passa por mais de uma regra. A conta supõe um trabalho noturno parecido em todos os meses.');
    partes.forEach(function(p){
      if(divisor) p.divisor = divisor;
      p.valorHora = base / p.divisor;
      p.adicional = r2(p.valorHora * pct / 100 * horasMes);
      p.falta = r2(Math.max(0, p.adicional - recebido));
      /* 12x36: a remuneração mensal já abrange o descanso semanal (CLT, art. 59-A, parágrafo único). */
      p.dsr = escala12 ? 0 : r2(p.novo ? p.falta / 6 : p.falta / 25 * 5);
      p.mensal = r2(p.falta + p.dsr);
      p.total = r2(p.mensal * p.meses);
      periodo = r2(periodo + p.total);
      baseReflexo = r2(baseReflexo + (p.semReflexoDsr ? p.falta * p.meses : p.total));
    });
    var r = reflexos(periodo, baseReflexo);
    if(!periodo) alertas.push('O valor que você já recebe é igual ou maior que o estimado. Por esta conta, não aparece diferença.');
    if(t.reduzida && !hn.inteira && hn.depois > 0 && !escala12)
      alertas.push('Você não cumpria o horário noturno inteiro (das 22h às 5h) e passava das 5h. As ' + fmtHoras(hn.depois) + ' depois das 5h ficaram fora da conta, porque o TST ainda vai decidir se o adicional também vale para elas nesse caso (Tema 92, pendente em 29/12/2026).');
    if(escala12 && hn.depois > 0 && t.reduzida) alertas.push('Na escala 12x36, a lei considera compensadas as horas depois das 5h (CLT, art. 59-A, parágrafo único). Por isso, elas não entraram na conta.');
    if(!t.reduzida && hn.depois > 0) alertas.push('A conta considerou só o horário noturno do trabalho no campo (' + t.nome + ').');
    var equivalente = hn.jornada - hn.relogio + hn.horas * 60;
    if(t.reduzida && !escala12 && equivalente > 480) alertas.push('Com a hora noturna reduzida, a sua jornada de ' + fmtHoras(hn.jornada) + ' vale cerca de ' + fmtHoras(equivalente) + '. Se isso passar da jornada do seu contrato, pode haver também horas extras, que não estão nesta conta.');
    return { tipo: t, base: base, pct: pct, noites: noites, meses: meses, hn: hn, horasMes: horasMes, recebido: recebido, escala12: escala12, partes: partes, periodo: periodo, baseReflexo: baseReflexo,
      mediaMensal: r2(periodo / meses), reflexo13: r.reflexo13, reflexoFerias: r.reflexoFerias, fgts: r.fgts, total: r.total, alertas: alertas };
  }
`;

const TELA = `
  function ajustar(){
    var t = TIPOS[$('tipo').value];
    $('pct').placeholder = 'Em branco: ' + t.pct + '%';
    mostrarSe('box-escala', t.reduzida);
  }
  $('tipo').addEventListener('change', ajustar); ajustar();
  ligar(function(){
    var r = calcNoturno({ tipo: $('tipo').value, salario: num('salario', 0), adicionais: num('adicionais', 0), entrada: $('entrada').value, saida: $('saida').value, pausa: num('pausa', 0),
      escala12: TIPOS[$('tipo').value].reduzida && $('escala').value === 'sim', noites: num('noites', 0), meses: num('meses', 0), fim: data('fim') || hojeISO(), pct: num('pct', NaN), recebido: num('recebido', 0),
      divisor: num('divisor', 0), hoje: parseDataISO(hojeISO()) });
    var hn = r.hn, h = secRow('Horas noturnas');
    h += row('Tempo à noite, pelo relógio', 'horário noturno: ' + r.tipo.nome + (hn.prorroga ? ', mais ' + fmtHoras(hn.prorroga) + ' depois das 5h (Súmula 60, II, do TST)' : ''), fmtHoras(hn.relogio) + ' por noite');
    if(r.tipo.reduzida) h += row('Com a hora reduzida', 'cada hora noturna tem 52 minutos e 30 segundos', fmtNum(hn.horas) + ' horas');
    h += row('Horas noturnas por mês', fmtNum(hn.horas) + ' × ' + r.noites + ' noite(s)', fmtNum(r.horasMes) + ' horas');
    r.partes.forEach(function(p){
      h += secRow(p.nome);
      h += row('Valor da hora normal', brl(r.base) + ' ÷ ' + fmtNum(p.divisor), p.valorHora, 'info-row');
      h += row('Adicional noturno por mês', fmtNum(r.pct) + '% de ' + brl(p.valorHora) + ' × ' + fmtNum(r.horasMes) + ' horas', p.adicional);
      if(r.recebido) h += row('Você já recebia', 'por mês', r.recebido, 'neg', true);
      if(!r.escala12) h += row('Reflexo no descanso semanal (DSR)', p.novo ? '1/6 de ' + brl(p.falta) + ' (Portaria MTE 2.041/2026, art. 11, § 7º)' : brl(p.falta) + ' ÷ 25 dias úteis × 5 domingos e feriados', p.dsr);
      h += row('Total por mês', '', p.mensal, 'sub');
      h += row('Total nesta fase', brl(p.mensal) + ' × ' + fmtNum(p.meses) + ' mês(es)', p.total);
    });
    h += secRow('Período de ' + r.meses + ' mês(es) e reflexos');
    h += row(r.recebido ? 'Diferença no período' : 'Adicional no período', '', r.periodo, 'sub');
    h += row('Reflexo no 13º salário', brl(r.baseReflexo) + ' ÷ 12', r.reflexo13);
    h += row('Reflexo nas férias + 1/3', brl(r.baseReflexo) + ' ÷ 12 × 4/3', r.reflexoFerias);
    h += row('FGTS (8%)', '8% × (' + brl(r.periodo) + ' + ' + brl(r.reflexo13) + ')', r.fgts);
    h += row('Total geral estimado', 'com reflexos e FGTS', r.total, 'tot');
    var media = r.partes.length > 1 ? 'Média do período. ' : '';
    return { rotulo: r.recebido ? 'Diferença estimada por mês' : 'Adicional noturno estimado por mês', total: brl(r.mediaMensal), resumo: media + 'Total em ' + r.meses + ' mês(es), com reflexos e FGTS: ' + brl(r.total) + '.', tabela: h, alertas: r.alertas,
      mensagem: 'Olá, Dr. Gabriel! Usei a calculadora de adicional noturno do site.\\nHorário: ' + $('entrada').value + ' às ' + $('saida').value + '\\nNoites por mês: ' + r.noites + '\\nPeríodo: ' + r.meses + ' mês(es)\\nTotal estimado com reflexos: ' + brl(r.total) + '\\nGostaria de conferir o meu caso.' };
  });
`;

const faq = [
  ['Qual é o horário noturno?', 'Na cidade e no trabalho doméstico, das 22h às 5h. No campo, das 21h às 5h na lavoura e das 20h às 4h na pecuária.'],
  ['Qual é o valor do adicional noturno?', 'No mínimo 20% sobre a hora do dia, na cidade e no trabalho doméstico, e 25% no campo. A convenção coletiva pode prever mais.'],
  ['O que é a hora noturna reduzida?', 'Na cidade e no trabalho doméstico, cada 52 minutos e 30 segundos contam como 1 hora. Por isso, 7 horas no relógio, das 22h às 5h, valem 8 horas. No campo, a hora tem 60 minutos.'],
  ['Trabalho até depois das 5h. O adicional continua?', 'Quem trabalha das 22h às 5h inteiras e continua depois também recebe o adicional nas horas seguintes (Súmula 60, II, do TST). Na escala 12x36, a lei considera essas horas compensadas. Para quem começa depois das 22h, o TST ainda vai decidir (Tema 92).'],
  ['O adicional noturno entra no 13º e nas férias?', 'Entra, quando é pago com frequência (Súmula 60, I, do TST). Também há FGTS e reflexo no descanso semanal.'],
  ['Passei para o turno do dia. Perco o adicional?', 'Sim. A mudança para o período diurno retira o direito ao adicional noturno (Súmula 265 do TST).'],
];

export function paginaCalculadoraNoturno(ctx) {
  return paginaFerramenta({
    slug: CALC_NOTURNO_SLUG, id: 'calculadora_adicional_noturno', nome: 'Calculadora de adicional noturno', curto: 'Adicional noturno',
    titulo: 'Calculadora de adicional noturno 2026: urbano e rural',
    descricao: 'Informe o seu horário e veja quanto deveria receber de adicional noturno, com a hora reduzida, o DSR, o 13º, as férias e o FGTS.',
    lead: 'Informe o seu horário e veja quanto deveria receber de adicional noturno, na cidade ou no campo.',
    sub: 'Leva cerca de 2 minutos. A hora reduzida e os reflexos já entram na conta.',
    campos: [
      opcoes('tipo', 'Onde você trabalha?', [['urbano', 'Na cidade'], ['domestico', 'Em casa de família (doméstico)'], ['lavoura', 'No campo, na lavoura'], ['pecuaria', 'No campo, com animais (pecuária)']]),
      campo('salario', 'Qual era o seu salário bruto por mês? (R$)', `${DINHEIRO} placeholder="Ex.: 2.200,00"`, 'Sem o adicional noturno e sem horas extras.'),
      campo('adicionais', 'Recebia periculosidade ou outro adicional fixo? Quanto por mês? (R$)', `${DINHEIRO} placeholder="Ex.: 660,00"`, 'Opcional. A periculosidade entra na base do adicional noturno (OJ 259 da SDI-1 do TST).'),
      `<div class="linha2">${campo('entrada', 'A que horas começava?', 'type="time"')}${campo('saida', 'A que horas terminava?', 'type="time"')}</div>`,
      campo('pausa', 'Quantos minutos de pausa você fazia durante a noite?', `${INTEIRO} placeholder="Ex.: 60"`, 'Só a pausa que você fazia de verdade, dentro do horário noturno. Se não havia pausa, deixe em branco.'),
      `<div id="box-escala">${opcoes('escala', 'Você trabalhava na escala 12x36?', [['nao', 'Não'], ['sim', 'Sim']])}</div>`,
      campo('noites', 'Quantas noites por mês?', `${INTEIRO} placeholder="Ex.: 22"`, 'Na escala 12x36, costumam ser 15.'),
      campo('meses', 'Durante quantos meses?', `${INTEIRO} placeholder="Ex.: 12"`, 'No máximo 60, porque em regra só dá para cobrar os últimos 5 anos.'),
      campo('fim', 'Até que data?', 'type="date"', 'Último dia desse período. Em branco, a conta usa hoje.'),
      campo('recebido', 'Já recebia adicional noturno? Quanto por mês? (R$)', `${DINHEIRO} placeholder="Ex.: 150,00"`, 'Opcional. A conta mostra só a diferença.'),
      campo('pct', 'A sua convenção coletiva prevê um percentual maior? (%)', `${DINHEIRO} placeholder="Em branco: 20%"`, 'Opcional.'),
      campo('divisor', 'Tem jornada especial? Qual é o total de horas do mês?', `${INTEIRO} placeholder="Em branco: jornada comum"`, 'Opcional. Na jornada comum, a conta usa 220 horas até 15/12/2026, 210 até 15/12/2027 e 200 depois.'),
    ].join('\n          '),
    botao: 'Calcular adicional noturno',
    obs: 'Valores brutos, sem correção nem juros, com o mesmo salário em todos os meses e para trabalho noturno frequente. O descanso semanal é calculado por média, sem olhar o calendário de cada mês. O FGTS sobre o reflexo nas férias tiradas não está somado, e o do aprendiz é de 2%, e não 8%. Se você fazia horas extras à noite, o adicional também entra no valor delas (OJ 97 da SDI-1 do TST), e elas não estão nesta conta. Algumas categorias têm regras próprias.',
    puro: PURO, tela: TELA, faq,
    artigos: [],
    texto: `<h2 id="conta">Como é feita a conta?</h2>
      <div class="tbl"><table>
        <thead><tr><th>Trabalho</th><th>Horário noturno</th><th>Adicional mínimo</th><th>Hora noturna</th></tr></thead>
        <tbody>
          <tr><td>Cidade e doméstico</td><td>22h às 5h</td><td>20%</td><td>52 minutos e 30 segundos</td></tr>
          <tr><td>Campo, na lavoura</td><td>21h às 5h</td><td>25%</td><td>60 minutos</td></tr>
          <tr><td>Campo, na pecuária</td><td>20h às 4h</td><td>25%</td><td>60 minutos</td></tr>
        </tbody>
      </table></div>
      <p><strong>Exemplo:</strong> salário de R$ 2.200,00, na cidade, das 22h às 5h, sem pausa, 22 noites por mês, em outubro de 2026. A hora normal vale R$ 10,00 (R$ 2.200,00 ÷ 220). As 7 horas do relógio valem 8 horas. O adicional é de R$ 2,00 por hora × 8 horas × 22 noites = <strong>R$ 352,00 por mês</strong>, mais os reflexos.</p>`,
    fontes: [
      `CLT, arts. 73 e 59-A — ${FONTE.clt}.`,
      `Constituição Federal, art. 7º, IX e XXIX — ${FONTE.cf}.`,
      `Lei nº 5.889/1973, art. 7º (trabalho no campo) — ${FONTE.planalto('leis/l5889.htm')}.`,
      `Lei Complementar nº 150/2015, art. 14 (empregado doméstico) — ${FONTE.planalto('leis/lcp/lcp150.htm')}.`,
      `TST, Súmulas 60 e 265 — ${FONTE.sumulas}.`,
      `TST, Orientações Jurisprudenciais 97, 259 e 394 da SDI-1 — ${FONTE.ojs}.`,
      `TST, Tema 92 (0010271-25.2022.5.03.0055, <strong>pendente</strong> em 29/12/2026) — ${FONTE.temas}.`,
      'Emenda Constitucional nº 141/2026, Decreto nº 13.173/2026 (divisores 210 e 200) e Portaria MTE nº 2.041/2026, art. 11, § 7º (reflexo no descanso semanal).',
    ],
    prox: { titulo: 'Também fazia horas extras?', texto: 'Com a hora reduzida, a jornada da noite pode passar do limite sem você perceber.', href: '/calculadora-rescisao/?aba=horas-extras', botao: 'Calcular horas extras' },
    ctaTitulo: 'Trabalha à noite e não recebe o adicional?',
  }, ctx);
}
