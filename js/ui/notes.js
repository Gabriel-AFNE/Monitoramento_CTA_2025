/**
 * Nota sobre a decisão da CTA (setembro) exibida em Síntese, Qualidade e Descontos.
 */
(function (AFNE) {
  const { esc, cash } = AFNE.format;

  function qualityDecisionNote(rows) {
    const v = rows.find(
      (r) => r.date === "2025-09-01" && r.name === "Pessoa em Situação de Violência",
    );
    if (!v || v.post_indicator == null) return "";
    return (
      '<div class="note-line"><strong>Decisão da CTA em setembro.</strong> A justificativa do indicador <button class="textlink" data-ind="' +
      esc(v.name) +
      '" data-month="9">' +
      esc(v.name) +
      "</button> foi indeferida. A glosa de <strong>" +
      cash(v.post_indicator) +
      "</strong> foi mantida integralmente.</div>"
    );
  }
  AFNE.ui.qualityDecisionNote = qualityDecisionNote;
})(window.AFNE);
