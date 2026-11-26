# Pesquisa inicial — cor, composição e tipografia

Consulta: 26/11/2026. Esta é uma base inicial, não uma revisão exaustiva da literatura de design. A ideia do cacto fica pausada; suas cores e composição não definem a identidade do estúdio.

## Fontes efetivamente consultadas

Os sites de Adobe, Interaction Design Foundation, Printful, Google Fonts e W3C retornaram bloqueio de rede neste ambiente. Não são apresentados como páginas consultadas. Foi possível ler fontes oficiais publicadas no GitHub:

| Fonte | Resultado da leitura | Aplicação e limite |
| --- | --- | --- |
| [IBM Carbon — Color overview](https://github.com/carbon-design-system/carbon-website/blob/5e9cd1da43c32d3d3b991dc947b427f674da61a8/src/pages/elements/color/overview.mdx) | Cores organizadas por função; temas mudam valores preservando funções; contraste cria atenção. | Usar funções como dominante, suporte, acento, texto e tecido. Não copiar a paleta IBM. |
| [IBM Carbon — Typography](https://github.com/carbon-design-system/carbon-website/blob/5e9cd1da43c32d3d3b991dc947b427f674da61a8/src/pages/elements/typography/overview.mdx) | Peso e tamanho trabalham juntos para criar hierarquia; tipografia organiza a leitura; distingue uso expressivo de produtivo. | Separar frase principal, apoio e lettering. Não impor IBM Plex ou tamanhos de interface às estampas. |
| [IBM Carbon — 2x Grid](https://github.com/carbon-design-system/carbon-website/blob/5e9cd1da43c32d3d3b991dc947b427f674da61a8/src/pages/elements/2x-grid/overview.mdx) | Linhas de alinhamento, margens e escalas de espaçamento criam ritmo e consistência. | Usar eixos e relações espaciais. Grade de 8 px e breakpoints são escolhas do sistema IBM, não leis da ilustração. |
| [Google — Material Color Utilities](https://github.com/material-foundation/material-color-utilities) | Distingue matiz, croma e tom; oferece harmonização, paletas tonais e contraste. | Ferramenta possível para explorar paletas; gerar uma paleta não certifica qualidade artística nem impressão. |
| [W3C — Understanding Contrast Minimum, fonte oficial](https://github.com/w3c/wcag/blob/main/understanding/20/contrast-minimum.html) | Contraste de luminância ajuda a leitura; limiares digitais de 4,5:1 e 3:1 têm contexto e exceções; letras finas podem continuar problemáticas. | Usar como diagnóstico em tela, nunca como certificação WCAG de tecido ou garantia de impressão. |

As fontes Carbon são rastreáveis pelo commit fixado nos links. W3C e Material foram consultados em suas branches principais, que podem mudar. Não foram reproduzidas imagens ou textos extensos dessas fontes.

## Síntese aplicável

### Cor

- Definir a função de cada cor antes de acrescentá-la à paleta.
- Avaliar matiz, luminosidade e saturação separadamente: cores diferentes podem ter luminosidades próximas e se confundir.
- Testar o contraste do texto e da silhueta sobre a cor real prevista para a peça.
- Uma paleta coesa depende de relações, proporções e contexto; complementar ou análoga não significa automaticamente boa composição.
- Preservar funções ao criar versões para tecido claro e escuro; pode ser necessário redesenhar contornos ou mudar valores.

### Composição e tipografia

- Estabelecer uma hierarquia perceptível entre protagonista, apoio e detalhe.
- Usar alinhamentos intencionais e espaçamentos consistentes, com correções ópticas quando necessário.
- Coordenar tamanho e peso de texto: aumentar ambos indiscriminadamente cria competição.
- Julgar a composição no tamanho de uso; ampliar na tela pode esconder problemas de legibilidade.
- A grade serve à arte; não é necessário tornar uma composição orgânica rigidamente modular.

### Princípios tradicionais a tratar como heurísticas

Proximidade, semelhança, continuidade, figura/fundo, equilíbrio, repetição e espaço negativo são vocabulário útil para analisar relações visuais. Nesta rodada não foi possível consultar a página de Gestalt planejada; estes termos são incluídos como síntese de conhecimento de design, não como achados verificados naquela página. A forma de testá-los no estúdio está no padrão proposto.

## O que não transformar em lei

| Receita comum | Tratamento recomendado |
| --- | --- |
| 60/30/10 | Exercício de distribuição cromática; não há proporção obrigatória adotada aqui. |
| Regra dos terços ou proporção áurea | Opções composicionais; centralização e assimetria também podem funcionar. |
| No máximo duas fontes | Limite inicial do estúdio para controlar ruído, com exceção justificada; não verdade universal. |
| Toda estampa feminina usa rosa ou script | Não adotar. Público não determina automaticamente paleta e tipografia. |
| Textura remove a aparência de IA | Não adotar. Textura não corrige estrutura, lettering, anatomia ou coerência. |
| 300 PPI resolve qualquer produção | Só tem significado junto do tamanho físico raster e da exigência do fornecedor. |
| HEX equivale a uma tinta de impressão | Não adotar; resultado depende de processo, substrato, perfil e prova. |

## Lacunas e decisões autorais

Não encontrar uma regra nesta pesquisa não prova que ela não exista. O que não tem resposta universal deve virar uma decisão explícita do estúdio: paletas favoritas, nível de textura, estilos de traço, relação texto/ilustração, famílias tipográficas, formatos e tolerâncias. Estes pontos serão calibrados com referências escolhidas pelo usuário.

Requisitos físicos de impressão, cores especiais, espessuras mínimas e registro permanecem dependentes do fornecedor. Não há validação de pré-impressão nesta pesquisa.
