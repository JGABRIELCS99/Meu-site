// Página /calculadora-beneficio-inss/: simulador informativo de aposentadoria do INSS.
// Gerada pelo build-articles.mjs, com o mesmo cabeçalho, rodapé e estilos do site.
// Todo o cálculo roda no navegador do visitante: nenhum dado preenchido é enviado ao servidor.

export const CALC_INSS_SLUG = 'calculadora-beneficio-inss';
export const CALC_INSS_ATUALIZADO = '2026-12-29';

/*
 * VALORES OFICIAIS POR ANO. É o único lugar para atualizar piso e teto.
 * EM JANEIRO DE 2027: quando sair a portaria com o teto, troque o "teto: null" de 2027
 * pelo valor publicado. Enquanto estiver null, a página usa o último teto oficial e avisa.
 * Os pontos e a idade progressiva sobem sozinhos a cada ano: não precisam de atualização.
 */
export const PARAMETROS_INSS = [
  { ano: 2026, piso: 1621.00, teto: 8475.55 }, // Portaria Interministerial MPS/MF nº 13/2026
  { ano: 2027, piso: 1743.00, teto: null },    // Piso: Decreto nº 13.219/2026. Teto: portaria ainda não publicada
];

const CSS_INSS = `
.calc-notice{background:#fbf6e9;border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:8px;padding:14px 18px;margin:20px 0 18px;font-size:14px;line-height:1.58;color:#34423a}
.calc-notice strong,.calc-notice b{color:var(--ink)}
.calc{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:24px;margin:14px 0 26px}
.calc h2{font-family:var(--serif);color:var(--ink);font-size:30px;line-height:1.15;margin:0 0 4px}
.calc .sub{font-size:14px;color:var(--muted);margin:0 0 18px;line-height:1.5}
.grid{display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
.f[hidden]{display:none!important}
.f fieldset,fieldset.f{border:0;margin:0;padding:0;min-width:0}
.f legend{display:block;font-size:15px;font-weight:600;color:var(--ink);margin-bottom:8px;padding:0}
.ops{display:flex;flex-wrap:wrap;gap:10px}
.f .ops label{flex:1 1 90px;display:flex;align-items:center;gap:8px;margin:0;padding:10px 12px;min-height:48px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;font-size:16px;font-weight:500;cursor:pointer}
.f .ops input{width:20px;height:20px;min-height:0;margin:0;padding:0;flex:none;accent-color:var(--green)}
.f .ops label:focus-within{outline:2px solid var(--gold)}
.f [aria-invalid=true]{border-color:#a3341f}
.f label{display:block;font-size:15px;font-weight:600;color:var(--ink);margin-bottom:6px}
.f small{display:block;font-size:13.5px;color:var(--muted);margin-top:4px;line-height:1.4}
.f input,.f select{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:5px;background:#fdfcf9;color:var(--ink);min-height:48px}
.f input:focus,.f select:focus{outline:2px solid var(--gold);border-color:var(--gold)}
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
.res-head:focus{outline:none}
.res-head p{margin:0;font-size:13.5px;color:#d9d4c7;line-height:1.5}
.res-title{font-family:var(--serif);color:var(--ink);font-size:22px;font-weight:700;margin:20px 0 6px}
.tab{width:100%;border-collapse:collapse;font-size:14.5px;margin:4px 0 10px}
.tab th,.tab td{border-bottom:1px solid var(--border);padding:10px 6px;vertical-align:top;line-height:1.45;color:var(--ink);text-align:left}
.tab th{font-family:var(--serif);font-size:16px;color:var(--green);background:#fbf9f4}
.tab td.mem{color:var(--muted);font-size:13.5px}
.tab td.val,.tab th.val{text-align:right;white-space:nowrap;font-weight:600;color:var(--ink);padding-left:12px;font-variant-numeric:tabular-nums}
.tab tr.sec td{background:var(--wash);color:var(--green);font-weight:700;font-size:12px;letter-spacing:.09em;text-transform:uppercase;padding:8px 8px;border-bottom:1px solid var(--border)}
.tab tr.tot td{border-top:2px solid var(--ink);border-bottom:0;font-weight:700;font-size:16px;padding:13px 6px;background:#f4efe4;color:var(--ink)}
.tab tr.info-row td{background:#fcfbf8;color:#34423a}
.ok{color:#1b6b3a;font-weight:700}
.falta{color:#a3341f;font-weight:700}
.calc-res-obs{font-size:13px;color:var(--muted);margin:10px 0 0;line-height:1.5}
.mod-cta{margin:16px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.mod-cta .btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;box-sizing:border-box;background:var(--green);color:#fff;font-weight:600;border-radius:5px;font-size:14.5px;padding:12px 20px}
.mod-cta .btn:hover{background:#22513d}
.btn-print{background:transparent;border:1px solid var(--border);color:var(--ink);font:600 13px var(--sans);padding:10px 14px;border-radius:5px;cursor:pointer;min-height:42px}
.btn-print:hover{border-color:var(--gold);color:var(--green)}
.calc-cross{border-top:1px solid var(--border);margin:28px 0 18px;padding-top:18px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;font-size:14px}
.calc-cross span{font-family:var(--serif);font-size:19px;font-weight:700;color:var(--ink)}
.calc-cross a{color:var(--green);font-weight:600;border-bottom:1px solid var(--gold);padding-bottom:2px}
.calc-cross a:hover{color:var(--gold-d)}
.hero{padding-bottom:0}.hero .lead{margin-bottom:0}
@media(max-width:640px){
  .tab,.tab tbody{display:block;width:100%}
  .tab thead{display:none}
  .tab tr:not(.sec){display:block;border-bottom:1px solid var(--border);padding:8px 0}
  .tab tr.sec,.tab tr.sec td{display:block}
  .tab td{display:block;border:0;padding:2px 4px}
  .tab td.val{text-align:left;white-space:normal;overflow-wrap:anywhere;padding-left:4px;margin-top:4px;font-size:15px}
  .tab tr.tot{border-top:2px solid var(--ink);background:#f4efe4}
  .tab tr.tot td{border:0;padding:3px 4px}
  .calc{padding:18px 15px}
  .calc h2{font-size:26px}
  .res-head strong{font-size:30px}
  .hero h1{font-size:32px}
  .hero .lead{font-size:16px}
  .mod-cta .btn{width:100%;font-size:16px}
}
@media print{.gc-header,.gc-mob-drawer,.acoes,.mod-cta,.cta,.calc-cross,footer,.crumbs,#form,#exemplo-aviso,.calc>h2,.calc>.sub{display:none!important}.calc{border:0;padding:0}}
`;

