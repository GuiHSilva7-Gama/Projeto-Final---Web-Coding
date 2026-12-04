
## TendiTudo — Versão Final e Definitiva
## 1. Problema
Pequenos negócios, comércios locais e estoques que dependem de controles manuais em papel ou planilhas desconectadas sofrem com perdas financeiras, falta de visibilidade em tempo real dos níveis de mercadorias, duplicidade de registros, erros humanos e dificuldade de acessar o sistema rapidamente a partir de dispositivos móveis ou computadores.

## 2. Objetivo
Auxiliar no sistema de estoque e alerta, organizando produtos, mostrando alertas de estoque minimo, normal ou zerado, mostara preços de produtos, produtos cadastrados, etc....
Entregar a versão final, completa e definitiva do sistema web TendiTudo, consolidando 100% dos requisitos de controle de estoque, rastreabilidade de movimentações, indicadores gerenciais em tempo real, total responsividade multiplataforma e persistência de dados local segura para uso prático e autônomo.

## 3. O Projeto em Si
O TendiTudo é uma aplicação web front-end moderna, leve e robusta, desenvolvida sem dependências complexas de backend para garantir facilidade de implantação, alta performance e independência de servidores externos.

Arquitetura e Estrutura de Arquivos
index.html: interface estruturada com marcação semântica, formulários intuitivos e navegação fluida.

style.css: design system responsivo baseado na identidade visual oficial da marca.

script.js: motor lógico completo responsável por validações, manipulação do DOM, regras de negócio de estoque, filtros avançados e persistência de dados.

05-responsividade.svg: guia de referência visual para a adaptação de layouts nos diferentes viewports.

Funcionalidades Completas da Versão Final
Gestão Integral de Produtos: Cadastro completo (código único, nome, categoria, preço unitário, quantidade atual e limite de estoque mínimo), com bloqueio automático de códigos duplicados, além de opções completas de edição e exclusão.

Busca e Filtragem Avançada: Mecanismo de pesquisa rápida por nome ou código e filtro dinâmico por categoria de produtos.

Painel de Indicadores Gerenciais (Dashboard):

Total de itens cadastrados no sistema.

Alerta de produtos com estoque baixo (excluindo os itens totalmente zerados).

Cálculo automático do valor financeiro total investido no estoque.

Sinalização Visual de Status: Classificação em tempo real por cores e badges para estoque Normal, Baixo e Zerado.

Controle de Movimentações (Entradas e Saídas): Registro de fluxo de mercadorias com atualização instantânea e automática do saldo em estoque e histórico cronológico auditável.

Persistência de Dados Robusta: Armazenamento automático via localStorage, garantindo que os dados não sejam perdidos ao recarregar ou fechar o navegador.

Responsividade, Acessibilidade e Identidade Visual
Adaptação Multi-dispositivo: Layout fluidamente responsivo (três colunas de cartões no desktop e visualização em pilha otimizada para tablets e smartphones; tabelas com rolagem horizontal fluida).

Acessibilidade (A11y): Uso rigoroso de labels associados, contrastes validados, estados de foco evidentes e mensagens de feedback claras para leitores de tela.

Identidade Visual:

Azul-marinho (#172B4D)

Azul principal (#2563EB)

Fundo (#F4F6FA)

Verde (#16A34A)

Amarelo (#EAA51A)

Vermelho (#DC2626)

Tipografia principal: Inter (com fallback para Arial).

## 4. Como Executar e Validar a Versão Definitiva
Execução Local
Baixe e extraia todos os arquivos do projeto em uma pasta dedicada no seu computador.

Abra o arquivo principal index.html diretamente em qualquer navegador moderno (Chrome, Firefox, Edge, Safari) ou utilize a extensão Live Server no VS Code.

Cadastre um conjunto diversificado de produtos para popular o painel de indicadores e a tabela.

Simule operações rotineiras registrando entradas e saídas na seção de movimentações.

Feche o navegador ou atualize a página (F5) para certificar-se de que os dados e o histórico persistem corretamente graças ao localStorage.

## 5. Alunos

Alana Andrade Chargas (HTML)
Evelyn Yasmim Pires França (JS)
Gabriel Rian Souza da Silva (CSS)
Guilherme Henrique de Sá Silva (Figma)