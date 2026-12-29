// Página /simulador-aposentadoria-salario-maternidade-rural/: "será que tenho direito?" para quem vive da roça ou da pesca.
// Não calcula valores (o benefício do segurado especial é de um salário mínimo): aponta o que já parece cumprido,
// o que falta e os documentos para o caso. As respostas só saem do navegador se a pessoa tocar no WhatsApp.
// Usa o molde de ferramenta-trabalhista.mjs.

import { campo } from './calculadora.mjs';
import { paginaFerramenta, opcoes, INTEIRO, FONTE } from './ferramenta-trabalhista.mjs';

export const SIMULADOR_RURAL_SLUG = 'simulador-aposentadoria-salario-maternidade-rural';
export const SIMULADOR_RURAL_ATUALIZADO = '2026-12-29';

// [id, texto, para quem aparece: 'familia', 'pesca', 'emprego' ou 'todos']
const DOCUMENTOS = [
  ['caf', 'CAF ou DAP (cadastro da agricultura familiar)', 'familia'],
  ['terra', 'Documento da terra ou contrato de arrendamento, parceria ou comodato', 'familia'],
  ['notas', 'Notas fiscais ou bloco de notas da venda da produção ou do pescado', 'familia'],
  ['entrega', 'Comprovante de entrega da produção a cooperativa ou entreposto de pescado', 'familia'],
  ['incra', 'Licença de ocupação ou permissão do Incra', 'familia'],
  ['pescador', 'Registro de pescador ou carteira da colônia de pescadores', 'pesca'],
  ['sindicato', 'Carteira ou ficha do sindicato rural', 'todos'],
  ['ctps', 'Carteira de trabalho ou contrato como trabalhador rural', 'emprego'],
  ['certidoes', 'Certidão de casamento ou de nascimento dos filhos com profissão de lavrador(a) ou pescador(a)', 'todos'],
  ['escola', 'Ficha de matrícula na escola ou cadastro no posto de saúde com endereço na roça', 'todos'],
  ['ir', 'Declaração de Imposto de Renda com renda da produção rural', 'familia'],
];

