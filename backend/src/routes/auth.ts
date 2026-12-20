import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomBytes, createHash } from 'node:crypto';
import { z } from 'zod';
import { prisma } from '../server.js';
import { requireAuth } from '../middleware/auth.js';

export const authRouter = Router();

// RA/RG podem chegar com pontuação, espaços ou letras (ex.: dígito X).
// A normalização remove apenas separadores; preserva zeros à esquerda e letras.
function normalizeIdentifier(value: string) {
  return value.normalize('NFKC').trim().toUpperCase().replace(/[.\-\/\s]/g, '');
}

const loginSchema = z.object({
  identifier: z.string().trim().min(1).max(500),
  role: z.enum(['STUDENT', 'TEACHER', 'STAFF', 'ADMIN', 'GUARDIAN']),
  // A UF é obrigatória e limitada às 27 siglas oficiais; não substitui a conferência cadastral do documento.

  stateUf: z.enum(['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO']),
  password: z.string().min(1).max(200)
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Informe o identificador, o perfil e a senha.' });

    const normalizedInput = normalizeIdentifier(parsed.data.identifier);
    if (!normalizedInput) return res.status(400).json({ error: 'Informe um RA ou RG válido.' });

    // Primeiro localiza a conta sem filtrar o perfil. Assim é possível distinguir
    // senha/identificador incorretos de um perfil selecionado incorretamente.
    // A autenticação continua exigindo conta ativa e senha válida.
    const candidates = await prisma.user.findMany({
      where: { active: true },
      select: {
        id: true, name: true, email: true, ra: true,
        loginIdentifier: true, passwordHash: true, role: true,
        student: { select: { registrationCode: true } }
      }
    });
    const matches = candidates.filter(user =>
      normalizeIdentifier(user.loginIdentifier) === normalizedInput ||
      (user.ra !== null && normalizeIdentifier(user.ra) === normalizedInput) ||
      (user.student?.registrationCode != null && normalizeIdentifier(user.student.registrationCode) === normalizedInput)
    );

    if (matches.length > 1) {
      return res.status(409).json({ error: 'Identificador duplicado nos cadastros. A instituição precisa revisar os registros antes do acesso.' });
    }
    const user = matches[0];
    // Não revela se o identificador existe quando a senha está incorreta.
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      return res.status(401).json({ error: 'Dados incorretos. Confira o RA/RG, o dígito e a senha e tente novamente.' });
    }
    if (user.role !== parsed.data.role) {
      const profileLabels: Record<string, string> = {
        STUDENT: 'Estudante', TEACHER: 'Professor', GUARDIAN: 'Responsável',
        STAFF: 'Gestor', ADMIN: 'Administrador'
      };
      return res.status(403).json({
        error: `Esta conta está cadastrada como ${profileLabels[user.role] ?? 'outro perfil'}. Selecione o perfil correspondente.`
      });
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

    return res.json({
      token,
      expiresAt,
      user: {
        id: user.id, name: user.name, email: user.email, ra: user.ra,
        loginIdentifier: user.loginIdentifier, role: user.role
      }
    });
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
