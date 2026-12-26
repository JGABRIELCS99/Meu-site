// Página /calculadora-beneficio-inss/ — Estimativa informativa de benefício do INSS.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos do site.
// Todo o cálculo roda no navegador do visitante: nenhum dado é enviado ao servidor.

export const CALC_INSS_SLUG = 'calculadora-beneficio-inss';
export const CALC_INSS_ATUALIZADO = '2026-12-26';

const CSS_INSS = `
.calc-notice{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:8px;padding:14px 18px;margin:20px 0 18px;font-size:14px;line-height:1.58;color:#34423a}
.calc-notice strong,.calc-notice b{color:var(--ink)}
.calc{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:24px;margin:14px 0 26px}
.calc h2{font-family:var(--serif);color:var(--ink);font-size:30px;line-height:1.15;margin:0 0 4px}
.calc .sub{font-size:14px;color:var(--muted);margin:0 0 18px;line-height:1.5}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 18px}
@media(max-width:640px){.grid{grid-template-columns:1fr}}
.f label{display:block;font-size:14px;font-weight:600;color:var(--ink);margin-bottom:6px}
.f small{display:block;font-size:12px;color:var(--muted);margin-top:4px;line-height:1.4}
.f input,.f select{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.f input:focus,.f select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
.f input[type=date]{-webkit-appearance:none;appearance:none;min-height:48px;display:block;line-height:1.2}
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
.tab{width:100%;border-collapse:collapse;font-size:14.5px;margin:4px 0 10px}
.tab th,.tab td{border-bottom:1px solid var(--border);padding:10px 6px;vertical-align:top;line-height:1.45;color:var(--ink);text-align:left}
.tab th{font-family:var(--serif);font-size:16px;color:var(--green);background:#fbf9f4}
.tab td.mem{color:var(--muted);font-size:12.5px}
.tab td.val,.tab th.val{text-align:right;white-space:nowrap;font-weight:600;color:var(--ink);padding-left:12px;font-variant-numeric:tabular-nums}
.tab tr.sec td{background:var(--wash);color:var(--green);font-weight:700;font-size:12px;letter-spacing:.09em;text-transform:uppercase;padding:8px 8px;border-bottom:1px solid var(--border)}
.tab tr.tot td{border-top:2px solid var(--ink);border-bottom:0;font-weight:700;font-size:16px;padding:13px 6px;background:#f4efe4;color:var(--ink)}
.tab tr.info-row td{background:#fcfbf8;color:#34423a}
.ok{color:#1b6b3a;font-weight:700}
.falta{color:#a3341f;font-weight:700}
.calc-res-obs{font-size:13px;color:var(--muted);margin:10px 0 0;line-height:1.5}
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
  .tab tr:not(.sec){display:block;border-bottom:1px solid var(--border);padding:8px 0}
  .tab tr.sec td{display:block}
  .tab td{display:block;border:0;padding:2px 4px}
  .tab td.val{text-align:left;padding-left:4px;margin-top:4px;font-size:15px}
  .calc{padding:18px 15px}
  .calc h2{font-size:26px}
  .res-head strong{font-size:30px}
  .hero h1{font-size:32px}
  .hero .lead{font-size:16px}
}
@media print{.gc-header,.gc-mob-drawer,.acoes,.mod-cta,.cta,.calc-cross,footer,.crumbs{display:none!important}.calc{border:0;padding:0}}
`;

