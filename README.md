# Nutricionista Dra. Rejane Gobetti Cardoso — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Dra. Rejane Gobetti Cardoso**, nutricionista com atuação em Iridologia em Canoas/RS, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (mesma estrutura, classes e fontes Newsreader + DM Sans), com a paleta da identidade visual dela (verde `#63BF6A` sobre branco clínico).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Bio (Instagram e bio.site): "Há mais de 40 anos ajudando a melhorar sua qualidade de vida através da iridologia e da nutrição."
- Google Meu Negócio: endereço, telefone, nota 4,9 e acessibilidade
- Facebook: áreas de atuação, e-mail e recomendações de pacientes (100% · 28 avaliações)

## Pendências antes da publicação definitiva

- Confirmar o número do CRN com a profissional (campo `crn` em `src/data/site.ts`).
- Confirmar dias e horários de atendimento.
- Enviar mais fotos (consultório, fachada) se quiser ampliar a galeria.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
