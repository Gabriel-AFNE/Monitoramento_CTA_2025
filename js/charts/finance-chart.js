/**
 * Gráfico "Glosas por trimestre (R$)": colunas por pilar + linhas de inicial e pós-CTA registrados.
 */
(function (AFNE) {
  const { normal, cash, pct, num } = AFNE.format;
  const { chart, txt, line, mark, segments } = AFNE.charts.svg;
  const { colors, months } = AFNE.config;

  function financeChart(rows) {
    const W = 660,
      H = 235,
      l = 64,
      r = 20,
      top = 20,
      base = 197;
    const y = (v) => base - (v / 2000000) * (base - top);
    const xs = rows.map((v, i) => l + ((i + 0.5) * (W - l - r)) / rows.length),
      bw = Math.min(58, ((W - l - r) / rows.length) * 0.4);
    let svg = "";
    [0, 0.5, 1, 1.5, 2].forEach((v) => {
      const yy = y(v * 1e6);
      svg +=
        line(l, yy, W - r, yy, 'class="grid"') +
        txt(l - 8, yy + 4, v === 0 ? "0" : normal.format(v) + " mi");
    });
    rows.forEach((v, i) => {
      const x = xs[i];
      let start = 0;
      for (const [key, c, label] of [
        ["prod", colors.green, "Produção"],
        ["qual", colors.light, "Qualidade"],
        ["equipe", colors.grey, "Equipe"],
      ]) {
        if (v[key] > 0)
          svg += mark(
            '<rect x="' +
              (x - bw / 2) +
              '" y="' +
              y(start + v[key]) +
              '" width="' +
              bw +
              '" height="' +
              (y(start) - y(start + v[key])) +
              '" fill="' +
              c +
              '"/>',
            v.quarter + " · " + label + " " + cash(v[key]),
          );
        start += v[key];
      }
      svg += txt(x, base + 22, v.t + "º tri", "middle", "x");
    });
    svg += segments(
      rows.map((v, i) => [xs[i], y(v.registered)]),
      colors.red,
    );
    rows.forEach((v, i) => {
      svg += mark(
        '<circle cx="' +
          xs[i] +
          '" cy="' +
          y(v.registered) +
          '" r="5" fill="' +
          colors.red +
          '" stroke="white" stroke-width="1.6"/>',
        v.quarter + " · Total pré-CTA " + cash(v.registered),
      );
    });
    svg += segments(
      rows.map((v, i) => [xs[i], y(v.postreg)]),
      "#334a40",
      'stroke-dasharray="5 4"',
    );
    rows.forEach((v, i) => {
      const x = xs[i],
        y0 = y(v.postreg);
      svg += mark(
        '<polygon points="' +
          x +
          "," +
          (y0 - 3.5) +
          " " +
          (x + 3.5) +
          "," +
          y0 +
          " " +
          x +
          "," +
          (y0 + 3.5) +
          " " +
          (x - 3.5) +
          "," +
          y0 +
          '" fill="white" stroke="#334a40" stroke-width="1.4"/>',
        v.quarter + " · Pós-CTA registrado " + cash(v.postreg),
      );
    });
    return chart(
      W,
      H,
      svg,
      "Composição da glosa inicial e total registrado por trimestre, em reais",
    );
  }
  AFNE.charts.financeChart = financeChart;
})(window.AFNE);
