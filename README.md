# Painel de Monitoramento da CTA 2025 — AFNE

Painel estático (HTML + CSS + JavaScript puro, sem build e sem servidor).
Para usar, abra `index.html` no navegador.

## Estrutura

```
index.html            Estrutura da página (cabeçalho, navegação, filtros, rodapé) e ordem de carga dos scripts
assets/
  fonts/              Fontes embutidas (Roboto 400/700 em woff2 e Roboto Condensed 700 em woff)
  img/                Logo da Nova Esperança
css/
  fonts.css           @font-face
  variables.css       Cores e famílias tipográficas (variáveis CSS)
  base.css            Reset, corpo, botões, foco de teclado
  layout.css          Cabeçalho, navegação, área principal e rodapé
  filters.css         Barra de filtros
  components.css      KPIs, faixas, cartões, legendas, ranking, notas, conciliação
  charts.css          Gráficos SVG
  tables.css          Tabelas e matriz de indicadores
  responsive.css      Telas largas, tablet e celular
  print.css           Impressão A4 paisagem
data/                 "Banco de dados": uma tabela por arquivo
  summary.js          Síntese trimestral
  services.js         Avaliação por linha de serviço
  quality.js          Indicadores de qualidade por competência
  months.js           Custeio e descontos por mês
  audit.js            Notas de conciliação
js/
  config.js           Namespace AFNE, meses, títulos das telas, cores, estado inicial
  utils/              format.js (formatação pt-BR) e period.js (regras de período)
  ui/                 components.js, legends.js, notes.js (blocos de HTML reutilizáveis)
  charts/             svg.js (primitivas) + gráficos financeiro, de serviço e de qualidade
  views/              summary.js, production.js, quality.js, finance.js (uma por tela)
  report.js           Junta dados + telas e expõe render(estado)
  app.js              Liga filtros, navegação e impressão à tela (carregar por último)
```

## Como alterar

| Quero…                                   | Edite                                      |
| ---------------------------------------- | ------------------------------------------ |
| Atualizar números ou textos dos dados    | `data/*.js`                                |
| Mudar cores                              | `css/variables.css` e `js/config.js` (`colors`, usadas nos gráficos SVG) |
| Mudar o visual de um componente          | o arquivo correspondente em `css/`         |
| Mudar o conteúdo de uma tela             | `js/views/<tela>.js`                       |
| Mudar um gráfico                         | `js/charts/`                               |
| Adicionar um filtro                      | `index.html` (campo) + `js/app.js` (estado e eventos) |

## Ordem de carga

Os scripts são clássicos (não `type="module"`), para funcionar ao abrir o arquivo
direto do disco. A ordem em `index.html` importa: `data/` → `config.js` → `utils/` →
`ui/` e `charts/` → `views/` → `report.js` → `app.js`. Ao criar um arquivo novo,
registre-o em `index.html` antes de quem o utiliza.

## Formatação

`.prettierrc` define 2 espaços e largura 100. Para reformatar: `npx prettier --write .`
