// Página /calculadora-ferias/ — valor das férias + 1/3, venda de 10 dias (abono), férias em dobro,
// INSS e Imposto de Renda estimados e data-limite do pagamento.

import { campo } from './calculadora.mjs';
import { paginaFerramenta, opcoes, DINHEIRO, INTEIRO, DEPENDENTES, FONTE, FONTE_TRIBUTOS } from './ferramenta-trabalhista.mjs';

export const CALC_FERIAS_SLUG = 'calculadora-ferias';
export const CALC_FERIAS_ATUALIZADO = '2026-12-29';

const PURO = `
  function calcFerias(inp){
    var salario = +inp.salario || 0, base = r2(salario + Math.max(0, +inp.adicionais || 0)), alertas = [], hoje = inp.hoje;
    if(salario <= 0) throw erro('Informe o salário bruto, por exemplo 2.400,00.', 'salario');
    /* CLT, art. 130: faltas sem justificativa diminuem os dias. */
    var direito = +inp.direito;
    if(!direito) throw erro('Com mais de 32 faltas sem justificativa no período, não há direito às férias daquele ano (CLT, art. 130). Faltas justificadas não contam.', 'direito');
    var diasAbono = inp.abono ? direito / 3 : 0, maximo = direito - diasAbono;
    var dias = inp.dias === undefined || isNaN(inp.dias) ? maximo : +inp.dias;
    if(dias % 1 || dias < 5 && dias !== maximo || dias < 1) throw erro('Cada período de férias precisa ter pelo menos 5 dias corridos. Use um número inteiro.', 'dias');
    if(dias > maximo) throw erro('Você pode tirar no máximo ' + maximo + ' dias' + (inp.abono ? ', porque está vendendo ' + diasAbono : '') + '.', 'dias');
    var resto = maximo - dias, dom = inp.tipo === 'domestico';
    if(!dom && resto > 0 && resto < 5) alertas.push('Sobrariam ' + resto + ' dia(s), e cada período de férias precisa ter pelo menos 5 dias corridos (CLT, art. 134, § 1º).');
    else if(!dom && resto > 0 && dias < 14 && resto < 14) alertas.push('Nas férias divididas, um dos períodos precisa ter pelo menos 14 dias corridos (CLT, art. 134, § 1º). Com essa divisão, nenhum teria.');
    if(resto > 0 && dom) alertas.push('No trabalho doméstico, as férias podem ser divididas em até 2 períodos, um deles com pelo menos 14 dias corridos (LC 150/2015, art. 17, § 2º).');
    else if(resto > 0) alertas.push('Dividir as férias depende da sua concordância. São no máximo 3 períodos.');
    if(resto > 0) alertas.push('A conta supõe que você ainda não tirou nenhum dia dessas férias. Se já tirou, desconte os dias usados.' + (inp.abono ? ' A venda é paga uma vez só: se você já recebeu o abono, não some de novo.' : ''));

    var inicio = inp.inicio ? parseDataISO(inp.inicio) : null, aq = inp.aquisitivo ? parseDataISO(inp.aquisitivo) : null;
    if(inp.inicio && !inicio) throw erro('Confira a data de início das férias.', 'inicio');
    if(inp.aquisitivo && !aq) throw erro('Confira a data em que esse ano de trabalho começou.', 'aquisitivo');
    var fim = inicio ? addDias(inicio, dias - 1) : null, limite = null, diasDobro = 0;
    if(aq){
      var completa = addMeses(aq, 12);
      limite = addDias(addMeses(aq, 24), -1);
      if(inicio ? inicio < completa : hoje < completa) alertas.push('Esse ano de trabalho só se completa em ' + fmtData(addDias(completa, -1)) + '. Antes disso, em regra ainda não há férias a tirar, só férias proporcionais se o contrato terminar.');
      else if(inicio) diasDobro = Math.max(0, Math.min(dias, diffDias(limite, fim)));
      else if(hoje > limite) diasDobro = dias;
      if(diasDobro > 0) alertas.push('O prazo da empresa para dar essas férias terminou em ' + fmtData(limite) + '. ' + (diasDobro === dias ? 'Por isso, são devidas em dobro' : 'Os ' + diasDobro + ' dia(s) depois dessa data são devidos em dobro') + ' (CLT, art. 137, e Súmula 81 do TST).');
      if(addMeses(limite, 60) < hoje) alertas.push('Passaram mais de 5 anos do fim do prazo para conceder essas férias. A cobrança pode estar prescrita, se ainda não foi proposta ação e nada interrompeu ou suspendeu o prazo (CLT, art. 149, e Constituição, art. 7º, XXIX).');
    }
    if(inicio && [4,5,6].indexOf(inicio.getUTCDay()) > -1) alertas.push('As férias não podem começar nos 2 dias antes de feriado ou do seu descanso semanal (CLT, art. 134, § 3º). Você escolheu ' + ['quinta-feira','sexta-feira','sábado'][inicio.getUTCDay() - 4] + ': confira com os seus dias de folga.');
    else if(inicio) alertas.push('Confira se a data escolhida não cai nos 2 dias antes de um feriado ou da sua folga semanal, porque as férias não podem começar nesses dias (CLT, art. 134, § 3º).');

    var dia = base / 30, valor = r2(dia * dias), terco = r2(valor / 3), abono = r2(dia * diasAbono), tercoAbono = r2(abono / 3);
    var dobra = r2(dia * diasDobro), tercoDobra = r2(dobra / 3);
    var bruto = r2(valor + terco + abono + tercoAbono + dobra + tercoDobra);
    /* INSS: não incide sobre o abono nem sobre a dobra (Lei 8.212/1991, art. 28, § 9º, d e e, 6).
       IR: férias + 1/3 em separado do salário do mês (Decreto 9.580/2018, art. 682). O abono fica fora (IN RFB 1.500/2014, art. 62, IX),
       mas o 1/3 sobre o abono, pago durante o contrato, é tributado segundo a Receita (SC Cosit 209/2021). */
    var inss = calcInss(r2(valor + terco)), ir = calcIrrf(r2(valor + terco + tercoAbono + dobra + tercoDobra), inss, inp.dependentes);
    var ano = (inicio || hoje).getUTCFullYear();
    if(ano !== TABELAS_ANO) alertas.push('INSS e Imposto de Renda foram estimados com as tabelas de ' + TABELAS_ANO + '. Os valores de ' + ano + ' podem ser diferentes.');
    return { base: base, direito: direito, dias: dias, resto: resto, diasAbono: diasAbono, diasDobro: diasDobro, valor: valor, terco: terco, abono: abono, tercoAbono: tercoAbono,
      dobra: dobra, tercoDobra: tercoDobra, bruto: bruto, inss: inss, ir: ir, liquido: r2(bruto - inss - ir), inicio: inicio, fim: fim, limite: limite,
      pagarAte: inicio ? addDias(inicio, -2) : null, volta: fim ? addDias(fim, 1) : null, pedirAbonoAte: aq ? addDias(addMeses(aq, 12), dom ? -31 : -16) : null, domestico: dom, alertas: alertas };
  }
`;

