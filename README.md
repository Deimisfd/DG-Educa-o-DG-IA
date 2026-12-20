# Aura Script

Plataforma educacional com interface web responsiva e aplicativo Android. Reúne os acessos de estudante, professor, responsável, gestor e administrador em uma única aplicação.

## Acesso por perfil

- **Estudante:** RA e senha.
- **Professor:** RG e senha.
- **Responsável:** RG e senha.
- **Gestor:** RG e senha.
- **Administrador:** RG e senha.

A tela de acesso não deve iniciar uma sessão de demonstração nem preencher automaticamente uma conta fictícia. O acesso real depende da implantação e da configuração do backend, do banco de dados e do cadastro autorizado dos usuários.

## Repositório e aplicativo

**[Abrir o repositório Aura Script](https://github.com/Deimisfd/DG-Educa-o-DG-IA)**

**[Baixar Aura Script para Android (APK)](https://raw.githubusercontent.com/Deimisfd/DG-Educa-o-DG-IA/main/public/download/AURA-Aprender.apk)**

O nome do arquivo APK permanece `AURA-Aprender.apk`. A publicação do APK é feita diretamente no repositório, sem depender do GitHub Releases. Confira o status mais recente da compilação na página [GitHub Actions](https://github.com/Deimisfd/DG-Educa-o-DG-IA/actions).

## Backend, API e banco de dados

O código do backend fica em [backend/](backend/) e utiliza Node.js, Express, TypeScript, PostgreSQL e Prisma. A estrutura contempla autenticação e recursos escolares, como turmas, matrículas, atividades, entregas, notas e calendário.

**Estado da implantação:** o código está no repositório, mas a conexão de produção ainda não está ativa. Para disponibilizar o acesso real, é necessário provisionar e configurar o PostgreSQL, aplicar as migrações do banco, hospedar a API e configurar com segurança as variáveis `DATABASE_URL`, `JWT_SECRET` e `CORS_ORIGIN`. O aplicativo também precisa apontar para o endereço HTTPS da API. Publicar código no GitHub, por si só, não hospeda o banco nem disponibiliza uma API em produção.

Não coloque senhas, tokens, chaves de API ou dados pessoais reais de estudantes neste repositório.

## Biblioteca de livros — planejamento

A biblioteca está planejada para organizar materiais oficiais por unidade federativa, rede de ensino, ano letivo, série e bimestre. A organização prevista é de **três materiais por bimestre**, distribuídos pelos quatro bimestres (até 12 por ano letivo, caso os três materiais de cada bimestre sejam publicados).

Os materiais deverão ser incluídos somente quando houver publicação e fonte oficial verificável da Secretaria de Educação ou da rede responsável. **A biblioteca e seu catálogo ainda não estão implementados neste repositório.** Não há, portanto, garantia de disponibilidade de materiais para todos os estados, séries ou anos.

## Compilação Android

Consulte a página [GitHub Actions](https://github.com/Deimisfd/DG-Educa-o-DG-IA/actions) para verificar o resultado e a data da execução mais recente do workflow. Um APK de depuração não equivale a uma versão assinada para distribuição na Google Play.
