import express from 'express'
import productRoutes from './routes/productRoutes.js';
import { notFound,errorHandler } from './middleware/error.js';
import cors from 'cors'

const app=express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));


app.use('/api/products/',productRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;