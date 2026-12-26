// Página /simulador-bpc-deficiencia/ — Triagem indicativa da avaliação biopsicossocial do BPC.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos do site.
// Tudo roda no navegador do visitante: nenhum dado é enviado ao servidor.

export const SIMULADOR_BPC_SLUG = 'simulador-bpc-deficiencia';
export const SIMULADOR_BPC_ATUALIZADO = '2026-12-26';

const WA_MSG_BPC = 'Olá, Dr. Gabriel. Fiz a simulação do BPC (deficiência) no site e gostaria de falar com o especialista sobre o meu caso. Pode me ajudar?';

const CSS_BPC = `
.calc-notice{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:8px;padding:14px 18px;margin:20px 0 18px;font-size:14px;line-height:1.58;color:#34423a}
.calc-notice strong,.calc-notice b{color:var(--ink)}
.calc{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:24px;margin:14px 0 26px}
.bpc-sec{padding:20px 0;border-top:1px solid var(--border)}
.bpc-sec:first-of-type{padding-top:4px;border-top:0}
.bpc-sec h2{font-family:var(--serif);color:var(--ink);font-size:26px;line-height:1.18;margin:0 0 4px}
.bpc-sec .sub{font-size:14px;color:var(--muted);margin:0 0 16px;line-height:1.5}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 18px}
@media(max-width:640px){.grid{grid-template-columns:1fr}}
.f label{display:block;font-size:14px;font-weight:600;color:var(--ink);margin-bottom:6px}
.f small{display:block;font-size:12px;color:var(--muted);margin-top:4px;line-height:1.4}
.f input,.f select{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.f input:focus,.f select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
.dom-list{display:flex;flex-direction:column}
.dom-item{padding:14px 0;border-top:1px solid var(--border)}
.dom-item:first-child{border-top:0;padding-top:4px}
.dom-item p{margin:0 0 8px;font-size:15px;color:var(--ink);line-height:1.45}
.dom-item small{display:block;font-size:12.5px;color:var(--muted);margin-top:3px;line-height:1.4}
.dom-item select{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.dom-item select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
.acoes{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}
.go{flex:1 1 220px;border:0;cursor:pointer;font:600 16px var(--sans);background:var(--green);color:#fff;border-radius:5px;padding:14px 20px;min-height:48px;transition:background .18s}
.go:hover{background:var(--ink)}
.go-sec{flex:0 1 auto;border:1px solid var(--green);cursor:pointer;font:600 14.5px var(--sans);background:transparent;color:var(--green);border-radius:5px;padding:12px 18px;min-height:48px;transition:background .18s,color .18s}
.go-sec:hover{background:var(--wash);color:var(--ink)}
.err{color:#a3341f;background:#fdf1ee;border:1px solid #ecc6bc;border-radius:6px;padding:11px 14px;font-size:14px;margin:14px 0 0;display:none}
.calc-res{display:none;margin-top:28px;scroll-margin-top:90px}
.res-head{background:var(--ink);color:var(--paper);border-radius:8px;padding:20px 22px}
.res-head span{display:block;font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#dfbb78}
.res-head strong{display:block;font-family:var(--serif);font-size:clamp(26px,4vw,36px);font-weight:700;color:#fff;line-height:1.18;margin:4px 0 6px}
.res-head p{margin:0;font-size:14px;color:#d9d4c7;line-height:1.55}
.res-sum{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0 18px}
@media(max-width:780px){.res-sum{grid-template-columns:repeat(2,1fr)}}
@media(max-width:460px){.res-sum{grid-template-columns:1fr}}
.res-ind{border:1px solid var(--border);border-radius:6px;padding:12px 14px;background:#fdfcf9}
.res-ind span{display:block;font-size:12px;color:var(--muted);margin-bottom:3px}
.res-ind b{display:block;font-family:var(--serif);font-size:20px;color:var(--ink);line-height:1.2}
.res-ind small{display:block;font-size:12px;color:var(--muted);margin-top:3px;line-height:1.35}
.res-title{font-family:var(--serif);color:var(--ink);font-size:22px;font-weight:700;margin:20px 0 6px}
.tab{width:100%;border-collapse:collapse;font-size:14.5px;margin:6px 0 12px}
.tab th,.tab td{border-bottom:1px solid var(--border);padding:10px 6px;vertical-align:top;line-height:1.45;color:var(--ink);text-align:left}
.tab th{font-family:var(--serif);font-size:16px;color:var(--green);background:#fbf9f4}
.tab td.mem{color:var(--muted);font-size:13px}
.tab td.val,.tab th.val{text-align:right;white-space:nowrap;font-weight:600;color:var(--ink);padding-left:12px;font-variant-numeric:tabular-nums}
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
.mod-cta .btn{display:inline-flex;align-items:center;justify-content:center;background:var(--green);color:#fff;font-weight:600;border-radius:5px;font-size:15.5px;padding:14px 24px;min-height:48px}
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
  .tab th:nth-child(2),.tab td:nth-child(2){display:none}
}
@media print{.gc-header,.gc-mob-drawer,.acoes,.mod-cta,.cta,.calc-cross,footer,.crumbs{display:none!important}.calc{border:0;padding:0}}
`;