/*
 * Motor de cálculo: funções puras, sem tela. É escrito no HTML com toString() e também
 * pode ser importado pelos testes. Não use aqui nada que esteja fora desta função.
 */
export function criarMotorInss(PARAMETROS) {
  var REFORMA = '2019-11-13';

  /* ---------- Datas e tempos ---------- */
  function z(x) { return (x < 10 ? '0' : '') + x; }
  function idadeMeses(nascISO, refISO) {
    var n = nascISO.split('-').map(Number), r = refISO.split('-').map(Number);
    return (r[0] - n[0]) * 12 + (r[1] - n[1]) - (r[2] < n[2] ? 1 : 0);
  }
  function somarMeses(iso, meses) {
    var p = iso.split('-').map(Number);
    var total = p[0] * 12 + (p[1] - 1) + meses;
    var ano = Math.floor(total / 12), mes = total - ano * 12 + 1;
    var dia = Math.min(p[2], new Date(Date.UTC(ano, mes, 0)).getUTCDate());
    return ano + '-' + z(mes) + '-' + z(dia);
  }
  function somarDias(iso, dias) {
    var p = iso.split('-').map(Number);
    return new Date(Date.UTC(p[0], p[1] - 1, p[2] + dias)).toISOString().slice(0, 10);
  }
  function diasEntre(aISO, bISO) {
    return Math.round((Date.parse(bISO + 'T00:00:00Z') - Date.parse(aISO + 'T00:00:00Z')) / 86400000);
  }
  /* Meses com a fração em dias (a regra dos pontos soma idade e tempo em dias: EC 103, art. 15, § 2º). */
  function idadeMesesFracao(nascISO, refISO) {
    var m = idadeMeses(nascISO, refISO);
    return m + Math.max(0, diasEntre(somarMeses(nascISO, m), refISO)) / 30.4375;
  }
  function somarMesesFracao(iso, x) {
    var inteiros = Math.floor(x + 1e-9);
    return somarDias(somarMeses(iso, inteiros), Math.ceil((x - inteiros) * 30.4375 - 1e-6));
  }
  function maior() {
    return Array.prototype.slice.call(arguments).sort().pop();
  }
  function ano(iso) { return Number(iso.slice(0, 4)); }

  /* ---------- Leitura dos campos ---------- */
  function lerDinheiro(raw) {
    var s = String(raw === null || raw === undefined ? '' : raw).replace(/r\$/i, '').replace(/\s/g, '');
    if (!s) return null;
    if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s) || /^\d+(,\d{1,2})?$/.test(s)) return parseFloat(s.replace(/\./g, '').replace(',', '.'));
    if (/^\d+\.\d{1,2}$/.test(s)) return parseFloat(s);
    return NaN;
  }
  function lerData(raw) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(raw || '').trim());
    if (!m) return null;
    var d = Number(m[1]), mes = Number(m[2]), a = Number(m[3]);
    if (a < 1900 || mes < 1 || mes > 12 || d < 1 || d > new Date(Date.UTC(a, mes, 0)).getUTCDate()) return null;
    return m[3] + '-' + m[2] + '-' + m[1];
  }

  /* ---------- Regras (EC 103/2019) ---------- */
  function pontosExigidos(sexo, a) {
    return sexo === 'F' ? Math.min(100, 86 + a - 2019) : Math.min(105, 96 + a - 2019);
  }
  function idadeProgressivaExigida(sexo, a) {
    return sexo === 'F' ? Math.min(62 * 12, 56 * 12 + 6 * (a - 2019)) : Math.min(65 * 12, 61 * 12 + 6 * (a - 2019));
  }
  /* 60% + 2 pontos por ano completo acima de 15 (mulher) ou 20 (homem): art. 26, §§ 2º e 5º. */
  function coeficiente(sexo, tempoM) {
    var marco = sexo === 'F' ? 15 : 20;
    var anos = Math.floor(tempoM / 12), exc = Math.max(0, anos - marco);
    return { percentual: 60 + 2 * exc, anosCompletos: anos, excedentes: exc, marco: marco };
  }
  /* Último valor oficial conhecido até o ano pedido. */
  function parametros(a) {
    var r = { piso: PARAMETROS[0].piso, anoPiso: PARAMETROS[0].ano, teto: PARAMETROS[0].teto, anoTeto: PARAMETROS[0].ano };
    PARAMETROS.forEach(function (p) {
      if (p.ano > a) return;
      if (p.piso) { r.piso = p.piso; r.anoPiso = p.ano; }
      if (p.teto) { r.teto = p.teto; r.anoTeto = p.ano; }
    });
    return r;
  }
  function valorBeneficio(media, percentual, a) {
    var p = parametros(a);
    if (media === null) return { semMedia: true, percentual: percentual, parametros: p, final: null };
    var limitada = Math.min(media, p.teto);
    var bruto = Math.round(limitada * percentual) / 100;
    return {
      semMedia: false, percentual: percentual, parametros: p, mediaLimitada: limitada, mediaAcimaTeto: media > p.teto,
      bruto: bruto, final: Math.min(Math.max(bruto, p.piso), p.teto), ajustadoPiso: bruto < p.piso, ajustadoTeto: bruto > p.teto
    };
  }

  /* ---------- Conferência dos dados ---------- */
  function validar(e) {
    var ref = e.referenciaISO;
    if (e.sexo !== 'F' && e.sexo !== 'M') return { campo: 'sexo', msg: 'Escolha mulher ou homem.' };
    if (!e.nascimentoISO) return { campo: 'nascimento', msg: 'Digite a data de nascimento completa, como 15/01/1964.' };
    if (e.nascimentoISO > ref) return { campo: 'nascimento', msg: 'A data de nascimento não pode estar no futuro.' };
    var idade = idadeMeses(e.nascimentoISO, ref);
    if (idade > 110 * 12) return { campo: 'nascimento', msg: 'Confira o ano de nascimento.' };
    if (!Number.isInteger(e.tempoAnos) || e.tempoAnos < 0) return { campo: 'anos', msg: 'Digite quantos anos completos de contribuição você tem. Se não tiver nenhum, digite 0.' };
    if (!Number.isInteger(e.tempoMeses) || e.tempoMeses < 0 || e.tempoMeses > 11) return { campo: 'meses', msg: 'Os meses devem ficar entre 0 e 11.' };
    var tempo = e.tempoAnos * 12 + e.tempoMeses;
    if (tempo > idade) return { campo: 'anos', msg: 'O tempo de contribuição está maior do que a sua idade. Confira os dois campos.' };
    if (['sim', 'nao', 'naosei'].indexOf(e.antesReforma) < 0) return { campo: 'antes', msg: 'Diga se você já era ligado ao INSS antes de 13/11/2019.' };
    var desde = idadeMeses(REFORMA, ref) + 1;
    if (e.antesReforma === 'nao' && tempo > desde) return { campo: 'antes', msg: 'Você informou mais tempo do que passou desde 13/11/2019. Então parte da contribuição é anterior a essa data: marque "Sim".' };
    if (e.antesReforma === 'sim' && e.tempo2019Meses !== null) {
      var t = e.tempo2019Meses;
      if (!Number.isInteger(t) || t < 0) return { campo: 'anos2019', msg: 'Confira o tempo que você tinha em 13/11/2019. Se não souber, deixe os dois campos vazios.' };
      if (t > tempo) return { campo: 'anos2019', msg: 'O tempo em 13/11/2019 não pode ser maior do que o tempo total de hoje.' };
      if (tempo - t > desde) return { campo: 'anos2019', msg: 'De 13/11/2019 até hoje não cabe todo esse tempo a mais. Confira o tempo total e o tempo que você tinha em 2019.' };
    }
    if (e.media !== null && (isNaN(e.media) || e.media < 100 || e.media > 999999)) return { campo: 'media', msg: 'Confira a média salarial. Digite como 3.000,00 ou deixe vazio se não souber.' };
    return null;
  }

  /* ---------- Estimativa completa ---------- */
  function estimar(e) {
    var sexo = e.sexo, F = sexo === 'F', ref = e.referenciaISO, nasc = e.nascimentoISO;
    var idadeM = idadeMeses(nasc, ref), tempoM = e.tempoAnos * 12 + e.tempoMeses;
    var desdeReforma = idadeMeses(REFORMA, ref) + 1;
    var filiado = e.antesReforma === 'sim' || (e.antesReforma === 'naosei' && tempoM > desdeReforma);
    var t2019 = filiado && e.antesReforma === 'sim' ? e.tempo2019Meses : null;
    var meta = (F ? 30 : 35) * 12;
    /* Data em que o tempo é atingido, com contribuição todo mês. Pode cair no passado. */
    function dataTempo(m) { return somarMeses(ref, m - tempoM); }
    function dataIdade(m) { return somarMeses(nasc, m); }
    /* Regras que mudam a cada ano: primeiro ano em que tudo é cumprido dentro do próprio ano. */
    function primeiraData(fn) {
      for (var a = 2019; a <= ano(ref) + 90; a++) {
        var d = maior(fn(a), a === 2019 ? REFORMA : a + '-01-01');
        if (ano(d) === a) return d;
      }
      return null;
    }

    var regras = [];
    function incluir(r) {
      r.cumprida = r.data !== null && r.data <= ref;
      r.dataUso = r.data === null ? null : maior(r.data, ref);
      r.mesesFaltantes = r.data === null ? null : r.cumprida ? 0 : idadeMeses(ref, r.data) + (somarMeses(ref, idadeMeses(ref, r.data)) < r.data ? 1 : 0);
      if (r.data !== null) {
        r.tempoNaData = tempoM + (r.cumprida ? 0 : idadeMeses(ref, r.data));
        if (r.tempoNaData < r.tempoExigido) r.tempoNaData = r.tempoExigido;
        r.coeficiente = r.calculo === 'geral' ? coeficiente(sexo, r.tempoNaData) : null;
        r.valor = r.calculo === 'fator' ? null : valorBeneficio(e.media, r.calculo === 'integral' ? 100 : r.coeficiente.percentual, ano(r.dataUso));
      }
      regras.push(r);
    }

    var idPerm = (F ? 62 : 65) * 12, tpPerm = (F ? 15 : 20) * 12;
    incluir({ id: 'permanente', nome: 'Regra permanente por idade', calculo: 'geral', idadeExigida: idPerm, tempoExigido: tpPerm, soReferencia: filiado,
      data: maior(dataIdade(idPerm), dataTempo(tpPerm), REFORMA) });

    if (filiado) {
      incluir({ id: 'idade', nome: 'Transição por idade', calculo: 'geral', idadeExigida: idPerm, tempoExigido: 180,
        data: F ? primeiraData(function (a) { return maior(dataIdade(Math.min(62 * 12, 60 * 12 + 6 * (a - 2019))), dataTempo(180)); })
          : maior(dataIdade(idPerm), dataTempo(180), REFORMA) });

      var soma = idadeMesesFracao(nasc, ref) + tempoM;
      incluir({ id: 'pontos', nome: 'Transição por pontos', calculo: 'geral', tempoExigido: meta, pontosHoje: soma / 12,
        data: primeiraData(function (a) {
          /* Idade e tempo avançam juntos: cada mês de contribuição soma dois meses de pontos. */
          return maior(somarMesesFracao(ref, (pontosExigidos(sexo, a) * 12 - soma) / 2), dataTempo(meta));
        }) });

      incluir({ id: 'progressiva', nome: 'Idade mínima progressiva', calculo: 'geral', tempoExigido: meta,
        data: primeiraData(function (a) { return maior(dataIdade(idadeProgressivaExigida(sexo, a)), dataTempo(meta)); }) });

      var id100 = (F ? 57 : 60) * 12;
      if (t2019 === null) {
        incluir({ id: 'pedagio100', nome: 'Pedágio de 100%', calculo: 'integral', idadeExigida: id100, tempoExigido: meta, faltaDado: true, data: null });
        incluir({ id: 'pedagio50', nome: 'Pedágio de 50%', calculo: 'fator', tempoExigido: meta, faltaDado: true, data: null });
      } else {
        var faltava = Math.max(0, meta - t2019);
        incluir({ id: 'pedagio100', nome: 'Pedágio de 100%', calculo: 'integral', idadeExigida: id100, tempoExigido: meta + faltava, pedagioMeses: faltava,
          data: maior(dataIdade(id100), dataTempo(meta + faltava), REFORMA) });
        var cabe50 = t2019 > meta - 24 && t2019 < meta;
        var ped50 = Math.ceil(faltava / 2);
        incluir({ id: 'pedagio50', nome: 'Pedágio de 50%', calculo: 'fator', tempoExigido: meta + (cabe50 ? ped50 : 0), pedagioMeses: ped50, naoSeAplica: !cabe50,
          data: cabe50 ? maior(dataTempo(meta + ped50), REFORMA) : null });
      }
    }

    /* Regra de destaque: entre as já cumpridas, a de maior valor; se nenhuma, a que chega primeiro. */
    var validas = regras.filter(function (r) { return r.data !== null && !r.soReferencia; });
    function peso(r) { return r.valor ? (r.valor.final !== null ? r.valor.final : r.valor.percentual) : -1; }
    function melhor(lista) { return lista.reduce(function (m, r) { return !m || peso(r) > peso(m) ? r : m; }, null); }
    var cumpridas = validas.filter(function (r) { return r.cumprida; });
    var destaque;
    if (cumpridas.length) destaque = melhor(cumpridas);
    else {
      var primeira = validas.map(function (r) { return r.data; }).sort()[0];
      destaque = melhor(validas.filter(function (r) { return r.data === primeira; }));
    }
    var maisAdiante = melhor(validas.filter(function (r) { return r.data > destaque.dataUso && r.data <= somarMeses(ref, 120) && peso(r) > peso(destaque); }));

    /* Sinais de possível direito às regras anteriores à reforma. */
    var idade2019 = idadeMeses(nasc, REFORMA), possivel2019 = t2019 !== null ? t2019 : filiado ? tempoM : 0;
    return {
      sexo: sexo, idadeMeses: idadeM, tempoMeses: tempoM, filiado: filiado, tempo2019: t2019, media: e.media,
      faltaCarencia: Math.max(0, 180 - tempoM), regras: regras, destaque: destaque, maisAdiante: maisAdiante,
      direitoAnterior: (idade2019 >= (F ? 60 : 65) * 12 && possivel2019 >= 180) || possivel2019 >= meta && t2019 !== null,
      comecouCedo: tempoM > 0 && idadeM - tempoM < 14 * 12
    };
  }

  return { idadeMeses: idadeMeses, somarMeses: somarMeses, lerDinheiro: lerDinheiro, lerData: lerData, pontosExigidos: pontosExigidos,
    idadeProgressivaExigida: idadeProgressivaExigida, coeficiente: coeficiente, parametros: parametros, valorBeneficio: valorBeneficio, validar: validar, estimar: estimar };
}

