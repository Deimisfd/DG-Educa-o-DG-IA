# Aura Script API

API do Aura Script, construída com Node.js, Express, TypeScript, Prisma e PostgreSQL.

## Configuração local

1. Instale Node.js 20+ e PostgreSQL.
2. Copie `.env.example` para `.env`.
3. Configure `DATABASE_URL`, `JWT_SECRET` (com pelo menos 32 caracteres) e `CORS_ORIGIN`.
4. Instale dependências e gere o cliente Prisma:

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Para produção, configure os valores privados no provedor de hospedagem. Revise o esquema e use migrações controladas antes de aplicar mudanças em um banco com dados existentes. Não publique credenciais no Git.

## Rotas implementadas nesta versão

| Método | Rota | Finalidade |
|---|---|---|
| GET | `/health` | Verificação básica da API |
| POST | `/api/auth/login` | Login por identificador, perfil e senha |
| POST | `/api/auth/logout` | Revogação da sessão atual |
| GET | `/api/auth/me` | Consulta do usuário autenticado |
| GET | `/api/activities` | Consulta de atividades conforme permissões |
| POST | `/api/activities` | Criação de atividade por professor ou administrador |
| GET | `/api/students/:studentUserId/grades` | Consulta de notas com verificação de acesso |
| POST | `/api/students/:studentUserId/grades` | Registro de nota por professor ou administrador |
| GET | `/api/calendar` | Consulta de eventos do calendário |

As rotas protegidas exigem `Authorization: Bearer <token>`.

## Identificadores e perfis

A interface solicita RA para estudante e RG para professor, responsável, gestor e administrador. A API recebe `identifier`, `role` e `password`. A busca é sempre limitada ao perfil informado: `STUDENT`, `TEACHER`, `GUARDIAN`, `STAFF` ou `ADMIN`.

A comparação do identificador normaliza letras para maiúsculas e remove espaços, pontos, hífens e barras. Zeros à esquerda e letras (inclusive dígito `X`) são preservados. Para estudantes, a API procura o RA nos campos `User.ra`, `StudentProfile.registrationCode` e `User.loginIdentifier`, permitindo cadastros legados. Para os outros quatro perfis, procura `User.loginIdentifier`, que deve conter o RG completo cadastrado pela instituição. Se mais de uma conta do mesmo perfil corresponder ao identificador normalizado, a API bloqueia o login e solicita revisão do cadastro. A senha continua obrigatória e é verificada por bcrypt.

A API não inventa nem calcula dígitos verificadores, não valida a emissão oficial de RA/RG e não presume que todos os estados usem o mesmo padrão documental. O e-mail é dado de contato e não substitui o identificador. O perfil salvo no banco é a autoridade: o sistema nunca converte automaticamente uma conta de um perfil para outro.

## Segurança implementada e pendências

- Senhas são comparadas com hash bcrypt.
- Tokens têm validade de sete dias e são associados a sessões armazenadas no banco.
- O logout remove a sessão correspondente.
- Rotas escolares exigem autenticação e aplicam verificações de perfil e vínculos.
- Professor só pode criar atividades para turmas atribuídas.
- Acesso de responsável depende de vínculo explícito com estudante.
- Acesso de gestor (perfil `STAFF`) a atividades, notas e calendário depende das permissões registradas no perfil.

Antes de armazenar dados reais de estudantes, ainda são necessários testes automatizados e de segurança, revisão das regras de autorização, política de retenção, auditoria, migrações versionadas e configuração segura do ambiente de produção.

## Funcionalidades ainda não implementadas

Não há nesta versão rotas de cadastro/gestão de usuários, criação de turmas e matrículas, envio de entregas de atividades, manutenção de eventos do calendário ou biblioteca de livros. Embora existam modelos de dados relacionados a algumas dessas áreas, os modelos não significam que exista uma API ou interface funcional para administrá-los.

A AURA IA também não possui integração com um provedor de IA nesta versão.

## Implantação

A presença do código no GitHub não cria automaticamente banco de dados, contas de usuários nem API hospedada. O responsável pela implantação deve provisionar o PostgreSQL, aplicar o esquema de forma revisada, hospedar a API e configurar as variáveis privadas do ambiente. Não use dados reais até concluir as autorizações e os controles de segurança necessários.
