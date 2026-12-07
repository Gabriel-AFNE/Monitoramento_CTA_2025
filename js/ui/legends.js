/**
 * Legendas dos gráficos.
 */
(function (AFNE) {
  const colors = AFNE.config.colors;

  const legend = (items) =>
    '<div class="legend">' +
    items
      .map(
        ([c, label, kind]) =>
          '<span><i class="sw ' +
          (kind || "") +
          '" style="background:' +
          (kind === "dash" ? "transparent" : c) +
          '"></i>' +
          label +
          "</span>",
      )
      .join("") +
    "</div>";
  const serviceLegend = () =>
    legend([
      [colors.green, "Desempenho final (%)", "line"],
      [colors.rose, "Glosa (R$)"],
      [colors.grey, "Parâmetro de 90%", "dash"],
    ]);
  const qaLegend = () =>
    legend([
      [colors.green, "Desempenho medido (%)", "line"],
      [colors.grey, "Meta vigente (%)", "dash"],
    ]);
  const financeLegend = () =>
    legend([
      [colors.green, "Produção"],
      [colors.light, "Qualidade"],
      [colors.red, "Pré-CTA", "line"],
      [colors.grey, "Pós-CTA registrado", "dash"],
    ]);
  Object.assign(AFNE.ui, { legend, serviceLegend, qaLegend, financeLegend });
})(window.AFNE);
