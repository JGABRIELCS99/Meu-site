// Página /calculadora-decimo-terceiro/ — 13º salário inteiro ou proporcional, 1ª e 2ª parcelas, INSS, Imposto de Renda e FGTS.

import { campo } from './calculadora.mjs';
import { paginaFerramenta, opcoes, DINHEIRO, INTEIRO, DEPENDENTES, FONTE, FONTE_TRIBUTOS } from './ferramenta-trabalhista.mjs';

export const CALC_DECIMO_SLUG = 'calculadora-decimo-terceiro';
export const CALC_DECIMO_ATUALIZADO = '2026-12-29';

const PURO = `
  /* Data-limite: se cair em sábado ou domingo, vale a sexta-feira anterior. */
  function antecipar(d){ var s = d.getUTCDay(); return s === 0 ? addDias(d, -2) : (s === 6 ? addDias(d, -1) : d); }
  function calcDecimo(inp){
    var salario = +inp.salario || 0, base = r2(salario + Math.max(0, +inp.adicionais || 0)), ano = +inp.ano, alertas = [];
    if(salario <= 0) throw erro('Informe o salário bruto, por exemplo 2.400,00.', 'salario');
    var adm = inp.admissao ? parseDataISO(inp.admissao) : null, novo = adm && adm.getUTCFullYear() === ano;
    if(inp.admissao && !adm) throw erro('Confira a data de admissão.', 'admissao');
    if(adm && adm.getUTCFullYear() > ano) throw erro('A admissão é depois de ' + ano + '. Confira a data ou mude o ano.', 'admissao');
    var fimAno = new Date(Date.UTC(ano, 11, 31)), avosAno = novo ? avos13NoAno(adm, ano, fimAno) : 12, fora = Math.max(0, +inp.mesesFora || 0);
    if(fora % 1 || fora > 12) throw erro('Informe um número inteiro de meses, de 0 a 12.', 'fora');
    var avos = Math.max(0, avosAno - fora);
    if(!avos) throw erro('Com esses dados, nenhum mês chega a 15 dias de trabalho em ' + ano + ', e não há 13º a receber.', fora ? 'fora' : 'admissao');
    var total = r2(base * avos / 12);
    /* 1ª parcela: metade do salário; para quem entrou no ano, metade de 1/12 por mês de serviço (Decreto 10.854/2021, art. 78, § 4º). */
    var avosPrimeira = Math.min(avos, novo ? avos13NoAno(adm, ano, new Date(Date.UTC(ano, 10, 30))) : 12);
    var primeira = r2(base * avosPrimeira / 12 / 2), recebido = primeira;
    if(inp.recebido === 'nada') recebido = 0;
    if(inp.recebido === 'valor'){
      recebido = +inp.valorRecebido;
      if(!(recebido > 0)) throw erro('Informe quanto você já recebeu, por exemplo 1.200,00.', 'valor-recebido');
      if(recebido > total) throw erro('O valor já recebido é maior que o 13º calculado (' + brl(total) + '). Confira os dados.', 'valor-recebido');
    }
    var inss = calcInss(total), ir = calcIrrf(total, inss, inp.dependentes);
    var liquido = r2(total - inss - ir), segunda = r2(liquido - recebido);
    if(segunda < 0){ alertas.push('O que você já recebeu passa do 13º líquido estimado. A empresa pode ter antecipado mais da metade.'); segunda = 0; }
    if(ano > TABELAS_ANO) alertas.push('INSS e Imposto de Renda foram estimados com as tabelas de ' + TABELAS_ANO + '. Os valores de ' + ano + ' podem ser diferentes.');
    return { ano: ano, base: base, avos: avos, total: total, primeira: primeira, recebido: recebido, inss: inss, ir: ir, liquido: liquido, segunda: segunda, fgts: r2(total * 0.08),
      dataPrimeira: antecipar(new Date(Date.UTC(ano, 10, 30))), dataSegunda: antecipar(new Date(Date.UTC(ano, 11, 20))), alertas: alertas };
  }
`;