const PURO = `
  var DOCS = ${JSON.stringify(DOCUMENTOS)};
  function docsDoCaso(trabalho, regime){
    return DOCS.filter(function(d){
      if(d[2] === 'todos') return true;
      if(d[2] === 'pesca') return trabalho === 'pesca';
      if(d[2] === 'emprego') return regime === 'empregado' || regime === 'diarista';
      if(regime !== 'familia') return false;
      return !(trabalho === 'pesca' && (d[0] === 'terra' || d[0] === 'incra' || d[0] === 'caf'));
    });
  }

  function avaliarRural(inp){
    var hoje = inp.hoje, itens = [], alertas = [];
    var aposenta = inp.beneficio === 'aposentadoria';
    function item(nome, situacao, explicacao){ itens.push({ nome: nome, situacao: situacao, explicacao: explicacao }); }

    if(inp.regime === 'familia'){
      if(inp.terra === 'mais' && inp.trabalho === 'roca')
        item('Condição de segurado especial', 'conferir', 'Área maior que 4 módulos fiscais sai da categoria. Pode haver direito como contribuinte individual, que precisa pagar o INSS.');
      else if(inp.terra === 'naosei' && inp.trabalho === 'roca')
        item('Condição de segurado especial', 'conferir', 'Trabalho por conta própria ou em família conta. Falta conferir se a área tem até 4 módulos fiscais.');
      else item('Condição de segurado especial', 'ok', 'Em princípio, sim: trabalho por conta própria ou em família, sem empregado permanente. Outras rendas, o uso de empregados temporários e o tipo de atividade também contam (Lei 8.213/1991, art. 11).');
    } else if(inp.regime === 'permanente'){
      item('Condição de segurado especial', 'conferir', 'Com empregado permanente, a lei não considera segurado especial. Pode haver direito como contribuinte individual, que precisa pagar o INSS.');
    } else if(inp.regime === 'empregado'){
      item('Categoria', 'conferir', 'Empregado rural com carteira segue as regras de empregado, e não as de segurado especial.');
    } else {
      item('Categoria', 'conferir', 'Diarista ou trabalho para patrão sem carteira precisa de análise: a prova e o enquadramento são diferentes.');
    }

    var out = { beneficio: inp.beneficio, itens: itens, alertas: alertas };

    if(aposenta){
      var nasc = parseDataISO(inp.nascimento);
      if(!nasc || nasc > hoje || nasc.getUTCFullYear() < 1900) throw erro('Informe a sua data de nascimento.', 'nascimento');
      if(inp.sexo !== 'mulher' && inp.sexo !== 'homem') throw erro('Escolha mulher ou homem.', 'sexo');
      var anos = inp.anos;
      if(!(anos >= 0) || anos > 90 || anos % 1) throw erro('Informe quantos anos você trabalhou na roça ou na pesca, em número inteiro. Se foi menos de 1 ano, escreva 0.', 'anos');
      var idadeMin = inp.sexo === 'mulher' ? 55 : 60, idade = anosCompletos(nasc, hoje);
      if(anos > Math.max(0, idade - 5)) throw erro('O tempo de trabalho informado não combina com a sua idade. Confira.', 'anos');
      var quando = addMeses(nasc, idadeMin * 12);
      item('Idade (' + idadeMin + ' anos)', idade >= idadeMin ? 'ok' : 'falta', idade >= idadeMin ? 'Você tem ' + idade + ' anos.' : 'Você tem ' + idade + ' anos. Completa ' + idadeMin + ' em ' + fmtData(quando) + '.');
      item('Tempo rural (15 anos, ou 180 meses)', anos >= 15 ? 'ok' : 'falta', anos >= 15 ? 'Você informou ' + anos + ' anos. Falta provar com documentos.' : 'Você informou ' + anos + ' ano(s). Faltariam ' + (15 - anos) + '.');
      if(inp.atual === 'sim') item('Continua na atividade', 'ok', 'Você informou que ainda trabalha na roça ou na pesca.');
      else if(inp.atual === 'pouco') item('Continua na atividade', 'conferir', 'Quem parou há pouco pode ainda estar protegido. É preciso conferir as datas.');
      else item('Continua na atividade', 'conferir', 'Em regra, é preciso estar na roça ou na pesca ao completar a idade. Quem já tinha a idade e o tempo quando parou pode ter direito adquirido (STJ, Tema 642). É preciso conferir as datas.');

      var urbano = inp.urbano || 0;
      if(!(urbano >= 0) || urbano > 70) throw erro('Informe os anos de trabalho na cidade em número, por exemplo 3.', 'urbano');
      if(urbano > 0) alertas.push('Trabalho na cidade ou com carteira não tira o direito automaticamente. A lei permite, por exemplo, atividade paga de até 120 dias por ano (Lei 8.213/1991, art. 11, § 9º, III). Períodos maiores precisam de análise.');
      if(urbano > 0 && anos + urbano >= 15 && (anos < 15 || inp.atual !== 'sim')){
        var idadeH = inp.sexo === 'mulher' ? 62 : 65;
        alertas.push('Somando o tempo rural e o da cidade, pode caber a aposentadoria híbrida, aos ' + idadeH + ' anos (sem a redução da idade). ' + (idade >= idadeH ? 'Você já tem essa idade.' : 'Você completa ' + idadeH + ' anos em ' + fmtData(addMeses(nasc, idadeH * 12)) + '.'));
      }
      if(anos >= 15) alertas.push('Os 15 anos precisam ser de atividade rural comprovada, ainda que com interrupções (Lei 8.213/1991, art. 48, § 2º).');
    } else {
      var ev = parseDataISO(inp.evento);
      if(!ev || ev.getUTCFullYear() < 1990) throw erro('Informe a data do parto, da adoção ou do aborto. Se o bebê ainda não nasceu, informe a data prevista.', 'evento');
      var futuro = ev > hoje;
      if(futuro && inp.tipoEvento !== 'parto') throw erro('Para adoção ou aborto, informe uma data que já passou.', 'evento');
      if(futuro && diffDias(hoje, ev) > 300) throw erro('Confira a data: ela está muito à frente.', 'evento');
      if(inp.naEpoca !== 'nao' && inp.regime !== 'familia') item('Trabalhava na roça ou na pesca na época', 'conferir', 'Como não é o caso de segurada especial, as regras mudam conforme o vínculo e a contribuição.');
      else if(inp.naEpoca === 'sim') item('Trabalhava na roça ou na pesca na época', 'ok', 'Falta provar com documentos. Não se exige mais um número mínimo de contribuições (STF, ADIs 2.110 e 2.111).');
      else if(inp.naEpoca === 'pouco') item('Trabalhava na roça ou na pesca na época', 'conferir', 'Quem tinha parado pode ainda estar no período em que a proteção do INSS continua. É preciso conferir as datas.');
      else item('Trabalhava na roça ou na pesca na época', 'conferir', 'Quem já tinha parado pode ainda estar no período em que a proteção do INSS continua, ou ter direito por emprego anterior ou contribuição. É preciso conferir as datas.');
      var limite = addMeses(ev, 60);
      if(futuro) item('Prazo para pedir', 'ok', 'Na gravidez, o afastamento pode começar até 28 dias antes do parto (a partir de ' + fmtData(addDias(ev, -28)) + ', pela data que você informou).');
      else item('Prazo para pedir (5 anos)', limite >= hoje ? 'ok' : 'conferir', limite >= hoje ? 'Vai, em regra, até ' + fmtData(limite) + '.' : 'O prazo comum terminou em ' + fmtData(limite) + '. Se houve pedido anterior ou situação especial, vale conferir.');
      out.duracao = inp.tipoEvento === 'aborto' ? '2 semanas' : '120 dias';
      out.salario = ev.getUTCFullYear() >= 2021 ? salarioMinimoEm(ev.getUTCFullYear(), ev.getUTCMonth() + 1) : 0;
      out.anoEvento = ev.getUTCFullYear();
      if(inp.regime === 'familia'){
        alertas.push('Não há mais exigência de carência para o salário-maternidade. A trabalhadora rural precisa mostrar que era segurada na época, mesmo que no período em que a proteção do INSS continua. Documentos de antes do parto ajudam nessa prova.');
        alertas.push('Quando o benefício é pago direto pelo INSS, a lei manda conceder em até 30 dias do pedido; passado o prazo, a concessão é provisória e depois conferida (art. 73-A, incluído pela Lei 15.415/2026).');
      }
      if(inp.tipoEvento === 'parto') alertas.push('Se a mãe ou o bebê ficar internado por mais de 2 semanas por complicação do parto, o benefício dura mais: a internação e mais 120 dias depois da alta, descontado o que foi recebido antes do parto (art. 71, § 3º).');
      if(inp.regime === 'empregado') alertas.push('Empregada com carteira assinada na época pede o salário-maternidade como empregada. ' + (inp.tipoEvento === 'parto' ? 'No parto, em regra é a empresa que paga.' : (inp.tipoEvento === 'adocao' ? 'Na adoção, quem paga é o INSS (Lei 8.213/1991, art. 71-A, § 1º).' : 'Confira com a empresa quem faz o pagamento no seu caso.')));
      if(inp.urbano > 0) alertas.push('Se você teve carteira assinada ou pagou o INSS antes, também vale conferir o direito por esse caminho.');
    }

    var lista = docsDoCaso(inp.trabalho, inp.regime), tem = inp.docs || [];
    out.tem = lista.filter(function(d){ return tem.indexOf(d[0]) > -1; }).map(function(d){ return d[1]; });
    out.procurar = lista.filter(function(d){ return tem.indexOf(d[0]) < 0; }).map(function(d){ return d[1]; });
    item('Documentos da época', out.tem.length >= 2 ? 'ok' : 'conferir', out.tem.length >= 2 ? 'Você marcou ' + out.tem.length + ' tipos de documento. É preciso conferir as datas e os nomes.' : (out.tem.length ? 'Você marcou 1 tipo de documento. Vale reunir outros, de anos diferentes.' : 'Nenhum documento marcado. Só testemunhas, em regra, não bastam (Súmula 149 do STJ).'));
    if(!out.tem.length) alertas.push('Documento no nome do marido, da esposa ou do companheiro também pode ajudar. A TNU já admitiu, como começo de prova, documento que o qualifica como empregado rural (Tema 327).');

    var falta = itens.filter(function(i){ return i.situacao === 'falta'; }).length, conf = itens.filter(function(i){ return i.situacao === 'conferir'; }).length;
    out.veredito = falta ? 'falta' : (conf ? 'conferir' : 'ok');
    return out;
  }
`;

