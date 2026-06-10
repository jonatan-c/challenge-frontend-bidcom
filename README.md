# Bidcom — Challenge Frontend

Listado y búsqueda de productos para Bidcom, construido con **Next.js 16 (App Router)**, **React 19**, **Tailwind v4** y **TypeScript**.

## Demo en vivo

> _Demo_: [https://challenge-frontend-bidcom.vercel.app/](https://challenge-frontend-bidcom.vercel.app/)

## Preview

![Preview de la aplicación Bidcom](./public/demo.png)

## Cómo levantar el proyecto

Requisitos: **Node.js 20+** y **npm 10+**.

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el browser.

### Build de producción

```bash
npm run build
npm run start
```

## Stack

| Categoría | Herramienta |
| --- | --- |
| Framework | Next.js 16.2.7 (App Router) |
| UI | React 19, Tailwind v4 |
| Lenguaje | TypeScript 5 |
| Validación | Zod |
| Tests | Vitest + Testing Library |
| Design System | Storybook 10 |
| Datos | [DummyJSON](https://dummyjson.com/docs/products#products-all) |

## Scripts

```bash
npm run dev              # dev server
npm run test             # vitest (unit + integración)
npm run test:coverage    # vitest con reporte de coverage
npm run storybook        # storybook en :6006
```

