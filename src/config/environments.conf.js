import {config} from 'dotenv'

config();

const PORT = process.env.PORT ?? 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const MONGODB_URI = process.env.MONGODB_URI || '';

export {
    PORT,
    NODE_ENV,
    MONGODB_URI
}