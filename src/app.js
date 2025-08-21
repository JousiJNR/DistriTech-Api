import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import usersRoutes from './routes/users.routes.js';
import formRoutes from './routes/form.routes.js';
import cartRoutes from './routes/cart.routes.js';
import productsRoutes from './routes/products.routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/form', formRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/products', productsRoutes);

app.get('/api/health', (_, res) => {
  console.log("Entró al endpoint /api/health");
  res.json({ ok: true });
});

export default app;
