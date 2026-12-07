/**
 * Configuração global do painel e criação do namespace AFNE.
 * Deve ser o primeiro script (depois dos arquivos de data/).
 */
window.AFNE = window.AFNE || {};
window.AFNE.ui = {};
window.AFNE.charts = {};
window.AFNE.views = {};

window.AFNE.config = {
  // Nomes dos meses (índice 0 = Janeiro).
  months:
    "Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro".split(
      " ",
    ),
  // Título exibido no topo de cada tela, por "view".
  screenTitles: {
    summary: "Síntese executiva",
    production: "Produção por linha de serviço",
    quality: "Indicadores de Qualidade",
    finance: "Descontos e deliberações",
  },
  // Paleta usada nos gráficos SVG e nas legendas (espelha as variáveis de css/variables.css).
  colors: { green: "#268146", light: "#6cbd87", red: "#86302b", rose: "#c05d57", grey: "#6a796e" },
  // Estado inicial dos filtros e da tela.
  initialState: { view: "summary", period: "year", service: "", indicator: "", month: "" },
};
