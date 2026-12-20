# Aura Script

> **Versão atual: 1.0.8** — A página inicial do aplicativo agora apresenta um aviso de atualização com link para este README. A versão 1.0.8 também documenta a configuração explícita do endereço HTTPS da API e informa quando a sessão não é retornada corretamente.

Plataforma educacional com interface web responsiva e aplicativo Android. O projeto reúne cinco perfis de acesso: estudante, professor, responsável, gestor e administrador.

## Identidade do projeto

- **Nome da plataforma:** Aura Script
- **Nome exibido no aplicativo Android:** Aura Script
- **Identificador Android:** `br.com.aura.aprender`
- **API:** Aura Script API

## Acesso por perfil

A interface apresenta os seguintes identificadores:

- **Estudante:** número do RA, dígito, UF emissora e senha.
- **Professor:** número do RG, dígito, UF emissora e senha.
- **Responsável:** número do RG, dígito, UF emissora e senha.
- **Gestor:** número do RG, dígito, UF emissora e senha.
- **Administrador:** número do RG, dígito, UF emissora e senha.

A interface oferece somente as siglas das 27 UFs brasileiras (26 estados e Distrito Federal), por exemplo: SP, MG e DF. O menu exibe apenas a sigla, sem o nome do estado, e não aceita valores fora da lista oficial. O número aceita apenas algarismos; o campo de dígito aceita um algarismo ou `X`. O aplicativo envia o identificador composto ao endpoint de autenticação e a UF em campo próprio. A API exige uma das 27 siglas permitidas. O esquema atual de usuários ainda não armazena a UF emissora para compará-la ao cadastro. A regra matemática do dígito verificador não é aplicada: RA e RG podem seguir padrões diferentes conforme órgão emissor e época de emissão; não existe uma fórmula única que possa ser aplicada com segurança a todos os documentos. Para verificar o dígito e a UF contra o cadastro institucional, o banco precisa armazenar esses campos e a instituição deve fornecer a regra oficial aplicável.

O backend autentica por perfil e senha. Para estudante, procura o RA em `User.ra`, `StudentProfile.registrationCode` e `User.loginIdentifier`; para professor, responsável, gestor e administrador, procura o RG em `User.loginIdentifier`. A busca remove separadores de formatação (espaços, pontos, hífens e barras), preservando zeros à esquerda e letras. A conta precisa estar cadastrada no perfil correto e ter senha armazenada em hash. Identificadores ambíguos são bloqueados para revisão. Não há cadastro automático nem conta de demonstração. A API não cria nem corrige contas institucionais automaticamente.

## Repositório e aplicativo

