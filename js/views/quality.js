/**
 * Tela "Indicadores de Qualidade".
 */
(function (AFNE) {
  const { normal, esc, pct, cash, pp, num, sum } = AFNE.format;
  const { months } = AFNE.config;
  const { filtered } = AFNE.period;
  const { band, chartTitle, table, td, card, qaLegend, qualityDecisionNote } = AFNE.ui;
  const { qualityChart } = AFNE.charts;

  function matrix(names, rows) {
    const ms = [...new Set(rows.map((v) => v.month))].sort((a, b) => a - b);
    const rr = names.map((name) => [
      td('<button class="textlink" data-ind="' + esc(name) + '">' + esc(name) + "</button>"),
      ...ms.map((m) => {
        const v = rows.find((r) => r.name === name && r.month === m);
        const cl =
          v.score != null
            ? v.below
              ? "miss"
              : "hit"
            : v.note || v.weight != null
              ? "nores"
              : "empty";
        const value =
          v.score != null
            ? normal.format(v.score * 100) + "%"
            : v.note
              ? "Just."
              : v.weight != null
                ? "S/R"
                : "—";
        return td(
          '<span tabindex="0" class="matrixval ' +
            cl +
            '" title="' +
            esc(
              months[m - 1] +
                " · " +
                v.status +
                " · Peso " +
                num(v.weight) +
                " · Meta " +
                pct(v.target) +
                (v.note ? " · " + v.note : ""),
            ) +
            '">' +
            value +
            "</span>",
        );
      }),
    ]);
    return (
      '<div class="card tight">' +
      table(["Indicador", ...ms.map((m) => months[m - 1].slice(0, 3))], rr) +
      "</div>"
    );
  }
  function quality(ctx, s) {
    const { db, names } = ctx;
    const all = filtered(db.quality, s).filter((v) => !s.month || v.month === Number(s.month)),
      xs = all.filter((r) => !s.indicator || s.indicator === r.name);
    const measured = sum(xs, "measured"),
      below = sum(xs, "below");
    const amountFor = (key) => (xs.some((v) => v[key] != null) ? sum(xs, key) : null);
    const qualityTotals = s.indicator
      ? card(
          "Glosa abonada do indicador",
          cash(amountFor("waived")),
          "Após avaliação das justificativas",
        ) +
        card(
          "Glosa pós-CTA do indicador",
          cash(amountFor("post_indicator")),
          "Valor atribuível ao nome selecionado",
        )
      : card("Número de indicadores abaixo da meta", num(below), "");
    const kpis =
      card("Glosa pré-CTA de Qualidade", cash(amountFor("amount")), "") +
      qualityTotals;
    if (!s.indicator)
      return (
        '<section class="kpis">' +
        kpis +
        "</section>" +  
        qualityDecisionNote(all) +
        band("Desempenho por indicador e competência (%)") +
        '<p class="sub">Selecione um nome para abrir a evolução, a meta vigente e o peso mensal. Verde indica meta atingida e vermelho indica resultado abaixo da meta. S/R indica peso sem resultado. Just. indica justificativa sem percentual. O traço indica competência sem lançamento.</p>' +
        matrix(names, all)
      );
    const recorded = xs.filter(
      (v) => v.weight != null || v.score != null || v.note || v.amount != null,
    );
    const rows = recorded.map((v) => [
      td(months[v.month - 1]),
      td(num(v.weight), "num"),
      td(pct(v.target), "num"),
      td(pct(v.score), "num"),
      td(pp(v.gap), "num"),
      td(esc(v.status)),
      td(esc(v.note || "—")),
      td(cash(v.amount), "money"),
      td(cash(v.waived), "money"),
      td(cash(v.post_indicator), "money"),
      td(esc(v.decision || "—")),
      td(esc(v.review || "—")),
    ]);
    return (
      '<section class="kpis">' +
      kpis +
      "</section>" +
      qualityDecisionNote(xs) +
      band(esc(s.indicator)) +
      '<article class="card">' +
      chartTitle("Desempenho e meta mensal (%)") +
      qaLegend() +
      qualityChart(xs) +
      (measured === 0
        ? '<div class="blank-state">O período selecionado está sem percentual de desempenho informado.</div>'
        : "") +
      "</article>" +
      band("Peso, desempenho e desconto por competência", true) +
      (rows.length
        ? '<div class="card tight">' +
          table(
            [
              "Competência",
              "Peso",
              "Meta",
              "Desempenho",
              "Diferença (p.p.)",
              "Situação",
              "Justificativa",
              "Glosa inicial (R$)",
              "Abonada (R$)",
              "Pós-CTA (R$)",
              "Deliberação financeira",
              "Conferência",
            ],
            rows,
          ) +
          "</div>"
        : '<div class="blank-state">Nenhum lançamento deste indicador no período selecionado.</div>')
    );
  }
  AFNE.views.quality = quality;
})(window.AFNE);
