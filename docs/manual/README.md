# Manual do Helianto Condominium

> **Status:** produto em desenvolvimento. GA público da v1.0.0 previsto para **29/12/2029**.
> Este manual descreve o comportamento **previsto** da aplicação e a avaliação dos templates de infraestrutura publicados hoje — não há release do aplicativo.

## Objetivo do Manual

Este manual apresenta as diretrizes previstas de implantação, configuração técnica e conformidade de dados do Helianto Condominium.

## Escopo

O documento cobre:
1. Visão geral do produto e da stack.
2. Templates de infraestrutura (Docker Compose, Caddy e Nginx) para avaliação técnica.
3. Diretrizes de proteção de dados (LGPD e PrivacyGuard).
4. Arquitetura de isolamento multi-tenant no PostgreSQL (modo hospedado, previsto).

## Visão Geral do Produto

O Helianto Condominium está sendo desenhado como gestão condominial local-first — roda no computador da administração — com foco em soberania de dados e integridade financeira; o modo hospedado (SaaS) fica para a evolução prevista por volta de 2031. O objetivo é gerenciar unidades, juros de mora pro rata die, multas por atraso de cotas (Código Civil brasileiro) e emissão de cobranças via BolePix (Pix + boleto híbrido) sem intermediários.

Base técnica:
1. Java 25 (LTS) e Spring Boot 4.0.6.
2. SQLite no plano local-first (previsto) e PostgreSQL no modo hospedado, com isolamento de tenant por contexto explícito.
3. API-first com interface web responsiva em React.
4. Deploy autônomo baseado em Docker Compose.

## Referências do Manual

1. [Avaliação da infraestrutura](instalacao.md)
2. [Proteção de Dados](protecao-dados.md)
3. [Isolamento Multi-Tenant](isolamento-tenancy.md)

## Segurança e Qualidade

- **Testes:** portão de build do JaCoCo exige cobertura de linha mínima de 45% (`caracore-platform/pom.xml:40`) — medida no repositório de desenvolvimento em 30/12/2026.
- **Validação:** análises estáticas de segurança em andamento; resultados serão publicados quando concluídos.

## Situação Atual

1. **Fase:** em desenvolvimento (pré-GA).
2. **Release do aplicativo:** nenhuma publicada; v1.0.0 prevista para 29/12/2029.
3. **Disponível hoje:** templates de infraestrutura para avaliação técnica.
4. **Roadmap:** https://www.caracore.com.br/planning.html.
