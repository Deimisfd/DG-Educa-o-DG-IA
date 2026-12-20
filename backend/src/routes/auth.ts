import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomBytes, createHash } from 'node:crypto';
import { z } from 'zod';
import { prisma } from '../server.js';
import { requireAuth } from '../middleware/auth.js';

export const authRouter = Router();
const loginSchema = z.object({ identifier: z.string().trim().min(1).max(500), role: z.enum(['STUDENT','TEACHER','STAFF','ADMIN','GUARDIAN']), password: z.string().min(1).max(200) });

authRouter.post('/login', async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Informe o identificador e a senha.' });
    const user = await prisma.user.findUnique({ where: { role_loginIdentifier: { role: parsed.data.role, loginIdentifier: parsed.data.identifier } } });
    if (!user || !user.active || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
      return res.status(503).json({ error: 'Autenticação ainda não configurada no servidor.' });
    }
    const sessionId = randomBytes(24).toString('hex');
    const rawSession = randomBytes(32).toString('hex');
    const tokenHash = createHash('sha256').update(rawSession).digest('hex');
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);
    await prisma.session.create({ data: { id: sessionId, tokenHash, userId: user.id, expiresAt } });
    const token = jwt.sign({ sub: user.id, sessionId, sid: rawSession }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.json({ token, expiresAt, user: { id: user.id, name: user.name, email: user.email, ra: user.ra, loginIdentifier: user.loginIdentifier, role: user.role } });
  } catch (error) { next(error); }
});

authRouter.post('/logout', requireAuth, async (req, res, next) => {
  try {
    const auth = req.headers.authorization?.slice(7) ?? '';
    const payload = jwt.verify(auth, process.env.JWT_SECRET!) as { sessionId: string };
    await prisma.session.deleteMany({ where: { id: payload.sessionId, userId: req.authUser!.id } });
    return res.status(204).send();
  } catch (error) { next(error); }
});

authRouter.get('/me', requireAuth, (req, res) => res.json({ user: req.authUser }));
