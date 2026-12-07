/**
 * Monta o relatório: recebe a base de dados e devolve render(estado) -> HTML da tela.
 */
(function (AFNE) {
  const { esc } = AFNE.format;
  const { periodOf, periodName } = AFNE.period;
  const { months, screenTitles, initialState } = AFNE.config;

  AFNE.createReport = function createReport(db) {
    // Contexto compartilhado pelas telas (dados + listas derivadas).
    const ctx = {
      db,
      services: [...new Set(db.services.map((r) => r.service))],
      names: [...new Set(db.quality.map((r) => r.name))],
    };

    function render(s) {
      return (
        '<div class="screen-title"><h2>' +
        screenTitles[s.view] +
        '</h2><span class="period-caption">' +
        esc(
          s.view === "quality" && s.month
            ? months[Number(s.month) - 1] + " de 2025"
            : periodName(s.period),
        ) +
        "</span></div>" +
        AFNE.views[s.view](ctx, s)
      );
    }

    return {
      init: initialState,
      services: ctx.services,
      names: ctx.names,
      months,
      render,
      periodOf,
      esc,
    };
  };
})(window.AFNE);