function scriptSimuladorBpc(whatsapp) {
  return `<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(whatsapp)};
  var WA_MSG = ${JSON.stringify(WA_MSG_BPC)};
  var SALARIO_MINIMO_2026 = 1621;
  var LIMITE_RENDA_2026 = 405.25;
  var DOMINIOS = [
    {id:"mobilidade", nome:"Mobilidade", pergunta:"Eu tenho dificuldade para andar, subir escadas, sair de casa ou usar transporte?", detalhe:"Considere distância, equilíbrio, quedas e necessidade de apoio."},
    {id:"autocuidado", nome:"Autocuidado", pergunta:"Eu tenho dificuldade para tomar banho, vestir-me, comer ou cuidar da higiene?", detalhe:"Considere o que consigo fazer sozinho, com segurança e no tempo necessário."},
    {id:"comunicacao", nome:"Comunicação", pergunta:"Eu tenho dificuldade para falar, ouvir, enxergar, ler ou ser compreendido?", detalhe:"Considere conversas, telefone, leitura e comunicação fora de casa."},
    {id:"cognicao", nome:"Cognição e aprendizagem", pergunta:"Eu tenho dificuldade para aprender, lembrar, concentrar-me ou tomar decisões?", detalhe:"Considere memória, atenção, compreensão e organização de tarefas."},
    {id:"interacao", nome:"Interação social", pergunta:"Eu tenho dificuldade para conviver, sair, participar de atividades ou lidar com outras pessoas?", detalhe:"Considere isolamento, crises, medo, preconceito e barreiras de atitude."},
    {id:"domestica", nome:"Vida doméstica", pergunta:"Eu tenho dificuldade para cuidar da casa, preparar comida, limpar ou fazer compras?", detalhe:"Considere as tarefas necessárias para viver com autonomia."},
    {id:"escola-trabalho", nome:"Escola e trabalho", pergunta:"Eu tenho dificuldade para estudar, trabalhar ou manter uma rotina produtiva?", detalhe:"Não é só incapacidade para um emprego: considere participação e permanência."},
    {id:"dor-fadiga", nome:"Dor e fadiga", pergunta:"Dor, cansaço, falta de ar ou outros sintomas limitam o meu dia?", detalhe:"Considere frequência, intensidade e tempo de recuperação."}
  ];
  var ROTULOS_ESCALA = ["Sem dificuldade","Leve","Moderada","Grave","Não consigo"];

  function numero(v){ var n = Number(v); return isFinite(n) ? n : 0; }
  function parseBRL(raw){
    if(raw === null || raw === undefined) return NaN;
    var s = String(raw).replace(/[R$\\s]/gi,'').trim();
    if(!s) return 0;
    if(s.indexOf(',') > -1){
      s = s.replace(/\\./g,'').replace(',','.');
    } else if(/^\\d{1,3}(\\.\\d{3})+$/.test(s)){
      s = s.replace(/\\./g,'');
    }
    var v = Number(s);
    return isFinite(v) ? v : NaN;
  }
  function moeda(v){ return (Number(v) || 0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}); }
  function pct(v){ return (Number(v) || 0).toFixed(1).replace(".",",") + "%"; }

  function calcBPC(inp){
    var dominios = DOMINIOS.map(function(d){
      var pontos = Math.max(0, Math.min(4, Math.round(numero(inp.dominios && inp.dominios[d.id]))));
      return {id:d.id, nome:d.nome, pontos:pontos, rotulo:ROTULOS_ESCALA[pontos]};
    });
    var total = dominios.reduce(function(s,d){return s+d.pontos;},0);
    var maximo = DOMINIOS.length * 4;
    var percentual = maximo ? total / maximo * 100 : 0;
    var graves = dominios.filter(function(d){return d.pontos >= 3;}).length;
    var moderadasOuMais = dominios.filter(function(d){return d.pontos >= 2;}).length;
    var mesesExistentes = Math.max(0, Math.round(numero(inp.anosExistentes) * 12 + numero(inp.mesesExistentes)));
    var duracaoLonga = mesesExistentes >= 24 || inp.previsao === "2-mais" || inp.previsao === "permanente";
    var duracaoIncerta = !duracaoLonga && inp.previsao === "incerta";

    var faixaFuncional;
    if(total >= 18 || (graves >= 3 && total >= 14)) faixaFuncional = "fortes";
    else if(total >= 9 || graves >= 1 || moderadasOuMais >= 3) faixaFuncional = "moderados";
    else faixaFuncional = "fracos";

    var faixa = faixaFuncional;
    if(!duracaoLonga && !duracaoIncerta) faixa = "fracos";
    else if(duracaoIncerta && faixa === "fortes") faixa = "moderados";

    var membros = Math.max(1, Math.round(numero(inp.membros) || 1));
    var rendaFamiliar = Math.max(0, numero(inp.rendaFamiliar));
    var rendaPorPessoa = rendaFamiliar / membros;
    var rendaDentro = rendaPorPessoa <= LIMITE_RENDA_2026;
    var diferencaRenda = rendaPorPessoa - LIMITE_RENDA_2026;

    var favoraveis = [];
    var atencao = [];
    if(duracaoLonga) favoraveis.push("A duração informada alcança o impedimento de longo prazo: efeitos por pelo menos 2 anos.");
    else if(duracaoIncerta) atencao.push("A duração está incerta. A avaliação precisa estabelecer se os efeitos duram pelo menos 2 anos.");
    else atencao.push("Pelas respostas, a duração total fica abaixo de 2 anos, o que enfraquece o enquadramento como impedimento de longo prazo.");
    if(graves) favoraveis.push(graves + (graves === 1 ? " domínio com limitação grave ou impossibilidade." : " domínios com limitação grave ou impossibilidade."));
    if(moderadasOuMais >= 3) favoraveis.push("A limitação aparece em vários domínios da vida, e não em uma tarefa isolada.");
    if(inp.ajuda === "todos-dias" || inp.ajuda === "quase-tudo") favoraveis.push("Há necessidade frequente de ajuda de outra pessoa.");
    else if(inp.ajuda === "as-vezes") favoraveis.push("Há necessidade ocasional de ajuda de outra pessoa.");
    if(inp.tecnologia === "sim-limitacao") favoraveis.push("Mesmo com tecnologia assistiva ou apoio, permanece limitação importante.");
    if(inp.tecnologia === "preciso-sem-acesso") favoraveis.push("Há necessidade de apoio ou tecnologia assistiva sem acesso efetivo.");
    if(inp.tecnologia === "sim-ajuda") atencao.push("A tecnologia assistiva resolve boa parte da dificuldade, e a avaliação observará a limitação restante.");
    if(inp.barreiras === "muitas" || inp.barreiras === "impedem") favoraveis.push("As barreiras do ambiente aumentam de forma relevante a restrição à participação.");
    else if(inp.barreiras === "algumas") favoraveis.push("Existem barreiras do ambiente que interagem com o impedimento.");
    if(inp.laudos === "detalhados") favoraveis.push("Há documentos detalhados sobre limitações e duração.");
    else if(inp.laudos === "diagnostico") atencao.push("Documento só com diagnóstico costuma dizer pouco sobre limitação funcional e duração.");
    else if(inp.laudos === "antigos") atencao.push("Documentos antigos ou incompletos podem não mostrar a situação atual.");
    else if(inp.laudos === "nenhum") atencao.push("A ausência de laudos e exames dificulta comprovar o impedimento e a duração.");
    if(inp.tratamento === "sem-acesso") atencao.push("A falta de acesso ao tratamento é um ponto de vulnerabilidade, mas também pode deixar a prova médica incompleta.");
    if(inp.tratamento === "irregular") atencao.push("Tratamento irregular ou interrompido pode gerar dúvidas sobre evolução e duração.");
    if(rendaDentro) favoraveis.push("A renda estimada por pessoa está dentro do limite geral de 1/4 do salário mínimo.");
    else atencao.push("A renda estimada por pessoa está acima do limite geral. Isso não encerra automaticamente a análise de vulnerabilidade, mas exige exame das exclusões legais e das despesas e condições concretas da família.");
    if(inp.cadunico === "atualizado") favoraveis.push("O CadÚnico foi informado como inscrito e atualizado.");
    else if(inp.cadunico === "desatualizado") atencao.push("O CadÚnico desatualizado precisa ser regularizado para a análise administrativa.");
    else if(inp.cadunico === "nao-inscrito") atencao.push("A ausência de inscrição no CadÚnico é um obstáculo administrativo relevante.");
    else atencao.push("É preciso confirmar a situação do CadÚnico.");
    if(inp.outroBeneficio === "previdenciario" || inp.outroBeneficio === "assistencia") atencao.push("Outro benefício recebido pode impedir a acumulação, conforme a natureza dele.");
    else if(inp.outroBeneficio === "bolsa-familia") atencao.push("Programa de transferência de renda e composição familiar precisam ser conferidos na conta legal da renda.");
    else if(inp.outroBeneficio === "nao-sei") atencao.push("É preciso identificar corretamente qualquer outro benefício recebido.");

    return {
      dominios:dominios, total:total, maximo:maximo, percentual:percentual,
      graves:graves, moderadasOuMais:moderadasOuMais,
      mesesExistentes:mesesExistentes, duracaoLonga:duracaoLonga, duracaoIncerta:duracaoIncerta,
      faixaFuncional:faixaFuncional, faixa:faixa,
      membros:membros, rendaFamiliar:rendaFamiliar, rendaPorPessoa:rendaPorPessoa,
      limiteRenda:LIMITE_RENDA_2026, rendaDentro:rendaDentro, diferencaRenda:diferencaRenda,
      favoraveis:favoraveis, atencao:atencao
    };
  }

  var $ = function(id){ return document.getElementById(id); };
  var caixaDominios = $("dominios");
  caixaDominios.innerHTML = DOMINIOS.map(function(d){
    return '<div class="dom-item">'
      + '<p><strong>' + d.nome + '.</strong> ' + d.pergunta + '<small>' + d.detalhe + '</small></p>'
      + '<select id="dominio-' + d.id + '" aria-label="' + d.nome + '">'
      + ROTULOS_ESCALA.map(function(r,i){ return '<option value="' + i + '">' + r + '</option>'; }).join("")
      + '</select></div>';
  }).join("");

  function valor(id){ return $(id).value; }
  function definir(id, v){ $(id).value = v; }
  function lista(itens){
    if(!itens.length) return "<p>Nenhum ponto destacado pelas respostas.</p>";
    return "<ul>" + itens.map(function(x){ return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }

  var waLink = WA + '?text=' + encodeURIComponent(WA_MSG);

  $("formulario").addEventListener("submit", function(ev){
    ev.preventDefault();
    var erro = $("erro");
    var membros = numero(valor("membros"));
    var renda = parseBRL(valor("renda"));
    if(isNaN(membros) || membros < 1 || isNaN(renda) || renda < 0){
      erro.textContent = "Confira a renda da família: deve haver pelo menos uma pessoa e a renda não pode ser negativa.";
      erro.style.display = "block";
      $("resultado").style.display = "none";
      return;
    }
    erro.style.display = "none";
    var respostas = {};
    DOMINIOS.forEach(function(d){ respostas[d.id] = numero(valor("dominio-" + d.id)); });

    var r = calcBPC({
      natureza:valor("natureza"),
      anosExistentes:numero(valor("anos")),
      mesesExistentes:numero(valor("meses")),
      previsao:valor("previsao"),
      dominios:respostas,
      ajuda:valor("ajuda"),
      tecnologia:valor("tecnologia"),
      barreiras:valor("barreiras"),
      tratamento:valor("tratamento"),
      laudos:valor("laudos"),
      membros:membros,
      rendaFamiliar:renda,
      cadunico:valor("cadunico"),
      outroBeneficio:valor("outro-beneficio")
    });

    var titulo = r.faixa === "fortes" ? "Sinais fortes para a avaliação"
      : r.faixa === "moderados" ? "Sinais moderados para a avaliação"
      : "Sinais fracos para a avaliação";
    var explicacao = r.faixa === "fortes"
      ? "As respostas mostram limitação funcional relevante e duração compatível com impedimento de longo prazo. Isso é um sinal favorável de triagem, não uma decisão de concessão."
      : r.faixa === "moderados"
      ? "As respostas mostram sinais relevantes, mas há pontos que a avaliação biopsicossocial precisará esclarecer, como intensidade, duração, barreiras ou prova documental."
      : "Pelas respostas, os sinais atuais são fracos para o enquadramento, seja pela intensidade da limitação, seja pela duração informada. Isso não é um diagnóstico nem uma decisão sobre o caso concreto.";

    var duracaoTexto = r.duracaoLonga ? "Longo prazo informado" : r.duracaoIncerta ? "Duração incerta" : "Abaixo de 2 anos";
    var rendaTexto = r.rendaDentro ? "Dentro do limite geral" : "Acima do limite geral";
    var cadTexto = valor("cadunico") === "atualizado" ? "Atualizado"
      : valor("cadunico") === "desatualizado" ? "Desatualizado"
      : valor("cadunico") === "nao-inscrito" ? "Sem inscrição"
      : "A confirmar";

    var linhas = r.dominios.map(function(d){
      return '<tr><td><strong>' + d.nome + '</strong><div class="barra"><i style="width:' + (d.pontos / 4 * 100) + '%"></i></div></td>'
        + '<td>' + d.rotulo + '</td><td class="val">' + d.pontos + ' de 4</td></tr>';
    }).join("");

    var res = $("resultado");
    res.innerHTML =
      '<div class="res-head"><span>Resultado da triagem</span><strong>' + titulo + '</strong><p>' + explicacao + '</p></div>'
      + '<div class="res-sum">'
        + '<div class="res-ind"><span>Limitação funcional</span><b>' + r.total + ' de ' + r.maximo + ' pontos</b><small>' + pct(r.percentual) + ' da escala da ferramenta</small></div>'
        + '<div class="res-ind"><span>Duração do impedimento</span><b>' + duracaoTexto + '</b><small>Já existe há ' + r.mesesExistentes + ' meses</small></div>'
        + '<div class="res-ind"><span>Renda por pessoa</span><b>' + moeda(r.rendaPorPessoa) + '</b><small>' + rendaTexto + ' de ' + moeda(r.limiteRenda) + '</small></div>'
        + '<div class="res-ind"><span>CadÚnico</span><b>' + cadTexto + '</b><small>Informado no formulário</small></div>'
      + '</div>'
      + '<h3 class="res-title">Pontuação discriminada por domínio</h3>'
      + '<p class="calc-res-obs">Escala da ferramenta: sem dificuldade = 0, leve = 1, moderada = 2, grave = 3 e não consigo = 4. É uma régua de triagem criada para organizar as respostas, não a nota oficial da avaliação do INSS.</p>'
      + '<table class="tab"><thead><tr><th>Domínio</th><th>Resposta</th><th class="val">Pontos</th></tr></thead><tbody>'
      + linhas
      + '<tr class="tot"><td>Total funcional</td><td>' + r.graves + ' grave(s); ' + r.moderadasOuMais + ' moderada(s) ou mais</td><td class="val">' + r.total + ' de ' + r.maximo + '</td></tr>'
      + '</tbody></table>'
      + '<h3 class="res-title">Memória do cálculo</h3>'
      + '<table class="tab"><tbody>'
        + '<tr><td>Limitação funcional</td><td class="mem">Soma dos 8 domínios</td><td class="val">' + r.total + ' ÷ ' + r.maximo + ' = ' + pct(r.percentual) + '</td></tr>'
        + '<tr><td>Faixa funcional antes da duração</td><td class="mem">Sinais ' + r.faixaFuncional + '</td><td class="val">' + r.graves + ' grave(s)</td></tr>'
        + '<tr><td>Renda familiar por pessoa</td><td class="mem">' + moeda(r.rendaFamiliar) + ' ÷ ' + r.membros + ' pessoa(s)</td><td class="val">' + moeda(r.rendaPorPessoa) + '</td></tr>'
        + '<tr><td>Limite geral de 2026</td><td class="mem">' + moeda(SALARIO_MINIMO_2026) + ' ÷ 4</td><td class="val">' + moeda(r.limiteRenda) + '</td></tr>'
        + '<tr><td>Diferença para o limite</td><td class="mem">' + (r.rendaDentro ? "Abaixo ou igual ao limite" : "Acima do limite") + '</td><td class="val">' + moeda(Math.abs(r.diferencaRenda)) + '</td></tr>'
      + '</tbody></table>'
      + '<div class="bpc-duas">'
        + '<div class="bpc-lista"><h4>Fatores favoráveis</h4>' + lista(r.favoraveis) + '</div>'
        + '<div class="bpc-lista"><h4>Pontos de atenção</h4>' + lista(r.atencao) + '</div>'
      + '</div>'
      + '<p class="calc-res-obs"><strong>Leitura separada:</strong> deficiência e duração foram avaliadas pela limitação funcional e pelo prazo; renda e CadÚnico foram tratados em separado. Um ponto favorável não compensa automaticamente um requisito que falta, e renda acima do limite geral não encerra sozinha a análise da vulnerabilidade.</p>'
      + '<div class="calc-notice" role="note"><strong>Lembrete:</strong> esta é apenas uma triagem indicativa inspirada na avaliação biopsicossocial. Não é diagnóstico, não promete concessão nem valor do BPC, e o resultado real depende da avaliação médica e social do INSS e dos documentos do caso concreto.</div>'
      + '<div class="mod-cta">'
        + '<a class="btn" id="bpc-wa-resultado" href="' + waLink + '" target="_blank" rel="noopener">Falar com o especialista</a>'
        + '<button class="btn-print" type="button" onclick="window.print()">Imprimir ou salvar resumo</button>'
      + '</div>';

    res.style.display = "block";
    res.scrollIntoView({behavior:"smooth", block:"start"});
    if(window.gtag){ try{ gtag("event","simulador_bpc_deficiencia",{faixa:r.faixa}); }catch(e){} }
  });

  $("exemplo").addEventListener("click", function(){
    definir("natureza","fisica");
    definir("anos","4");
    definir("meses","0");
    definir("previsao","permanente");
    var exemplo = {mobilidade:4,autocuidado:3,comunicacao:1,cognicao:2,interacao:3,domestica:4,"escola-trabalho":4,"dor-fadiga":3};
    DOMINIOS.forEach(function(d){ definir("dominio-" + d.id, exemplo[d.id]); });
    definir("ajuda","todos-dias");
    definir("tecnologia","sim-limitacao");
    definir("barreiras","muitas");
    definir("tratamento","regular");
    definir("laudos","detalhados");
    definir("membros","4");
    definir("renda","1200");
    definir("cadunico","atualizado");
    definir("outro-beneficio","nao");
    $("formulario").dispatchEvent(new Event("submit",{cancelable:true}));
  });

  $("limpar").addEventListener("click", function(){
    $("formulario").reset();
    $("resultado").style.display = "none";
    $("erro").style.display = "none";
  });
})();
</script>`;
}

