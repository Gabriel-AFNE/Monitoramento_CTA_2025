/**
 * Tela "Síntese executiva".
 */
(function (AFNE) {
  const { esc, cash, pct, sum } = AFNE.format;
  const { filtered } = AFNE.period;
  const { band, chartTitle, table, td, card, phase } = AFNE.ui;
  const { financeLegend } = AFNE.ui;
  const { qualityDecisionNote } = AFNE.ui;
  const { financeChart } = AFNE.charts;

  function ranking(services, rows) {
    const groups = services
      .map((service) => ({
        name: service,
        value: sum(
          rows.filter((v) => v.service === service),
          "amount",
        ),
      }))
      .filter((v) => v.value > 0)
      .sort((a, b) => b.value - a.value);
    const total = sum(rows, "amount");
    return (
      groups
        .map(
          (g) =>
            '<div class="rank-line"><div class="rank-top"><button class="textlink" data-serve="' +
            esc(g.name) +
            '">' +
            esc(g.name) +
            "</button><strong>" +
            cash(g.value) +
            '</strong></div><div class="barback"><div class="barfront" style="width:' +
            (100 * g.value) / groups[0].value +
            '%"></div></div></div>',
        )
        .join("") +
      (groups.length
        ? '<div class="rank-note">' +
          esc(groups[0].name) +
          " responde por <strong>" +
          pct(groups[0].value / total) +
          "</strong> da glosa de produção no período.</div>"
        : '<div class="blank-state">O período selecionado tem glosa de produção igual a zero.</div>')
    );
  }
  function summary(ctx, s) {
    const { db, services } = ctx;
    const rs = filtered(db.summary, s),
      ps = filtered(db.services, s);
    const total = sum(rs, "registered"),
      cost = sum(rs, "budget"),
      post = sum(rs, "postreg");
    const delta =
      rs.length === 1 && rs[0].t > 1 ? post / db.summary[rs[0].t - 2].postreg - 1 : null;
    const sub =
      delta != null
        ? (delta >= 0 ? "+" : "") + pct(delta) + " ante o trimestre anterior"
        : rs.length + " " + (rs.length === 1 ? "trimestre" : "trimestres");
    const kpis =
      card("Glosa pré-CTA", cash(total), "Total lançado nos Consolidados") +
      card("Glosa pós-CTA", cash(post), sub) +
      card("Glosa recuperada em CTA", cash(total - post), "Diferença entre inicial e pós") +
      card("Glosa pós-CTA em relação ao custeio", pct(post / cost), "Custeio de " + cash(cost));
    const rows = rs.map((v) => [
      td('<button class="textlink" data-fin="' + v.t + '">' + esc(v.quarter) + "</button>"),
      td(v.services, "num"),
      td(cash(v.registered), "money"),
      td(cash(v.components), "money"),
      td("<strong>" + cash(v.postreg) + "</strong>", "money"),
      td(phase(v)),
      td(esc(v.status)),
    ]);
    const oral = rs.some((v) => v.t === 4)
      ? '<div class="note-line" style="border-color:var(--green);background:var(--tint);color:var(--ink)"><strong>Nova linha com meta no 4º trimestre.</strong> <button class="textlink" data-serve="Cuidados Odontológicos - CEO">Cuidados Odontológicos - CEO</button> passou a integrar a avaliação. A cobertura passou de sete para oito linhas.</div>'
      : "";
    return (
      '<section class="kpis">' +
      kpis +
      "</section>" +
      band("Evolução financeira") +
      '<div class="twocol"><article class="card">' +
      chartTitle("Glosas por trimestre (R$)") +
      financeLegend() +
      financeChart(rs) +
      '<p class="sub">Colunas mostram a apuração por pilar. As linhas exibem a glosa inicial e o pós-CTA registrados no Consolidado.</p></article><article class="card rank">' +
      chartTitle("Glosa de produção por linha de serviço (R$)") +
      ranking(services, ps) +
      "</article></div>" +
      band("Fechamento por trimestre", true) +
      '<div class="card tight">' +
      table(
        [
          "Trimestre",
          "Linhas com meta",
          "Pré-CTA (R$)",
          "Soma dos pilares (R$)",
          "Pós-CTA registrado (R$)",
          "Fase na fonte",
          "Conciliação",
        ],
        rows,
      ) +
      "</div>" +
      qualityDecisionNote(filtered(db.quality, s)) +
      oral
    );
  }
  AFNE.views.summary = summary;
})(window.AFNE);