function scriptInss(whatsapp) {
  return `<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(whatsapp)};
  var PISO_2026 = 1621.00;
  var TETO_2026 = 8475.55;
  var $ = function(id){ return document.getElementById(id); };

  function moeda(v){
    return (Number(v) || 0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  }
  function dataBR(iso){
    var p = iso.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }
  function hojeISO(){
    var d = new Date();
    function z(x){ return (x < 10 ? '0' : '') + x; }
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
  }
  function parseBRL(raw){
    if(raw === null || raw === undefined) return NaN;
    var s = String(raw).replace(/[R$\\s]/gi,'').trim();
    if(!s) return NaN;
    if(s.indexOf(',') > -1){
      s = s.replace(/\\./g,'').replace(',','.');
    } else if(/^\\d{1,3}(\\.\\d{3})+$/.test(s)){
      s = s.replace(/\\./g,'');
    }
    var v = parseFloat(s);
    return isNaN(v) ? NaN : v;
  }

  /* ===== Funções puras de cálculo (réplica fiel da referência) ===== */
  function idadeMeses(nascimentoISO, referenciaISO){
    var n = nascimentoISO.split('-').map(Number);
    var r = referenciaISO.split('-').map(Number);
    var meses = (r[0] - n[0]) * 12 + (r[1] - n[1]);
    if(r[2] < n[2]) meses -= 1;
    return meses;
  }
  function fmtTempo(meses){
    meses = Math.max(0, Math.round(meses));
    var a = Math.floor(meses / 12), m = meses % 12;
    if(a === 0) return m + (m === 1 ? ' mês' : ' meses');
    if(m === 0) return a + (a === 1 ? ' ano' : ' anos');
    return a + (a === 1 ? ' ano' : ' anos') + ' e ' + m + (m === 1 ? ' mês' : ' meses');
  }
  function somarMeses(iso, meses){
    var p = iso.split('-').map(Number);
    var total = (p[0] * 12 + (p[1] - 1)) + meses;
    var ano = Math.floor(total / 12), mes = total % 12 + 1;
    var dia = Math.min(p[2], new Date(Date.UTC(ano, mes, 0)).getUTCDate());
    function z(x){ return (x < 10 ? '0' : '') + x; }
    return ano + '-' + z(mes) + '-' + z(dia);
  }
  /* Requisitos da regra permanente (EC 103/2019, art. 19) e da transição por idade (art. 18). */
  function requisitosIdade(sexo){
    return sexo === 'F'
      ? {idadeAnos:62, tempoPermanenteAnos:15, tempoTransicaoAnos:15, carenciaMeses:180, marcoCoeficienteAnos:15}
      : {idadeAnos:65, tempoPermanenteAnos:20, tempoTransicaoAnos:15, carenciaMeses:180, marcoCoeficienteAnos:20};
  }
  /* Regras de transição por tempo em 2026 (EC 103/2019, arts. 15, 16 e 20). */
  function requisitosTransicao2026(sexo){
    return sexo === 'F'
      ? {tempoAnos:30, pontos:93, idadeProgressivaMeses:59*12+6, idadePedagio100Anos:57}
      : {tempoAnos:35, pontos:103, idadeProgressivaMeses:64*12+6, idadePedagio100Anos:60};
  }
  /* Coeficiente: 60% + 2 p.p. por ano completo acima do marco (EC 103/2019, art. 26, §§ 2º e 5º). */
  function coeficiente(sexo, tempoMeses){
    var marco = requisitosIdade(sexo).marcoCoeficienteAnos;
    var anosCompletos = Math.floor(tempoMeses / 12);
    var excedentes = Math.max(0, anosCompletos - marco);
    return {percentual: 60 + 2 * excedentes, anosCompletos: anosCompletos, excedentes: excedentes, marco: marco};
  }
  function valorBeneficio(media, percentual){
    var mediaLimitada = Math.min(media, TETO_2026);
    var bruto = mediaLimitada * percentual / 100;
    var finalVal = Math.min(Math.max(bruto, PISO_2026), TETO_2026);
    return {
      mediaLimitada: mediaLimitada,
      bruto: bruto,
      final: finalVal,
      ajustadoPiso: bruto < PISO_2026,
      ajustadoTeto: bruto > TETO_2026,
      mediaAcimaTeto: media > TETO_2026
    };
  }
  function estimar(entrada){
    var sexo = entrada.sexo;
    var ref = entrada.referenciaISO;
    var idadeM = idadeMeses(entrada.nascimentoISO, ref);
    var tempoM = entrada.tempoAnos * 12 + entrada.tempoMeses;
    var req = requisitosIdade(sexo);
    var faltanteIdadeM = Math.max(0, req.idadeAnos * 12 - idadeM);
    var faltanteTempoPermanenteM = Math.max(0, req.tempoPermanenteAnos * 12 - tempoM);
    var faltanteTempoTransicaoM = Math.max(0, req.tempoTransicaoAnos * 12 - tempoM);
    var faltanteCarenciaM = Math.max(0, req.carenciaMeses - tempoM);
    var faltantePermanenteM = Math.max(faltanteIdadeM, faltanteTempoPermanenteM, faltanteCarenciaM);
    var coef = coeficiente(sexo, tempoM);
    var valor = valorBeneficio(entrada.media, coef.percentual);
    var valorPedagio100 = valorBeneficio(entrada.media, 100);
    var tr = requisitosTransicao2026(sexo);
    var pontos = idadeM / 12 + tempoM / 12;
    return {
      idadeMeses: idadeM,
      tempoMeses: tempoM,
      requisitos: req,
      faltanteIdadeMeses: faltanteIdadeM,
      faltanteTempoPermanenteMeses: faltanteTempoPermanenteM,
      faltanteTempoTransicaoMeses: faltanteTempoTransicaoM,
      faltanteCarenciaMeses: faltanteCarenciaM,
      faltantePermanenteMeses: faltantePermanenteM,
      dataEstimadaPermanente: somarMeses(ref, faltantePermanenteM),
      coeficiente: coef,
      valor: valor,
      valorPedagio100: valorPedagio100,
      transicao2026: {
        requisitos: tr,
        pontos: pontos,
        faltantePontos: Math.max(0, tr.pontos - pontos),
        faltanteTempoMeses: Math.max(0, tr.tempoAnos * 12 - tempoM),
        faltanteIdadeProgressivaMeses: Math.max(0, tr.idadeProgressivaMeses - idadeM),
        faltanteIdadePedagio100Meses: Math.max(0, tr.idadePedagio100Anos * 12 - idadeM)
      }
    };
  }

  function linha(item, memoria, resultado, cls){
    return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + item + '</td><td class="mem">' + memoria + '</td><td class="val">' + resultado + '</td></tr>';
  }
  function secao(titulo){
    return '<tr class="sec"><td colspan="3">' + titulo + '</td></tr>';
  }
  function falta(meses){
    return meses <= 0 ? '<span class="ok">cumprido</span>' : '<span class="falta">faltam ' + fmtTempo(meses) + '</span>';
  }
  function falhar(msg){
    var e = $('erro');
    e.textContent = msg;
    e.style.display = 'block';
    $('resultado').style.display = 'none';
  }

  $('exemplo').addEventListener('click', function(){
    $('sexo').value = 'F';
    $('nascimento').value = '1964-01-15';
    $('anos').value = '20';
    $('meses').value = '0';
    $('media').value = '3.000,00';
    $('tipo').value = 'idade';
    $('form').dispatchEvent(new Event('submit', {cancelable:true}));
  });

  $('refazer').addEventListener('click', function(){
    $('resultado').style.display = 'none';
    window.scrollTo({top:0, behavior:'smooth'});
  });

  $('form').addEventListener('submit', function(ev){
    ev.preventDefault();
    var erro = $('erro');
    erro.style.display = 'none';

    var sexo = $('sexo').value;
    var nasc = $('nascimento').value;
    var tipo = $('tipo').value;
    var anos = parseInt($('anos').value, 10);
    var meses = parseInt($('meses').value || '0', 10);
    var media = parseBRL($('media').value);

    if(!nasc) return falhar('Informe a data de nascimento.');
    if(isNaN(anos) || anos < 0) return falhar('Informe os anos de contribuição.');
    if(isNaN(meses) || meses < 0 || meses > 11) return falhar('Os meses devem ficar entre 0 e 11.');
    if(isNaN(media) || media <= 0) return falhar('Informe a média salarial de contribuição.');
    var ref = hojeISO();
    if(idadeMeses(nasc, ref) < 0) return falhar('A data de nascimento não pode estar no futuro.');

    var r = estimar({
      sexo: sexo,
      nascimentoISO: nasc,
      tempoAnos: anos,
      tempoMeses: meses,
      media: media,
      referenciaISO: ref
    });
    var req = r.requisitos, tr = r.transicao2026;
    var nomeSexo = sexo === 'F' ? 'mulher' : 'homem';

    $('resumo').textContent = 'Estimativa para ' + nomeSexo + ' de ' + fmtTempo(r.idadeMeses)
      + ', com ' + fmtTempo(r.tempoMeses) + ' de contribuição e média salarial informada de ' + moeda(media) + '.';
    $('valorTotal').textContent = moeda(r.valor.final);
    $('valorObs').textContent = 'Coeficiente de ' + r.coeficiente.percentual + '% sobre a média'
      + (r.valor.ajustadoPiso ? ' — elevado ao piso de 2026' : r.valor.ajustadoTeto ? ' — limitado ao teto de 2026' : '') + '.';

    var h = '';
    h += secao('Sua situação hoje');
    h += linha('Idade atual', 'Data de nascimento ' + dataBR(nasc), fmtTempo(r.idadeMeses));
    h += linha('Tempo de contribuição', anos + ' ano(s) e ' + meses + ' mês(es) informados', fmtTempo(r.tempoMeses));
    h += linha('Carência (180 contribuições)', 'Tempo informado tratado como meses de contribuição', falta(r.faltanteCarenciaMeses));

    h += secao('Regra permanente por idade (EC 103/2019, art. 19)');
    h += linha('Idade exigida', req.idadeAnos + ' anos para ' + nomeSexo, falta(r.faltanteIdadeMeses));
    h += linha('Tempo de contribuição exigido', req.tempoPermanenteAnos + ' anos para ' + nomeSexo, falta(r.faltanteTempoPermanenteMeses));
    h += linha('Quanto falta no total', 'Maior espera entre idade, tempo e carência, contribuindo todo mês',
      r.faltantePermanenteMeses <= 0 ? '<span class="ok">requisitos cumpridos</span>' : fmtTempo(r.faltantePermanenteMeses));
    h += linha('Data estimada', 'Se continuar contribuindo mensalmente', dataBR(r.dataEstimadaPermanente));

    h += secao('Leitura simplificada das regras de transição de 2026 (quem contribuía até 13/11/2019)');
    h += linha('Transição por idade (art. 18)',
      req.idadeAnos + ' anos e ' + req.tempoTransicaoAnos + ' anos de contribuição',
      'idade: ' + falta(r.faltanteIdadeMeses) + '<br>tempo: ' + falta(r.faltanteTempoTransicaoMeses));
    h += linha('Pontos em 2026 (art. 15)',
      'Idade + tempo = ' + tr.pontos.toFixed(1).replace('.',',') + ' de ' + tr.requisitos.pontos + ' pontos, com ' + tr.requisitos.tempoAnos + ' anos de contribuição; a exigência sobe 1 ponto por ano',
      'pontos: ' + (tr.faltantePontos <= 0 ? '<span class="ok">cumprido</span>' : '<span class="falta">faltam ' + tr.faltantePontos.toFixed(1).replace('.',',') + '</span>')
      + '<br>tempo: ' + falta(tr.faltanteTempoMeses));
    h += linha('Idade mínima progressiva em 2026 (art. 16)',
      'Idade exigida de ' + fmtTempo(tr.requisitos.idadeProgressivaMeses) + ', com ' + tr.requisitos.tempoAnos + ' anos de contribuição; a idade exigida sobe 6 meses por ano',
      'idade: ' + falta(tr.faltanteIdadeProgressivaMeses) + '<br>tempo: ' + falta(tr.faltanteTempoMeses));
    h += linha('Pedágio de 100% (art. 20)',
      'Idade de ' + tr.requisitos.idadePedagio100Anos + ' anos, ' + tr.requisitos.tempoAnos + ' anos de contribuição e o dobro do tempo que faltava em 13/11/2019',
      'idade: ' + falta(tr.faltanteIdadePedagio100Meses) + '<br>tempo: ' + falta(tr.faltanteTempoMeses)
      + '<br><span class="mem">o pedágio em si depende do tempo que você tinha em 13/11/2019, dado não informado aqui</span>');
    h += linha('Pedágio de 50% (art. 17)',
      'Só para quem estava a menos de 2 anos do tempo mínimo em 13/11/2019; o valor usa o fator previdenciário',
      '<span class="mem">não calculável só com os dados informados</span>');

    h += secao('Estimativa do valor (EC 103/2019, art. 26)');
    h += linha('Média salarial informada', 'Média de todos os salários desde julho de 1994, corrigidos', moeda(media));
    if(r.valor.mediaAcimaTeto){
      h += linha('Média limitada ao teto', 'Nenhum salário de contribuição passa do teto de 2026', moeda(r.valor.mediaLimitada), 'info-row');
    }
    h += linha('Coeficiente',
      '60% + 2 pontos por ano completo acima de ' + r.coeficiente.marco + ' anos (' + r.coeficiente.anosCompletos + ' anos completos, ' + r.coeficiente.excedentes + ' excedentes)',
      r.coeficiente.percentual + '%');
    h += linha('Valor pela fórmula', moeda(r.valor.mediaLimitada) + ' × ' + r.coeficiente.percentual + '%', moeda(r.valor.bruto));
    h += linha('Piso de 2026', 'Benefício não fica abaixo do salário mínimo', moeda(PISO_2026), 'info-row');
    h += linha('Teto de 2026', 'Benefício não passa do limite máximo do INSS', moeda(TETO_2026), 'info-row');
    h += linha('Valor estimado do benefício', 'Fórmula respeitando piso e teto de 2026', moeda(r.valor.final), 'tot');
    if(tipo === 'tempo'){
      h += linha('Se fosse pelo pedágio de 100%', '100% da média, respeitando piso e teto', moeda(r.valorPedagio100.final), 'info-row');
    }

    $('linhas').innerHTML = h;
    var msg = 'Olá, Dr. Gabriel! Usei a calculadora de estimativa de benefício do INSS no site (' + nomeSexo + ', '
      + fmtTempo(r.idadeMeses) + ', ' + fmtTempo(r.tempoMeses) + ' de contribuição, média informada '
      + moeda(media) + '). Valor estimado: ' + moeda(r.valor.final) + '. Gostaria de analisar o meu caso.';
    $('inss-wa').href = WA + '?text=' + encodeURIComponent(msg);

    $('resultado').style.display = 'block';
    $('resultado').scrollIntoView({behavior:'smooth', block:'start'});
    if(window.gtag){ try{ gtag('event','calculadora_inss',{tipo:tipo}); }catch(e){} }
  });
})();
</script>`;
}