export function paginaSimuladorBpc({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }) {
  const url = `${SITE_URL}/${SIMULADOR_BPC_SLUG}/`;
  const titulo = 'Simulador de deficiência para o BPC';
  const descricao = 'Triagem indicativa da avaliação biopsicossocial do BPC: limitação funcional por domínio, duração do impedimento, renda familiar por pessoa e CadÚnico, com resultado discriminado.';
  const waLink = `${SITE.whatsapp}?text=${encodeURIComponent(WA_MSG_BPC)}`;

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
    <p class="lead">Triagem indicativa inspirada na avaliação biopsicossocial do BPC: limitação funcional no dia a dia, duração do impedimento, barreiras, renda familiar por pessoa e CadÚnico.</p>
  </header>

  <div class="layout">
    <div class="calc-notice" role="note">
      <strong>Aviso importante:</strong> esta ferramenta é apenas uma triagem indicativa inspirada na avaliação biopsicossocial. O BPC não é concedido só pelo nome da doença, pelo CID ou por um “grau” isolado: a deficiência é avaliada considerando o impedimento de longo prazo, as limitações no dia a dia e as barreiras do ambiente, além da renda da família e do CadÚnico. Ela não é diagnóstico, não promete concessão nem valor do BPC, e o resultado real depende da avaliação médica e social do INSS e dos documentos do caso concreto.
    </div>

    <section class="calc" aria-label="Formulário do simulador de deficiência para o BPC">
      <form id="formulario" novalidate>
        <div class="bpc-sec">
          <h2>1. O meu impedimento</h2>
          <p class="sub">Responda pensando na sua vida real, sem ajuda de outra pessoa, e não apenas no nome do diagnóstico.</p>
          <div class="grid">
            <div class="f">
              <label for="natureza">Qual é a natureza principal do meu impedimento?</label>
              <select id="natureza">
                <option value="fisica">Física</option>
                <option value="mental">Mental</option>
                <option value="intelectual">Intelectual</option>
                <option value="sensorial">Sensorial — visão, audição ou fala</option>
                <option value="multipla">Mais de uma natureza</option>
                <option value="nao-sei">Não sei classificar</option>
              </select>
            </div>
            <div class="f">
              <label for="anos">Há quantos anos ele existe?</label>
              <input id="anos" type="number" min="0" step="1" inputmode="numeric" value="0">
              <small>Informe os anos completos. Se for menos de um ano, deixe zero e preencha os meses.</small>
            </div>
            <div class="f">
              <label for="meses">E quantos meses além dos anos?</label>
              <input id="meses" type="number" min="0" max="11" step="1" inputmode="numeric" value="0">
            </div>
            <div class="f">
              <label for="previsao">Qual é a previsão de duração total dos efeitos?</label>
              <select id="previsao">
                <option value="menos-6">Menos de 6 meses</option>
                <option value="6-12">De 6 meses a menos de 1 ano</option>
                <option value="1-2">De 1 ano a menos de 2 anos</option>
                <option value="2-mais" selected>2 anos ou mais</option>
                <option value="permanente">Permanente, irreversível ou sem previsão de melhora</option>
                <option value="incerta">Não sei / previsão incerta</option>
              </select>
              <small>Para o BPC, longo prazo significa efeitos por pelo menos 2 anos.</small>
            </div>
          </div>
        </div>

        <div class="bpc-sec">
          <h2>2. Como eu vivo no dia a dia</h2>
          <p class="sub">Em cada área, escolha a dificuldade que eu normalmente tenho, mesmo usando remédio, aparelho ou outro apoio.</p>
          <div id="dominios" class="dom-list"></div>
        </div>

        <div class="bpc-sec">
          <h2>3. Ajuda, barreiras e documentos</h2>
          <div class="grid">
            <div class="f">
              <label for="ajuda">Eu preciso da ajuda de outra pessoa?</label>
              <select id="ajuda">
                <option value="nao">Não preciso</option>
                <option value="as-vezes">Às vezes, para algumas tarefas</option>
                <option value="todos-dias">Todos os dias, para tarefas importantes</option>
                <option value="quase-tudo">Para quase tudo</option>
              </select>
            </div>
            <div class="f">
              <label for="tecnologia">Eu uso tecnologia assistiva ou apoio?</label>
              <select id="tecnologia">
                <option value="nao">Não uso</option>
                <option value="sim-ajuda">Uso e ela resolve boa parte da dificuldade</option>
                <option value="sim-limitacao">Uso, mas continuo com limitação importante</option>
                <option value="preciso-sem-acesso">Preciso, mas não tenho acesso</option>
              </select>
              <small>Exemplos: cadeira de rodas, aparelho auditivo, óculos especiais, bengala, comunicação alternativa ou adaptação.</small>
            </div>
            <div class="f">
              <label for="barreiras">As barreiras ao meu redor aumentam a dificuldade?</label>
              <select id="barreiras">
                <option value="nao">Não aumentam</option>
                <option value="algumas">Algumas barreiras</option>
                <option value="muitas">Muitas barreiras</option>
                <option value="impedem">Barreiras que me impedem de participar</option>
              </select>
              <small>Exemplos: escadas, transporte, distância do tratamento, falta de acessibilidade, preconceito ou dificuldade de comunicação.</small>
            </div>
            <div class="f">
              <label for="tratamento">Como está o meu tratamento ou acompanhamento?</label>
              <select id="tratamento">
                <option value="regular">Regular, com acompanhamento</option>
                <option value="irregular">Irregular ou interrompido</option>
                <option value="sem-acesso">Preciso, mas não consigo acesso</option>
                <option value="sem-indicacao">Não há tratamento indicado</option>
                <option value="nao-sei">Não sei</option>
              </select>
            </div>
            <div class="f">
              <label for="laudos">O que os meus documentos mostram?</label>
              <select id="laudos">
                <option value="detalhados">Laudos e exames detalhados, com limitações e duração</option>
                <option value="diagnostico">Documento com diagnóstico, mas pouca descrição da limitação</option>
                <option value="antigos">Documentos antigos ou incompletos</option>
                <option value="nenhum">Não tenho laudo ou exame</option>
                <option value="nao-sei">Não sei avaliar</option>
              </select>
            </div>
          </div>
        </div>

        <div class="bpc-sec">
          <h2>4. Renda da minha família e CadÚnico</h2>
          <p class="sub">Esta parte é separada da deficiência. Informe uma estimativa da renda bruta mensal de quem mora na mesma casa e faz parte do grupo familiar.</p>
          <div class="grid">
            <div class="f">
              <label for="membros">Quantas pessoas há na minha família?</label>
              <input id="membros" type="number" min="1" step="1" inputmode="numeric" value="1">
              <small>Conte também você. A composição legal do grupo familiar pode ser diferente da lista de moradores.</small>
            </div>
            <div class="f">
              <label for="renda">Qual é a renda bruta mensal somada da família? (R$)</label>
              <input id="renda" type="text" inputmode="decimal" value="0" placeholder="Ex.: 1.200,00">
              <small>Some salários, aposentadorias, pensões e outros rendimentos antes dos descontos. Algumas rendas têm exclusão legal e esta conta não as retira.</small>
            </div>
            <div class="f">
              <label for="cadunico">Como está o meu CadÚnico?</label>
              <select id="cadunico">
                <option value="atualizado">Inscrito e atualizado</option>
                <option value="desatualizado">Inscrito, mas desatualizado</option>
                <option value="nao-inscrito">Não estou inscrito</option>
                <option value="nao-sei">Não sei</option>
              </select>
            </div>
            <div class="f">
              <label for="outro-beneficio">Eu recebo outro benefício?</label>
              <select id="outro-beneficio">
                <option value="nao">Não recebo</option>
                <option value="previdenciario">Sim, benefício previdenciário</option>
                <option value="assistencia">Sim, outro benefício assistencial</option>
                <option value="bolsa-familia">Recebo Bolsa Família ou programa de transferência de renda</option>
                <option value="nao-sei">Não sei classificar</option>
              </select>
              <small>A acumulação depende do tipo de benefício e precisa de análise própria.</small>
            </div>
          </div>
        </div>

        <div class="err" id="erro" role="alert"></div>
        <div class="acoes">
          <button class="go" type="submit">Ver minha triagem</button>
          <button class="go-sec" type="button" id="exemplo">Preencher um exemplo</button>
          <button class="go-sec" type="button" id="limpar">Limpar respostas</button>
        </div>
      </form>

      <div id="resultado" class="calc-res" aria-live="polite"></div>
    </section>

    <section class="bpc-lei" aria-labelledby="bpc-lei-titulo">
      <h2 id="bpc-lei-titulo">Veja o que a lei diz:</h2>
      <p>O art. 20 da Lei nº 8.742/1993, a LOAS, garante um salário mínimo mensal à pessoa com deficiência que não tem meios de prover a própria manutenção nem de tê-la provida pela família. Para esse benefício, pessoa com deficiência é quem tem impedimento de longo prazo de natureza física, mental, intelectual ou sensorial que, em interação com barreiras, pode obstruir a participação plena e efetiva na sociedade. Longo prazo é o impedimento que produz efeitos por pelo menos 2 anos.</p>
      <p>A concessão depende de avaliação da deficiência e do grau de impedimento, com avaliação médica e avaliação social. Por isso, diagnóstico sozinho não decide: importam as limitações funcionais, a duração, os apoios necessários e as barreiras enfrentadas.</p>
      <p>Na renda, o critério geral é renda familiar mensal por pessoa igual ou inferior a 1/4 do salário mínimo. Em 2026, com salário mínimo de R$ 1.621,00, esse limite é R$ 405,25 por pessoa. A conta legal pode excluir determinadas rendas e, mesmo acima desse valor, outros elementos de vulnerabilidade podem ser examinados, especialmente na análise judicial. O CadÚnico também precisa estar regular e atualizado.</p>
      <p class="fontes"><strong>Fontes oficiais:</strong> <a href="https://www.planalto.gov.br/ccivil_03/leis/l8742.htm" target="_blank" rel="noopener">Lei nº 8.742/1993 no Planalto</a> e <a href="https://www.gov.br/mds/pt-br/acoes-e-programas/beneficio-de-prestacao-continuada-bpc/conheca-todos-os-detalhes-do-bpc" target="_blank" rel="noopener">página oficial do BPC no gov.br</a>, consultadas em 26/12/2026.</p>
    </section>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas:</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      <a href="/calculadora-rescisao/">Calculadora trabalhista</a>
      <a href="/calculadora-beneficio-inss/">Estimativa de benefício do INSS</a>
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
