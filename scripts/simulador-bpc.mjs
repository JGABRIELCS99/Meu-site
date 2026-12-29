// Página /simulador-bpc-deficiencia/ — Triagem indicativa da avaliação biopsicossocial do BPC.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos do site.
// O cálculo roda no navegador do visitante. As respostas só saem dali se a própria pessoa
// tocar em "Falar com o especialista": elas vão no texto do WhatsApp, que ela vê antes de enviar.
// Para o analytics vão apenas os nomes dos eventos (acesso, resultado, clique), sem respostas.

export const SIMULADOR_BPC_SLUG = 'simulador-bpc-deficiencia';
export const SIMULADOR_BPC_ATUALIZADO = '2026-12-29';

const WA_MSG_BPC = 'Olá, Dr. Gabriel. Fiz a simulação do BPC (deficiência) no site e gostaria de falar com o especialista sobre o meu caso. Pode me ajudar?';

// ---------------------------------------------------------------------
// VALORES QUE MUDAM. Atualize aqui; os textos da página acompanham.
// ---------------------------------------------------------------------
export const CFG_BPC = {
  // Salário mínimo por ano, em reais. 2027: Decreto nº 13.219, de 23/12/2026.
  salarios: { 2026: 1621, 2027: 1743 },
  // Desconto por categoria, uma vez cada, sobre a renda total da família.
  // Portaria Conjunta MDS/INSS nº 34/2025, art. 8º, §§ 4º a 7º, e Anexo I (redação da nº 45/2026).
  gastos: [
    { id: 'medicamentos', nome: 'Medicamentos', valor: 56 },
    { id: 'consultas', nome: 'Consultas e tratamentos médicos', valor: 110 },
    { id: 'fraldas', nome: 'Fraldas', valor: 120 },
    { id: 'alimentacao', nome: 'Alimentação especial', valor: 147 },
    { id: 'centro-dia', nome: 'Centro-Dia (serviço da assistência social)', valor: 40 },
  ],
  // Os 9 domínios de "Atividades e Participação" da Portaria Conjunta MDS/INSS nº 2/2015.
  dominios: [
    { id: 'aprendizagem', nome: 'Aprender e entender', pergunta: 'Tem dificuldade para aprender, prestar atenção, lembrar ou tomar decisões?', detalhe: 'Pense na memória, na atenção, na leitura e em entender explicações.' },
    { id: 'tarefas', nome: 'Rotina e tarefas', pergunta: 'Tem dificuldade para começar e terminar tarefas, seguir uma rotina ou lidar com pressão e imprevistos?', detalhe: 'Pense em organizar o dia e em como reage quando algo muda.' },
    { id: 'comunicacao', nome: 'Comunicação', pergunta: 'Tem dificuldade para falar, ouvir, entender os outros ou ser compreendido?', detalhe: 'Pense em conversas, telefone, leitura de avisos e comunicação fora de casa.' },
    { id: 'mobilidade', nome: 'Mobilidade', pergunta: 'Tem dificuldade para andar, subir escadas, usar as mãos, sair de casa ou pegar transporte?', detalhe: 'Pense em distância, equilíbrio, quedas e necessidade de apoio.' },
    { id: 'autocuidado', nome: 'Cuidado pessoal', pergunta: 'Tem dificuldade para tomar banho, vestir-se, comer, usar o banheiro ou cuidar da própria saúde?', detalhe: 'Pense no que consegue fazer com segurança e no tempo necessário.' },
    { id: 'domestica', nome: 'Vida doméstica', pergunta: 'Tem dificuldade para cuidar da casa, preparar comida, limpar ou fazer compras?', detalhe: 'Pense nas tarefas necessárias para viver com autonomia.' },
    { id: 'relacoes', nome: 'Relação com as pessoas', pergunta: 'Tem dificuldade para conviver com a família, fazer amizades ou lidar com outras pessoas?', detalhe: 'Pense em isolamento, crises, medo e preconceito.' },
    { id: 'escola-trabalho', nome: 'Escola e trabalho', pergunta: 'Tem dificuldade para estudar, trabalhar ou permanecer na escola ou no emprego?', detalhe: 'Pense também em faltas, adaptações e no que já precisou abandonar.' },
    { id: 'comunidade', nome: 'Vida na comunidade', pergunta: 'Tem dificuldade para participar de lazer, igreja, festas, reuniões ou outras atividades fora de casa?', detalhe: 'Pense no que deixou de fazer e no que impede a participação.' },
  ],
};

