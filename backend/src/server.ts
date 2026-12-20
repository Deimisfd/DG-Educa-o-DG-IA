import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { PrismaClient } from '@prisma/client';
import { authRouter } from './routes/auth.js';
import { schoolRouter } from './routes/school.js';

const app = express();
export const prisma = new PrismaClient();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',').map((s) => s.trim()) ?? false,
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'Aura Script API' }));
app.use('/api/auth', authRouter);
app.use('/api', schoolRouter);

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ error: 'Erro interno do servidor.' });
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`Aura Script API listening on :${port}`));

process.on('SIGINT', async () => { await prisma.$disconnect(); process.exit(0); });
process.on('SIGTERM', async () => { await prisma.$disconnect(); process.exit(0); });
