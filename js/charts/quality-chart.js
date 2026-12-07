/**
 * Gráfico de evolução mensal de um indicador de qualidade: desempenho x meta.
 */
(function (AFNE) {
  const { normal, cash, pct, num } = AFNE.format;
  const { chart, txt, line, mark, segments } = AFNE.charts.svg;
  const { colors, months } = AFNE.config;

  function qualityChart(rows) {
    const W = 650,
      H = 222,
      l = 54,
      r = 24,
      top = 16,
      base = 185;
    const max = Math.max(1, ...rows.map((v) => v.score || 0)) > 1 ? 1.2 : 1;
    const y = (v) => base - ((base - top) * v) / max;
    const x = (i) => l + ((i + 0.5) * (W - l - r)) / rows.length;
    let svg = "";
    [0, max / 2, max].forEach((v) => {
      let z = y(v);
      svg += line(l, z, W - r, z, 'class="grid"') + txt(l - 6, z + 4, normal.format(v * 100) + "%");
    });
    const metaPoints = [];
    rows.forEach((v, i) => {
      if (i) metaPoints.push([x(i), y(rows[i - 1].target)]);
      metaPoints.push([x(i), y(v.target)]);
    });
    if (rows.length === 1)
      svg += line(
        l,
        y(rows[0].target),
        W - r,
        y(rows[0].target),
        'stroke="#63796b" stroke-dasharray="5 4"',
      );
    else svg += segments(metaPoints, colors.grey, 'stroke-dasharray="5 4"');
    rows.forEach((v, i) => {
      svg += txt(x(i), base + 22, months[v.month - 1].slice(0, 3), "middle", "x");
      if (v.score == null) return;
      if (i && rows[i - 1].score != null)
        svg += line(
          x(i - 1),
          y(rows[i - 1].score),
          x(i),
          y(v.score),
          'stroke="' + colors.green + '" stroke-width="2.5"',
        );
      svg += mark(
        '<circle cx="' +
          x(i) +
          '" cy="' +
          y(v.score) +
          '" r="5" fill="' +
          (v.below ? colors.rose : colors.green) +
          '" stroke="white" stroke-width="1.3"/>',
        months[v.month - 1] +
          " · " +
          pct(v.score) +
          " · Meta " +
          pct(v.target) +
          " · Peso " +
          num(v.weight),
      );
    });
    return chart(W, H, svg, rows[0].name + " · desempenho e meta por competência");
  }
  AFNE.charts.qualityChart = qualityChart;
})(window.AFNE);