function scriptInss(whatsapp) {
  return `<script>
(function(){
  "use strict";
  var WA = ${JSON.stringify(whatsapp)};
  var M = (${criarMotorInss.toString()})(${JSON.stringify(PARAMETROS_INSS)});
  var MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  var $ = function(id){ return document.getElementById(id); };
  var mensagem = '';

  /* Contagem: só o nome do evento, nunca o que a pessoa preencheu.
     O acesso à página já é contado pelo page_view do GA4. */
  function contar(evento){
    try {
      if(typeof window.gtag === 'function') window.gtag('event', evento);
      else { window.dataLayer = window.dataLayer || []; window.dataLayer.push({event: evento}); }
    } catch(e){}
  }

  function moeda(v){ return Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\\u00a0/g,' '); }
  function dataBR(iso){ var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function mesAno(iso){ var p = iso.split('-'); return MESES[Number(p[1]) - 1] + ' de ' + p[0]; }
  function hojeISO(){
    var d = new Date(), z = function(x){ return (x < 10 ? '0' : '') + x; };
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
  }
  function tempo(m){
    var a = Math.floor(m / 12), r = m % 12, t = [];
    if(a) t.push(a + (a === 1 ? ' ano' : ' anos'));
    if(r || !a) t.push(r + (r === 1 ? ' mês' : ' meses'));
    return t.join(' e ');
  }
  function numero(x){ return x.toFixed(1).replace('.', ','); }
  function marcado(nome){ var e = document.querySelector('input[name=' + nome + ']:checked'); return e ? e.value : ''; }
  function inteiro(id, vazio){
    var s = $(id).value.trim();
    return s === '' ? vazio : /^[0-9]+$/.test(s) ? Number(s) : NaN;
  }

  function linha(item, memoria, resultado, cls){
    return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + item + '</td><td class="mem">' + memoria + '</td><td class="val">' + resultado + '</td></tr>';
  }
  function secao(t){ return '<tr class="sec"><td colspan="3">' + t + '</td></tr>'; }
  function ok(t){ return '<span class="ok">' + t + '</span>'; }
  function nao(t){ return '<span class="falta">' + t + '</span>'; }
  function falta(m){ return m <= 0 ? ok('cumprido') : nao('faltam ' + tempo(m)); }

  function limparErro(){
    $('erro').style.display = 'none';
    Array.prototype.forEach.call(document.querySelectorAll('[aria-invalid]'), function(e){ e.removeAttribute('aria-invalid'); });
  }
  function falhar(campo, msg){
    $('erro').textContent = msg;
    $('erro').style.display = 'block';
    var alvo = campo === 'sexo' || campo === 'antes' ? document.querySelector('input[name=' + campo + ']') : $(campo);
    if(alvo){ alvo.setAttribute('aria-invalid','true'); alvo.focus(); alvo.scrollIntoView({block:'center'}); }
  }
  function esconder(){ $('resultado').style.display = 'none'; mensagem = ''; }
  function ajustar2019(){
    var sim = marcado('antes') === 'sim';
    $('f-anos2019').hidden = !sim;
    $('f-meses2019').hidden = !sim;
  }

  /* Máscaras: data com barras automáticas e dinheiro formatado ao sair do campo. */
  $('nascimento').addEventListener('input', function(){
    var bruto = this.value, d = bruto.replace(/[^0-9]/g,'').slice(0,8);
    if(this.selectionStart !== bruto.length) return;
    this.value = d.length > 4 ? d.slice(0,2) + '/' + d.slice(2,4) + '/' + d.slice(4) : d.length > 2 ? d.slice(0,2) + '/' + d.slice(2) : d;
  });
  $('media').addEventListener('blur', function(){
    var v = M.lerDinheiro(this.value);
    if(v) this.value = v.toLocaleString('pt-BR',{minimumFractionDigits:2, maximumFractionDigits:2});
  });
  $('form').addEventListener('input', function(){ limparErro(); esconder(); });
  $('form').addEventListener('change', ajustar2019);

  $('exemplo').addEventListener('click', function(){
    $('sexo-f').checked = true;
    $('nascimento').value = '15/01/1964';
    $('anos').value = '20';
    $('meses').value = '0';
    $('antes-sim').checked = true;
    $('anos2019').value = '14';
    $('meses2019').value = '0';
    $('media').value = '3.000,00';
    ajustar2019();
    calcular(true);
  });

  $('refazer').addEventListener('click', function(){
    esconder();
    $('form').reset();
    ajustar2019();
    limparErro();
    $('form').scrollIntoView({behavior:'smooth', block:'start'});
  });

  function blocoRegra(r, res){
    var nomeSexo = res.sexo === 'F' ? 'mulher' : 'homem', h = '', quando, a;
    if(r.id === 'permanente'){
      h += secao('Regra permanente por idade (EC 103/2019, art. 19)');
      if(r.soReferencia) h += linha('Para quem vale', 'Feita para quem começou a contribuir depois de 13/11/2019', 'aqui só para comparação', 'info-row');
    }
    if(r.id === 'idade') h += secao('Transição por idade (art. 18)');
    if(r.id === 'pontos') h += secao('Transição por pontos (art. 15)');
    if(r.id === 'progressiva') h += secao('Idade mínima progressiva (art. 16)');
    if(r.id === 'pedagio100') h += secao('Pedágio de 100% (art. 20)');
    if(r.id === 'pedagio50') h += secao('Pedágio de 50% (art. 17)');

    if(r.naoSeAplica){
      return h + linha('Para quem vale', 'Só para quem estava a menos de 2 anos do tempo mínimo em 13/11/2019', 'não se aplica pelos dados informados');
    }
    if(r.id === 'pontos'){
      a = r.data ? Number(r.data.slice(0,4)) : Number(hojeISO().slice(0,4));
      var esteAno = Number(hojeISO().slice(0,4));
      h += linha('Seus pontos hoje', 'Idade mais tempo de contribuição', numero(Math.floor(r.pontosHoje * 10) / 10) + ' pontos');
      h += linha('Pontos exigidos', 'Em ' + esteAno + ': ' + M.pontosExigidos(res.sexo, esteAno) + '. Em ' + (esteAno + 1) + ': ' + M.pontosExigidos(res.sexo, esteAno + 1),
        M.pontosExigidos(res.sexo, a) + ' em ' + a);
    } else if(r.id === 'progressiva'){
      var anoAtual = Number(hojeISO().slice(0,4));
      a = Number(r.data.slice(0,4));
      h += linha('Idade exigida', 'Em ' + anoAtual + ': ' + tempo(M.idadeProgressivaExigida(res.sexo, anoAtual)) + '. Em ' + (anoAtual + 1) + ': ' + tempo(M.idadeProgressivaExigida(res.sexo, anoAtual + 1)),
        tempo(M.idadeProgressivaExigida(res.sexo, a)) + ' em ' + a);
    } else if(r.idadeExigida){
      h += linha('Idade exigida', tempo(r.idadeExigida) + ' para ' + nomeSexo, falta(r.idadeExigida - res.idadeMeses));
    }
    var memTempo = tempo(r.tempoExigido) + ' para ' + nomeSexo;
    if(r.pedagioMeses) memTempo += ', já com o pedágio de ' + tempo(r.pedagioMeses) + (r.id === 'pedagio50' ? ', arredondado para cima (o INSS conta em dias)' : '');
    h += linha('Tempo de contribuição exigido', memTempo, falta(r.tempoExigido - res.tempoMeses));
    if(r.faltaDado){
      return h + linha('Pedágio', 'Depende do tempo que você tinha em 13/11/2019', 'informe esse tempo no formulário para calcular');
    }
    quando = r.cumprida ? ok('requisitos atingidos pelos dados informados') : mesAno(r.data) + '<br>' + nao('faltam ' + tempo(r.mesesFaltantes));
    h += linha('Quando', r.cumprida ? (r.data.slice(0,4) < hojeISO().slice(0,4) ? 'Estimativa que supõe contribuição sem interrupção. Se houve meses sem pagar, a exigência pode ser a de um ano mais novo' : 'Situação de hoje') : 'Se continuar contribuindo todo mês', quando);
    if(!r.valor) h += linha('Valor', 'Esta regra usa o fator previdenciário, que muda conforme idade, tempo e tabela do IBGE', 'precisa de cálculo individual');
    else h += linha('Valor estimado', r.valor.percentual + '% da média' + (r.valor.semMedia ? '' : ', respeitando piso e teto'),
      r.valor.semMedia ? r.valor.percentual + '% da sua média' : moeda(r.valor.final));
    return h;
  }

  function calcular(exemplo){
    limparErro();
    var antes = marcado('antes'), t19 = null;
    if(antes === 'sim' && ($('anos2019').value.trim() || $('meses2019').value.trim())){
      var a19 = inteiro('anos2019', 0), m19 = inteiro('meses2019', 0);
      t19 = m19 > 11 ? NaN : a19 * 12 + m19;
    }
    var ref = hojeISO();
    var e = {
      sexo: marcado('sexo'), nascimentoISO: M.lerData($('nascimento').value), tempoAnos: inteiro('anos', NaN), tempoMeses: inteiro('meses', 0),
      antesReforma: antes, tempo2019Meses: t19, media: M.lerDinheiro($('media').value), referenciaISO: ref
    };
    var erro = M.validar(e);
    if(erro){ esconder(); return falhar(erro.campo, erro.msg); }

    var r = M.estimar(e), d = r.destaque, v = d.valor;
    var nomeSexo = r.sexo === 'F' ? 'mulher' : 'homem';
    var textoValor = !v ? 'Precisa de cálculo individual' : v.semMedia ? v.percentual + '% da sua média' : moeda(v.final);

    $('exemplo-aviso').hidden = !exemplo;
    $('quando').textContent = d.cumprida ? 'Os requisitos podem já estar cumpridos' : 'Previsão estimada: ' + mesAno(d.data);
    $('valorTotal').textContent = textoValor;
    $('valorObs').textContent = (d.cumprida ? 'Regra: ' + d.nome + '.' : 'Regra que chega primeiro: ' + d.nome + '. Faltam cerca de ' + tempo(d.mesesFaltantes) + ', se continuar contribuindo todo mês.')
      + (!v ? ' O valor desta regra depende do fator previdenciário.'
        : v.semMedia ? ' Sem a média salarial, mostramos só o percentual. O benefício não fica abaixo do salário mínimo, ' + moeda(v.parametros.piso) + ' em ' + v.parametros.anoPiso + '.'
        : ' Conta: ' + v.percentual + '% da média' + (v.ajustadoPiso ? ', elevado ao salário mínimo de ' + v.parametros.anoPiso : v.ajustadoTeto ? ', limitado ao teto' : '') + '.');
    $('resumo').textContent = 'Conta feita para ' + nomeSexo + ' de ' + tempo(r.idadeMeses) + ', com ' + tempo(r.tempoMeses) + ' de contribuição'
      + (e.media === null ? ', sem média salarial informada.' : ' e média salarial de ' + moeda(e.media) + '.');

    var avisos = [];
    if(r.maisAdiante && r.maisAdiante.valor && !r.maisAdiante.valor.semMedia){
      avisos.push('Pelos dados informados, a regra "' + r.maisAdiante.nome + '" poderia chegar a ' + moeda(r.maisAdiante.valor.final) + ' em ' + mesAno(r.maisAdiante.data) + '. Vale comparar antes de decidir.');
    }
    if(r.direitoAnterior) avisos.push('Pode existir direito às regras anteriores à reforma de 2019, que têm outro cálculo e às vezes outro valor. Isso só se confirma com o histórico completo.');
    if(r.comecouCedo) avisos.push('Pelos números informados, a contribuição teria começado antes dos 14 anos. Confira o tempo, porque esse período costuma exigir prova.');
    if(d.id !== 'pedagio50' && r.regras.some(function(x){ return x.id === 'pedagio50' && x.data && x.data <= d.dataUso; })) avisos.push('O pedágio de 50% também pode estar cumprido, mas o valor dele depende do fator previdenciário e ficou fora da comparação. Antes de escolher a regra, calcule esse valor.');
    if(!v || !v.semMedia) avisos.push('A lei permite tirar da média contribuições baixas que reduzam o valor, desde que o tempo mínimo continue completo. O tempo retirado deixa de contar para qualquer finalidade (EC 103/2019, art. 26, § 6º). A calculadora não faz essa conta.');
    if(antes === 'naosei') avisos.push(r.filiado ? 'Pelo tempo informado, parte da sua contribuição é anterior a 13/11/2019. Por isso as regras de transição foram incluídas.' : 'Se você já contribuía antes de 13/11/2019, marque "Sim" e calcule de novo: outras regras podem valer.');
    $('avisos').innerHTML = avisos.map(function(t){ return '<li>' + t + '</li>'; }).join('');
    $('avisos-box').hidden = !avisos.length;

    var h = secao('Sua situação hoje');
    h += linha('Idade atual', 'Nascimento em ' + dataBR(e.nascimentoISO), tempo(r.idadeMeses));
    h += linha('Tempo de contribuição', 'Tempo total que você informou', tempo(r.tempoMeses));
    h += linha('Carência', 'Mínimo de 180 meses pagos. A calculadora supõe que todo o tempo informado conta, mas pagamento em atraso e alguns períodos podem não contar', r.faltaCarencia <= 0 ? 'confira no CNIS' : falta(r.faltaCarencia));
    r.regras.forEach(function(x){ if(!x.soReferencia) h += blocoRegra(x, r); });
    r.regras.forEach(function(x){ if(x.soReferencia) h += blocoRegra(x, r); });
    if(!r.filiado) h += secao('Regras de transição') + linha('Para quem valem', 'Só para quem já contribuía para o INSS até 13/11/2019', 'não incluídas neste resultado');

    var p = v ? v.parametros : M.parametros(Number(d.dataUso.slice(0,4)));
    h += secao('Como o valor foi calculado: ' + d.nome);
    h += linha('Média salarial', 'Média de todos os salários de contribuição desde julho de 1994, corrigidos', e.media === null ? 'não informada' : moeda(e.media));
    if(v){
      if(v.mediaAcimaTeto) h += linha('Média limitada ao teto', 'A média entra na conta só até o teto do INSS', moeda(v.mediaLimitada), 'info-row');
      h += linha('Percentual', d.coeficiente
        ? '60%, mais 2% para cada ano completo acima de ' + d.coeficiente.marco + ' anos. Na data estimada: ' + d.coeficiente.anosCompletos + ' anos completos, ' + d.coeficiente.excedentes + ' acima'
        : 'Nesta regra o valor é de 100% da média', v.percentual + '%');
      if(!v.semMedia) h += linha('Resultado da conta', moeda(v.mediaLimitada) + ' × ' + v.percentual + '%', moeda(v.bruto));
    }
    h += linha('Piso (salário mínimo)', 'Valor de ' + p.anoPiso + '. A aposentadoria não fica abaixo dele', moeda(p.piso), 'info-row');
    h += linha('Teto do INSS', 'Valor de ' + p.anoTeto + (Number(d.dataUso.slice(0,4)) > p.anoTeto ? ', último incluído nesta página. O teto é reajustado todo ano' : ''), moeda(p.teto), 'info-row');
    h += linha('Valor estimado', 'Piso de ' + p.anoPiso + ' e teto de ' + p.anoTeto + ', sem prever reajustes futuros', textoValor, 'tot');
    var prox = M.parametros(Number(ref.slice(0,4)) + 1);
    if(d.cumprida && prox.anoPiso > p.anoPiso) h += linha('Piso a partir de janeiro de ' + prox.anoPiso, 'Salário mínimo já definido em decreto', moeda(prox.piso), 'info-row');
    $('linhas').innerHTML = h;

    /* O exemplo é fictício: não vira resumo no WhatsApp nem conta como resultado. */
    mensagem = exemplo ? '' : 'Olá, Dr. Gabriel! Usei o simulador de aposentadoria do site e gostaria de analisar o meu caso.\\n\\n'
      + 'Sou ' + nomeSexo + ', ' + tempo(r.idadeMeses) + ' de idade.\\n'
      + 'Tempo de contribuição: ' + tempo(r.tempoMeses) + '.\\n'
      + 'Contribuía antes de 13/11/2019: ' + (antes === 'sim' ? 'sim' : antes === 'nao' ? 'não' : 'não sei') + (t19 !== null ? ' (' + tempo(t19) + ' nessa data)' : '') + '.\\n'
      + 'Média salarial: ' + (e.media === null ? 'não sei' : moeda(e.media)) + '.\\n'
      + 'Resultado: ' + d.nome + ', ' + (d.cumprida ? 'requisitos possivelmente cumpridos' : 'previsão para ' + mesAno(d.data)) + '. Valor estimado: ' + (v ? textoValor : 'precisa de cálculo individual') + '.';

    $('resultado').style.display = 'block';
    $('res-topo').focus({preventScroll:true});
    $('resultado').scrollIntoView({behavior:'smooth', block:'start'});
    if(!exemplo) contar('calculadora_inss');
  }
  $('form').addEventListener('submit', function(ev){ ev.preventDefault(); calcular(false); });

  /* O resumo entra só na hora do clique. O href fica genérico porque a medição automática
     de cliques do GA4 envia o endereço completo do link, e o resumo iria junto. */
  Array.prototype.forEach.call(document.querySelectorAll('.inss-wa'), function(a){
    a.addEventListener('click', function(ev){
      contar('calculadora_inss_whatsapp');
      if(!mensagem) return;
      ev.preventDefault();
      var url = WA + '?text=' + encodeURIComponent(mensagem), w = window.open(url, '_blank');
      if(w){ try{ w.opener = null; }catch(e){} } else { window.location.href = url; }
    });
  });
  ajustar2019();
})();
</script>`;
}