const reais = (v) => `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// ---------------------------------------------------------------------
// FUNÇÕES DE CÁLCULO. São copiadas para a página com toString(); por isso
// usam só os próprios parâmetros e JavaScript simples (sem import).
// ---------------------------------------------------------------------

// Lê dinheiro escrito à brasileira e devolve centavos. Vazio = null. Texto inválido = NaN.
export function lerDinheiro(texto) {
  var s = String(texto === null || texto === undefined ? '' : texto).replace(/\s/g, '').replace(/^R\$/i, '');
  if (!s) return null;
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s) || /^\d+(,\d{1,2})?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
  else if (!/^\d+\.\d{1,2}$/.test(s)) return NaN;
  return Math.round(Number(s) * 100);
}

// inp.renda, inp.beneficioExcluido, inp.estagio e inp.bolsaFamilia em centavos. inp.hoje = 'AAAA-MM-DD'.
export function calcularBPC(inp, cfg) {
  var ROTULOS = ['Sem dificuldade', 'Leve', 'Moderada', 'Grave', 'Não consegue'];
  var GRAUS = ['nenhuma', 'leve', 'moderada', 'grave', 'completa'];

  // 1) Dificuldades no dia a dia: média dos domínios, com as faixas da Portaria nº 2/2015
  // (o -0,1 é da própria fórmula: tudo "leve" dá leve; tudo "moderada" dá moderada).
  var dominios = cfg.dominios.map(function (d) {
    var v = inp.dominios[d.id];
    var na = v === 'na';
    return { id: d.id, nome: d.nome, naoSeAplica: na, pontos: na ? 0 : Number(v), rotulo: na ? 'Não se aplica pela idade' : ROTULOS[Number(v)] };
  });
  var validos = dominios.filter(function (d) { return !d.naoSeAplica; });
  var total = validos.reduce(function (s, d) { return s + d.pontos; }, 0);
  var maximo = validos.length * 4;
  var percentual = maximo ? total / maximo * 100 : 0;
  var p = percentual - 0.1;
  var grau = p < 5 ? 0 : p < 25 ? 1 : p < 50 ? 2 : p < 96 ? 3 : 4;
  var graves = validos.filter(function (d) { return d.pontos >= 3; }).length;
  var moderadasOuMais = validos.filter(function (d) { return d.pontos >= 2; }).length;

  // 2) Corpo e mente, e barreiras.
  var corpo = inp.corpo === 'nao-sei' ? null : Number(inp.corpo);
  var barreiraForte = inp.barreiras === 'muitas' || inp.barreiras === 'impedem';

  // 3) Leitura inspirada na Tabela Conclusiva (Anexo IV da Portaria nº 2/2015).
  var faixaFuncional, limitrofe = false;
  if (grau <= 1 || (corpo !== null && corpo <= 1)) faixaFuncional = 'fracos';
  else if (corpo === null) faixaFuncional = 'moderados';
  else if (corpo === 2 && grau === 2) { limitrofe = true; faixaFuncional = barreiraForte ? 'moderados' : 'fracos'; }
  else faixaFuncional = 'fortes';

  // 4) Duração: tempo que já passou + tempo que ainda deve durar.
  var meses = inp.anosExistentes * 12 + inp.mesesExistentes;
  var frente = { 'menos-6': [0, 6], '6-12': [6, 12], '1-2': [12, 24], '2-mais': [24, Infinity], 'permanente': [24, Infinity], 'incerta': [0, Infinity] }[inp.previsao];
  var duracao = meses + frente[0] >= 24 ? 'longa' : meses + frente[1] < 24 ? 'curta' : 'incerta';

  var faixa = faixaFuncional;
  if (duracao === 'curta') faixa = 'fracos';
  else if (duracao === 'incerta' && faixa === 'fortes') faixa = 'moderados';

  // 5) Renda, em centavos. O limite inclui quem fica exatamente em 1/4.
  var ano = Number(inp.hoje.slice(0, 4));
  var anos = Object.keys(cfg.salarios).map(Number).sort();
  var anoRef = Math.max(anos[0], Math.min(ano, anos[anos.length - 1]));
  var sm = Math.round(cfg.salarios[anoRef] * 100);
  var gastos = cfg.gastos.filter(function (g) { return inp.gastos.indexOf(g.id) > -1; });
  var descontoGastos = gastos.reduce(function (s, g) { return s + Math.round(g.valor * 100); }, 0) + (inp.gastosAMais || 0);
  var rendaSemBolsa = Math.max(0, inp.renda - inp.beneficioExcluido - inp.estagio - descontoGastos);
  var rendaConsiderada = Math.max(0, inp.renda - inp.beneficioExcluido - inp.estagio + inp.bolsaFamilia - descontoGastos);
  function cabe(valor, salario) { return valor * 4 <= salario * inp.membros; }
  var rendaDentro = cabe(rendaConsiderada, sm);
  var dentroSemBolsa = cabe(rendaSemBolsa, sm);
  var proximo = cfg.salarios[anoRef + 1] ? Math.round(cfg.salarios[anoRef + 1] * 100) : null;
  var dentroProximoAno = proximo !== null && !rendaDentro && cabe(rendaConsiderada, proximo);

  // 6) Pontos favoráveis e de atenção.
  var fav = [], ate = [];
  if (inp.idade === '65-mais') fav.push('A partir de 65 anos existe também o BPC para a pessoa idosa, que não depende da avaliação da deficiência. A renda, o CadÚnico e a biometria continuam sendo conferidos.');
  if (inp.idade === 'menos-16') ate.push('Até os 16 anos incompletos, a avaliação compara a criança ou o adolescente com outros da mesma idade e observa o impacto nas atividades e na participação social.');
  if (inp.natureza === 'nao-sei') ate.push('Vale conferir nos laudos qual é a natureza do impedimento: física, mental, intelectual ou sensorial.');
  if (duracao === 'longa') fav.push('A duração informada alcança o longo prazo: efeitos por pelo menos 2 anos.');
  else if (duracao === 'incerta') ate.push('Pelo que foi informado, ainda não dá para saber se os efeitos chegam a 2 anos. Quando a duração não pode ser prevista, o regulamento admite a concessão com reavaliação depois. O que o médico escreve sobre o prazo é importante.');
  else ate.push('Somando o tempo que já passou e a previsão, a duração fica abaixo de 2 anos, o que enfraquece o enquadramento como impedimento de longo prazo.');
  if (duracao === 'longa' && inp.previsao === 'menos-6') ate.push('A previsão é de melhora em menos de 6 meses. A avaliação pode considerar que o impedimento está perto do fim.');
  if (graves) fav.push(graves + (graves === 1 ? ' área da vida com dificuldade grave ou impossibilidade.' : ' áreas da vida com dificuldade grave ou impossibilidade.'));
  if (moderadasOuMais >= 3) fav.push('A limitação aparece em várias áreas da vida, e não em uma tarefa isolada.');
  if (graves && grau <= 1) ate.push('Há dificuldade grave em alguma área, mas a média das áreas ficou baixa. Convém detalhar como essa dificuldade afeta o resto do dia.');
  if (corpo === null) ate.push('Falta saber a gravidade do problema de saúde ou da deficiência, que é a parte da avaliação médica.');
  else if (corpo <= 1) ate.push('A gravidade informada para o corpo ou a mente foi baixa. Isso costuma pesar contra na avaliação do INSS. Desde abril de 2026, o perito também deve considerar as barreiras, as limitações e o acesso a tratamento (Portaria Conjunta nº 37/2026).');
  else if (corpo >= 3) fav.push('A alteração no corpo ou na mente foi informada como ' + (corpo === 3 ? 'grave.' : 'muito grave ou total.'));
  if (limitrofe) ate.push(barreiraForte
    ? 'O quadro é intermediário: gravidade moderada e dificuldade moderada. Nesse caso, as barreiras informadas pesam a favor e precisam ficar bem demonstradas na avaliação social.'
    : 'O quadro é intermediário: gravidade moderada e dificuldade moderada. Nesse caso, barreiras graves ao redor da pessoa podem mudar a conclusão. Confira se todas foram consideradas.');
  if (inp.ajuda === 'todos-dias' || inp.ajuda === 'quase-tudo') fav.push('Há necessidade frequente de ajuda de outra pessoa.');
  else if (inp.ajuda === 'as-vezes') fav.push('Há necessidade ocasional de ajuda de outra pessoa.');
  if (inp.tecnologia === 'sim-limitacao') fav.push('Mesmo com aparelho ou apoio, permanece limitação importante.');
  if (inp.tecnologia === 'preciso-sem-acesso') fav.push('Há necessidade de aparelho ou apoio sem acesso efetivo.');
  if (inp.tecnologia === 'sim-ajuda') ate.push('O aparelho ou apoio resolve boa parte da dificuldade, e a avaliação observará a limitação que restou.');
  if (barreiraForte) fav.push('As barreiras do ambiente aumentam de forma relevante a dificuldade de participar.');
  else if (inp.barreiras === 'algumas') fav.push('Existem barreiras do ambiente que se somam ao impedimento.');
  if (inp.laudos === 'detalhados') fav.push('Há documentos detalhados sobre limitações e duração.');
  else if (inp.laudos === 'diagnostico') ate.push('Documento só com diagnóstico costuma dizer pouco sobre as limitações e a duração.');
  else if (inp.laudos === 'antigos') ate.push('Documentos antigos ou incompletos podem não mostrar a situação atual.');
  else if (inp.laudos === 'nenhum') ate.push('A falta de laudos e exames dificulta comprovar o impedimento e a duração.');
  else ate.push('Convém conferir se os documentos descrevem as limitações e a duração, e não só o nome da doença.');
  if (inp.tratamento === 'regular') fav.push('O acompanhamento regular ajuda a mostrar a evolução do quadro.');
  if (inp.tratamento === 'sem-acesso') ate.push('A falta de acesso ao tratamento mostra vulnerabilidade, mas também pode deixar a prova médica incompleta.');
  if (inp.tratamento === 'irregular') ate.push('Tratamento irregular ou interrompido pode gerar dúvidas sobre a evolução e a duração.');

  if (rendaDentro) fav.push('A renda estimada por pessoa está dentro do limite geral de 1/4 do salário mínimo.');
  else {
    ate.push('A renda estimada por pessoa está acima do limite geral. Isso não encerra sozinho a análise: outras provas de vulnerabilidade podem ser examinadas, principalmente na Justiça.');
    if (dentroSemBolsa) ate.push('Sem o Bolsa Família, a renda ficaria dentro do limite. O INSS soma esse valor desde o Decreto nº 12.534/2025, mas há decisões judiciais que o retiram da conta. O tema ainda é discutido.');
    if (dentroSemBolsa) ate.push('No próprio pedido do BPC, o responsável familiar pode marcar que aceita sair do Bolsa Família se ele for o único motivo da negativa. O INSS refaz a conta sem esse valor e a família continua recebendo durante a análise. Não é preciso cancelar o Bolsa Família antes (Instrução Normativa Conjunta nº 1/2026).');
    if (dentroProximoAno) ate.push('Com o salário mínimo de ' + (anoRef + 1) + ', o limite sobe. Mantida a mesma renda, o valor por pessoa passaria a caber no limite a partir de 1º de janeiro.');
  }
  if (inp.temBeneficio === 'nao-sei') ate.push('Confira se alguém da casa, idoso ou com deficiência, recebe benefício de até 1 salário mínimo. Esse valor pode ficar fora da conta.');
  if (gastos.length) ate.push('Os gastos marcados só são descontados com documento médico que mostre o uso contínuo e prova de que a rede pública não fornece. Quem gasta mais do que o valor médio pode comprovar com recibos dos últimos 12 meses.');
  if (ano > anoRef) ate.push('O salário mínimo usado é o de ' + anoRef + '. Confira o valor atual antes de usar esta conta.');

  if (inp.cadunico === 'atualizado') fav.push('O CadÚnico foi informado como inscrito e atualizado.');
  else if (inp.cadunico === 'desatualizado') ate.push('O CadÚnico desatualizado precisa ser regularizado. As informações devem ter no máximo 24 meses.');
  else if (inp.cadunico === 'nao-inscrito') ate.push('Sem inscrição no CadÚnico, o INSS não concede o BPC.');
  else ate.push('É preciso confirmar a situação do CadÚnico.');

  if (inp.biometria === 'cin') fav.push('A biometria foi informada na nova identidade (CIN).');
  else if (inp.biometria === 'outra') {
    if (ano >= 2028) ate.push('Pelo calendário do governo, desde 1º de janeiro de 2028 a biometria aceita é a da nova identidade (CIN).');
    else fav.push('A biometria da CNH, do título de eleitor ou do passaporte, se feita até 31/12/2026, pode ser usada até 31/12/2027. Depois disso, o calendário do governo prevê só a da nova identidade (CIN).');
  } else if (inp.biometria === 'responsavel') fav.push('Quando a pessoa não consegue registrar a biometria, vale a do responsável legal.');
  else if (inp.biometria === 'dispensa') ate.push('Há dispensa de biometria para mais de 80 anos e para quem não consegue se deslocar por motivo de saúde, mas é preciso comprovar.');
  else if (inp.biometria === 'nao') ate.push('A falta de biometria pode travar o pedido. A partir de 1º de janeiro de 2027, quem não tem nenhum registro precisa da nova identidade (CIN).');
  else ate.push('É preciso confirmar se há biometria registrada na CIN, na CNH, no título de eleitor ou no passaporte.');

  if (inp.outroBeneficio === 'previdenciario') ate.push('Em regra, o BPC não pode ser recebido junto com aposentadoria, pensão ou auxílio. É preciso analisar qual benefício é possível manter.');
  else if (inp.outroBeneficio === 'seguro-desemprego') ate.push('O BPC não pode ser recebido junto com o seguro-desemprego.');
  else if (inp.outroBeneficio === 'assistencia') ate.push('Outro benefício assistencial pode impedir o recebimento junto com o BPC, conforme o tipo.');
  else if (inp.outroBeneficio === 'indenizatoria') ate.push('A pensão especial indenizatória pode ser recebida junto com o BPC, mas é preciso confirmar a natureza dela.');
  else if (inp.outroBeneficio === 'nao-sei') ate.push('É preciso identificar corretamente o outro benefício recebido.');

  // Requisitos fora da deficiência que pedem conferência: aparecem no topo do resultado.
  var pendencias = [];
  if (!rendaDentro) pendencias.push('renda acima do limite geral');
  if (inp.cadunico !== 'atualizado') pendencias.push('CadÚnico');
  if (inp.biometria === 'nao' || inp.biometria === 'nao-sei' || (inp.biometria === 'outra' && ano >= 2028)) pendencias.push('biometria');
  if (inp.outroBeneficio !== 'nao' && inp.outroBeneficio !== 'indenizatoria') pendencias.push('outro benefício recebido');

  return {
    dominios: dominios, total: total, maximo: maximo, percentual: percentual, grau: GRAUS[grau],
    graves: graves, moderadasOuMais: moderadasOuMais, corpo: corpo === null ? 'não informada' : GRAUS[corpo], limitrofe: limitrofe,
    meses: meses, duracao: duracao, faixaFuncional: faixaFuncional, faixa: faixa,
    anoRef: anoRef, salario: sm, limite: sm / 4, gastos: gastos, descontoGastos: descontoGastos,
    rendaConsiderada: rendaConsiderada, rendaPorPessoa: rendaConsiderada / inp.membros,
    porPessoaSemBolsa: rendaSemBolsa / inp.membros, dentroSemBolsa: dentroSemBolsa,
    rendaDentro: rendaDentro, dentroProximoAno: dentroProximoAno, pendencias: pendencias, favoraveis: fav, atencao: ate
  };
}

const CSS_BPC = `
.calc-notice{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:8px;padding:14px 18px;margin:20px 0 18px;font-size:14px;line-height:1.58;color:#34423a}
.calc-notice strong,.calc-notice b{color:var(--ink)}
.calc{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:24px;margin:14px 0 26px}
.bpc-sec{padding:20px 0;border-top:1px solid var(--border)}
.bpc-sec:first-of-type{padding-top:4px;border-top:0}
.bpc-sec h2{font-family:var(--serif);color:var(--ink);font-size:26px;line-height:1.18;margin:0 0 4px}
.bpc-sec .sub{font-size:14px;color:var(--muted);margin:0 0 16px;line-height:1.5}
.grid{display:grid;grid-template-columns:1fr;gap:20px}
.f label,.f legend{display:block;padding:0;font-size:15.5px;line-height:1.4;font-weight:600;color:var(--ink);margin-bottom:6px}
.f small{display:block;font-size:13.5px;color:var(--muted);margin-top:4px;line-height:1.4}
.f input,.f select{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.f input:focus,.f select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
.dom-list{display:flex;flex-direction:column}
.dom-item{padding:14px 0;border-top:1px solid var(--border)}
.dom-item:first-child{border-top:0;padding-top:4px}
.dom-item label{display:block;margin:0 0 8px;font-size:15.5px;color:var(--ink);line-height:1.45}
.dom-item small{display:block;font-size:13.5px;color:var(--muted);margin-top:3px;line-height:1.4}
.dom-item select{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.dom-item select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
.acoes{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}
.go{flex:1 1 220px;border:0;cursor:pointer;font:600 16px var(--sans);background:var(--green);color:#fff;border-radius:5px;padding:14px 20px;min-height:48px;transition:background .18s}
.go:hover{background:var(--ink)}
.go-sec{flex:0 1 auto;border:1px solid var(--green);cursor:pointer;font:600 14.5px var(--sans);background:transparent;color:var(--green);border-radius:5px;padding:12px 18px;min-height:48px;transition:background .18s,color .18s}
.go-sec:hover{background:var(--wash);color:var(--ink)}
.f fieldset{border:0;margin:0;padding:0;min-width:0}
.f .marcar{display:flex;align-items:center;gap:12px;min-height:48px;margin:0;padding:8px 0;font-weight:400;border-bottom:1px solid var(--border)}
.f .marcar input{flex:0 0 22px;width:22px;height:22px;min-height:0;margin:0;accent-color:var(--green)}
.msg-erro{color:#a3341f;font-size:14px;line-height:1.4;margin:6px 0 0}
.msg-erro[hidden],.f[hidden]{display:none}
[aria-invalid="true"]{border-color:#a3341f!important}
.err{color:#a3341f;background:#fdf1ee;border:1px solid #ecc6bc;border-radius:6px;padding:11px 14px;font-size:14px;margin:14px 0 0;display:none}
.calc-res{display:none;margin-top:28px;scroll-margin-top:90px}
.res-head:focus{outline:none}
.res-head p+p{margin-top:10px}
.res-head{background:var(--ink);color:var(--paper);border-radius:8px;padding:20px 22px}
.res-head span{display:block;font-size:12.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#dfbb78}
.res-head strong{display:block;font-family:var(--serif);font-size:clamp(26px,4vw,36px);font-weight:700;color:#fff;line-height:1.18;margin:4px 0 6px}
.res-head p{margin:0;font-size:14px;color:#d9d4c7;line-height:1.55}
.res-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0 18px}
@media(max-width:780px){.res-sum{grid-template-columns:repeat(2,1fr)}}
@media(max-width:460px){.res-sum{grid-template-columns:1fr}}
.res-ind{border:1px solid var(--border);border-radius:6px;padding:12px 14px;background:#fdfcf9}
.res-ind span{display:block;font-size:13px;color:var(--muted);margin-bottom:3px}
.res-ind b{display:block;font-family:var(--serif);font-size:20px;color:var(--ink);line-height:1.2}
.res-ind small{display:block;font-size:13px;color:var(--muted);margin-top:3px;line-height:1.35}
.res-title{font-family:var(--serif);color:var(--ink);font-size:22px;font-weight:700;margin:20px 0 6px}
.tab{width:100%;border-collapse:collapse;font-size:14.5px;margin:6px 0 12px}
.tab th,.tab td{border-bottom:1px solid var(--border);padding:10px 6px;vertical-align:top;line-height:1.45;color:var(--ink);text-align:left}
.tab th{font-family:var(--serif);font-size:16px;color:var(--green);background:#fbf9f4}
.tab td small{display:block;color:var(--muted);font-size:13.5px;margin-top:2px}
.tab td.val,.tab th.val{text-align:right;font-weight:600;color:var(--ink);padding-left:12px;font-variant-numeric:tabular-nums}
.tab tr.tot td{border-top:2px solid var(--ink);border-bottom:0;font-weight:700;font-size:15.5px;padding:13px 6px;background:#f4efe4;color:var(--ink)}
.barra{height:8px;background:#eee5d2;border-radius:99px;overflow:hidden;min-width:90px;margin-top:6px}
.barra i{display:block;height:100%;background:var(--gold)}
.bpc-duas{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0 14px}
@media(max-width:640px){.bpc-duas{grid-template-columns:1fr}}
.bpc-lista{border:1px solid var(--border);border-radius:6px;padding:14px 16px;background:#fdfcf9}
.bpc-lista h4{font-family:var(--serif);font-size:19px;color:var(--ink);margin:0 0 8px}
.bpc-lista ul{margin:0;padding-left:18px;font-size:14px;line-height:1.5;color:#34423a}
.bpc-lista li{margin:4px 0}
.bpc-lista p{margin:0;font-size:14px;color:var(--muted)}
.calc-res-obs{font-size:13.5px;color:var(--muted);margin:10px 0 0;line-height:1.55}
.mod-cta{margin:18px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.mod-cta .btn{border:0;cursor:pointer;font-family:var(--sans);display:inline-flex;align-items:center;justify-content:center;background:var(--green);color:#fff;font-weight:600;border-radius:5px;font-size:15.5px;padding:14px 24px;min-height:48px}
.mod-cta .btn:hover{background:var(--ink)}
.btn-print{background:transparent;border:1px solid var(--border);color:var(--ink);font:600 13.5px var(--sans);padding:10px 16px;border-radius:5px;cursor:pointer;min-height:48px}
.btn-print:hover{border-color:var(--gold);color:var(--green)}
.bpc-lei{background:#eef4ef;border:1px solid #cddcce;border-left:4px solid var(--green);border-radius:8px;padding:20px 22px;margin:24px 0 22px}
.bpc-lei h2{font-family:var(--serif);color:var(--ink);font-size:26px;margin:0 0 10px;line-height:1.2}
.bpc-lei p{margin:0 0 10px;font-size:14.5px;line-height:1.62;color:#24352b}
.bpc-lei p:last-child{margin-bottom:0}
.bpc-lei .fontes{font-size:13px;color:var(--muted);margin-top:12px}
.bpc-lei a{color:var(--green);text-decoration:underline;text-underline-offset:2px}
.calc-cross{border-top:1px solid var(--border);margin:28px 0 18px;padding-top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;font-size:14px}
.calc-cross span{font-family:var(--serif);font-size:19px;font-weight:700;color:var(--ink)}
.calc-cross a{color:var(--green);font-weight:600;border-bottom:1px solid var(--gold);padding-bottom:2px}
.calc-cross a:hover{color:var(--gold-d)}
.hero{padding-bottom:0}.hero .lead{margin-bottom:0}
@media(max-width:600px){
  .calc{padding:18px 15px}
  .bpc-sec h2{font-size:23px}
  .acoes .go,.acoes .go-sec,.mod-cta .btn{width:100%}
  .hero h1{font-size:32px}
  .hero .lead{font-size:16px}
}
@media print{.gc-header,.gc-mob-drawer,.acoes,.mod-cta,.cta,.calc-cross,footer,.crumbs{display:none!important}.calc{border:0;padding:0}.bpc-com-resultado #formulario{display:none}}
`;

function scriptSimuladorBpc(whatsapp) {
  return `<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(whatsapp)};
  var WA_MSG = ${JSON.stringify(WA_MSG_BPC)};
  var CFG = ${JSON.stringify(CFG_BPC)};
  var lerDinheiro = ${lerDinheiro.toString()};
  var calcularBPC = ${calcularBPC.toString()};

  var $ = function(id){ return document.getElementById(id); };
  var form = $("formulario"), res = $("resultado");
  var textoWa = WA_MSG;   // vira o resumo depois de um resultado real
  var ehExemplo = false;

  // Contagem: só o nome do evento e o local do botão. Nunca envie respostas nem resultado aqui.
  // Usa o GA4 (gtag) do site; sem gtag, deixa o evento no dataLayer, pronto para o GTM.
  function contar(evento, local){
    try{
      if(typeof window.gtag === "function"){ window.gtag("event", evento, local ? {local:local} : {}); }
      else { (window.dataLayer = window.dataLayer || []).push(local ? {event:evento, local:local} : {event:evento}); }
    }catch(e){}
  }

  function valor(id){ return $(id).value; }
  function moeda(centavos){ return (centavos / 100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}).replace(/[\\u00a0\\u202f]/g," "); }
  function pct(v){ return v.toFixed(1).replace(".",",") + "%"; }
  function texto(id){ var s = $(id); return s.options[s.selectedIndex].text; }
  function hoje(){ var d = new Date(); function z(n){ return (n < 10 ? "0" : "") + n; } return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); }
  function lista(itens){
    if(!itens.length) return "<p>Nenhum ponto destacado pelas respostas.</p>";
    return "<ul>" + itens.map(function(x){ return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }

  // "Não se aplica pela idade" só existe para menores de 16 anos.
  function ajustarIdade(){
    var crianca = valor("idade") === "menos-16";
    CFG.dominios.forEach(function(d){
      var s = $("dominio-" + d.id), na = s.querySelector('option[value="na"]');
      if(crianca && !na){ na = document.createElement("option"); na.value = "na"; na.text = "Não se aplica pela idade"; s.appendChild(na); }
      if(!crianca && na){ if(s.value === "na") s.value = ""; s.removeChild(na); }
    });
  }
  function ajustarBeneficio(){
    var n = Number(valor("tem-beneficio"));
    $("caixa-beneficio-valor").hidden = !(n > 0);
  }

  function limparErros(){
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid="true"]'), function(c){ tirarErro(c); });
    $("erro").style.display = "none";
  }
  function tirarErro(campo){
    campo.removeAttribute("aria-invalid");
    var m = $("erro-" + campo.id); if(m) m.hidden = true;
  }
  function descartarResultado(){
    res.style.display = "none"; res.innerHTML = "";
    document.body.classList.remove("bpc-com-resultado");
    textoWa = WA_MSG; ehExemplo = false;
  }

  function ler(){
    var erros = [];
    function falha(id, msg){
      var c = $(id), m = $("erro-" + id);
      if(!m){ m = document.createElement("p"); m.id = "erro-" + id; m.className = "msg-erro"; c.insertAdjacentElement("afterend", m); }
      m.textContent = msg; m.hidden = false;
      c.setAttribute("aria-invalid","true");
      var antes = (c.getAttribute("aria-describedby") || "").split(" ").filter(function(x){ return x && x !== m.id; });
      c.setAttribute("aria-describedby", antes.concat(m.id).join(" "));
      if(erros.indexOf(c) < 0) erros.push(c);
    }
    function escolha(id){ var v = valor(id); if(!v) falha(id,"Escolha uma resposta."); return v; }
    function inteiro(id, min, max, msg){
      var s = valor(id).trim(); if(!s && min === 0) return 0;
      var n = /^\\d{1,3}$/.test(s) ? Number(s) : NaN;
      if(!(n >= min && n <= max)) falha(id, msg);
      return n;
    }
    function dinheiro(id, obrigatorio){
      var v = lerDinheiro(valor(id));
      if(v === null){ if(obrigatorio) falha(id,"Informe um valor. Se não houver, escreva 0."); return 0; }
      if(isNaN(v)) falha(id,"Escreva só o valor em reais, por exemplo: 1.200,00.");
      return v;
    }

    var inp = {hoje:hoje(), dominios:{}, gastos:[]};
    inp.idade = escolha("idade");
    inp.natureza = escolha("natureza");
    if(!valor("anos").trim() && !valor("meses").trim()) falha("anos","Informe há quanto tempo o problema existe, em anos, em meses ou nos dois.");
    inp.anosExistentes = inteiro("anos",0,120,"Informe anos completos, de 0 a 120.");
    inp.mesesExistentes = inteiro("meses",0,11,"Informe de 0 a 11 meses. A partir de 12, aumente os anos.");
    inp.previsao = escolha("previsao");
    inp.corpo = escolha("corpo");
    CFG.dominios.forEach(function(d){ inp.dominios[d.id] = escolha("dominio-" + d.id); });
    var usados = CFG.dominios.filter(function(d){ return inp.dominios[d.id] !== "na"; }).length;
    if(usados < 3) falha("dominio-" + CFG.dominios[0].id,"Avalie pelo menos 3 áreas, comparando com outras crianças da mesma idade.");
    ["ajuda","tecnologia","barreiras","tratamento","laudos"].forEach(function(id){ inp[id] = escolha(id); });

    inp.membros = inteiro("membros",1,30,"Informe de 1 a 30 pessoas.");
    inp.renda = dinheiro("renda", true);
    inp.temBeneficio = escolha("tem-beneficio");
    var n = Number(inp.temBeneficio) || 0;
    inp.beneficioExcluido = n ? dinheiro("beneficio-valor", true) : 0;
    inp.estagio = dinheiro("estagio");
    inp.gastosAMais = dinheiro("gastos-a-mais");
    inp.bolsaFamilia = dinheiro("bolsa-familia");
    CFG.gastos.forEach(function(g){ if($("gasto-" + g.id).checked) inp.gastos.push(g.id); });
    var ano = Math.min(Number(inp.hoje.slice(0,4)), Math.max.apply(null, Object.keys(CFG.salarios).map(Number)));
    var sm = CFG.salarios[Math.max(ano, 2026)] * 100;
    if(n && inp.membros && n > inp.membros - 1) falha("tem-beneficio","Conte só as outras pessoas da família. O número não pode passar do total de pessoas menos uma.");
    if(n && inp.beneficioExcluido > n * sm) falha("beneficio-valor","Só fica fora da conta o benefício de até " + moeda(sm) + " por pessoa. Se for maior, ele entra na renda: tire esse valor daqui.");
    if(inp.beneficioExcluido + inp.estagio > inp.renda) falha("renda","A renda total precisa incluir o benefício e a bolsa informados abaixo. Some esses dois valores aqui, mas não o Bolsa Família; a ferramenta faz o desconto.");

    inp.cadunico = escolha("cadunico");
    inp.biometria = escolha("biometria");
    inp.outroBeneficio = escolha("outro-beneficio");

    if(erros.length){
      erros.sort(function(a,b){ return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
      $("erro").textContent = erros.length === 1 ? "Falta conferir 1 resposta. Ela está marcada em vermelho." : "Falta conferir " + erros.length + " respostas. Elas estão marcadas em vermelho.";
      $("erro").style.display = "block";
      erros[0].focus({preventScroll:true});
      erros[0].scrollIntoView({block:"center"});
      return null;
    }
    return inp;
  }

  var TITULOS = {fortes:"Sinais fortes de deficiência para o BPC", moderados:"Sinais moderados de deficiência para o BPC", fracos:"Poucos sinais nesta triagem: vale avaliar o caso"};
  var EXPLICA = {
    fortes:"As respostas mostram limitação relevante e duração compatível com impedimento de longo prazo. É um sinal favorável nesta triagem, não uma decisão de concessão.",
    moderados:"As respostas mostram sinais relevantes, mas há pontos que a avaliação precisará esclarecer, como intensidade, duração, barreiras ou documentos.",
    fracos:"Pelas respostas, os sinais atuais são fracos para o enquadramento, seja pela intensidade da limitação, seja pela duração. Isso não quer dizer que o direito não existe: não é diagnóstico nem decisão, e o pedido pode ser feito mesmo assim."
  };
  var DURACAO = {longa:"Longo prazo", incerta:"A esclarecer", curta:"Abaixo de 2 anos"};
  var CAD = {atualizado:"Atualizado", desatualizado:"Desatualizado", "nao-inscrito":"Sem inscrição", "nao-sei":"A confirmar"};
  var BIO = {cin:"Na nova identidade", outra:"Na CNH, no título ou no passaporte", responsavel:"Do responsável legal", dispensa:"Possível dispensa", nao:"Sem registro", "nao-sei":"A confirmar"};

  function tempo(m){
    var a = Math.floor(m / 12), r = m % 12, t = [];
    if(a) t.push(a + (a === 1 ? " ano" : " anos"));
    if(r || !a) t.push(r + (r === 1 ? " mês" : " meses"));
    return t.join(" e ");
  }

  function montarResumo(r, inp){
    var fortes = r.dominios.filter(function(d){ return d.pontos >= 3; }).map(function(d){ return d.nome; });
    return [
      "Olá, Dr. Gabriel. Fiz a simulação do BPC (deficiência) no site e gostaria de falar com o especialista sobre o caso.",
      "",
      "*Resumo da simulação*",
      "Resultado: " + TITULOS[r.faixa],
      "Idade: " + texto("idade"),
      "Natureza: " + texto("natureza"),
      "Gravidade no corpo ou na mente: " + r.corpo,
      "Dificuldade no dia a dia: " + r.grau + " (" + r.total + " de " + r.maximo + " pontos)",
      fortes.length ? "Maiores dificuldades: " + fortes.join(", ") : "",
      "Duração: " + DURACAO[r.duracao] + " (já existe há " + tempo(r.meses) + ")",
      "Laudos: " + texto("laudos"),
      "Renda estimada por pessoa: " + moeda(r.rendaPorPessoa) + " (limite " + moeda(r.limite) + ")",
      "CadÚnico: " + CAD[inp.cadunico],
      "Biometria: " + BIO[inp.biometria],
      inp.outroBeneficio !== "nao" ? "Outro benefício: " + texto("outro-beneficio") : ""
    ].filter(function(l, i){ return l || i === 1; }).join("\\n");
  }

  function linha(titulo, detalhe, val, classe){
    if(/\\d/.test(val)) val = val.replace(/ /g,"\\u00a0");   // número não quebra no meio
    return '<tr' + (classe ? ' class="' + classe + '"' : '') + '><td>' + titulo + (detalhe ? '<small>' + detalhe + '</small>' : '') + '</td><td class="val">' + val + '</td></tr>';
  }

  function mostrar(exemplo){
    limparErros(); descartarResultado();
    var inp = ler();
    if(!inp) return;
    var r = calcularBPC(inp, CFG);
    ehExemplo = exemplo;
    if(!exemplo) textoWa = montarResumo(r, inp);

    var pend = r.pendencias.length ? '<p>Além da deficiência, confira: ' + r.pendencias.join(", ") + '.</p>' : '';
    var idoso = inp.idade === "65-mais" ? '<p>A partir de 65 anos existe também o BPC para a pessoa idosa, que não exige a avaliação da deficiência.</p>' : '';

    var linhas = r.dominios.map(function(d){
      return '<tr><td><strong>' + d.nome + '</strong><small>' + d.rotulo + '</small>'
        + (d.naoSeAplica ? '' : '<div class="barra"><i style="width:' + (d.pontos / 4 * 100) + '%"></i></div>')
        + '</td><td class="val">' + (d.naoSeAplica ? 'fora da conta' : d.pontos + ' de 4') + '</td></tr>';
    }).join("");

    var conta = linha("Renda bruta da família", "Sem o Bolsa Família", moeda(inp.renda));
    if(inp.beneficioExcluido) conta += linha("Benefício que fica fora da conta", "Até 1 salário mínimo, de pessoa idosa ou com deficiência", "− " + moeda(inp.beneficioExcluido));
    if(inp.estagio) conta += linha("Estágio ou jovem aprendiz", "Fica fora da conta", "− " + moeda(inp.estagio));
    if(inp.bolsaFamilia) conta += linha("Bolsa Família", "O INSS soma desde o Decreto nº 12.534/2025", "+ " + moeda(inp.bolsaFamilia));
    r.gastos.forEach(function(g){ conta += linha("Gasto: " + g.nome, "Valor médio aceito pelo INSS, se comprovado", "− " + moeda(g.valor * 100)); });
    if(inp.gastosAMais) conta += linha("Gastos acima do valor médio", "Só com prova dos últimos 12 meses e de que a rede pública não fornece", "− " + moeda(inp.gastosAMais));
    conta += linha("Renda considerada", "Resultado da conta acima, nunca menor que zero", moeda(r.rendaConsiderada));
    conta += linha("Renda por pessoa", moeda(r.rendaConsiderada) + " ÷ " + inp.membros + (inp.membros === 1 ? " pessoa" : " pessoas"), moeda(r.rendaPorPessoa));
    conta += linha("Limite geral de " + r.anoRef, "Salário mínimo de " + moeda(r.salario) + " ÷ 4", moeda(r.limite));
    conta += linha(r.rendaDentro ? "Dentro do limite" : "Acima do limite", "Diferença por pessoa", moeda(Math.abs(r.rendaPorPessoa - r.limite)), "tot");

    res.innerHTML =
      '<div class="res-head" id="res-topo" tabindex="-1"><span>' + (exemplo ? 'Exemplo preenchido' : 'Resultado da triagem') + '</span><strong>' + TITULOS[r.faixa] + '</strong><p>' + EXPLICA[r.faixa] + '</p>' + idoso + pend + '</div>'
      + '<div class="res-sum">'
        + '<div class="res-ind"><span>Dificuldade no dia a dia</span><b>' + r.grau.charAt(0).toUpperCase() + r.grau.slice(1) + '</b><small>' + r.total + ' de ' + r.maximo + ' pontos (' + pct(r.percentual) + ')</small></div>'
        + '<div class="res-ind"><span>Gravidade no corpo ou na mente</span><b>' + r.corpo.charAt(0).toUpperCase() + r.corpo.slice(1) + '</b><small>Natureza: ' + texto("natureza") + '</small></div>'
        + '<div class="res-ind"><span>Duração</span><b>' + DURACAO[r.duracao] + '</b><small>Já existe há ' + tempo(r.meses) + '</small></div>'
        + '<div class="res-ind"><span>Renda por pessoa</span><b>' + moeda(r.rendaPorPessoa) + '</b><small>' + (r.rendaDentro ? "Dentro do" : "Acima do") + ' limite geral de ' + moeda(r.limite) + '</small></div>'
        + '<div class="res-ind"><span>CadÚnico</span><b>' + CAD[inp.cadunico] + '</b><small>Informado no formulário</small></div>'
        + '<div class="res-ind"><span>Biometria</span><b>' + BIO[inp.biometria] + '</b><small>Informada no formulário</small></div>'
      + '</div>'
      + '<div class="mod-cta"><button class="btn" type="button" id="bpc-wa-topo">Falar com o especialista</button></div>'
      + '<label class="marcar"><input type="checkbox" id="bpc-levar"> Levar o resumo das minhas respostas, com dados de saúde e de renda, na mensagem do WhatsApp</label>'
      + '<p class="calc-res-obs">Se não marcar, a conversa abre sem nenhuma resposta sua. Você vê a mensagem antes de enviar.</p>'
      + '<h3 class="res-title">Pontuação por área da vida</h3>'
      + '<p class="calc-res-obs">Sem dificuldade = 0, leve = 1, moderada = 2, grave = 3 e não consegue = 4. As 9 áreas e as faixas seguem a lógica do formulário do INSS, mas a soma é um método próprio desta página, simplificado e sem validação oficial. Quem avalia de verdade são a perícia médica e o serviço social.</p>'
      + '<table class="tab"><thead><tr><th scope="col">Área e resposta</th><th scope="col" class="val">Pontos</th></tr></thead><tbody>'
      + linhas
      + linha("Total", r.graves + (r.graves === 1 ? " área grave" : " áreas graves") + "; " + r.moderadasOuMais + (r.moderadasOuMais === 1 ? " moderada ou mais" : " moderadas ou mais"), r.total + " de " + r.maximo, "tot")
      + '</tbody></table>'
      + '<h3 class="res-title">Como chegamos à leitura da deficiência</h3>'
      + '<table class="tab"><tbody>'
        + linha("Dificuldade no dia a dia", r.total + " ÷ " + r.maximo + " = " + pct(r.percentual), r.grau)
        + linha("Gravidade no corpo ou na mente", "Informada no formulário", r.corpo)
        + linha("Barreiras ao redor", "Pesam mais quando o quadro é intermediário", texto("barreiras"))
        + linha("Leitura antes da duração", "", "sinais " + r.faixaFuncional)
        + linha("Leitura depois da duração", DURACAO[r.duracao], "sinais " + r.faixa, "tot")
      + '</tbody></table>'
      + '<h3 class="res-title">Conta da renda</h3>'
      + '<table class="tab"><tbody>' + conta + '</tbody></table>'
      + (inp.bolsaFamilia ? '<p class="calc-res-obs"><strong>Sem somar o Bolsa Família:</strong> ' + moeda(r.porPessoaSemBolsa) + ' por pessoa, ' + (r.dentroSemBolsa ? 'dentro do' : 'acima do') + ' limite geral. Há decisões judiciais que fazem a conta desse modo, mas o tema ainda é discutido.</p>' : '')
      + '<div class="bpc-duas">'
        + '<div class="bpc-lista"><h4>Fatores favoráveis</h4>' + lista(r.favoraveis) + '</div>'
        + '<div class="bpc-lista"><h4>Pontos de atenção</h4>' + lista(r.atencao) + '</div>'
      + '</div>'
      + '<p class="calc-res-obs"><strong>Leitura separada:</strong> o título do resultado trata só da deficiência e da duração. Renda, CadÚnico e biometria são requisitos à parte. Um ponto favorável não compensa automaticamente um requisito que falta.</p>'
      + '<div class="calc-notice" role="note"><strong>Lembrete:</strong> esta é apenas uma triagem indicativa. Não é diagnóstico e não promete concessão. O resultado real depende da avaliação médica e social do INSS e dos documentos do caso.</div>'
      + '<div class="mod-cta">'
        + '<button class="btn" type="button" id="bpc-wa-resultado">Falar com o especialista</button>'
        + '<button class="btn-print" type="button" id="bpc-imprimir">Imprimir ou salvar resumo</button>'
      + '</div>';

    res.style.display = "block";
    document.body.classList.add("bpc-com-resultado");
    $("bpc-wa-resultado").addEventListener("click", function(){ abrirWhatsApp("resultado"); });
    $("bpc-wa-topo").addEventListener("click", function(){ abrirWhatsApp("resultado-topo"); });
    $("bpc-imprimir").addEventListener("click", function(){ window.print(); });
    $("res-topo").focus({preventScroll:true});
    var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    res.scrollIntoView({behavior:calmo ? "auto" : "smooth", block:"start"});
    if(!exemplo) contar("simulador_bpc_resultado");
  }

  // Botão, e não link com o resumo no endereço: a medição de "cliques de saída" do GA4
  // guarda o endereço do link, e com ele iriam as respostas da pessoa.
  function abrirWhatsApp(local){
    contar("simulador_bpc_whatsapp", local);
    var url = WA + "?text=" + encodeURIComponent($("bpc-levar") && $("bpc-levar").checked ? textoWa : WA_MSG);
    var w = null;
    try{ w = window.open(url, "_blank"); }catch(e){}
    if(w){ try{ w.opener = null; }catch(e){} } else { window.location.href = url; }
  }

  form.addEventListener("submit", function(ev){ ev.preventDefault(); mostrar(false); });

  // Mudou uma resposta: o resultado antigo (e o resumo do WhatsApp) deixa de valer.
  function mudou(ev){
    if(ev.target.id) tirarErro(ev.target);
    if(ev.target.id === "idade") ajustarIdade();
    if(ev.target.id === "tem-beneficio") ajustarBeneficio();
    if(res.style.display === "block") descartarResultado();
  }
  form.addEventListener("input", mudou);
  form.addEventListener("change", mudou);

  function limpar(){ form.reset(); limparErros(); descartarResultado(); ajustarIdade(); ajustarBeneficio(); }

  $("exemplo").addEventListener("click", function(){
    var mexeu = Array.prototype.some.call(form.elements, function(c){ return c.type === "checkbox" ? c.checked : (c.tagName !== "BUTTON" && c.value); });
    if(mexeu && !ehExemplo && !window.confirm("O exemplo vai substituir as respostas já preenchidas. Continuar?")) return;
    limpar();
    var ex = {idade:"16-64", natureza:"fisica", anos:"4", meses:"0", previsao:"permanente", corpo:"3",
      "dominio-aprendizagem":"1", "dominio-tarefas":"2", "dominio-comunicacao":"1", "dominio-mobilidade":"4", "dominio-autocuidado":"3",
      "dominio-domestica":"4", "dominio-relacoes":"2", "dominio-escola-trabalho":"4", "dominio-comunidade":"3",
      ajuda:"todos-dias", tecnologia:"sim-limitacao", barreiras:"muitas", tratamento:"regular", laudos:"detalhados",
      membros:"4", renda:"1.200,00", "tem-beneficio":"0", cadunico:"atualizado", biometria:"outra", "outro-beneficio":"nao"};
    Object.keys(ex).forEach(function(id){ $(id).value = ex[id]; });
    mostrar(true);
  });
  $("limpar").addEventListener("click", function(){ limpar(); form.scrollIntoView({block:"start"}); });
  $("bpc-wa-final").addEventListener("click", function(ev){ ev.preventDefault(); abrirWhatsApp("final"); });
  window.addEventListener("pageshow", function(){ ajustarIdade(); ajustarBeneficio(); });
  contar("simulador_bpc_acesso");
})();
</script>`;
}

export function paginaSimuladorBpc({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }) {
  const url = `${SITE_URL}/${SIMULADOR_BPC_SLUG}/`;
  const titulo = 'Simulador de deficiência para o BPC';
  const descricao = 'Triagem indicativa da avaliação biopsicossocial do BPC: dificuldades no dia a dia, duração do impedimento, renda familiar por pessoa, CadÚnico e biometria, com resultado discriminado.';
  const waLink = `${SITE.whatsapp}?text=${encodeURIComponent(WA_MSG_BPC)}`;

  const limites = Object.entries(CFG_BPC.salarios)
    .map(([ano, sm]) => `em ${ano}, com salário mínimo de ${reais(sm)}, o limite é ${reais(sm / 4)}`)
    .join('; ');

  // Campos do formulário: uma pergunta por linha.
  const campo = (id, rotulo, controle, ajuda = '', extra = '') => `
            <div class="f"${extra}>
              <label for="${id}">${rotulo}</label>
              ${controle}${ajuda ? `
              <small id="ajuda-${id}">${ajuda}</small>` : ''}
            </div>`;
  const descrito = (id, ajuda) => (ajuda ? ` aria-describedby="ajuda-${id}"` : '');
  const seletor = (id, opcoes, ajuda) => `<select id="${id}"${descrito(id, ajuda)}><option value="">Escolha uma resposta</option>${opcoes.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`;
  const escolha = (id, rotulo, opcoes, ajuda = '') => campo(id, rotulo, seletor(id, opcoes, ajuda), ajuda);
  const entrada = (id, rotulo, modo, exemplo, ajuda = '', extra = '') => campo(id, rotulo, `<input id="${id}" type="text" inputmode="${modo}" autocomplete="off" placeholder="${exemplo}"${descrito(id, ajuda)}>`, ajuda, extra);
  const ESCALA = [['0', 'Sem dificuldade'], ['1', 'Leve'], ['2', 'Moderada'], ['3', 'Grave'], ['4', 'Não consegue']];

  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `${titulo} — ${SITE.nome}`,
      description: descricao,
      url,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'All',
      inLanguage: 'pt-BR',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
      provider: { '@type': 'LegalService', name: SITE.nome, url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: titulo, item: url },
      ],
    },
  ];

  return `${head({ titulo: `${titulo} | ${SITE.nome}`, descricao, url, imagem: `${SITE_URL}/${SIMULADOR_BPC_SLUG}/capa.png`, jsonld, extra: `<style>${CSS_BPC.replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › ${esc(titulo)}</nav>
  <header class="hero">
    <span class="tag">Direito Previdenciário · Triagem indicativa</span>
    <h1>Simulador de deficiência para o BPC</h1>
    <p class="lead">Veja como as dificuldades do dia a dia, a duração do problema, as barreiras, a renda da família, o CadÚnico e a biometria costumam pesar na análise do BPC da pessoa com deficiência.</p>
  </header>

  <div class="layout">
    <div class="calc-notice" role="note">
      <strong>Aviso importante:</strong> esta ferramenta é apenas uma triagem. O BPC não é concedido só pelo nome da doença ou pelo CID: contam a duração do problema, as limitações no dia a dia, as barreiras, a renda da família e o cadastro. Ela não é diagnóstico e não promete concessão. O resultado real depende da avaliação médica e social do INSS e dos documentos do caso.
    </div>

    <section class="calc" aria-label="Formulário do simulador de deficiência para o BPC">
      <form id="formulario" novalidate>
        <div class="bpc-sec">
          <h2>1. A pessoa e o problema de saúde</h2>
          <p class="sub">Responda sobre a pessoa que precisa do BPC: você, seu filho ou outro familiar.</p>
          <div class="grid">${escolha('idade', 'Qual é a idade da pessoa?', [['menos-16', 'Menos de 16 anos'], ['16-64', 'De 16 a 64 anos'], ['65-mais', '65 anos ou mais']])}${escolha('natureza', 'Qual é o tipo principal do problema ou da deficiência?', [['fisica', 'Física'], ['mental', 'Mental'], ['intelectual', 'Intelectual'], ['sensorial', 'Visão, audição ou fala'], ['multipla', 'Mais de um tipo'], ['nao-sei', 'Não sei']], 'Mental: por exemplo, depressão grave ou esquizofrenia. Intelectual: dificuldade de aprender e entender desde a infância ou a adolescência.')}${escolha('corpo', 'Qual é a gravidade do problema no corpo ou na mente?', [['0', 'Sem alteração importante'], ['1', 'Leve'], ['2', 'Moderada'], ['3', 'Grave'], ['4', 'Muito grave ou perda total'], ['nao-sei', 'Não sei']], 'Pense na dor, no cansaço, nas crises, na força, na visão, na audição ou na memória. Se o laudo indicar a gravidade, use a do laudo.')}${entrada('anos', 'Há quantos anos o problema existe?', 'numeric', 'Ex.: 3', 'Anos completos. Se for menos de 1 ano, deixe 0 e preencha os meses.')}${entrada('meses', 'E quantos meses, além dos anos?', 'numeric', 'Ex.: 6', 'De 0 a 11. Pode deixar em branco.')}${escolha('previsao', 'Daqui para a frente, por quanto tempo o problema ainda deve durar?', [['menos-6', 'Menos de 6 meses'], ['6-12', 'De 6 meses a 1 ano'], ['1-2', 'De 1 a 2 anos'], ['2-mais', '2 anos ou mais'], ['permanente', 'É permanente ou sem previsão de melhora'], ['incerta', 'Não sei']], 'A ferramenta soma esse prazo ao tempo que já passou. Para o BPC, longo prazo significa efeitos por pelo menos 2 anos.')}
          </div>
        </div>

        <div class="bpc-sec">
          <h2>2. O dia a dia</h2>
          <p class="sub">Marque a dificuldade que a pessoa normalmente tem usando os remédios e aparelhos que já usa, mas sem a ajuda de outra pessoa. No caso de criança, compare com outras da mesma idade.</p>
          <div id="dominios" class="dom-list">${CFG_BPC.dominios.map((d) => `
            <div class="dom-item">
              <label for="dominio-${d.id}"><strong>${d.nome}.</strong> ${d.pergunta}<small>${d.detalhe}</small></label>
              ${seletor(`dominio-${d.id}`, ESCALA)}
            </div>`).join('')}
          </div>
        </div>

        <div class="bpc-sec">
          <h2>3. Ajuda, barreiras e documentos</h2>
          <div class="grid">${escolha('ajuda', 'Precisa da ajuda de outra pessoa?', [['nao', 'Não precisa'], ['as-vezes', 'Às vezes'], ['todos-dias', 'Todos os dias'], ['quase-tudo', 'Para quase tudo']], 'No caso de criança, considere a ajuda além do normal para a idade.')}${escolha('tecnologia', 'Usa algum aparelho ou apoio?', [['nao', 'Não usa'], ['sim-ajuda', 'Usa e resolve boa parte'], ['sim-limitacao', 'Usa, mas ainda tem limitação'], ['preciso-sem-acesso', 'Precisa, mas não tem acesso']], 'Exemplos: cadeira de rodas, bengala, aparelho auditivo, óculos especiais ou prancha de comunicação.')}${escolha('barreiras', 'O que existe ao redor aumenta a dificuldade?', [['nao', 'Não aumenta'], ['algumas', 'Algumas barreiras'], ['muitas', 'Muitas barreiras'], ['impedem', 'Barreiras que impedem']], 'Exemplos: escadas, estrada ruim, falta de transporte, distância do tratamento, falta de remédio, falta de apoio ou preconceito.')}${escolha('tratamento', 'Como está o tratamento?', [['regular', 'Regular, com acompanhamento'], ['irregular', 'Irregular ou interrompido'], ['sem-acesso', 'Precisa, mas não consegue'], ['sem-indicacao', 'Não há tratamento indicado'], ['nao-sei', 'Não sei']])}${escolha('laudos', 'O que os laudos e exames mostram?', [['detalhados', 'Limitações e duração'], ['diagnostico', 'Só o nome da doença'], ['antigos', 'São antigos ou incompletos'], ['nenhum', 'Não tem laudo nem exame'], ['nao-sei', 'Não sei avaliar']])}
          </div>
        </div>

        <div class="bpc-sec">
          <h2>4. Renda, CadÚnico e biometria</h2>
          <p class="sub">Esta parte é separada da deficiência.</p>
          <div class="grid">${entrada('membros', 'Quantas pessoas da família moram na mesma casa?', 'numeric', 'Ex.: 4', 'Conte a pessoa que precisa do BPC e, se morarem com ela: marido, esposa ou companheiro; pais, madrasta ou padrasto; irmãos solteiros; filhos e enteados solteiros; menores sob tutela. Avós, tios, primos e filhos casados não entram.')}${entrada('renda', 'Qual é a renda bruta mensal somada dessas pessoas, sem o Bolsa Família? (R$)', 'decimal', 'Ex.: 1.200,00', 'Some salários, bicos, aposentadorias, pensões e outros benefícios, antes dos descontos. Se não houver renda, escreva 0.')}${escolha('tem-beneficio', 'Outra pessoa da casa, com 65 anos ou mais ou com deficiência, recebe BPC, aposentadoria ou pensão de até 1 salário mínimo?', [['0', 'Não'], ['1', 'Sim, 1 pessoa'], ['2', 'Sim, 2 pessoas'], ['3', 'Sim, 3 pessoas'], ['nao-sei', 'Não sei']], 'Esse benefício fica fora da conta, um por pessoa.')}${entrada('beneficio-valor', 'Quanto essas pessoas recebem por mês desse benefício, somando tudo? (R$)', 'decimal', 'Ex.: 1.621,00', 'Deixe esse valor também na renda total acima. A ferramenta faz o desconto.', ' id="caixa-beneficio-valor" hidden')}${entrada('estagio', 'Quanto da renda vem de bolsa de estágio ou de contrato de jovem aprendiz? (R$)', 'decimal', 'Ex.: 0', 'Fica fora da conta. Pode deixar em branco.')}${entrada('bolsa-familia', 'Quanto a família recebe de Bolsa Família? (R$)', 'decimal', 'Ex.: 600,00', 'O INSS soma esse valor, mas a Justiça nem sempre. A ferramenta mostra as duas contas. Pode deixar em branco.')}
            <div class="f">
              <fieldset>
                <legend>A pessoa tem algum destes gastos todo mês, sem conseguir de graça na rede pública?</legend>
                <small>Marque só o que dá para comprovar. Pode deixar em branco.</small>${CFG_BPC.gastos.map((g) => `
                <label class="marcar"><input type="checkbox" id="gasto-${g.id}"> ${g.nome} (${g.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })})</label>`).join('')}
              </fieldset>
            </div>${entrada('gastos-a-mais', 'Você gasta mais do que os valores acima? Quanto a mais por mês? (R$)', 'decimal', 'Ex.: 150,00', 'Opcional. Some só o que passa do valor médio de cada gasto marcado. O INSS exige recibos dos últimos 12 meses.')}${escolha('cadunico', 'Como está o CadÚnico da família?', [['atualizado', 'Atualizado há menos de 2 anos'], ['desatualizado', 'Desatualizado'], ['nao-inscrito', 'Não tem inscrição'], ['nao-sei', 'Não sei']], 'Se mudou endereço, renda ou quem mora na casa, considere desatualizado.')}${escolha('biometria', 'A pessoa tem biometria (digital ou rosto) registrada em documento?', [['cin', 'Sim, na nova identidade (CIN)'], ['outra', 'Sim, na CNH, no título ou no passaporte'], ['responsavel', 'Só o responsável legal tem'], ['dispensa', 'Mais de 80 anos ou não se desloca'], ['nao', 'Não tem'], ['nao-sei', 'Não sei']], 'A CIN é a nova carteira de identidade, com o número do CPF.')}${escolha('outro-beneficio', 'A pessoa que precisa do BPC já recebe outro benefício?', [['nao', 'Não recebe'], ['previdenciario', 'Aposentadoria, pensão ou auxílio'], ['seguro-desemprego', 'Seguro-desemprego'], ['assistencia', 'Outro benefício assistencial'], ['indenizatoria', 'Pensão especial indenizatória'], ['nao-sei', 'Não sei']], 'Não conte o Bolsa Família aqui.')}
          </div>
        </div>

        <div class="err" id="erro" role="alert"></div>
        <div class="acoes">
          <button class="go" type="submit">Ver minha triagem</button>
          <button class="go-sec" type="button" id="exemplo">Preencher um exemplo</button>
          <button class="go-sec" type="button" id="limpar">Limpar respostas</button>
        </div>
      </form>

      <div id="resultado" class="calc-res"></div>
    </section>

    <section class="bpc-lei" aria-labelledby="bpc-lei-titulo">
      <h2 id="bpc-lei-titulo">Veja o que a lei diz:</h2>
      <p>O art. 20 da Lei nº 8.742/1993, a LOAS, garante um salário mínimo por mês à pessoa com deficiência que não tem como se manter nem ser mantida pela família. Pessoa com deficiência, para esse benefício, é quem tem impedimento de longo prazo, físico, mental, intelectual ou sensorial, que, somado às barreiras, pode dificultar a participação plena na sociedade. Longo prazo é o que produz efeitos por pelo menos 2 anos.</p>
      <p>A avaliação tem uma parte médica e uma parte social. Ela observa o corpo e a mente, as dificuldades nas atividades e as barreiras. Por isso, o diagnóstico sozinho não decide.</p>
      <p>Na renda, o critério geral é renda mensal por pessoa igual ou menor que 1/4 do salário mínimo: ${limites}. Não entram na conta, entre outros, o BPC de outra pessoa da família, o benefício previdenciário de até 1 salário mínimo de pessoa idosa ou com deficiência, a bolsa de estágio e o contrato de aprendizagem. Gastos contínuos de saúde, comprovados e não atendidos pela rede pública, podem ser descontados. Acima do limite, outras provas de vulnerabilidade podem ser examinadas, principalmente na Justiça.</p>
      <p>O INSS também exige CPF, CadÚnico atualizado há no máximo 24 meses e registro de biometria. Pelo calendário do governo, quem não tem nenhuma biometria precisa da nova identidade (CIN) a partir de 1º de janeiro de 2027.</p>
      <p class="fontes"><strong>Fontes oficiais:</strong> <a href="https://www.planalto.gov.br/ccivil_03/leis/l8742.htm" target="_blank" rel="noopener">Lei nº 8.742/1993</a>, <a href="https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6214.htm" target="_blank" rel="noopener">Decreto nº 6.214/2007</a>, <a href="https://www.gov.br/inss/pt-br/centrais-de-conteudo/legislacao/portarias-conjuntas/2025/ptcj34mds-inss.pdf" target="_blank" rel="noopener">Portaria Conjunta MDS/INSS nº 34/2025</a> (valores atualizados pela <a href="https://www.legisweb.com.br/legislacao/?id=502235" target="_blank" rel="noopener">nº 45/2026</a>), <a href="https://www.gov.br/mds/pt-br/acesso-a-informacao/legislacao/instrucoes/INSTRUCAO_NORMATIVA_CONJUNTA_N__1__SNBA_SENARC_MDS_E_INSS.pdf" target="_blank" rel="noopener">Instrução Normativa Conjunta nº 1/2026</a> (Bolsa Família no pedido do BPC), <a href="https://www.mds.gov.br/webarquivos/legislacao/assistencia_social/portarias/2015/portaria_conjunta_INSS_2_2015_BPC.pdf" target="_blank" rel="noopener">Portaria Conjunta MDS/INSS nº 2/2015</a>, alterada pela <a href="https://sintse.tse.jus.br/documentos/2026/Abr/6/para-conhecimento-institucional/portaria-conjunta-no-37-de-1o-de-abril-de-2026-altera-a-portaria-conjunta-mds-inss-no-2-de-30-de" target="_blank" rel="noopener">nº 37/2026</a>, e <a href="https://www.gov.br/previdencia/pt-br/noticias/2026/abril/governo-amplia-prazo-para-uso-obrigatorio-da-biometria-da-cin-em-beneficios-do-inss-e-sociais" target="_blank" rel="noopener">calendário da biometria</a>, consultadas em 29/12/2026.</p>
    </section>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas:</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      <a href="/calculadora-rescisao/">Calculadora trabalhista</a>
      <a href="/calculadora-beneficio-inss/">Simulador de aposentadoria</a>
      <a href="/calculadora-conta-agua-energia/">Conta de água e energia</a>
    </div>

    ${cardAutor()}
    <section class="cta">
      <h2>Quer analisar o seu caso com cuidado?</h2>
      <p>O especialista Dr. Gabriel Costa examina os seus laudos, documentos e a situação da sua família para orientar você com clareza sobre o BPC.</p>
      <a class="btn" id="bpc-wa-final" href="${esc(waLink)}" target="_blank" rel="noopener">Falar com o especialista</a>
    </section>
  </div>
</main>
${rodape()}
${scriptSimuladorBpc(SITE.whatsapp)}
</body>
</html>`;
}
