/**
 * Controlador da interface: liga filtros, navegação e botões ao relatório.
 * Estado (s): { view, period, service, indicator, month } — veja AFNE.config.initialState.
 * Deve ser o último script carregado.
 */
(function (AFNE) {
  const app = AFNE.createReport(window.AFNE_DATA);
  const s = { ...app.init };
  const el = (id) => document.getElementById(id);
  const options = (target, first, values) => {
    target.innerHTML =
      '<option value="">' +
      first +
      "</option>" +
      values
        .map(([k, v]) => '<option value="' + app.esc(k) + '">' + app.esc(v) + "</option>")
        .join("");
  };
  options(
    el("service"),
    "Todas as linhas com meta",
    app.services.map((v) => [v, v]),
  );
  options(
    el("indicator"),
    "Todos os indicadores",
    app.names.map((v) => [v, v]),
  );
  function draw() {
    const allowed = app.months
      .map((name, i) => [i + 1, name])
      .filter(([i]) => app.periodOf(s.period).includes(Math.ceil(i / 3)));
    if (s.month && !allowed.some(([i]) => i === Number(s.month))) s.month = "";
    options(el("month"), "Todos os meses do período", allowed);
    ["period", "service", "indicator", "month"].forEach((k) => (el(k).value = s[k]));
    el("servicefield").hidden = s.view !== "production";
    el("indicatorfield").hidden = el("monthfield").hidden = s.view !== "quality";
    document.querySelectorAll("[data-page]").forEach((b) => {
      if (b.dataset.page === s.view) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    el("report").innerHTML = app.render(s);
  }
  ["period", "service", "indicator", "month"].forEach((k) =>
    el(k).addEventListener("change", (e) => {
      s[k] = e.target.value;
      draw();
    }),
  );
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "printbtn") {
      window.print();
      return;
    }
    if (b.dataset.page) {
      s.view = b.dataset.page;
    } else if (b.dataset.serve) {
      s.service = b.dataset.serve;
      s.view = "production";
    } else if (b.dataset.ind) {
      s.indicator = b.dataset.ind;
      if (b.dataset.month) s.month = b.dataset.month;
      s.view = "quality";
    } else if (b.dataset.fin) {
      s.period = b.dataset.fin;
      s.view = "finance";
    } else return;
    draw();
    window.scrollTo(0, 0);
  });
  draw();
})(window.AFNE);
