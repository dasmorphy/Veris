import { AppDataSource } from './data-source';

AppDataSource.initialize()
  .then(() => console.log("Oracle conectado!"))
  .catch((err: any) => console.error("Error:", err));

import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import {serve, setup} from 'swagger-ui-express';
import swaggerFile from './swagger_output.json';
import pacienteRoutes from './routes/veris';
import { errorMiddleware } from './middlewares/errorHandler';

const port = 3000
const app = express();
app.use(express.json());

app.use(morgan('dev'));
app.use(cors());

app.use('/api/v1/ui', serve, setup(swaggerFile));
app.use('/', pacienteRoutes);

app.use(errorMiddleware);

app.listen(port);

console.log(`Server is listening on port ${port}`)
