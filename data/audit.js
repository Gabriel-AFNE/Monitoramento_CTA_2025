/**
 * Tabela "audit" — Notas de conciliação dos registros por trimestre (achado, tratamento e fonte).
 * Carregada como script clássico (funciona abrindo index.html direto, sem servidor).
 */
window.AFNE_DATA = window.AFNE_DATA || {};
window.AFNE_DATA.audit = [
  {
    t: 1,
    quarter: "1º tri/2025",
    topic: "Percentual de produção do PAI",
    period: "1º trimestre",
    finding:
      "O PAI registra 1.974 realizados e 2.160 previstos. A razão é 91,39%. A ficha informa 85,97% tanto no campo bruto quanto no final.",
    treatment:
      "Preservar os percentuais da CTA no painel e manter a razão recalculada para conferência.",
    source: "1º Trimestre 2025!M17, O17, Q17, S17",
    file: "CTA 1º Trimestre 2025 - Cálculo Descontos.xlsx",
  },
  {
    t: 1,
    quarter: "1º tri/2025",
    topic: "Pós-CTA de Qualidade",
    period: "Março",
    finding:
      "O desconto inicial de Consulta Odontológica da Gestante é R$ 428.424,40. O pós de março é zero na aba de Qualidade. A AFNE informou que a justificativa foi acolhida.",
    treatment:
      "O Consolidado mantém o total inicial no pós. Exibir o total registrado e a recomposição pelo detalhe. O valor contratual final segue em conciliação.",
    source: "QUALIDADE!W21, W27, W30 · Consolidado!H23, O22",
    file: "CTA 1º Trimestre 2025 - Cálculo Descontos.xlsx",
  },
  {
    t: 2,
    quarter: "2º tri/2025",
    topic: "Total inicial e pós registrado",
    period: "Maio e junho",
    finding:
      "O total mensal soma equipe e qualidade e omite a parcela de produção em maio e junho. A divergência trimestral é R$ 394.996,29 com precisão integral.",
    treatment:
      "Preservar o total registrado e a soma por pilar. O pós repete o inicial. Na Qualidade, os valores positivos permaneceram após as justificativas.",
    source: "Consolidado!F19:F20, L19:L21, O21 · QUALIDADE!U27:W30",
    file: "CTA 2º Trimestre 2025 - Cálculo Descontos.xlsx",
  },
  {
    t: 2,
    quarter: "2º tri/2025",
    topic: "Competências de custeio",
    period: "Abril a junho",
    finding:
      "O título do Consolidado cita o 1º trimestre de 2024. O bloco de custeio traz março a maio. A produção, a matriz e o bloco de descontos identificam abril a junho de 2025.",
    treatment:
      "Usar 2º trimestre de 2025 e alinhar por posição os três valores mensais idênticos do custeio. Manter também os rótulos originais.",
    source: "Consolidado!G4, N11:P13, B18:B20 · QUALIDADE!L11:Q11",
    file: "CTA 2º Trimestre 2025 - Cálculo Descontos.xlsx",
  },
  {
    t: 3,
    quarter: "3º tri/2025",
    topic: "Produção após revisão",
    period: "3º trimestre",
    finding:
      "EMAD registrou 96,32% e AMA-E, 93,31% de desempenho final. A glosa de produção do trimestre é zero.",
    treatment: "A série usa exclusivamente o arquivo atualizado após a CTA.",
    source: "PRODUÇÃO!S16, S20, U16, U20, G34 · Consolidado!F21",
    file: "CTA 3º Trimestre 2025 - Cálculo Descontos(1).xlsx",
  },
  {
    t: 3,
    quarter: "3º tri/2025",
    topic: "Decisão da CTA por indicador",
    period: "Setembro",
    finding:
      "A glosa inicial de Pessoa em Situação de Violência foi de R$ 344.764,16. O pós de setembro referencia diretamente esse indicador. A observação geral na planilha diverge da deliberação confirmada pela AFNE.",
    treatment:
      "Justificativa não acatada. A CTA manteve integralmente os R$ 344.764,16 de Pessoa em Situação de Violência. Saúde Bucal ficou com saldo zero na conciliação de setembro. O desempenho percentual de cada indicador continua conforme a matriz.",
    source: "QUALIDADE!Q22, Q24, W22, W24, W27, W30, B33 · Consolidado!O21 · confirmação da AFNE",
    file: "CTA 3º Trimestre 2025 - Cálculo Descontos(1).xlsx",
  },
  {
    t: 3,
    quarter: "3º tri/2025",
    topic: "Abono de Qualidade",
    period: "Agosto e setembro",
    finding:
      "Agosto passou de R$ 430.955,20 para zero. Setembro passou de R$ 689.528,31 para R$ 344.764,16.",
    treatment:
      "A glosa recuperada na Qualidade do trimestre é R$ 775.719,35. O total considera os valores integrais antes do arredondamento.",
    source: "QUALIDADE!U27:W30 · Consolidado!H21:H22, O21",
    file: "CTA 3º Trimestre 2025 - Cálculo Descontos(1).xlsx",
  },
  {
    t: 4,
    quarter: "4º tri/2025",
    topic: "Identificação do período",
    period: "Outubro a dezembro",
    finding:
      "Os títulos repetem o 3º trimestre e o bloco de descontos lista abril a junho. O nome do arquivo, a matriz de qualidade e os cabeçalhos do custeio identificam outubro a dezembro.",
    treatment:
      "Classificar os registros no 4º trimestre de 2025. Reter os rótulos originais no financeiro mensal.",
    source: "PRODUÇÃO!H4 · QUALIDADE!H4, L11:Q11 · Consolidado!G4, N11:P11, B18:B20",
    file: "CTA 4º Trimestre 2025 - Cálculo Descontos(1).xlsx",
  },
  {
    t: 4,
    quarter: "4º tri/2025",
    topic: "Nova linha com meta",
    period: "4º trimestre",
    finding:
      "Cuidados Odontológicos - CEO iniciou a série com 383,20 realizados, 416,92 previstos, 91,91% de desempenho final e ausência de desconto.",
    treatment:
      "A AFNE confirmou a inclusão no 4º trimestre. Somar a 8ª linha ao denominador a partir de outubro. Os três trimestres anteriores ficam fora da vigência da meta.",
    source: "PRODUÇÃO!D22, M22, O22, S22, U22, G34",
    file: "CTA 4º Trimestre 2025 - Cálculo Descontos(1).xlsx",
  },
  {
    t: 4,
    quarter: "4º tri/2025",
    topic: "Deliberação da CTA",
    period: "Dezembro",
    finding:
      "Saúde do Idoso registrou 22,80% para meta de 30%. A célula de desconto traz JUSTIFICADO. A Qualidade soma zero e o contrato mantém R$ 511.923,06, integralmente de AMA-E.",
    treatment:
      "A série usa os números da versão após a comissão. O valor monetário anterior à justificativa de Saúde do Idoso não está discriminado nessa versão.",
    source: "QUALIDADE!J23, Q23, W23, W27, W30, B33 · Consolidado!F21, H21, O21",
    file: "CTA 4º Trimestre 2025 - Cálculo Descontos(1).xlsx",
  },
];
