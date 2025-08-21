import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import authRoutes from './routes/auth.routes.js';
import cartRoutes from './routes/cart.routes.js';
import formRoutes from './routes/form.routes.js';
import productsRoutes from './routes/products.routes.js';

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/form', formRoutes);
app.use('/api/products', productsRoutes);

// Ruta de salud
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'API funcionando correctamente' });
});

// Puerto
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
