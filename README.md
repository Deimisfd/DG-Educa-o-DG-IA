# DG Educação

Aplicativo educacional integrado, com interface web responsiva e versão Android. Os perfis previstos são aluno, professor, servidor, administrador e responsável.

## Página inicial e APK

**[Abrir a DG Educação no repositório](https://github.com/Deimisfd/DG-Educa-o-DG-IA)**

**[Baixar o APK Android mais recente](https://raw.githubusercontent.com/Deimisfd/DG-Educa-o-DG-IA/main/public/download/DG-Educacao.apk)**

O APK é atualizado pelo fluxo de compilação do GitHub Actions e publicado neste repositório, sem criar uma nova versão em GitHub Releases.

## Arquitetura do banco de dados

A API está em `backend/` e utiliza:
- Node.js + Express + TypeScript;
- PostgreSQL + Prisma;
- autenticação JWT com sessão revogável;
- perfis e permissões aplicados no servidor;
- registros de alunos, responsáveis, professores, servidores, turmas, atividades, notas e calendário.

### Regras de acesso planejadas
- Aluno: consulta somente seus próprios dados e atividades publicadas das turmas em que está matriculado.
- Professor: acessa alunos das turmas atribuídas e pode publicar atividades e registrar notas dessas turmas.
- Responsável: consulta os dados dos estudantes vinculados à sua conta.
- Servidor: acesso condicionado às permissões atribuídas à conta.
- Administrador: gestão geral da plataforma.

## Configuração da API

Consulte [backend/README.md](backend/README.md). Configure `DATABASE_URL`, `JWT_SECRET` e `CORS_ORIGIN` como variáveis privadas no serviço de hospedagem. **Não coloque senhas, tokens ou chaves no frontend, no APK ou neste repositório.**

O código do backend e o esquema PostgreSQL estão versionados, mas a API e o banco ainda precisam ser implantados em um provedor e receber variáveis privadas antes de aceitar contas e dados reais. Nenhuma conta escolar real foi importada ou criada automaticamente.

## DG IA

A integração da DG IA deve ocorrer exclusivamente pelo backend, com autenticação. O segredo do serviço fica somente nas variáveis privadas do servidor; não é distribuído no APK.

## Compilação

O GitHub Actions valida o build web, valida o TypeScript do backend e compila o APK Android. O APK é copiado para `public/download/DG-Educacao.apk` e publicado no branch principal para acesso pelo link acima.