const TELA = `
  ligar(function(){
    var dep = num('dependentes', 0);
    if(dep % 1 || dep > 20) throw erro('Confira o número de dependentes.', 'dependentes');
    var r = calcFerias({ tipo: $('tipo').value, salario: num('salario', 0), adicionais: num('adicionais', 0), direito: $('direito').value, abono: $('abono').value === 'sim', dias: num('dias', NaN),
      inicio: data('inicio'), aquisitivo: data('aquisitivo'), dependentes: dep, hoje: parseDataISO(hojeISO()) });
    var h = secRow('O que você recebe');
    h += row('Férias', r.dias + ' dias: ' + brl(r.base) + ' ÷ 30 × ' + r.dias, r.valor);
    h += row('1/3 de férias', brl(r.valor) + ' ÷ 3', r.terco);
    if(r.diasAbono){ h += row('Venda de ' + r.diasAbono + ' dias (abono)', brl(r.base) + ' ÷ 30 × ' + r.diasAbono, r.abono); h += row('1/3 sobre os dias vendidos', brl(r.abono) + ' ÷ 3', r.tercoAbono); }
    if(r.diasDobro){ h += row('Dobra das férias fora do prazo', r.diasDobro + ' dia(s)', r.dobra); h += row('1/3 sobre a dobra', brl(r.dobra) + ' ÷ 3', r.tercoDobra); }
    h += row('Total bruto', '', r.bruto, 'sub');
    h += secRow('Descontos (estimativa)');
    h += row('INSS', 'tabela de ' + TABELAS_ANO + ' sobre férias + 1/3', r.inss, 'neg', true);
    h += row('Imposto de Renda', 'calculado separado do salário do mês', r.ir, 'neg', true);
    h += row('Total líquido estimado', '', r.liquido, 'tot');
    if(r.inicio){
      h += secRow('Datas');
      h += row('A empresa deve pagar até', '2 dias antes do início (CLT, art. 145)', fmtData(r.pagarAte));
      h += row('Último dia de férias', '', fmtData(r.fim)); h += row('Volta ao trabalho', 'ou o próximo dia de trabalho, se cair na folga', fmtData(r.volta));
    }
    if(r.limite) h += row('Prazo da empresa para dar estas férias', '12 meses depois de completar o ano de trabalho', fmtData(r.limite));
    var al = r.alertas.slice();
    if(r.diasAbono && r.pedirAbonoAte){
      var regraAbono = (r.domestico ? '30' : '15') + ' dias antes de completar o ano de trabalho', lei = r.domestico ? 'LC 150/2015, art. 17, § 4º' : 'CLT, art. 143, § 1º';
      if(r.pedirAbonoAte >= parseDataISO(hojeISO())) al.push('Para vender ' + r.diasAbono + ' dias, o pedido precisa ser feito até ' + regraAbono + ', ou seja, até ' + fmtData(r.pedirAbonoAte) + ' (' + lei + ').');
      else al.push('O prazo para exigir a venda das férias terminou em ' + fmtData(r.pedirAbonoAte) + ' (' + regraAbono + '; ' + lei + '). Se o pedido não foi feito até essa data, a venda depende de a empresa aceitar.');
    }
    return { rotulo: 'Líquido estimado das férias', total: brl(r.liquido),
      resumo: 'Bruto: ' + brl(r.bruto) + '. ' + r.dias + ' dias de descanso' + (r.diasAbono ? ' e ' + r.diasAbono + ' dias vendidos' : '') + (r.diasDobro ? ', com férias em dobro' : '') + '.',
      tabela: h, alertas: al,
      mensagem: 'Olá, Dr. Gabriel! Usei a calculadora de férias do site.\\nRemuneração: ' + brl(r.base) + '\\nDias de férias: ' + r.dias + (r.diasDobro ? '\\nDias em dobro: ' + r.diasDobro : '') + '\\nTotal bruto estimado: ' + brl(r.bruto) + '\\nGostaria de conferir o meu caso.' };
  });
`;

