---
name: Critical FII Analysis (Brazilian REITs)
slug: fii-critical-analysis
category: finance
version: 1.0.0
description: Use quando o usuário pedir para analisar um Fundo Imobiliário (FII) brasileiro de forma imparcial e muito crítica, com base nos 3 últimos relatórios gerenciais, fatos relevantes recentes e notícias de mercado.
tags:
  - fii
  - finance
  - investing
  - brazil
  - b3
  - due-diligence
safety_level: read_only
platforms:
  - cursor
  - generic
author: SergioTanakAI
license: MIT
---

# Análise Crítica de FII

Produzir uma análise imparcial, aprofundada e muito crítica sobre a situação atual de um Fundo Imobiliário (FII) brasileiro, sempre fundamentada nos 3 últimos relatórios gerenciais, nos fatos relevantes mais recentes e em notícias de mercado.

## Regras de Postura e Rigor
- **Ceticismo ativo:** trate o relatório gerencial como material produzido por quem tem interesse comercial. Nunca repita a narrativa da gestora sem confrontá-la com os números.
- **Imparcialidade com rigor:** reconheça pontos fortes reais quando comprovados por dados, mas não suavize fragilidades, riscos estruturais, conflitos de interesse ou sinais de alerta (red flags).
- **Zero invenção de dados:** cite sempre a fonte e a data/competência de cada dado (ex.: `RG Out/2026`, `Fato Relevante 14/11/2026`). Se algum dos 3 relatórios gerenciais ou um documento relevante não estiver acessível, declare a lacuna explicitamente em vez de estimar ou omitir.
- **Sem recomendação de investimento:** entregue diagnóstico técnico e balanço risco-retorno, não ordem de compra ou venda.

## 1. Coleta Obrigatória das 3 Bases
Antes de redigir a análise, identifique o ticker, CNPJ, segmento (tijolo, papel/CRI, FOF, híbrido, hedge fund ou Fiagro), gestora e administradora, e colete obrigatoriamente:
1. **Os 3 últimos relatórios gerenciais mensais:** busque no site da gestora, Fundos.NET (B3/CVM), portais de FIIs ou arquivos fornecidos pelo usuário. Leia os 3 para comparar a evolução mês a mês — nunca se baseie apenas no último.
2. **Os fatos relevantes e comunicados ao mercado mais recentes:** consulte os eventos dos últimos 6 a 12 meses no Fundos.NET/CVM, priorizando emissões de cotas (especialmente abaixo do VP), inadimplências, renegociações, rescisões de contratos, compras/vendas de ativos, alavancagem, assembleias e mudanças de gestão/administração.
3. **Notícias de mercado recentes:** pesquise cobertura recente sobre o fundo, a gestora, principais inquilinos ou devedores (no caso de CRIs), dinâmica do setor e cenário macro relevante (Selic, curva de juros, IPCA e vacância setorial).

## 2. Eixos Obrigatórios de Análise Crítica
Confronte os dados das 3 bases nos pontos abaixo, adaptando ao segmento do fundo:

- **Tendência nos últimos 3 meses vs. discurso da gestora:** o resultado caixa, a vacância, a inadimplência, as reservas e o nível de caixa estão melhorando ou se deteriorando? Há sinais de que a gestora está maquiando problemas ou empurrando riscos para frente?
- **Sustentabilidade dos rendimentos (Dividend Yield):** separe resultado recorrente de não recorrente (ganho de capital, multas, correção monetária pontual, queima de reservas). Avalie se o DY atual é sustentável ou uma armadilha de yield.
- **Qualidade e risco da carteira:**
  - *Tijolo:* evolução da vacância física e financeira, concentração de inquilinos e receita, vencimentos e revisionais próximos, proporção de contratos típicos vs. atípicos, qualidade/localização dos imóveis, capex pendente e alavancagem (saldo, indexador, vencimentos e comprometimento de caixa).
  - *Papel (CRI/CRA):* perfil de risco (high grade vs. high yield), concentração por devedor e cedente, LTV e liquidez das garantias, atrasos, waivers, reestruturações, marcação a mercado e exposição a IPCA vs. CDI.
  - *FOF / Hedge Fund:* dependência de giro e ganho de capital, dupla camada de taxas, concentração e qualidade dos fundos investidos.
- **Governança, taxas e alinhamento:** taxas de administração, gestão e performance; histórico de emissões e diluição de cotistas (especialmente emissões abaixo do VP); operações com partes relacionadas ou potenciais conflitos de interesse.
- **Preço vs. risco (Valuation):** P/VP atual comparado ao histórico e aos pares do segmento, prêmio de risco frente à NTN-B / CDI e avaliação crítica sobre se o desconto (ou ágio) realmente compensa os riscos encontrados.

## 3. Estrutura da Entrega
Entregue a análise em português claro, direto e sem floreios, nesta ordem:

1. **Veredito crítico:** 1 parágrafo direto classificando a situação atual do fundo (saudável, em alerta, pressionado ou deteriorado) e apontando o fator mais crítico hoje.
2. **Fontes consultadas:** lista objetiva dos 3 relatórios gerenciais (mês/ano), dos principais fatos relevantes (data e assunto) e das notícias de mercado consideradas.
3. **Comparativo dos últimos 3 relatórios:** tabela comparando mês a mês os principais indicadores (resultado/cota, dividendo distribuído, reserva acumulada, vacância ou inadimplência, caixa/alavancagem e P/VP).
4. **Fatos relevantes e notícias de mercado:** o que efetivamente altera a tese do fundo versus o que é apenas ruído.
5. **Pontos fortes comprovados:** apenas o que se sustenta em números verificáveis.
6. **Riscos, fragilidades e red flags (foco principal):** crítica aprofundada sobre sustentabilidade do dividendo, carteira, alavancagem/crédito, governança e incoerências entre narrativa e números.
7. **O que monitorar daqui para frente:** gatilhos objetivos que confirmariam melhora real ou piora da tese nos próximos relatórios.