export function paginaCalculadoraInss({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc }) {
  const url = `${SITE_URL}/${CALC_INSS_SLUG}/`;
  const titulo = 'Simulador de Aposentadoria do INSS';
  const descricao = 'Estime quando a aposentadoria do INSS pode chegar e o valor aproximado, com as regras de transição de 2026 e 2027 e a conta explicada item por item.';
  const waGeral = `${SITE.whatsapp}?text=${encodeURIComponent('Olá, Dr. Gabriel! Vim pelo simulador de aposentadoria do site e gostaria de analisar o meu caso.')}`;
  const reais = (v) => `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const p2027 = PARAMETROS_INSS.find((p) => p.ano === 2027);
  const botaoWa = `<a class="btn inss-wa" href="${esc(waGeral)}" target="_blank" rel="noopener">Falar com o especialista</a>`;

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: titulo, url, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Person', name: SITE.autor } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Ferramentas', item: `${SITE_URL}/ferramentas/` }, { '@type': 'ListItem', position: 3, name: 'Simulador de aposentadoria', item: url }] },
  ];

  return `${head({ titulo: `${titulo} | ${SITE.nome}`, descricao, url, imagem: `${SITE_URL}/${CALC_INSS_SLUG}/capa.png`, jsonld, extra: `<style>${CSS_INSS.replace(/\n/g, '')}</style>` })}
<body>
${topo('ferramentas')}
<main class="wrap">
  <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a> › <a href="/ferramentas/">Ferramentas</a> › Simulador de aposentadoria</nav>
  <header class="hero">
    <span class="tag">Direito Previdenciário</span>
    <h1>Simulador de aposentadoria do INSS</h1>
    <p class="lead">Veja quando a aposentadoria pode chegar e uma estimativa do valor, com a conta explicada item por item. Não calcula auxílio-doença, pensão nem salário-maternidade.</p>
  </header>

  <div class="layout">
    <div class="calc-notice" role="note">
      <strong>Importante:</strong> este resultado é só uma estimativa, feita com os dados que você digitar. Ele <strong>não garante a aposentadoria nem o valor</strong>. A resposta certa depende do seu histórico de contribuições (CNIS), dos documentos e da análise do INSS.
    </div>

    <section class="calc" aria-label="Simulador de aposentadoria do INSS">
      <h2>Seus dados</h2>
      <p class="sub">Responda às perguntas e toque em calcular. A conta é feita no seu próprio aparelho.</p>
      <form id="form" novalidate autocomplete="off">
        <div class="grid">
          <fieldset class="f">
            <legend>Você é</legend>
            <div class="ops">
              <label><input type="radio" name="sexo" id="sexo-f" value="F"> Mulher</label>
              <label><input type="radio" name="sexo" id="sexo-m" value="M"> Homem</label>
            </div>
          </fieldset>
          <div class="f">
            <label for="nascimento">Data de nascimento</label>
            <input id="nascimento" inputmode="numeric" maxlength="10" placeholder="dd/mm/aaaa" aria-describedby="erro">
          </div>
          <div class="f">
            <label for="anos">Quantos anos completos de contribuição você tem?</label>
            <input id="anos" inputmode="numeric" maxlength="2" placeholder="Ex.: 20" aria-describedby="erro">
            <small>Conte o tempo de carteira assinada e o que você pagou por conta própria.</small>
          </div>
          <div class="f">
            <label for="meses">E quantos meses além desses anos?</label>
            <input id="meses" inputmode="numeric" maxlength="2" placeholder="Ex.: 6" aria-describedby="erro">
            <small>De 0 a 11. Se não tiver, deixe vazio.</small>
          </div>
          <fieldset class="f">
            <legend>Você já era ligado ao INSS antes de 13/11/2019?</legend>
            <div class="ops">
              <label><input type="radio" name="antes" id="antes-sim" value="sim"> Sim</label>
              <label><input type="radio" name="antes" id="antes-nao" value="nao"> Não</label>
              <label><input type="radio" name="antes" id="antes-naosei" value="naosei"> Não sei</label>
            </div>
            <small>Marque Sim se, até essa data, você teve carteira assinada, trabalhou em atividade ligada ao INSS ou pagou por conta própria, mesmo que tenha parado depois. Nessa data começou a reforma da Previdência. Quem já era filiado pode usar as regras de transição, por idade ou por tempo.</small>
          </fieldset>
          <div class="f" id="f-anos2019" hidden>
            <label for="anos2019">Quantos anos completos de contribuição você tinha em 13/11/2019?</label>
            <input id="anos2019" inputmode="numeric" maxlength="2" placeholder="Ex.: 14" aria-describedby="erro">
            <small>Serve para calcular as regras de pedágio. Se não souber, deixe vazio.</small>
          </div>
          <div class="f" id="f-meses2019" hidden>
            <label for="meses2019">E quantos meses além desses anos, em 13/11/2019?</label>
            <input id="meses2019" inputmode="numeric" maxlength="2" placeholder="Ex.: 3" aria-describedby="erro">
            <small>De 0 a 11. Se não souber, deixe vazio.</small>
          </div>
          <div class="f">
            <label for="media">Qual é a sua média salarial (R$)?</label>
            <input id="media" inputmode="decimal" maxlength="15" placeholder="Ex.: 3.000,00" aria-describedby="erro">
            <small>É a média de todos os salários desde julho de 1994, corrigidos, e não o salário de hoje. Se não souber, deixe vazio: você ainda vê as datas e o percentual. No <a href="https://meu.inss.gov.br/" target="_blank" rel="noopener">Meu INSS</a>, o Extrato de Contribuição (CNIS) mostra o seu tempo e os seus salários, e a opção Simular Aposentadoria mostra a conta do próprio INSS.</small>
          </div>
        </div>
        <p class="err" id="erro" role="alert"></p>
        <div class="acoes">
          <button type="submit" class="go">Calcular estimativa</button>
          <button type="button" class="go-sec" id="exemplo">Ver um exemplo</button>
        </div>
      </form>

      <div id="resultado" class="calc-res">
        <div class="calc-notice" id="exemplo-aviso" role="note" hidden><strong>Exemplo com dados inventados.</strong> Para ver a sua estimativa, troque os dados e toque em calcular.</div>
        <div class="res-head" id="res-topo" tabindex="-1">
          <span id="quando">Estimativa</span>
          <strong id="valorTotal">-</strong>
          <p id="valorObs"></p>
        </div>
        <p class="calc-res-obs" id="resumo"></p>
        <div class="mod-cta">${botaoWa}</div>
        <div class="calc-notice" id="avisos-box" role="note" hidden><strong>Vale conferir no seu caso:</strong><ul id="avisos" style="margin:6px 0 0;padding-left:20px"></ul></div>
        <h3 class="res-title">Resultado completo, item por item</h3>
        <table class="tab">
          <thead><tr><th>Item</th><th>Como foi calculado</th><th class="val">Resultado</th></tr></thead>
          <tbody id="linhas"></tbody>
        </table>
        <div class="calc-notice" role="note">
          <strong>Casos que têm regras próprias e não entram nesta conta:</strong> trabalho na roça ou na pesca artesanal, atividade insalubre ou perigosa, pessoa com deficiência e professor. Nesses casos, a aposentadoria pode chegar antes. Já a contribuição reduzida, de 5% ou 11% (como a do MEI), em geral não conta nas regras por tempo sem complemento. Meses sem pagamento, valores abaixo do mínimo e pagamentos em atraso também podem mudar o resultado.
        </div>
        <div class="mod-cta">
          ${botaoWa}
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
        <li>Piso de ${reais(p2027.piso)} a partir de 1º/01/2027: <a href="https://portaldalegislacao.presidencia.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13219.htm" target="_blank" rel="noopener">Decreto nº 13.219/2026</a>. ${p2027.teto ? `Teto de ${reais(p2027.teto)} em 2027.` : 'O teto de 2027 sai em portaria, em janeiro. Até lá, a página usa o teto de 2026.'}</li>
        <li>Regra permanente, regras de transição e forma de cálculo: <a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm" target="_blank" rel="noopener">Emenda Constitucional nº 103/2019</a> (arts. 15, 16, 17, 18, 19, 20 e 26).</li>
      </ul>
      <p class="note">Fontes consultadas em 29/12/2026. Conteúdo informativo, sem promessa de concessão ou de valor.</p>
    </div>

    ${cardAutor()}
    <section class="cta">
      <h2>Quer analisar o seu caso com calma?</h2>
      <p>O especialista Dr. Gabriel Costa confere os documentos e o histórico de contribuições para orientar você sobre a sua situação.</p>
      ${botaoWa}
    </section>
  </div>
</main>
${rodape()}
${scriptInss(SITE.whatsapp)}
</body>
</html>`;
}