export function paginaCalculadoraInss({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }) {
  const url = `${SITE_URL}/${CALC_INSS_SLUG}/`;
  const titulo = 'Calculadora de Estimativa de Benefício do INSS';
  const descricao = 'Estime idade, tempo de contribuição, carência, regras de transição de 2026, coeficiente e valor aproximado da aposentadoria do INSS, com memória de cálculo item a item.';
  const waGeral = `${SITE.whatsapp}?text=${encodeURIComponent('Olá, Dr. Gabriel! Vim pela calculadora de estimativa de benefício do INSS no site e gostaria de analisar o meu caso.')}`;

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: titulo, url, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: SITE.autor } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Estimativa de benefício do INSS', item: url }] },
  ];

  return `${head({ titulo: `${titulo} | ${SITE.nome}`, descricao, url, imagem: `${SITE_URL}/${CALC_INSS_SLUG}/capa.png`, jsonld, extra: `<style>${CSS_INSS.replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › Estimativa de benefício do INSS</nav>
  <header class="hero">
    <span class="tag">Direito Previdenciário</span>
    <h1>Estimativa de benefício do INSS</h1>
    <p class="lead">Veja quanto falta para a aposentadoria e uma estimativa do valor, com cada item discriminado e a memória de cálculo.</p>
  </header>

  <div class="layout">
    <div class="calc-notice" role="note">
      <strong>Aviso importante:</strong> esta calculadora é apenas uma <strong>estimativa meramente informativa</strong>, feita com os dados que você digitar. Ela <strong>não promete concessão do benefício nem valor final</strong>: o resultado real depende do CNIS, dos documentos e da análise do INSS sobre o caso concreto. A média salarial informada deve ser a média dos seus salários de contribuição desde julho de 1994, corrigidos — se você não sabe esse número, o resultado é apenas uma aproximação.
    </div>

    <section class="calc" aria-label="Calculadora de estimativa de benefício do INSS">
      <h2>Seus dados</h2>
      <p class="sub">Preencha os campos abaixo e toque em calcular. Os dados ficam só no seu celular ou computador: nada é enviado ou guardado.</p>
      <form id="form" novalidate>
        <div class="grid">
          <div class="f">
            <label for="sexo">Sexo</label>
            <select id="sexo">
              <option value="F">Mulher</option>
              <option value="M">Homem</option>
            </select>
          </div>
          <div class="f">
            <label for="nascimento">Data de nascimento</label>
            <input type="date" id="nascimento">
          </div>
          <div class="f">
            <label for="anos">Tempo de contribuição — anos</label>
            <input type="number" id="anos" min="0" max="60" step="1" inputmode="numeric" placeholder="Ex.: 20">
          </div>
          <div class="f">
            <label for="meses">Tempo de contribuição — meses</label>
            <input type="number" id="meses" min="0" max="11" step="1" inputmode="numeric" placeholder="Ex.: 6">
            <small>Só os meses além dos anos completos (0 a 11).</small>
          </div>
          <div class="f">
            <label for="media">Média salarial de contribuição (R$)</label>
            <input id="media" inputmode="decimal" placeholder="Ex.: 3.000,00">
            <small>Média de todos os salários de contribuição desde julho de 1994, corrigidos.</small>
          </div>
          <div class="f">
            <label for="tipo">Tipo de aposentadoria</label>
            <select id="tipo">
              <option value="idade">Por idade (regra permanente)</option>
              <option value="tempo">Por tempo de contribuição (regras de transição)</option>
            </select>
            <small>As regras de transição valem para quem já contribuía até 13/11/2019.</small>
          </div>
        </div>
        <div class="acoes">
          <button type="submit" class="go">Calcular estimativa</button>
          <button type="button" class="go-sec" id="exemplo">Ver um exemplo</button>
        </div>
        <p class="err" id="erro" role="alert"></p>
      </form>

      <div id="resultado" class="calc-res" aria-live="polite">
        <div class="res-head">
          <span>Valor estimado do benefício</span>
          <strong id="valorTotal">—</strong>
          <p id="valorObs"></p>
        </div>
        <p class="calc-res-obs" id="resumo"></p>
        <h3 class="res-title">Resultado discriminado e memória de cálculo</h3>
        <table class="tab">
          <thead><tr><th>Item</th><th>Memória de cálculo</th><th class="val">Resultado</th></tr></thead>
          <tbody id="linhas"></tbody>
        </table>
        <div class="calc-notice" role="note">
          <strong>Lembrete:</strong> este resultado é uma estimativa meramente informativa, sem promessa de concessão nem de valor. A carência foi estimada tratando todo o tempo informado como meses de contribuição pagos; períodos sem pagamento, tempo especial, tempo rural, contribuições em atraso e salários corrigidos podem mudar o valor. O resultado real depende do CNIS, dos documentos e da análise do INSS e do caso concreto.
        </div>
        <div class="mod-cta">
          <a class="btn" id="inss-wa" href="${esc(waGeral)}" target="_blank" rel="noopener">Analisar meu caso no WhatsApp</a>
          <button type="button" class="btn-print" onclick="window.print()">Imprimir resumo</button>
          <button type="button" class="btn-print" id="refazer">Refazer cálculo</button>
        </div>
      </div>
    </section>

    <div class="calc-cross" aria-label="Outras ferramentas do site">
      <span>Outras ferramentas:</span>
      <a href="/ferramentas/">Todas as ferramentas</a>
      <a href="/calculadora-rescisao/">Calculadora trabalhista</a>
      <a href="/calculadora-conta-agua-energia/">Conta de água e energia</a>
      <a href="/simulador-bpc-deficiencia/">Simulador de deficiência (BPC)</a>
    </div>

    <div class="content">
      <hr>
      <h3>Fontes</h3>
      <ul>
        <li>Piso de R$ 1.621,00 e teto de R$ 8.475,55 em 2026: Portaria Interministerial MPS/MF nº 13/2026 e notícia oficial do <a href="https://www.gov.br/previdencia/pt-br/noticias/2026/janeiro/beneficios-com-valor-acima-do-salario-minimo-sao-reajustados-em-3-9" target="_blank" rel="noopener">Ministério da Previdência Social</a>.</li>
        <li>Regras permanentes, de transição e coeficiente: <a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm" target="_blank" rel="noopener">Emenda Constitucional nº 103/2019</a> (arts. 15, 16, 17, 18, 19, 20 e 26).</li>
        <li>Página informativa do <a href="https://www.gov.br/inss/pt-br/assuntos/noticias/aposentadoria-por-idade-tudo-o-que-voce-precisa-saber-sobre-um-dos-beneficios-mais-populares" target="_blank" rel="noopener">INSS sobre aposentadoria por idade</a>.</li>
      </ul>
      <p class="note">Fontes consultadas em 26/12/2026. Conteúdo informativo, sem promessa de concessão ou de valor. Cada caso concreto depende do histórico completo de contribuições.</p>
    </div>

    ${cardAutor()}
    <section class="cta">
      <h2>Quer analisar o seu caso com calma?</h2>
      <p>O especialista Dr. Gabriel Costa confere os documentos e o histórico de contribuições para orientar você sobre a sua situação.</p>
      <a class="btn" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a>
    </section>
  </div>
</main>
${rodape()}
${scriptInss(SITE.whatsapp)}
</body>
</html>`;
}
