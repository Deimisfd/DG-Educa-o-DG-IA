import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../server.js';
import { allowRoles, requireAuth } from '../middleware/auth.js';

export const schoolRouter = Router();
schoolRouter.use(requireAuth);

async function studentCanSee(userId: string, studentUserId: string) {
  if (userId === studentUserId) return true;
      const guardian = await prisma.guardianProfile.findUnique({
        where: { userId: user.id },
        include: {
          students: {
            include: {
              student: {
                include: {
                  enrollments: {
                    include: {
                      schoolClass: {
                        include: { activities: true }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      });
        where: { userId: user.id },
        include: {
          students: {
            include: {
              student: {
                include: {
                  enrollments: {
                    include: {
                      schoolClass: { include: { activities: true } }
                    }
                  }
                }
              }
            }
          }
        }
      });
  if (guardian?.students.some((link) => link.student.userId === studentUserId)) return true;
  const teacher = await prisma.teacherProfile.findUnique({ where: { userId }, include: { classes: { include: { students: { include: { student: true } } } } } });
  if (teacher?.classes.some((schoolClass) => schoolClass.students.some((enrollment) => enrollment.student.userId === studentUserId))) return true;
  return false;
}

schoolRouter.get('/activities', async (req, res, next) => {
  try {
    const user = req.authUser!;
    if (user.role === 'ADMIN') {
      const activities = await prisma.activity.findMany({ include: { schoolClass: true }, orderBy: { createdAt: 'desc' } });
      return res.json({ activities });
    }
    if (user.role === 'STAFF') {
      const staff = await prisma.staffProfile.findUnique({ where: { userId: user.id } });
      if (!staff?.permissions.includes('activities:read')) return res.status(403).json({ error: 'Permissão activities:read necessária.' });
      const activities = await prisma.activity.findMany({ include: { schoolClass: true }, orderBy: { createdAt: 'desc' } });
      return res.json({ activities });
    }
    if (user.role === 'TEACHER') {
      const teacher = await prisma.teacherProfile.findUnique({ where: { userId: user.id }, include: { classes: { include: { activities: true } } } });
      return res.json({ activities: teacher?.classes.flatMap((c) => c.activities) ?? [] });
    }
    const profile = user.role === 'STUDENT'
      ? await prisma.studentProfile.findUnique({ where: { userId: user.id }, include: { enrollments: { include: { schoolClass: { include: { activities: true } } } } } })
      : null;
    if (profile) return res.json({ activities: profile.enrollments.flatMap((e) => e.schoolClass.activities.filter((a) => a.status === 'PUBLISHED')) });
    if (user.role === 'GUARDIAN') {
      const guardian = await prisma.guardianProfile.findUnique({ where: { userId: user.id }, include: { students: { include: { student: { include: { enrollments: { include: { schoolClass: { include: { activities: true } } } } } } } } });
      const activities = guardian?.students.flatMap((l) => l.student.enrollments.flatMap((e) => e.schoolClass.activities.filter((a) => a.status === 'PUBLISHED'))) ?? [];
      return res.json({ activities });
    }
    return res.json({ activities: [] });
  } catch (error) { next(error); }
});

schoolRouter.post('/activities', allowRoles('TEACHER', 'ADMIN'), async (req, res, next) => {
  try {
    const parsed = z.object({ title: z.string().min(1).max(160), description: z.string().max(10000), classId: z.string(), dueAt: z.string().datetime().optional(), publish: z.boolean().optional() }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Dados da atividade inválidos.' });
    const user = req.authUser!;
    if (user.role === 'TEACHER') {
      const teacher = await prisma.teacherProfile.findUnique({ where: { userId: user.id }, include: { classes: { select: { id: true } } } });
      if (!teacher?.classes.some((c) => c.id === parsed.data.classId)) return res.status(403).json({ error: 'Turma não atribuída a este professor.' });
    }
    const activity = await prisma.activity.create({ data: { title: parsed.data.title, description: parsed.data.description, classId: parsed.data.classId, authorId: user.id, dueAt: parsed.data.dueAt ? new Date(parsed.data.dueAt) : null, status: parsed.data.publish ? 'PUBLISHED' : 'DRAFT' } });
    return res.status(201).json({ activity });
  } catch (error) { next(error); }
});

schoolRouter.get('/students/:studentUserId/grades', async (req, res, next) => {
  try {
    const user = req.authUser!;
    const studentUserId = req.params.studentUserId;
    if (user.role === 'STAFF') {
      const staff = await prisma.staffProfile.findUnique({ where: { userId: user.id } });
      if (!staff?.permissions.includes('grades:read')) return res.status(403).json({ error: 'Permissão grades:read necessária.' });
    } else if (user.role !== 'ADMIN' && !(await studentCanSee(user.id, studentUserId))) return res.status(403).json({ error: 'Você não tem acesso às notas deste aluno.' });
    const grades = await prisma.grade.findMany({ where: { studentUserId }, orderBy: { createdAt: 'desc' } });
    return res.json({ grades });
  } catch (error) { next(error); }
});

schoolRouter.post('/students/:studentUserId/grades', allowRoles('TEACHER', 'ADMIN'), async (req, res, next) => {
  try {
    const parsed = z.object({ subject: z.string().min(1).max(100), value: z.number().min(0).max(10), note: z.string().max(2000).optional() }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Dados da nota inválidos.' });
    const studentUserId = req.params.studentUserId;
    const user = req.authUser!;
    if (user.role === 'TEACHER' && !(await studentCanSee(user.id, studentUserId))) return res.status(403).json({ error: 'Aluno fora das turmas atribuídas.' });
    const grade = await prisma.grade.create({ data: { studentUserId, authorId: user.id, subject: parsed.data.subject, value: parsed.data.value, note: parsed.data.note } });
    return res.status(201).json({ grade });
  } catch (error) { next(error); }
});

schoolRouter.get('/calendar', async (req, res, next) => {
  try {
    const user = req.authUser!;
    if (user.role === 'ADMIN') {
      const events = await prisma.schoolEvent.findMany({ orderBy: { startsAt: 'asc' } });
      return res.json({ events });
    }
    if (user.role === 'STAFF') {
      const staff = await prisma.staffProfile.findUnique({ where: { userId: user.id } });
      if (!staff?.permissions.includes('calendar:read')) return res.status(403).json({ error: 'Permissão calendar:read necessária.' });
      const events = await prisma.schoolEvent.findMany({ orderBy: { startsAt: 'asc' } });
      return res.json({ events });
    }
    const classIds = user.role === 'TEACHER'
      ? (await prisma.teacherProfile.findUnique({ where: { userId: user.id }, include: { classes: true } }))?.classes.map((c) => c.id) ?? []
      : user.role === 'STUDENT'
        ? (await prisma.studentProfile.findUnique({ where: { userId: user.id }, include: { enrollments: true } }))?.enrollments.map((e) => e.classId) ?? []
        : [];
    const events = await prisma.schoolEvent.findMany({ where: { OR: [{ classId: null }, { classId: { in: classIds } }] }, orderBy: { startsAt: 'asc' } });
    return res.json({ events });
  } catch (error) { next(error); }
});
