/**
 * Tela "Descontos e deliberações".
 */
(function (AFNE) {
  const { esc, cash } = AFNE.format;
  const { months } = AFNE.config;
  const { filtered } = AFNE.period;
  const { band, table, td, phase, qualityDecisionNote } = AFNE.ui;

  function finance(ctx, s) {
    const { db } = ctx;
    const rs = filtered(db.summary, s),
      ms = filtered(db.months, s),
      checks = filtered(db.audit, s);
    const rows = rs.map((v) => [
      td(esc(v.quarter)),
      td(cash(v.registered), "money"),
      td(cash(v.components), "money"),
      td(cash(v.diff), "money"),
      td(cash(v.postreg), "money"),
      td(cash(v.post_recomp), "money"),
      td(phase(v)),
    ]);
    const mrows = ms.map((v) => [
      td(months[v.month - 1]),
      td(esc(v.ta)),
      td(cash(v.budget), "money"),
      td(cash(v.initial), "money"),
      td(cash(v.post), "money"),
      td(cash(v.abono), "money"),
      td(esc(v.decision)),
    ]);
    const notes = rs
      .map(
        (v) =>
          '<details class="audit"' +
          (rs.length === 1 ? " open" : "") +
          "><summary>" +
          esc(v.quarter) +
          " · " +
          esc(v.status) +
          '</summary><div class="auditbody">' +
          checks
            .filter((a) => a.t === v.t)
            .map(
              (a) =>
                '<div class="auditrow"><h4>' +
                esc(a.topic) +
                "</h4><p>" +
                esc(a.finding) +
                " " +
                esc(a.treatment) +
                "</p><small>" +
                esc(a.source) +
                "</small></div>",
            )
            .join("") +
          "</div></details>",
      )
      .join("");
    return (
      band("Apuração e pós-justificativas (R$)") +
      '<div class="card tight">' +
      table(
        [
          "Trimestre",
          "Pré-CTA",
          "Soma dos pilares",
          "Pilares menos registrado",
          "Pós lançado no Consolidado",
          "Pós recomposto pelo detalhe",
          "Fase na fonte",
        ],
        rows,
      ) +
      '</div><p class="sub">A recomposição soma Produção, Equipe e o pós lançado no detalhe mensal de Qualidade.' +
      (rs.some((v) => v.t <= 2)
        ? " No 1º e no 2º trimestres há diferenças entre o valor registrado e o recomposto."
        : "") +
      "</p>" +
      qualityDecisionNote(filtered(db.quality, s)) +
      band("Custeio e descontos de Qualidade por mês (R$)", true) +
      '<div class="card tight">' +
      table(
        [
          "Competência",
          "TA de custeio na fonte",
          "Custeio",
          "Qualidade inicial",
          "Pós no detalhe",
          "Abono após CTA",
          "Situação do detalhe",
        ],
        mrows,
      ) +
      "</div>"
    );
  }
  AFNE.views.finance = finance;
})(window.AFNE);