const TELA = `
  function ajustar(){ mostrarSe('box-valor', $('recebido').value === 'valor'); }
  $('recebido').addEventListener('change', ajustar); ajustar();
  ligar(function(){
    var dep = num('dependentes', 0), hoje = parseDataISO(hojeISO());
    if(dep % 1 || dep > 20) throw erro('Confira o número de dependentes.', 'dependentes');
    var r = calcDecimo({ ano: $('ano').value, salario: num('salario', 0), adicionais: num('adicionais', 0), admissao: data('admissao'), mesesFora: num('fora', 0),
      recebido: $('recebido').value, valorRecebido: $('recebido').value === 'valor' ? num('valor-recebido', 0) : 0, dependentes: dep });
    var h = secRow('13º de ' + r.ano);
    h += row('13º bruto', brl(r.base) + ' ÷ 12 × ' + r.avos + ' mês(es)', r.total, 'sub');
    h += row('INSS', 'tabela de ' + TABELAS_ANO + ', separado do salário', r.inss, 'neg', true);
    h += row('Imposto de Renda', 'separado do salário', r.ir, 'neg', true);
    h += row('13º líquido estimado', '', r.liquido, 'tot');
    h += secRow('Como é pago');
    h += row('1ª parcela, sem descontos', 'até ' + fmtData(r.dataPrimeira), r.primeira);
    if(r.recebido !== r.primeira) h += row('Você informou que já recebeu', '', r.recebido);
    h += row(r.recebido ? '2ª parcela, já com os descontos' : 'Falta receber, já com os descontos', 'até ' + fmtData(r.dataSegunda), r.segunda);
    h += secRow('A empresa também deposita');
    h += row('FGTS sobre o 13º', '8% × ' + brl(r.total) + ' (aprendiz: 2%). Vai para a conta do FGTS', r.fgts);
    var al = r.alertas.slice();
    if(hoje > r.dataSegunda && r.segunda > 0) al.push('O prazo da 2ª parcela de ' + r.ano + ' terminou em ' + fmtData(r.dataSegunda) + '. Se o valor não foi pago, ele pode ser cobrado.');
    return { rotulo: '13º líquido estimado', total: brl(r.liquido), resumo: 'Bruto: ' + brl(r.total) + ' (' + r.avos + '/12). ' + (r.recebido ? '2ª parcela' : 'Falta receber') + ': ' + brl(r.segunda) + '.', tabela: h, alertas: al,
      mensagem: 'Olá, Dr. Gabriel! Usei a calculadora de 13º salário do site.\\nAno: ' + r.ano + '\\nRemuneração: ' + brl(r.base) + '\\n13º bruto estimado: ' + brl(r.total) + ' (' + r.avos + '/12)\\nJá recebi: ' + brl(r.recebido) + '\\nGostaria de conferir o meu caso.' };
  });
`;

const faq = [
  ['Quando o 13º deve ser pago?', 'A primeira parcela, entre fevereiro e 30 de novembro. A segunda, até 20 de dezembro. Em 2026, o dia 20 de dezembro caiu em um domingo, e a orientação divulgada foi pagar até sexta-feira, dia 18.'],
  ['Por que a segunda parcela é menor?', 'Porque o INSS e o Imposto de Renda do 13º inteiro são descontados só nela. A primeira parcela é paga sem descontos.'],
  ['Trabalhei só parte do ano. Recebo?', 'Sim, 1/12 para cada mês com 15 dias ou mais de trabalho.'],
  ['Quem recebeu auxílio-doença perde o 13º?', 'Não. Em regra, a empresa paga os meses trabalhados e os primeiros 15 dias de afastamento, e o INSS paga a parte do tempo de benefício como abono anual.'],
  ['Saí da empresa. Esta calculadora serve?', 'É melhor usar a calculadora de rescisão, que já conta o aviso prévio e desconta o que você recebeu.'],
];

