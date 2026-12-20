# DG Educação API

API privada da plataforma, construída com Node.js, Express, TypeScript, Prisma e PostgreSQL.

## Configuração local

1. Instale Node.js 20+ e PostgreSQL.
2. Copie `.env.example` para `.env` e configure `DATABASE_URL`, `JWT_SECRET` (mínimo de 32 caracteres) e `CORS_ORIGIN`.
3. Instale dependências e gere o cliente Prisma:

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Para produção, configure a conexão PostgreSQL e segredos no painel do provedor de hospedagem. Aplique mudanças de esquema por migrações revisadas; não use credenciais reais no Git.

## Rotas disponíveis nesta base

- `GET /health`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/activities`
- `POST /api/activities` (professor/administrador)
- `GET /api/students/:studentUserId/grades`
- `POST /api/students/:studentUserId/grades` (professor/administrador)
- `GET /api/calendar`

As rotas protegidas exigem `Authorization: Bearer <token>`.

## Segurança e estado

- Senhas são verificadas com hash bcrypt.
- Sessões têm validade limitada e podem ser revogadas no logout.
- A autorização é verificada no servidor, não apenas na interface.
- Professor tem validação de turma atribuída; responsável depende de vínculo explícito.
- Servidores devem receber permissões específicas antes do uso institucional.
- O esquema ainda precisa de revisão de segurança, testes automatizados, política de retenção, auditoria e configuração do provedor antes de armazenar dados reais de estudantes.

**Importante:** criar estes arquivos não cria por si só um banco hospedado nem contas reais. O serviço PostgreSQL e as variáveis privadas precisam ser provisionados pelo responsável pela implantação. Não use dados pessoais reais de alunos até concluir essa etapa e obter as autorizações necessárias.
