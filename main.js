import app from './src/app.js';
import connectDB from './src/config/connectDB.conf.js';
import { PORT } from './src/config/environments.conf.js';


app.listen(PORT, () => {
    console.log(`[INFO] Server listening on port ${PORT}`);
});

connectDB()