const TELA = `
  var NOMES = { ok: 'Parece atender', falta: 'Falta', conferir: 'Conferir' };
  var TITULOS = { ok: 'Os pontos principais parecem atendidos', falta: 'Pelo que você informou, ainda falta algo', conferir: 'Há pontos para conferir' };

  function ajustar(){
    var ap = $('beneficio').value === 'aposentadoria', reg = $('regime').value;
    mostrarSe('box-aposentadoria', ap);
    mostrarSe('box-maternidade', !ap);
    mostrarSe('box-terra', $('trabalho').value === 'roca' && reg === 'familia');
    var lista = docsDoCaso($('trabalho').value, reg).map(function(d){ return d[0]; });
    document.querySelectorAll('.doc').forEach(function(l){ l.style.display = lista.indexOf(l.querySelector('input').value) > -1 ? 'flex' : 'none'; });
  }
  ['beneficio','trabalho','regime'].forEach(function(id){ $(id).addEventListener('change', ajustar); });
  ajustar();

  ligar(function(){
    var docs = [];
    document.querySelectorAll('.doc input:checked').forEach(function(c){ docs.push(c.value); });
    var beneficio = $('beneficio').value, ap = beneficio === 'aposentadoria';
    var r = avaliarRural({ beneficio: beneficio, trabalho: $('trabalho').value, regime: $('regime').value, terra: $('terra').value,
      nascimento: ap ? data('nascimento') : '', sexo: $('sexo').value, anos: ap ? num('anos', NaN) : 0, atual: $('atual').value, urbano: num('urbano', 0),
      tipoEvento: $('tipoEvento').value, evento: ap ? '' : data('evento'), naEpoca: $('naEpoca').value, docs: docs, hoje: parseDataISO(hojeISO()) });

    var h = secRow('Requisitos');
    r.itens.forEach(function(i){ h += row(i.nome, i.explicacao, NOMES[i.situacao]); });
    if(!ap){
      h += secRow('O benefício');
      h += row('Duração', 'em regra', r.duracao);
      if($('regime').value === 'familia' && r.salario) h += row('Valor mensal', 'um salário mínimo de ' + r.anoEvento + ', para a segurada especial. Acompanha o reajuste do mínimo', r.salario);
    }
    if(r.tem.length){ h += secRow('Documentos que você marcou'); r.tem.forEach(function(d){ h += row(d, '', 'Tem'); }); }
    if(r.procurar.length){ h += secRow('Vale procurar'); r.procurar.forEach(function(d){ h += row(d, '', ''); }); }
    h += secRow('Para levar em qualquer caso');
    h += row('Documento com foto e CPF', '', '');
    if($('regime').value === 'familia') h += row('Autodeclaração rural', 'pode ser feita no Meu INSS, no pedido ou em até 30 dias depois', '');
    if(!ap) h += row($('tipoEvento').value === 'adocao' ? 'Termo de guarda ou nova certidão da criança' : ($('tipoEvento').value === 'aborto' ? 'Documentos médicos' : 'Certidão de nascimento da criança (ou atestado médico, antes do parto)'), '', '');

    var nome = ap ? 'aposentadoria rural por idade' : 'salário-maternidade rural';
    var msg = 'Olá, Dr. Gabriel! Fiz o teste de ' + nome + ' no site.\\n'
      + r.itens.map(function(i){ return '- ' + i.nome + ': ' + NOMES[i.situacao]; }).join('\\n')
      + '\\nDocumentos que tenho: ' + (r.tem.length ? r.tem.join('; ') : 'nenhum marcado')
      + '\\nGostaria de conferir o meu caso.';
    return { rotulo: ap ? 'Aposentadoria rural por idade' : 'Salário-maternidade rural', total: TITULOS[r.veredito],
      resumo: 'Resultado indicativo. Quem decide é o INSS ou o juiz, depois de ver os documentos.', tabela: h, alertas: r.alertas, mensagem: msg };
  });
`;

