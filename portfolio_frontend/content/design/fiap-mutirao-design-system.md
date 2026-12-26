---
titulo: Mutirão Design System - Citizen Tech, FIAP
subtitulo: Sistema de design autoral no Figma, acessível, multi-tema e responsivo, criado para unificar as 14 interfaces do projeto Mutirão.
tipo: Desafio
formato: Design System
contexto: FIAP · Global Solution · Ctrl + People
papel: Design autoral no Figma
ano: 2026
skills: [Design System, CSS Tokens, WCAG]
site: https://mutirao-ctrlpeople-citizen-tech-26.vercel.app/
codigo: https://github.com/mewmewdevart/CitizenTechFIAPChallenge
capa: Capa do Design System do Mutirão com mascote da comunidade, seleção em estilo Figma e pilares de Design System, Responsividade, Acessibilidade e Chatbot
---

## Sobre

Sistema de design e identidade visual desenvolvido para o Mutirão (Global Solution 2026 da FIAP, desafio Citizen Tech), estruturado em tokens CSS semânticos (variaveis.css) para cores de marca, superfícies, estados de alerta, tipografia, espaçamentos, raios de borda e camadas de elevação.

A arquitetura visual suporta troca dinâmica entre três temas completos: Neutro (Inter), Acolhedor (Onest, Gloock e Gochi Hand com bordas e sombras marcadas) e Alto Contraste, mantendo consistência em componentes reutilizáveis (componentes.css), ilustrações em CSS puro e diretrizes WCAG 2.2 / ABNT NBR 17225:2025.

## Problema

14 telas feitas por uma equipe precisavam parecer um produto só, e continuar legíveis para quem precisa de mais contraste, letras maiores ou menos movimento.

## Decisões

### Tokens semânticos antes dos componentes

Cores, superfícies, alertas, tipografia, espaçamentos, raios e elevação definidos como CSS Custom Properties em variaveis.css. Trocar de tema é trocar só os valores.

### Duas identidades e uma camada de contraste

Neutro (Inter, azul #4B5DA9) para quem quer uma interface discreta; Acolhedor (Onest, Gloock e Gochi Hand, verde #146A3A, neobrutalismo suave) para uma experiência mais calorosa.

- Um único tema com variações de cor

Alto Contraste como camada que se sobrepõe aos dois temas: fundo preto, texto branco e foco em amarelo #FFE600.

### Controles fáceis de tocar

Mínimo de 44px em botões, cartões, avisos e controles do porta-remédios, com foco sempre visível.

## Destaques

- Tokens semânticos em CSS Custom Properties com suporte simultâneo aos temas Neutro, Acolhedor e Alto Contraste.
- Componentes padronizados (botões, cartões, modais, avisos semânticos, mural de post-its e porta-remédios) com alvo de toque mínimo de 44px.
- Diretrizes integradas de responsividade, ajustes de leitura (80%–140%), foco visível e interface do assistente PontoBOT.

## Resultados

- **3** temas: Neutro, Acolhedor e Alto Contraste
- **14** telas cobertas pelo sistema
- **44px** alvo de toque mínimo
- **80–140%** ajuste de tamanho de fonte

## Galeria

![Capa do Design System do Mutirão com mascote da comunidade, seleção em estilo Figma e pilares de Design System, Responsividade, Acessibilidade e Chatbot](capa.webp)

![Painel Ajustes de leitura do Mutirão com tamanho do texto, alto contraste, destaque de links e redução de animações](hover.webp)
