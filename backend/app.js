import express from 'express';
import cors from 'cors';
import noteRoutes from './routes/noteRoutes.js';

const app = express();

// Configuraciones
app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

// Rutas
app.use('/api/notes', noteRoutes);

export default app;
