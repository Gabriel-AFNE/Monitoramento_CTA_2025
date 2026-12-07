/**
 * Gráfico por linha de serviço: desempenho final (%) e glosa de produção (R$) por trimestre.
 */
(function (AFNE) {
  const { normal, cash, pct, num } = AFNE.format;
  const { chart, txt, line, mark, segments } = AFNE.charts.svg;
  const { colors, months } = AFNE.config;

  function serviceChart(rows, quarters, name) {
    const W = 525,
      H = 196,
      l = 47,
      r = 62,
      top = 14,
      base = 161;
    const y = (v) => base - ((base - top) * v) / 1.05,
      yr = (v) => base - ((base - top) * v) / 600000;
    const xs = quarters.map((t, i) => l + ((i + 0.5) * (W - l - r)) / quarters.length),
      bw = Math.min(34, ((W - l - r) / quarters.length) * 0.34);
    let svg = "";
    [0, 0.5, 1].forEach((v) => {
      let z = y(v);
      svg += line(l, z, W - r, z, 'class="grid"') + txt(l - 6, z + 4, Math.round(v * 100) + "%");
    });
    [0, 300000, 600000].forEach((v) => {
      svg += txt(W - r + 5, yr(v) + 4, v ? normal.format(v / 1000) + " mil" : "R$ 0", "start");
    });
    const ty = y(0.9);
    svg += line(l, ty, W - r, ty, 'stroke="#63796b" stroke-dasharray="5 4" stroke-width="1.3"');
    quarters.forEach((t, i) => {
      svg += txt(xs[i], base + 22, t + "º tri", "middle", "x");
      const v = rows.find((row) => row.t === t);
      if (!v) {
        svg += txt(xs[i], base - 8, "s/meta", "middle");
        return;
      }
      if (v.amount > 0)
        svg += mark(
          '<rect x="' +
            (xs[i] - bw / 2) +
            '" y="' +
            yr(v.amount) +
            '" width="' +
            bw +
            '" height="' +
            (base - yr(v.amount)) +
            '" fill="' +
            colors.rose +
            '" opacity=".85" rx="2"/>',
          v.quarter + " · " + v.service + " · " + cash(v.amount) + " · " + v.evidence,
        );
    });
    const xx = (v) => xs[quarters.indexOf(v.t)];
    svg += segments(
      rows.map((v) => [xx(v), y(v.score)]),
      colors.green,
    );
    rows.forEach((v) => {
      svg += mark(
        '<circle class="point" cx="' + xx(v) + '" cy="' + y(v.score) + '" r="4.6"/>',
        v.quarter +
          " · " +
          v.service +
          " · Desempenho final " +
          pct(v.score) +
          " · Glosa " +
          cash(v.amount),
      );
    });
    return chart(W, H, svg, name + " · desempenho (%) e glosa de produção (R$)");
  }
  AFNE.charts.serviceChart = serviceChart;
})(window.AFNE);
