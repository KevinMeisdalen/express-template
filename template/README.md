<div align="center">

# EXPRESS + TSOA STARTER

### Minimal API foundation

`GET /` → Hello World &nbsp;·&nbsp; `GET /docs` → Swagger UI

</div>

This is the runnable application copied by the outer npm package. Express
serves the API, while tsoa generates Express routes and the OpenAPI document
from TypeScript decorators.

## Run it

Run these commands from this `template/` directory:

```bash
npm install
npm run generate
npm run dev
```

`GET /` returns:

```json
{ "message": "Hello World" }
```

Open Swagger UI at <http://localhost:3000/docs>.

## What the folders and files do

| Path | Purpose |
| --- | --- |
| `package.json` | Dependencies and commands for this starter |
| `tsconfig.json` | TypeScript compiler settings |
| `tsoa.json` | Tells tsoa where controllers are and where generated files go |
| `src/` | Application source code |
| `src/app.ts` | Configures Express, Swagger UI, generated routes, and errors |
| `src/server.ts` | Starts the HTTP server |
| `src/controllers/` | Decorated tsoa controllers; add endpoints here |
| `src/controllers/rootController.ts` | The current `GET /` endpoint |
| `src/generated/` | Created by `npm run generate`; contains routes and OpenAPI JSON |
| `dist/` | Compiled output created by `npm run build` |

## Add an endpoint

Create `src/controllers/helloController.ts`. The filename must end in
`Controller.ts` so the `controllerPathGlobs` setting finds it:

```ts
import { Controller, Get, Route, Tags } from 'tsoa';

@Route('hello')
@Tags('hello')
export class HelloController extends Controller {
  @Get()
  public getHello(): { message: string } {
    return { message: 'Hello World' };
  }
}
```

Generate the routes and OpenAPI document, then restart the server:

```bash
npm run generate
npm run dev
```

tsoa creates `GET /hello` in `src/generated/routes.ts` and documents it in
`src/generated/swagger.json`. Do not edit generated files. Typed request
parameters and return values can be placed in a new `src/models/` folder when
the API needs them.
