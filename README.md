# AURA Aprender

Script educacional integrado, com interface web responsiva e aplicativo Android. Reúne os perfis de aluno, professor, servidor, administrador e responsável em uma única plataforma.

## Página inicial e download

**[Abrir o repositório AURA Aprender](https://github.com/Deimisfd/DG-Educa-o-DG-IA)**

**[Baixar AURA Aprender para Android (APK)](https://raw.githubusercontent.com/Deimisfd/DG-Educa-o-DG-IA/main/public/download/AURA-Aprender.apk)**

O APK será publicado diretamente neste repositório e disponibilizado pelo link acima. A publicação não utiliza GitHub Releases.

## Banco de dados e API

A base de código do backend fica em [backend/](backend/), com Node.js, Express, TypeScript, PostgreSQL e Prisma. O modelo contempla usuários, perfis, turmas, matrículas, responsáveis vinculados, atividades, entregas, notas e calendário.

### Permissões previstas
- Aluno: seus próprios dados e atividades publicadas de suas turmas.
- Professor: turmas atribuídas, atividades e notas dos alunos dessas turmas.
- Servidor: somente dados autorizados pelas permissões da conta.
- Responsável: informações dos estudantes formalmente vinculados.
- Administrador: gerenciamento da plataforma.

### Estado da conexão
O código e o esquema do banco estão no repositório, mas **a conexão de produção ainda não está ativa**. Para torná-la funcional, é necessário provisionar um PostgreSQL e hospedar a API, configurar DATABASE_URL, JWT_SECRET e CORS_ORIGIN como segredos no provedor e apontar o aplicativo para o endereço HTTPS da API. Publicar o código no GitHub não hospeda automaticamente um banco de dados nem cria uma API online.

Não inclua senhas, tokens, chaves, dados pessoais reais ou listas de estudantes em arquivos públicos. Contas e vínculos reais só devem ser criados após autorização e implantação segura.

## Compilação

O GitHub Actions compila a interface, valida o TypeScript da API e gera um APK Android de depuração. O arquivo será copiado para public/download/AURA-Aprender.apk e enviado ao branch principal. O APK de depuração não é uma versão assinada para distribuição na Play Store.
