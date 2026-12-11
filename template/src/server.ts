import { app } from './app';

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Express API listening at http://localhost:${port}`);
  console.log(`Swagger UI available at http://localhost:${port}/docs`);
});
