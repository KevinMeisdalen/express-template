import express, { type NextFunction, type Request, type Response } from 'express';
import swaggerUi from 'swagger-ui-express';
import { ValidateError } from 'tsoa';
import swaggerDocument from './generated/swagger.json';
import { RegisterRoutes } from './generated/routes';

export const app = express();

app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
RegisterRoutes(app);

app.use((error: unknown, request: Request, response: Response, next: NextFunction) => {
  if (error instanceof ValidateError) {
    response.status(422).json({
      message: 'Validation failed',
      details: error.fields,
    });
    return;
  }

  if (error instanceof Error) {
    response.status(500).json({ message: 'Internal server error' });
    return;
  }

  next();
});
