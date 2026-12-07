/**
 * Formatadores (pt-BR) e utilitários de texto/soma.
 */
(function (AFNE) {
  const normal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
  const fixed = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const esc = (x) =>
    String(x == null ? "" : x).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const pct = (x) => (x == null ? "—" : fixed.format(x * 100) + "%");
  const cash = (x) => (x == null ? "—" : currency.format(x));
  const pp = (x) => (x == null ? "—" : (x > 0 ? "+" : "") + fixed.format(x));
  const num = (x) => (x == null ? "—" : normal.format(x));
  const sum = (rows, k) => rows.reduce((v, r) => v + (r[k] ?? 0), 0);
  AFNE.format = { normal, fixed, currency, esc, pct, cash, pp, num, sum };
})(window.AFNE);
