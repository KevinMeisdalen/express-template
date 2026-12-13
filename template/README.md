<div align="center">

# EXPRESS + NODOX STARTER

### Minimal API foundation

GET / -> Hello World · GET /__nodox -> Live docs

</div>

This is the runnable application copied by the outer npm package. Express
serves the API, while nodox automatically discovers routes and serves live API
docs without decorators or code generation.

## Run it

Run these commands from this `template/` directory:

```bash
npm install
npm run dev
```

`GET /` returns:

```json
{ "message": "Hello World" }
```

Open nodox docs at <http://localhost:3000/__nodox>.

## What the folders and files do

| Path | Purpose |
| --- | --- |
| `package.json` | Dependencies and commands for this starter |
| `tsconfig.json` | TypeScript compiler settings |
| `src/` | Application source code |
| `src/app.ts` | Configures Express, nodox docs middleware, routes, and errors |
| `src/server.ts` | Starts the HTTP server |
| `src/controllers/` | Route modules; add endpoints here |
| `src/controllers/rootController.ts` | The current `GET /` endpoint |
| `dist/` | Compiled output created by `npm run build` |

## Add an endpoint

Create `src/controllers/helloController.ts`:

```ts
import { Router } from 'express';

export const helloRouter = Router();

helloRouter.get('/hello', (_request, response) => {
  response.json({ message: 'Hello World' });
});
```

Import and register it in `src/app.ts`, then restart the server:

```bash
npm run dev
```

nodox will automatically discover the route and show it in the docs UI at
`/__nodox`. You can also export live OpenAPI files while the server is running:

```bash
npm run docs:export
```
