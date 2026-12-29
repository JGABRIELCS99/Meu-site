// Tabelas e contas comuns às calculadoras trabalhistas (rescisão, férias, 13º, FGTS e adicional noturno).
// Este texto é colocado dentro do <script> de cada página. TODO JANEIRO: atualizar aqui as tabelas, e só aqui
// (a calculadora de seguro-desemprego tem a própria tabela, no arquivo dela).
// Atenção: dentro das crases, a barra invertida é sempre dobrada.

export const PURO_BASE = `  /* ===== TABELAS: atualizar aqui quando sair norma nova ===== */
  /* Salário mínimo por vigência (AAAA-MM). 2026: Decreto 12.797/2025. 2027: Decreto 13.219/2026. */
  var SALARIO_MINIMO = [
    ['2021-01',1100],['2022-01',1212],['2023-01',1302],['2023-05',1320],
    ['2024-01',1412],['2025-01',1518],['2026-01',1621],['2027-01',1743]
  ];
  /* INSS do empregado em 2026: Portaria Interministerial MPS/MF 13/2026. Trocar quando sair a de 2027. */
  var TABELAS_ANO = 2026;
  var INSS_FAIXAS = [[1621.00,0.075],[2902.84,0.09],[4354.27,0.12],[8475.55,0.14]];
  /* IRRF: Lei 15.191/2025 (tabela) e Lei 15.270/2025 (redução desde 01/01/2026). */
  var IR_FAIXAS = [[2428.80,0,0],[2826.65,0.075,182.16],[3751.05,0.15,394.16],[4664.68,0.225,675.49],[Infinity,0.275,908.73]];
  var IR_SIMPLIFICADO = 607.20, IR_DEPENDENTE = 189.59;
  /* EC 141/2026, Decreto 13.173/2026 (divisores) e Portaria MTE 2.041/2026, art. 11, § 7º (DSR de 1/6). */
  var INICIO_42H = '2026-12-16', INICIO_40H = '2027-12-16';
  /* Reflexo do DSR aumentado pelas horas extras nas outras verbas: só para horas feitas a partir desta data (OJ 394 da SDI-1). */
  var INICIO_OJ394 = '2023-03-20';
  var LIMITE_MESES = 60;

  function erro(msg, campo){ var e = new Error(msg); e.campo = campo || ''; return e; }
  function r2(v){ return Math.round((v + (v < 0 ? -1e-9 : 1e-9)) * 100) / 100; }
  function brl(v){ return (Number(v) || 0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
  function fmtNum(v){ return (Number(v) || 0).toLocaleString('pt-BR',{maximumFractionDigits:2}); }

  /* Lê número no padrão brasileiro. Vazio = NaN; texto que não dá para entender = null. */
  function lerNumero(raw){
    var s = String(raw === null || raw === undefined ? '' : raw).replace(/R\\$|%|\\s/gi,'');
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
  function ultimoDiaMes(d){ return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(); }
  function addMeses(d, n){
    var x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
    x.setUTCDate(Math.min(d.getUTCDate(), ultimoDiaMes(x)));
    return x;
  }
  function diffDias(a, b){ return Math.round((b.getTime() - a.getTime()) / 86400000); }
  function fmtData(d){
    return String(d.getUTCDate()).padStart(2,'0') + '/' + String(d.getUTCMonth() + 1).padStart(2,'0') + '/' + d.getUTCFullYear();
  }
  function anosCompletos(admissao, fim){
    var anos = fim.getUTCFullYear() - admissao.getUTCFullYear();
    if(addMeses(admissao, anos * 12) > fim) anos--;
    return Math.max(0, anos);
  }
  /* Lei 12.506/2011: 30 dias + 3 por ano completo, teto de 90. */
  function diasAvisoPrevio(anos){ return Math.min(90, 30 + 3 * anos); }

  /* 13º: 1/12 por mês do ano com 15 dias ou mais (Lei 4.090/1962). */
  function avos13NoAno(admissao, ano, fim){
    var avos = 0;
    for(var m = 0; m < 12; m++){
      var ini = new Date(Date.UTC(ano, m, 1)), ult = new Date(Date.UTC(ano, m + 1, 0));
      if(admissao > ini) ini = admissao;
      if(fim < ult) ult = fim;
      if(ult >= ini && diffDias(ini, ult) + 1 >= 15) avos++;
    }
    return avos;
  }
  /* Férias: conta a partir do último período completo ATÉ A SAÍDA, sem zerar quando o aviso cruza o aniversário. */
  function avosFerias(admissao, desligamento, fimEfetivo){
    var inicio = addMeses(admissao, anosCompletos(admissao, desligamento) * 12), avos = 0;
    for(var k = 0; k < 24; k++){
      var a = addMeses(inicio, k);
      if(a > fimEfetivo) break;
      var b = addDias(addMeses(inicio, k + 1), -1);
      if(b > fimEfetivo) b = fimEfetivo;
      if(diffDias(a, b) + 1 >= 15) avos++;
    }
    return avos;
  }
  /* Períodos de férias já completos na saída, um por ano de contrato.
     dobro: o prazo de 12 meses para conceder já tinha passado (CLT, arts. 134 e 137).
     prescrito: passaram 5 anos do fim desse prazo, ou do contrato, se veio antes (CLT, art. 149, e Constituição, art. 7º, XXIX). */
  function periodosFerias(admissao, desligamento, hoje){
    var lista = [], n = anosCompletos(admissao, desligamento);
    for(var k = 0; k < n; k++){
      var ini = addMeses(admissao, 12 * k), fim = addDias(addMeses(admissao, 12 * (k + 1)), -1);
      var limite = addDias(addMeses(admissao, 12 * (k + 2)), -1);
      var marco = limite < desligamento ? limite : desligamento;
      lista.push({ id: ini.getUTCFullYear() + '-' + fim.getUTCFullYear() + '-' + k, inicio: ini, fim: fim, limite: limite,
        dobro: desligamento > limite, prescrito: addMeses(marco, 60) < hoje });
    }
    return lista;
  }
  function diasSaldoSalario(admissao, desligamento){
    var dia = desligamento.getUTCDate();
    var mesmoMes = admissao.getUTCFullYear() === desligamento.getUTCFullYear() && admissao.getUTCMonth() === desligamento.getUTCMonth();
    var primeiro = mesmoMes ? admissao.getUTCDate() : 1;
    if(primeiro === 1 && dia === ultimoDiaMes(desligamento)) return 30;
    return Math.min(30, dia - primeiro + 1);
  }
  /* FGTS do contrato até o mês anterior ao da saída, com os 13º dos anos anteriores. */
  function mesesFgts(admissao, desligamento){
    var meses = 0, avos = 0;
    var fimMeses = new Date(Date.UTC(desligamento.getUTCFullYear(), desligamento.getUTCMonth(), 1));
    var c = new Date(Date.UTC(admissao.getUTCFullYear(), admissao.getUTCMonth(), 1));
    var primeiro = true;
    while(c < fimMeses){
      meses += primeiro ? Math.min(30, admissao.getUTCDate() === 1 ? 30 : ultimoDiaMes(c) - admissao.getUTCDate() + 1) / 30 : 1;
      primeiro = false;
      c = addMeses(c, 1);
    }
    for(var y = admissao.getUTCFullYear(); y < desligamento.getUTCFullYear(); y++){
      avos += avos13NoAno(admissao, y, new Date(Date.UTC(y, 11, 31)));
    }
    return { meses: meses, avos13: avos };
  }
  function calcInss(base){
    /* Cada faixa é truncada em centavos, como no eSocial. */
    var total = 0, piso = 0;
    INSS_FAIXAS.forEach(function(f){
      if(base > piso) total += Math.floor((Math.min(base, f[0]) - piso) * f[1] * 100 + 1e-6) / 100;
      piso = f[0];
    });
    return r2(total);
  }
  function calcIrrf(rendimento, inss, dependentes){
    var deducoes = inss + IR_DEPENDENTE * (dependentes || 0);
    var base = Math.max(0, rendimento - Math.max(deducoes, IR_SIMPLIFICADO)), imposto = 0;
    for(var i = 0; i < IR_FAIXAS.length; i++){
      if(base <= IR_FAIXAS[i][0]){ imposto = base * IR_FAIXAS[i][1] - IR_FAIXAS[i][2]; break; }
    }
    var reducao = rendimento <= 5000 ? Math.min(imposto, 312.89) : (rendimento <= 7350 ? 978.62 - 0.133145 * rendimento : 0);
    return r2(Math.max(0, imposto - Math.max(0, reducao)));
  }
  function salarioMinimoEm(ano, mes){
    var chave = ano + '-' + String(mes).padStart(2,'0'), v = SALARIO_MINIMO[0][1];
    SALARIO_MINIMO.forEach(function(x){ if(x[0] <= chave) v = x[1]; });
    return v;
  }

  function validarMeses(meses, campo, alertas){
    if(!(meses > 0)) throw erro('Informe quantos meses, por exemplo 12.', campo);
    if(meses % 1) throw erro('Informe os meses em número inteiro, por exemplo 12.', campo);
    if(meses > LIMITE_MESES){
      alertas.push('O cálculo foi limitado aos últimos 60 meses, porque em regra só é possível cobrar na Justiça os últimos 5 anos.');
      return LIMITE_MESES;
    }
    return meses;
  }
  function avisarPrescricao(fim, meses, hoje, alertas){
    if(hoje && addMeses(fim, -meses) < addMeses(hoje, -60)) alertas.push('Parte desse período tem mais de 5 anos contados de hoje. Em regra, só dá para cobrar os 5 anos antes da data em que a ação é proposta, e a ação deve ser proposta em até 2 anos depois do fim do contrato.');
  }
  /* 13º = 1/12 por mês; férias + 1/3 = 1/12 × 4/3; FGTS de 8% sobre o período e o 13º. */
  function reflexos(periodo, baseReflexo){
    var br = baseReflexo === undefined ? periodo : baseReflexo;
    var d13 = r2(br / 12), fer = r2(br / 12 * 4 / 3), fgts = r2(0.08 * (periodo + d13));
    return { reflexo13: d13, reflexoFerias: fer, fgts: fgts, total: r2(periodo + d13 + fer + fgts) };
  }

  /* Divide o período entre as regras: antes e depois de 20/03/2023 (reflexo do DSR), até 15/12/2026, de 16/12/2026 a 15/12/2027 e depois. */
  function dividirPeriodo(fim, meses){
    var inicio = addDias(addMeses(addDias(fim, 1), -meses), 0), fimEx = addDias(fim, 1), total = diffDias(inicio, fimEx);
    var c0 = parseDataISO(INICIO_OJ394), c1 = parseDataISO(INICIO_42H), c2 = parseDataISO(INICIO_40H), muitoAntes = new Date(0), muitoDepois = new Date(Date.UTC(2200,0,1));
    return [[muitoAntes,c0,220,'Até 19/03/2023 (44 horas por semana)',false,true],
            [c0,c1,220,inicio < c0 ? 'De 20/03/2023 a 15/12/2026 (44 horas por semana)' : 'Até 15/12/2026 (44 horas por semana)',false],
            [c1,c2,210,'De 16/12/2026 a 15/12/2027 (42 horas por semana)',true],
            [c2,muitoDepois,200,'Desde 16/12/2027 (40 horas por semana)',true]].map(function(t){
      var a = inicio > t[0] ? inicio : t[0], b = fimEx < t[1] ? fimEx : t[1];
      return { divisor: t[2], nome: t[3], novo: t[4], semReflexoDsr: !!t[5], meses: b > a ? meses * diffDias(a, b) / total : 0 };
    }).filter(function(t){ return t.meses > 0; });
  }
`;
