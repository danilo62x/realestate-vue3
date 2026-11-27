# Imobiliária / Vue 3

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Portal imobiliário em Vue 3 + Tailwind: busca de imóveis com filtros, página do imóvel (galeria, mapa, comodidades, agendar visita), favoritos, e área do corretor (dashboard com KPIs/gráficos, gestão de imóveis, leads, visitas). i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Busca de imóveis com filtros (tipo, preço, quartos, bairro) + mapa
- Página do imóvel: galeria, specs, comodidades, agendar visita
- Favoritos + cards de corretor
- Área do corretor: dashboard, imóveis, leads, visitas
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Home: Busca + imóveis em destaque
- Listagens: Filtros, grid e mapa
- Imóvel: Galeria, specs, agendar visita
- Dashboard: Imóveis, leads e visitas

## Stack

- Vue 3
- TypeScript
- Vite 6
- Tailwind CSS v4
- Pinia
- Vue Router 4
- ApexCharts
- VeeValidate

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `corretor@imob.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, layout, re, ui
├── composables/
├── data/
├── i18n/  locales
├── lib/
├── router/
├── stores/
├── views/  app, public
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- React 19: https://github.com/danilo62x/realestate-react
- Angular 19: https://github.com/danilo62x/realestate-angular
- Laravel 11: https://github.com/danilo62x/realestate-laravel
- HTML estático: https://github.com/danilo62x/realestate-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
