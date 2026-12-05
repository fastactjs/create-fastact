# FastAct application

A server-side application built with [FastAct](https://fastact.dev) and TypeScript.

## Requirements

- Node.js
- npm

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run start:dev
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run start:dev` | Run the application in development mode with file watching. |
| `npm run build` | Compile the TypeScript source into `dist/`. |
| `npm run start:prod` | Run the compiled application in production mode. Run `npm run build` first. |

To build and run the production version:

```bash
npm run build
npm run start:prod
```

## Project structure

```text
src/
  core/
    core.module.ts
  main.ts
tsconfig.json
tsconfig.build.json
```

The application starts in `src/main.ts`. The starter registers a `GET /health` route on the underlying Fastify instance. Add routes and plugins there, or organize them into modules as the application grows.

## Type checking

Run TypeScript without emitting build files:

```bash
npx tsc --noEmit
```