export function paginaCalculadoraDecimo(ctx) {
  return paginaFerramenta({
    slug: CALC_DECIMO_SLUG, id: 'calculadora_decimo_terceiro', nome: 'Calculadora de 13º salário', curto: '13º salário',
    titulo: 'Calculadora de 13º salário 2026: 1ª e 2ª parcelas',
    descricao: 'Calcule o 13º salário inteiro ou proporcional, o valor da primeira e da segunda parcelas e os descontos de INSS e Imposto de Renda.',
    lead: 'Calcule o 13º inteiro ou proporcional, as duas parcelas e os descontos de INSS e Imposto de Renda.',
    sub: 'Leva cerca de 1 minuto. Só o salário é obrigatório.',
    campos: [
      opcoes('ano', '13º de qual ano?', [['2026', '2026'], ['2027', '2027']]),
      campo('salario', 'Qual é o seu salário bruto? (R$)', `${DINHEIRO} placeholder="Ex.: 2.400,00"`, 'O valor de dezembro, antes dos descontos.'),
      campo('adicionais', 'Recebe comissões, horas extras ou adicionais? Qual a média por mês? (R$)', `${DINHEIRO} placeholder="Ex.: 300,00"`, 'Opcional. A média do ano entra no 13º.'),
      campo('admissao', 'Quando você entrou na empresa?', 'type="date"', 'Só faz diferença se você entrou nesse mesmo ano. Em branco, a conta usa o ano inteiro.'),
      campo('fora', 'Em quantos meses você trabalhou menos de 15 dias? (fora o mês da admissão)', `${INTEIRO} placeholder="Ex.: 0"`, 'Conte só faltas sem justificativa ou tempo recebendo auxílio-doença comum. Afastamento por acidente de trabalho não conta (Súmula 46 do TST). Em branco, a conta usa zero.'),
      opcoes('recebido', 'Já recebeu alguma parte?', [['metade', 'Sim, a 1ª parcela normal'], ['nada', 'Não recebi nada'], ['valor', 'Sim, e quero informar o valor']], 'Se o seu salário mudou ou você ficou afastado no ano, escolha informar o valor que recebeu.'),
      `<div id="box-valor" style="display:none">${campo('valor-recebido', 'Quanto você já recebeu? (R$)', `${DINHEIRO} placeholder="Ex.: 1.200,00"`)}</div>`,
      campo(...DEPENDENTES),
    ].join('\n          '),
    botao: 'Calcular 13º salário',
    obs: 'Quem recebe valores variáveis pode ter um acerto até 10 de janeiro, porque a média do ano só fecha em dezembro. A antecipação das datas considera só sábado e domingo, não os feriados. A calculadora não serve para o contrato intermitente, em que o 13º é pago proporcionalmente ao fim de cada período de trabalho (CLT, art. 452-A, § 6º). Pensão alimentícia e outros descontos não entram.',
    puro: PURO, tela: TELA, faq,
    artigos: [['decimo', 'Tudo sobre o 13º salário']],
    texto: `<h2 id="conta">Como é feita a conta?</h2>
      <p>O salário é dividido por 12 e multiplicado pelos meses com 15 dias ou mais de trabalho. <strong>Exemplo com salário de R$ 2.400,00:</strong></p>
      <div class="tbl"><table>
        <thead><tr><th>Situação</th><th>Meses</th><th>13º bruto</th><th>1ª parcela</th></tr></thead>
        <tbody>
          <tr><td>Trabalhou o ano inteiro</td><td>12</td><td>R$ 2.400,00</td><td>R$ 1.200,00</td></tr>
          <tr><td>Entrou em 10 de março</td><td>10</td><td>R$ 2.000,00</td><td>R$ 900,00 (9 meses até novembro)</td></tr>
        </tbody>
      </table></div>`,
    fontes: [
      `Lei nº 4.090/1962, arts. 1º a 3º — ${FONTE.planalto('leis/l4090.htm')}.`,
      `Lei nº 4.749/1965, arts. 1º a 3º — ${FONTE.planalto('leis/l4749.htm')}.`,
      `Decreto nº 10.854/2021, arts. 76 a 82 — ${FONTE.externo('https://www2.camara.leg.br/legin/fed/decret/2021/decreto-10854-10-novembro-2021-791950-normaatualizada-pe.html', 'texto na Câmara dos Deputados')}.`,
      `Lei nº 8.213/1991, art. 40 (abono anual) — ${FONTE.planalto('leis/l8213cons.htm')}.`,
      `Lei nº 8.036/1990, art. 15 (FGTS sobre o 13º) — ${FONTE.planalto('leis/l8036consol.htm')}.`,
      `Decreto nº 9.580/2018, art. 700 (imposto do 13º em separado) — ${FONTE.planalto('_ato2015-2018/2018/decreto/D9580.htm')}.`,
      `TST, Súmula 46 (acidente de trabalho) — ${FONTE.sumulas}.`,
      `CLT, art. 452-A, § 6º (contrato intermitente) — ${FONTE.clt}.`,
      ...FONTE_TRIBUTOS,
      `Folha de Pernambuco, ${FONTE.externo('https://www.folhape.com.br/economia/13o-salario-tera-pagamento-antecipado-em-dezembro-de-2026-veja-as/512493/', '13º salário terá pagamento antecipado em dezembro de 2026')}.`,
    ],
    prox: { titulo: 'A empresa depositou o FGTS do 13º?', texto: 'Confira no extrato. Se faltarem depósitos, a calculadora de FGTS mostra quanto está em atraso.', href: '/calculadora-fgts/', botao: 'Conferir o FGTS' },
    ctaTitulo: 'O 13º não foi pago ou veio com valor errado?',
  }, ctx);
}
