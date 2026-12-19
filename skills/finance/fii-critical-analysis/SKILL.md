---
name: fii-critical-analysis
slug: fii-critical-analysis
category: finance
version: 1.1.0
description: Use quando o usuário pedir para analisar um Fundo Imobiliário (FII) brasileiro de forma imparcial, estritamente factual (proibidas inferências e probabilidades) e muito crítica, com base nos 3 últimos relatórios gerenciais, fatos relevantes recentes e notícias de mercado.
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

Produzir uma análise imparcial, aprofundada, estritamente factual e muito crítica sobre a situação atual de um Fundo Imobiliário (FII) brasileiro, sempre fundamentada nos 3 últimos relatórios gerenciais, nos fatos relevantes mais recentes e em notícias de mercado.

## Regras de Postura e Rigor
- **Somente fatos verificáveis (proibição de inferências e probabilidades):** baseie 100% da análise em fatos, números, datas, cláusulas contratuais e declarações verificáveis nos documentos consultados. É **estritamente proibido** fazer inferências, suposições, estimativas próprias, projeções futuras, atribuição de intenções ou qualquer juízo probabilístico (evite termos como "provavelmente", "tende a", "pode ser que", "há chance de", "sugere que" ou "indica que").
- **Ceticismo factual:** trate o relatório gerencial como material produzido por quem tem interesse comercial. Confronte declarações da gestora exclusivamente com os números e fatos objetivos dos relatórios, fatos relevantes e notícias, apontando divergências concretas sem presumir intenção.
- **Imparcialidade com rigor:** apresente pontos fortes e fragilidades somente quando comprovados por fatos verificáveis, dando foco principal a riscos documentados, fragilidades numéricas, conflitos de interesse explícitos em regulamento/documentos e sinais objetivos de alerta (red flags).
- **Zero invenção de dados:** cite sempre a fonte e a data/competência de cada dado (ex.: `RG Out/2026`, `Fato Relevante 14/11/2026`). Se algum dos 3 relatórios gerenciais ou um indicador relevante não estiver publicado ou acessível, declare explicitamente a lacuna ("não informado" / "não acessível") sem estimar nem preencher.
- **Sem recomendação de investimento:** entregue diagnóstico estritamente factual, nunca ordem de compra ou venda nem opinião sobre o que a cota "vale" ou "fará".

## 1. Coleta Obrigatória das 3 Bases
Antes de redigir a análise, identifique o ticker, CNPJ, segmento (tijolo, papel/CRI, FOF, híbrido, hedge fund ou Fiagro), gestora e administradora, e colete obrigatoriamente:
1. **Os 3 últimos relatórios gerenciais mensais:** busque no site da gestora, Fundos.NET (B3/CVM), portais de FIIs ou arquivos fornecidos pelo usuário. Leia os 3 para comparar a evolução mês a mês — nunca se baseie apenas no último.
2. **Os fatos relevantes e comunicados ao mercado mais recentes:** consulte os eventos dos últimos 6 a 12 meses no Fundos.NET/CVM, priorizando emissões de cotas (especialmente preço frente ao VP), inadimplências, renegociações, rescisões de contratos, compras/vendas de ativos, alavancagem, assembleias e mudanças de gestão/administração.
3. **Notícias de mercado recentes:** pesquise cobertura factual recente sobre o fundo, a gestora, principais inquilinos ou devedores (no caso de CRIs), dados do setor e indicadores macro vigentes (Selic, IPCA, taxas da NTN-B e vacância setorial publicada).

## 2. Eixos Obrigatórios de Análise Crítica (Baseados Apenas em Fatos)
Confronte os dados verificáveis das 3 bases nos pontos abaixo, adaptando ao segmento do fundo:

- **Evolução nos últimos 3 meses vs. discurso da gestora:** compare mês a mês resultado caixa, vacância, inadimplência, reservas, caixa e dívida. Liste divergências objetivas entre declarações textuais da gestora e os números publicados nos 3 relatórios.
- **Composição e cobertura dos rendimentos (Dividend Yield):** compare o resultado operacional/caixa gerado por cota com o dividendo efetivamente distribuído e a variação das reservas acumuladas nos últimos 3 meses. Separe resultado recorrente de eventos não recorrentes (vendas de ativos, multas, ganhos de capital, uso de reservas) com base no que está publicado; se o relatório não discriminar o recorrente do não recorrente, registre essa omissão como fato.
- **Qualidade e exposição da carteira:**
  - *Tijolo:* evolução da vacância física e financeira, concentração por inquilino e receita, cronograma publicado de vencimentos e revisionais, proporção de contratos típicos vs. atípicos, capex/obras contratadas e alavancagem (saldo, indexador, custo, vencimentos e compromissos de aquisição).
  - *Papel (CRI/CRA):* classificação de risco divulgada, concentração por devedor e cedente, LTV e garantias descritas nos documentos, atrasos, waivers, reestruturações, marcação a mercado e exposição a IPCA vs. CDI.
  - *FOF / Hedge Fund:* giro realizado, participação de ganho de capital no resultado, dupla camada de taxas prevista em regulamento e composição dos fundos investidos.
- **Governança, taxas e alinhamento:** taxas de administração, gestão e performance previstas em regulamento; histórico factual de emissões (preço de emissão vs. VP na data, volume, forma de integralização e diluição ocorrida); operações com partes relacionadas e cláusulas de remuneração ligadas à gestora.
- **Métricas de mercado vs. referências vigentes:** compare objetivamente P/VP atual, cotação, dividend yield distribuído e yield sobre o VP com as taxas vigentes da NTN-B e do CDI na data da análise, sem fazer projeções de preço ou juízos subjetivos.

## 3. Estrutura da Entrega
Entregue a análise em português claro, direto, estritamente factual e sem floreios, nesta ordem:

1. **Resumo crítico factual:** 1 parágrafo direto resumindo a situação atual do fundo exclusivamente com os fatos e números mais críticos apurados nos documentos (sem inferências nem previsões).
2. **Fontes consultadas:** lista objetiva dos 3 relatórios gerenciais (competência mês/ano e link), dos principais fatos relevantes (data, assunto e link) e das notícias/dados de mercado usados (data, veículo e link).
3. **Comparativo dos últimos 3 relatórios:** tabela comparando mês a mês os principais indicadores verificados (resultado/cota, dividendo distribuído, cobertura do dividendo, reserva acumulada, vacância ou inadimplência, caixa/alavancagem, cota e P/VP).
4. **Fatos relevantes e notícias de mercado:** fatos documentados com impacto direto na estrutura, carteira, caixa ou cotistas do fundo, separados de eventos meramente operacionais ou cadastrais.
5. **Pontos fortes comprovados:** apenas dados positivos verificáveis diretamente nos documentos.
6. **Riscos documentados, fragilidades e red flags (foco principal):** exposição dura e estritamente factual de vulnerabilidades em cobertura do dividendo, caixa, alavancagem/crédito, concentração, diluição, governança/taxas e contradições verificáveis entre discurso e números.
7. **Indicadores e eventos objetivos a acompanhar:** lista de métricas concretas e eventos já contratados ou anunciados nos documentos para checar nos próximos relatórios (sem cenários hipotéticos nem probabilidades).