/**
 * Primitivas SVG compartilhadas pelos gráficos.
 */
(function (AFNE) {
  const { esc } = AFNE.format;

  const chart = (w, h, body, title) =>
    '<svg class="chart" viewBox="0 0 ' +
    w +
    " " +
    h +
    '" role="img" aria-label="' +
    esc(title) +
    '"><title>' +
    esc(title) +
    "</title>" +
    body +
    "</svg>";
  const txt = (x, y, s, anchor = "end", cls = "") =>
    '<text class="' +
    cls +
    '" x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="' +
    anchor +
    '">' +
    esc(s) +
    "</text>";
  const line = (x1, y1, x2, y2, attrs) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + attrs + "/>";
  const mark = (shape, info) =>
    '<g class="focusable" tabindex="0" aria-label="' +
    esc(info) +
    '"><title>' +
    esc(info) +
    "</title>" +
    shape +
    "</g>";
  const segments = (points, color, attrs = "") =>
    points.length > 1
      ? '<polyline points="' +
        points.map((v) => v.join(",")).join(" ") +
        '" fill="none" stroke="' +
        color +
        '" stroke-width="2.6" stroke-linejoin="round" ' +
        attrs +
        "/>"
      : "";
  AFNE.charts.svg = { chart, txt, line, mark, segments };
})(window.AFNE);
