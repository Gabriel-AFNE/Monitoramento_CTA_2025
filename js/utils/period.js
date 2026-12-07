/**
 * Regras de período (ano, semestres e trimestres) e filtro de registros por trimestre.
 */
(function (AFNE) {
  function periodOf(x) {
    if (x === "year") return [1, 2, 3, 4];
    if (x === "s1") return [1, 2];
    if (x === "s2") return [3, 4];
    return [Number(x)];
  }
  function periodName(x) {
    if (x === "year") return "Janeiro a dezembro de 2025";
    if (x === "s1") return "Janeiro a junho de 2025";
    if (x === "s2") return "Julho a dezembro de 2025";
    return x + "º trimestre de 2025";
  }
  const filtered = (xs, s) => xs.filter((r) => periodOf(s.period).includes(r.t));
  AFNE.period = { periodOf, periodName, filtered };
})(window.AFNE);
