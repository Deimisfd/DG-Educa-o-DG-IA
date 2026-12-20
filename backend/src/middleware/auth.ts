import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { createHash } from 'node:crypto';
import { prisma } from '../server.js';
import type { Role } from '@prisma/client';

export type AuthUser = { id: string; role: Role; name: string; email: string; ra: string | null; loginIdentifier: string };
declare global { namespace Express { interface Request { authUser?: AuthUser } } }

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token || !process.env.JWT_SECRET) return res.status(401).json({ error: 'Autenticação necessária.' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET) as { sub: string; sessionId: string; sid: string };
    const tokenHash = createHash('sha256').update(payload.sid).digest('hex');
    prisma.session.findFirst({ where: { id: payload.sessionId, userId: payload.sub, tokenHash, expiresAt: { gt: new Date() } } })
      .then(async (session) => {
        if (!session) return res.status(401).json({ error: 'Sessão expirada.' });
        const user = await prisma.user.findUnique({ where: { id: payload.sub } });
        if (!user || !user.active) return res.status(401).json({ error: 'Conta indisponível.' });
        req.authUser = { id: user.id, role: user.role, name: user.name, email: user.email, ra: user.ra, loginIdentifier: user.loginIdentifier };
        next();
      }).catch(next);
  } catch {
    return res.status(401).json({ error: 'Token inválido ou expirado.' });
  }
}

export function allowRoles(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.authUser || !roles.includes(req.authUser.role)) return res.status(403).json({ error: 'Acesso não autorizado.' });
    next();
  };
}