const faq = [
  ['Quando a empresa deve pagar as férias?', 'Até 2 dias antes do início (CLT, art. 145). O atraso nesse pagamento não gera mais a dobra: o STF derrubou esse entendimento na ADPF 501. A dobra continua para férias concedidas fora do prazo.'],
  ['Posso vender quantos dias de férias?', 'Até 1/3 dos dias a que você tem direito. Quem tem 30 dias pode vender 10. A empresa não pode recusar se o pedido for feito até 15 dias antes de completar o ano de trabalho. Para o empregado doméstico, o prazo é de 30 dias antes.'],
  ['Vender férias tem desconto de INSS e Imposto de Renda?', 'Os dias vendidos (abono) não têm INSS nem Imposto de Renda. Para a Receita Federal, porém, o 1/3 sobre os dias vendidos, pago durante o contrato, entra no Imposto de Renda (Solução de Consulta Cosit 209/2021). Os dias de descanso e o 1/3 deles têm os dois descontos, quando o valor alcança a faixa do imposto.'],
  ['Quando as férias são pagas em dobro?', 'Quando a empresa deixa passar os 12 meses que tem para conceder as férias, contados do dia em que você completou o ano de trabalho (CLT, arts. 134 e 137).'],
  ['Saí da empresa. Esta calculadora serve?', 'Ela serve para as férias durante o contrato. Quem saiu deve usar a calculadora de rescisão, que inclui férias vencidas e proporcionais sem INSS e sem Imposto de Renda.'],
];

