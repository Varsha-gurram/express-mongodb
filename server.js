import dotenv from 'dotenv';
import app from './src/app.js';
import connectDB from './src/config/db.js';

dotenv.config();
connectDB();
const PORT = process.env.PORT || 3000;
async function startServer() {
    try {
        app.listen(PORT, () => {
            console.log(`Server : http://localhost:${PORT} `);
        });
    } catch (error) {
        console.error('Error starting server:', error);
        process.exit(1);
    }
}

startServer();