**[Abrir o repositório Aura Script](https://github.com/Deimisfd/DG-Educa-o-DG-IA)**

**[BAIXAR AURA SCRIPT PARA ANDROID — APK](https://github.com/Deimisfd/DG-Educa-o-DG-IA/raw/refs/heads/main/public/download/Aura-Script.apk)**

[Ver o arquivo APK no GitHub](https://github.com/Deimisfd/DG-Educa-o-DG-IA/blob/main/public/download/Aura-Script.apk)

### Como baixar e instalar no Android

1. Abra o link **BAIXAR AURA SCRIPT PARA ANDROID — APK** no navegador do celular.
2. Aguarde o download terminar. Não abra nem instale o arquivo enquanto o navegador ainda estiver baixando.
3. Abra a pasta **Downloads** do celular e toque em `Aura-Script.apk`.
4. Se o Android pedir autorização para instalar aplicativos dessa origem, permita a instalação para o navegador usado e volte ao instalador.
5. Confirme a instalação na tela do Android.

**Importante:** o GitHub hospeda o arquivo, mas não instala o aplicativo no celular nem pode forçar a instalação. O Android sempre exige a confirmação do usuário e pode bloquear a instalação conforme as configurações de segurança do aparelho. Se o download apresentar erro ou ficar incompleto, exclua a cópia incompleta e tente novamente com uma conexão estável. Não instale arquivos incompletos.

O workflow do GitHub Actions valida o projeto e gera um APK Android de depuração, publicado em `public/download/Aura-Script.apk`. A versão atual do código é `1.0.3`. O aplicativo consulta `public/version.json` ao iniciar; se a versão remota for superior à versão instalada, redireciona para a página deste repositório no GitHub. Se estiver sem internet, continua abrindo normalmente. Para cada nova versão, atualize a versão no aplicativo e no arquivo `public/version.json`. Consulte [GitHub Actions](https://github.com/Deimisfd/DG-Educa-o-DG-IA/actions) para verificar o resultado da execução mais recente. APK de depuração não é versão assinada para distribuição na Google Play.

## Funcionalidades presentes no código

### Interface
- Tela de autenticação com seleção dos cinco perfis e campos separados para número, dígito e UF emissora.
- Lista restrita às 27 siglas oficiais de UF; validação de formato do número e do dígito.
- Sessão persistida localmente e verificada pelo endpoint `/api/auth/me`.
- Encerramento da sessão pela opção **Sair da conta**.
- Painel inicial com atalhos para atividades, calendário e AURA IA.
- Telas de atividades e calendário com estados vazios enquanto não há dados.
- Área de conversa local identificada explicitamente como não conectada a um serviço de IA.

### API e dados escolares
O backend utiliza Node.js, Express, TypeScript, Prisma e PostgreSQL. As rotas implementadas nesta versão incluem:
- `GET /health`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/activities`
- `POST /api/activities`
- `GET /api/students/:studentUserId/grades`
- `POST /api/students/:studentUserId/grades`
- `GET /api/calendar`

As rotas protegidas usam token Bearer. A autorização depende do perfil e, quando aplicável, de vínculos com turmas, alunos ou permissões cadastradas.

## Catálogo de plataformas educacionais oficiais

A área **Plataformas** do aplicativo organiza atalhos e informações sobre recursos da rede estadual de São Paulo. A lista abaixo foi baseada no Documento Orientador de Plataformas Educacionais da Seduc-SP (fevereiro de 2026) e nas páginas oficiais de atendimento:

- Tarefa SP
- Materiais Digitais
- Redação Paulista
- Prova Paulista
- Plataformas de Aprendizagem
- Speak
- Leia SP
- Matific
- Robótica (MakeCode)
- Altura
- Khan Academy
- Prepara SP
- Projeto de Empreendedorismo
- Prontos pro Mundo
- Elefante Letrado
- Wizard (também citado no guia de navegação de 2025)
- Me Salva! (também citado no guia de navegação de 2025)
- SFA Redações (guia de navegação de 2025)
- SFA Provas (guia de navegação de 2025)
- SFA Tarefas (guia de navegação de 2025)
- CMSP — Centro de Mídias (guia de navegação de 2025)

A área Plataformas agora mostra os itens identificados nos materiais oficiais consultados e cada cartão abre o portal oficial da Sala do Futuro para que a pessoa escolha o serviço disponível após a autenticação institucional. A disponibilidade varia por série, turma, etapa, perfil e critérios de elegibilidade. A lista combina o documento orientador de plataformas de 2026 com nomes que ainda aparecem no guia de navegação de 2025; isso não confirma que todos permaneçam ativos em 2026. Os cartões não são integrações técnicas individuais, não importam notas, tarefas ou presença e não substituem a autenticação oficial.

Fontes oficiais consultadas:
- Documento Orientador de Plataformas Educacionais (Seduc-SP, fevereiro de 2026): https://midiasstoragesec.blob.core.windows.net/001/2026/02/plataformas-educacionais-speak-1.pdf
- Portal de Atendimento da Seduc-SP — disponibilidade e funções da Sala do Futuro: https://atendimento.educacao.sp.gov.br/knowledgebase/article/SED-11146/pt-br
- Portal de Atendimento da Seduc-SP — visão pedagógica e administrativa: https://atendimento.educacao.sp.gov.br/knowledgebase/article/SED-11382/pt-br

## O que ainda não está disponível

- **Produção:** não há confirmação de banco PostgreSQL hospedado nem de API publicada em produção.
- **Contas reais:** não há confirmação de usuários institucionais cadastrados.
- **AURA IA:** a interface de conversa é local; o serviço de inteligência artificial ainda não está integrado.
- **Biblioteca de livros:** a tela, o catálogo e as rotas de materiais ainda não estão implementados.
- **Painéis administrativos completos:** a existência dos perfis e de algumas permissões na API não significa que exista um painel completo de gestão de usuários e cadastros na interface.
- **Entregas de atividades:** há estrutura de dados para entregas, mas não há rota de entrega listada como implementada nesta versão.

## Biblioteca de livros — requisito planejado

A biblioteca deverá organizar materiais oficiais por unidade federativa, rede de ensino, ano letivo, série e bimestre. A regra solicitada é de **três materiais por bimestre**, em quatro bimestres (até 12 materiais por ano, se todos forem publicados). O catálogo só deverá receber materiais com fonte oficial verificável da Secretaria de Educação ou da rede responsável. Essa funcionalidade permanece planejada e não deve ser considerada concluída.

## Implantação e segurança

Para ativar o serviço real, o responsável pela implantação deverá provisionar o PostgreSQL, revisar e aplicar as alterações do esquema, hospedar a API e configurar `DATABASE_URL`, `JWT_SECRET` e `CORS_ORIGIN` como variáveis privadas no provedor. O aplicativo deverá apontar para a URL HTTPS correta da API.

Não publique senhas, tokens, chaves de API ou dados pessoais reais de estudantes neste repositório. Antes de usar dados reais, conclua testes, revisão de segurança, autorizações institucionais e política de proteção/retensão de dados.


### Comportamento do login (1.0.5)
- Credenciais incorretas exibem uma mensagem de falha abaixo dos campos, sem revelar se o identificador existe.
- Se a senha estiver correta, mas o perfil selecionado não corresponder ao cadastro, o sistema informa qual perfil deve ser selecionado.
- O acesso só é concedido a contas ativas com senha válida. A UF informada ainda não é conferida contra um campo de UF armazenado no cadastro do banco de dados.


### Módulos escolares da versão 1.0.6
- Catálogo de plataformas com busca por nome, área e público-alvo.
- Área Minhas atividades consulta atividades publicadas pela API escolar e oferece um atalho de apoio ao estudo; não envia respostas nem conclui tarefas em plataformas externas.
- Área Boletim consulta notas do próprio estudante quando a API retorna dados autorizados.
- Calendário consulta eventos escolares cadastrados no servidor.
- A exibição depende de API implantada, autenticação válida, dados cadastrados e permissões institucionais. O catálogo ainda direciona ao portal oficial geral; atalhos específicos e integrações de cada fornecedor dependem de URLs e APIs oficiais confirmadas.


### Correção de configuração da API (1.0.7)
- O aplicativo não presume mais que a origem da página seja a API. Isso evitava que o APK apontasse incorretamente para `https://localhost` ou para o host do site como se fosse o servidor de autenticação.
- A URL da API deve ser configurada pela instituição em `VITE_API_URL` (HTTPS) durante a compilação ou por `window.__AURA_CONFIG__.apiBaseUrl` antes do aplicativo iniciar.
- Sem uma URL válida, o app informa que o servidor não está configurado; se a resposta não contiver `token` e `user`, informa que o endpoint não é a API de autenticação esperada.
- Esta alteração corrige a seleção/diagnóstico do endpoint no cliente. Não implanta por si só a API nem cria banco, contas ou credenciais. A produção só funcionará após hospedar a API, provisionar PostgreSQL, configurar `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN` e apontar `VITE_API_URL` para a URL pública correta. Apenas contas ativas cadastradas com senha válida podem entrar.


### Atualização 1.0.8 — aviso na página inicial
- A tela inicial autenticada exibe um resumo da atualização atual e um link direto para este README.
- O aviso esclarece que a URL HTTPS da API deve ser configurada pela instituição.
- O aviso não afirma que o back-end já está hospedado: autenticação real depende da implantação da API, do PostgreSQL, das variáveis privadas e de contas institucionais ativas.
