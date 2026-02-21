import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';

const _filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(_filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'frontend')));

// Routes
app.use('/users', userRoutes);

app.listen(3000, () => {
  console.log('servidor en ejecución en http://localhost:3000');
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});