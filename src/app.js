import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import {errorsHandler , notFoundErrorHandler} from './handlers/index.js';
import { NODE_ENV } from './config/environments.conf.js';


const app = express();

app.use(express.json());
app.use(cors());

if(NODE_ENV === 'development') app.use(morgan('dev'));


app.use(notFoundErrorHandler);
app.use(errorsHandler);

export default app;