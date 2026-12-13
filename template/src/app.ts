import express, { type NextFunction, type Request, type Response } from 'express';
import nodox from 'nodox-cli';

export const app = express();

app.use(express.json());
app.use(
  nodox(app, {
    info: {
      title: 'Express API',
      version: '1.0.0',
      description: 'Minimal Express API with live docs powered by nodox',
    },
  })
);
app.get('/', (_request, response) => {
  response.json({ message: 'Hello World' });
});

app.use((error: unknown, request: Request, response: Response, next: NextFunction) => {
  if (error instanceof Error) {
    response.status(500).json({ message: 'Internal server error' });
    return;
  }

  next();
});
