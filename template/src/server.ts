import { app } from './app';

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Express API listening at http://localhost:${port}`);
  console.log(`Nodox docs available at http://localhost:${port}/__nodox`);
});
