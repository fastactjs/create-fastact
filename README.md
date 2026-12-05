
# Project Title

A brief description of what this project does and who it's for

# Create FastAct

Scaffold a FastAct server application with TypeScript and Fastify.

## Requirements

- Node.js 22 or later
- npm

## Create an application

```bash
npm create fastact@latest my-app
```

Or run the CLI with `npx`:

```bash
npx create-fastact@latest my-app
```

Omit the project name to enter it in the interactive prompt:

```bash
npm create fastact@latest
```

```bash
# bun
bun create hono@latest
```

The CLI asks for a project name and runtime. The Node.js template is available; the Bun template is not included yet.

## Run the application

```bash
cd my-app
npm install
npm run start:dev
```

The starter app registers a `GET /health` endpoint on the underlying Fastify instance.

## Generated project scripts

| Command | Description |
| --- | --- |
| `npm run start:dev` | Run the app in development mode with file watching. |
| `npm run build` | Compile TypeScript into `dist/`. |

## Build this CLI from source

This repository uses Bun to build the executable. Install Bun in addition to Node.js and npm:

```bash
npm install
npm run build
```