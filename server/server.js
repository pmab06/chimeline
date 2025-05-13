// Imports
import express from 'express'
// import path from 'path'
import router from './routes.js'
import cors from 'cors'
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Variables
const app = express();
const port = process.env.PORT;
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Uses
app.use(cors());
app.use(express.json());
app.use(router)
// Serve arquivos estáticos do diretório build do React
// app.use(express.static(path.join(__dirname, '../client/src')));


app.listen(port, () => {
    console.log(`Express: Hi! Server running on port ${port}`);
});