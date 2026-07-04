# Venlare

Landing page da Venlare convertida de HTML estático para React + Vite + TypeScript, com estilização em Tailwind CSS v4.

## Stack

- React 19
- Vite 8
- TypeScript
- Tailwind CSS v4
- Vitest + Testing Library

## Estrutura

```txt
src/
  components/
    common/      # componentes reutilizáveis
    layout/      # navegação e rodapé
    sections/    # seções da landing page
  data/          # conteúdo e links da página
  styles/        # entrada global do Tailwind
  test/          # setup dos testes
```

O HTML original foi preservado em `legacy/venlare-original.html`.

## Como rodar

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev      # servidor local
npm run build    # build de produção
npm run preview  # preview do build
npm test         # smoke test da landing
```
