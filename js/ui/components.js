/**
 * Componentes de HTML reutilizáveis: faixas, títulos, tabelas, células e cartões de KPI.
 */
(function (AFNE) {
  const { esc } = AFNE.format;

  const phase = (r) => '<span class="tag">' + esc(r.stage) + "</span>";
  const band = (v, light = false) =>
    '<h3 class="band' + (light ? " light" : "") + '">' + v + "</h3>";
  const chartTitle = (v) => '<h3 class="chart-title">' + v + "</h3>";
  function table(headers, rows, cls = "") {
    return (
      '<div class="tablebox"><table class="' +
      cls +
      '"><thead><tr>' +
      headers.map((h) => '<th scope="col">' + h + "</th>").join("") +
      "</tr></thead><tbody>" +
      rows.map((r) => "<tr>" + r.join("") + "</tr>").join("") +
      "</tbody></table></div>"
    );
  }
  const td = (v, cls = "") => "<td" + (cls ? ' class="' + cls + '"' : "") + ">" + v + "</td>";
  const head = (v) => '<span class="numhead">' + v + "</span>";
  const card = (name, value, desc) =>
    '<article class="kpi"><span class="label">' +
    name +
    "</span><strong>" +
    value +
    "</strong><small>" +
    desc +
    "</small></article>";
  Object.assign(AFNE.ui, { phase, band, chartTitle, table, td, head, card });
})(window.AFNE);