const faq = [
  ['Quem trabalha na roça se aposenta com quantos anos?', 'Na aposentadoria rural por idade, a mulher com 55 anos e o homem com 60 anos, com 15 anos de atividade rural comprovada.'],
  ['Precisa ter pago o INSS?', 'O segurado especial (agricultor familiar e pescador artesanal, por exemplo) não precisa de contribuição mensal. Precisa provar o trabalho rural.'],
  ['Quem tem salário-maternidade rural?', 'A segurada especial que trabalhava na roça ou na pesca na época do parto, da adoção ou do aborto não criminoso. O pedido pode ser feito, em regra, em até 5 anos.'],
  ['Só testemunhas servem como prova?', 'Em regra, não. É preciso um começo de prova em documentos, e as testemunhas completam (Lei 8.213/1991, art. 55, § 3º, e Súmula 149 do STJ).'],
  ['Trabalhei um tempo na cidade. Perdi o direito?', 'Não automaticamente. Depende de quanto tempo foi e de quando. Também existe a aposentadoria híbrida, que soma o tempo rural e o da cidade, com a idade maior.'],
];

const link = (href, texto) => FONTE.externo(href, texto);

export function paginaSimuladorRural(ctx) {
  const docs = `<fieldset class="fgts-ano"><legend>Quais documentos você tem?</legend>
            ${DOCUMENTOS.map(([id, t]) => `<label class="doc" style="display:flex;gap:10px;align-items:flex-start;font-weight:400;min-height:44px;margin:0;padding:8px 0;cursor:pointer"><input type="checkbox" value="${id}" style="width:20px;min-width:20px;min-height:20px;margin:2px 0 0"><span>${t}</span></label>`).join('\n            ')}
          </fieldset>`;
  return paginaFerramenta({
    slug: SIMULADOR_RURAL_SLUG, id: 'simulador_rural', nome: 'Aposentadoria e salário-maternidade rural: tenho direito?', curto: 'Roça e pesca',
    area: 'Direito Previdenciário', tituloResultado: 'O que o teste viu',
    titulo: 'Aposentadoria rural e salário-maternidade: teste',
    descricao: 'Trabalha na roça ou na pesca? Responda perguntas simples e veja os requisitos e os documentos da aposentadoria ou do salário-maternidade.',
    aviso: 'este teste é <strong>indicativo</strong> e usa só o que você responder. Ele não concede nem nega benefício. As suas respostas não são enviadas a ninguém, a não ser que você toque no botão do WhatsApp.',
    lead: 'Para quem vive da roça, da pesca ou do marisco: veja o que você já parece cumprir, o que falta e quais documentos procurar.',
    sub: 'Leva cerca de 2 minutos.',
    campos: [
      opcoes('beneficio', 'O que você quer saber?', [['aposentadoria', 'Se posso me aposentar'], ['maternidade', 'Se tenho salário-maternidade']]),
      opcoes('trabalho', 'Em que você trabalha ou trabalhava?', [['roca', 'Roça (plantio ou criação)'], ['pesca', 'Pesca ou marisco'], ['extrativismo', 'Extrativismo (piaçava, dendê etc.)']]),
      opcoes('regime', 'Como é ou era esse trabalho?', [['familia', 'Por conta própria ou em família'], ['permanente', 'Com empregado fixo'], ['diarista', 'Diarista ou sem carteira'], ['empregado', 'Empregado com carteira']]),
      `<div id="box-terra">${opcoes('terra', 'Qual o tamanho da terra?', [['ate', 'Até 4 módulos fiscais'], ['mais', 'Mais de 4 módulos fiscais'], ['naosei', 'Não sei']], 'O módulo fiscal muda de um município para outro. O dado aparece no cadastro do imóvel rural.')}</div>`,
      `<div id="box-aposentadoria" class="sub-grid">
          ${campo('nascimento', 'Quando você nasceu?', 'type="date"')}
          ${opcoes('sexo', 'Você é', [['mulher', 'Mulher'], ['homem', 'Homem']])}
          ${campo('anos', 'Quantos anos, somando tudo, você trabalhou na roça ou na pesca?', `${INTEIRO} placeholder="Ex.: 20"`, 'Conta também o tempo trabalhado em família desde jovem. O período antes da maioridade precisa de análise.')}
          ${opcoes('atual', 'Ainda trabalha na roça ou na pesca?', [['sim', 'Sim'], ['pouco', 'Parei há menos de 1 ano'], ['muito', 'Parei há mais tempo']])}
          </div>`,
      `<div id="box-maternidade" class="sub-grid">
          ${opcoes('tipoEvento', 'O que aconteceu?', [['parto', 'Nasceu ou vai nascer um filho'], ['adocao', 'Adoção ou guarda para adoção'], ['aborto', 'Aborto não criminoso']])}
          ${campo('evento', 'Em que data?', 'type="date"', 'Se o bebê ainda não nasceu, informe a data prevista.')}
          ${opcoes('naEpoca', 'Nessa época, você trabalhava na roça ou na pesca?', [['sim', 'Sim'], ['pouco', 'Tinha parado fazia pouco tempo'], ['nao', 'Não']])}
          </div>`,
      campo('urbano', 'Já trabalhou na cidade ou com carteira assinada fora da roça? Quantos anos?', `${INTEIRO} placeholder="Ex.: 2"`, 'Opcional. Se nunca, deixe em branco.'),
      docs,
    ].join('\n          '),
    botao: 'Ver se posso ter direito',
    obs: 'O teste não analisa todas as situações (por exemplo, outras rendas da família ou povos indígenas, que têm comprovação própria) e não substitui a leitura dos documentos.',
    puro: PURO, tela: TELA, faq, artigos: [],
    texto: `<p>Para entender as regras com calma, leia <a href="/artigos/aposentadoria-por-idade-rural-requisitos-como-provar/">aposentadoria por idade rural: requisitos e como provar</a>, <a href="/artigos/salario-maternidade-sem-carteira-assinada/">salário-maternidade sem carteira assinada</a> e <a href="/artigos/aposentadoria-rural-negada-o-que-fazer/">aposentadoria rural negada: o que fazer</a>.</p>
      <h2 id="regras">O que o teste confere?</h2>
      <div class="tbl"><table>
        <thead><tr><th>Ponto</th><th>Aposentadoria por idade</th><th>Salário-maternidade</th></tr></thead>
        <tbody>
          <tr><td>Idade</td><td>55 anos (mulher) e 60 (homem)</td><td>Não há idade mínima no teste</td></tr>
          <tr><td>Tempo na atividade</td><td>15 anos (180 meses)</td><td>Ser segurada especial na época</td></tr>
          <tr><td>Prova</td><td>Autodeclaração, cadastro e documentos</td><td>Autodeclaração, cadastro e documentos</td></tr>
          <tr><td>Valor</td><td>1 salário mínimo (segurado especial)</td><td>1 salário mínimo (segurada especial), em regra por 120 dias</td></tr>
        </tbody>
      </table></div>
      <p>Algumas páginas oficiais ainda informam a regra antiga de 10 meses de carência para o salário-maternidade. O STF derrubou essa exigência nas ADIs 2.110 e 2.111.</p>`,
    fontes: [
      `Lei nº 8.213/1991, arts. 11, VII e §§ 1º e 9º, III, 25, 39, 48, 55, § 3º, 71 a 73-A e 106 — ${link('https://www2.camara.leg.br/legin/fed/lei/1991/lei-8213-24-julho-1991-363650-normaatualizada-pl.html', 'texto atualizado na Câmara dos Deputados')}.`,
      `Constituição Federal, art. 201, § 7º (idades) — ${FONTE.cf}.`,
      'Supremo Tribunal Federal, ADIs 2.110 e 2.111 (carência do salário-maternidade), e Instrução Normativa PRES/INSS nº 188/2025.',
      `INSS, ${link('https://www.gov.br/inss/pt-br/direitos-e-deveres/salario-maternidade/salario-maternidade', 'Salário-maternidade')} (dispensa de carência para todas as categorias).`,
      `INSS, ${link('https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias/aposentadoria-por-idade-do-trabalhador-rural', 'Aposentadoria por idade do trabalhador rural')}.`,
      `Governo Federal, ${link('https://www.gov.br/pt-br/servicos/solicitar-salario-maternidade-rural', 'Solicitar salário-maternidade rural')} (documentos e prazo de 5 anos).`,
      `STJ, ${link('https://scon.stj.jus.br/SCON/pesquisar.jsp?b=SUMU&sumula=149', 'Súmula 149')}.`,
      'STJ, Tema 642 (atividade rural ao completar a idade, ressalvado o direito adquirido).',
      `TNU, Tema 327 — ${link('https://www.migalhas.com.br/quentes/420314/documento-de-conjuge-como-rural-e-inicio-de-prova-para-previdencia', 'notícia no Migalhas')}.`,
    ],
    outras: [
      ['/calculadora-beneficio-inss/', 'Simulador de aposentadoria'],
      ['/simulador-bpc-deficiencia/', 'Deficiência (BPC)'],
    ],
    nota: 'O teste tem caráter exclusivamente informativo e não substitui a análise individual do seu caso por um advogado.',
    prox: { titulo: 'O INSS já negou?', texto: 'Há prazo para recorrer, e o motivo da negativa mostra o que precisa ser provado.', href: '/artigos/aposentadoria-rural-negada-o-que-fazer/', botao: 'Ver o que fazer' },
    ctaTitulo: 'Ficou com dúvida sobre os documentos?',
  }, ctx);
}