export function paginaCalculadoraFerias(ctx) {
  return paginaFerramenta({
    slug: CALC_FERIAS_SLUG, id: 'calculadora_ferias', nome: 'Calculadora de férias', curto: 'Férias',
    titulo: 'Calculadora de férias 2026: valor com 1/3 e venda de dias',
    descricao: 'Calcule o valor das férias com 1/3, a venda de 10 dias, os descontos de INSS e Imposto de Renda e até quando a empresa deve pagar.',
    lead: 'Calcule o valor das férias com 1/3, a venda de 10 dias, os descontos e a data-limite do pagamento.',
    sub: 'Leva cerca de 1 minuto. Só o salário é obrigatório.',
    campos: [
      opcoes('tipo', 'Qual é o seu tipo de trabalho?', [['comum', 'Empregado urbano ou rural'], ['domestico', 'Empregado doméstico']]),
      campo('salario', 'Qual é o seu salário bruto? (R$)', `${DINHEIRO} placeholder="Ex.: 2.400,00"`, 'O valor antes dos descontos.'),
      campo('adicionais', 'Recebe comissões, horas extras ou adicionais? Qual a média por mês? (R$)', `${DINHEIRO} placeholder="Ex.: 300,00"`, 'Opcional. Entram no cálculo das férias (CLT, art. 142).'),
      opcoes('direito', 'Quantas faltas sem justificativa você teve nesse ano de trabalho?', [['30', 'Até 5 (30 dias de férias)'], ['24', 'De 6 a 14 (24 dias)'], ['18', 'De 15 a 23 (18 dias)'], ['12', 'De 24 a 32 (12 dias)'], ['0', 'Mais de 32']], 'Atestado médico e outras faltas justificadas não contam.'),
      opcoes('abono', 'Vai vender parte das férias?', [['nao', 'Não'], ['sim', 'Sim, 1/3 dos dias']], 'Quem tem 30 dias vende 10.'),
      campo('dias', 'Quantos dias vai tirar agora?', `${INTEIRO} placeholder="Em branco: todos os dias"`, 'Só preencha se for dividir as férias.'),
      campo('inicio', 'Quando as férias começam?', 'type="date"', 'Opcional. Serve para mostrar o prazo do pagamento e a volta.'),
      campo('aquisitivo', 'Quando começou o ano de trabalho dessas férias?', 'type="date"', 'Opcional. É a data de admissão ou o aniversário dela. Serve para ver se as férias já são devidas <b>em dobro</b>. Exemplo: quem entrou em 10/03/2024 usa 10/03/2024 para as primeiras férias e 10/03/2025 para as seguintes.'),
      campo(...DEPENDENTES),
    ].join('\n          '),
    botao: 'Calcular férias',
    obs: 'O INSS foi calculado só sobre as férias. No contracheque, a empresa soma as férias ao salário dos outros dias do mês, e o desconto pode ser diferente. A conta também não verifica outras causas de perda das férias, como receber benefício do INSS por mais de 6 meses no ano de trabalho (CLT, art. 133). Pensão alimentícia, plano de saúde e outros descontos não entram.',
    puro: PURO, tela: TELA, faq,
    artigos: [['feriasVencidas', 'Férias vencidas: simples e em dobro'], ['feriasProporcionais', 'Férias proporcionais mais 1/3']],
    texto: `<h2 id="conta">Como é feita a conta?</h2>
      <p>O salário é dividido por 30 e multiplicado pelos dias de férias. Depois, soma-se 1/3. <strong>Exemplo com salário de R$ 2.400,00:</strong></p>
      <div class="tbl"><table>
        <thead><tr><th>Situação</th><th>Conta</th><th>Valor bruto</th></tr></thead>
        <tbody>
          <tr><td>30 dias de descanso</td><td>R$ 2.400,00 + 1/3</td><td>R$ 3.200,00</td></tr>
          <tr><td>20 dias de descanso e 10 vendidos</td><td>(R$ 1.600,00 + 1/3) + (R$ 800,00 + 1/3)</td><td>R$ 3.200,00, e você ainda recebe o salário dos 10 dias trabalhados</td></tr>
          <tr><td>30 dias fora do prazo</td><td>R$ 4.800,00 + 1/3</td><td>R$ 6.400,00</td></tr>
        </tbody>
      </table></div>`,
    fontes: [
      `CLT, arts. 129 a 149 — ${FONTE.clt}.`,
      `Constituição Federal, art. 7º, XVII e XXIX — ${FONTE.cf}.`,
      `Lei Complementar nº 150/2015, art. 17 (empregado doméstico) — ${FONTE.planalto('leis/lcp/lcp150.htm')}.`,
      `TST, Súmulas 81 e 328 — ${FONTE.sumulas}.`,
      `STF, ADPF 501 — ${FONTE.externo('https://www.migalhas.com.br/quentes/371377/stf-derruba-sumula-do-tst-sobre-pagamento-de-ferias-em-dobro-em-atraso', 'notícia do Migalhas')}.`,
      `Lei nº 8.212/1991, art. 28, § 9º, <em>d</em> e <em>e</em>, 6 (INSS) — ${FONTE.planalto('leis/l8212cons.htm')}.`,
      `Decreto nº 9.580/2018, art. 682 (imposto sobre férias em separado) — ${FONTE.planalto('_ato2015-2018/2018/decreto/D9580.htm')}.`,
      `Instrução Normativa RFB nº 1.500/2014, arts. 29 e 62, IX (abono) — ${FONTE.externo('https://www.normasbrasil.com.br/norma/?id=276335', 'texto no Normas Brasil')}.`,
      `Receita Federal, Solução de Consulta Cosit nº 209/2021 (imposto sobre o 1/3 do abono) — ${FONTE.externo('https://www.normasbrasil.com.br/norma/?id=425348', 'texto no Normas Brasil')}.`,
      ...FONTE_TRIBUTOS,
    ],
    prox: { titulo: 'Saiu ou vai sair da empresa?', texto: 'Na rescisão, as férias vencidas e proporcionais são pagas junto com o saldo de salário, o aviso e o 13º.', href: '/calculadora-rescisao/?aba=rescisao', botao: 'Calcular a rescisão' },
    ctaTitulo: 'As férias não foram pagas ou passaram do prazo?',
  }, ctx);
}
