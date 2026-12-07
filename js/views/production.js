/**
 * Tela "Produção por linha de serviço".
 */
(function (AFNE) {
  const { esc, cash, pct, num } = AFNE.format;
  const { periodOf, filtered } = AFNE.period;
  const { band, chartTitle, table, td, serviceLegend } = AFNE.ui;
  const { serviceChart } = AFNE.charts;

  function production(ctx, s) {
    const { db, services } = ctx;
    const all = filtered(db.services, s),
      xs = all.filter((r) => !s.service || s.service === r.service);
    const chosen = s.service
      ? [s.service]
      : services.filter((name) => all.some((row) => row.service === name));
    const cards = chosen
      .map((service) => {
        const rows = xs.filter((r) => r.service === service);
        return (
          '<article class="card"><div class="serv-title">' +
          chartTitle(esc(service)) +
          (!s.service
            ? '<button class="textlink" data-serve="' + esc(service) + '">Detalhar</button>'
            : "") +
          "</div>" +
          (rows.length
            ? serviceChart(rows, periodOf(s.period), service)
            : '<p class="blank-state">Período anterior à vigência da meta de Cuidados Odontológicos - CEO. A avaliação começa no 4º trimestre de 2025.</p>') +
          "</article>"
        );
      })
      .join("");
    const tableRows = xs.map((v) => [
      td(esc(v.quarter)),
      td(esc(v.service)),
      td(num(v.actual), "num"),
      td(num(v.plan), "num"),
      td(pct(v.raw), "num"),
      td("<strong>" + pct(v.score) + "</strong>", "num"),
      td(cash(v.amount), "money"),
    ]);
    const warn = xs.some((v) => v.service === "Cuidados Odontológicos - CEO")
      ? '<div class="note-line" style="border-color:var(--green);background:var(--tint);color:var(--ink)"><strong>Cuidados Odontológicos - CEO.</strong> Meta vigente a partir do 4º trimestre. A CTA registra 383,20 realizados, 416,92 previstos, desempenho final de 91,91% e glosa de R$ 0,00.</div>'
      : "";
    return (
      band("Desempenho final e desconto por linha") +
      warn +
      '<div class="rack">' +
      serviceLegend() +
      '</div><div class="chartgrid">' +
      cards +
      '</div><p class="footnote">Eixo esquerdo em percentual. Eixo direito em reais. A barra representa a parcela da linha no total trimestral. A tabela mostra o pós por linha quando a composição permite identificá-lo. O traço indica valor sem discriminação.</p>' +
      '<div class="section-gap">' +
      band("Avaliações do período", true) +
      '</div><div class="card tight">' +
      table(
        [
          "Trimestre",
          "Linha de serviço",
          "Realizada",
          "Prevista",
          "Bruto informado",
          "Final após análise",
          "Glosa (R$)",
        ],
        tableRows,
      ) +
      "</div>"
    );
  }
  AFNE.views.production = production;
})(window.AFNE);
