# DG Educação

Plataforma educacional em desenvolvimento, com interface responsiva e preparação para Android (APK).

## Perfis previstos
- Aluno
- Professor
- Administrador
- Responsável

## DG IA
A integração foi preparada para ocorrer pelo backend, usando endpoint e token privados em variáveis de ambiente. Nenhum segredo deve ser incluído no aplicativo Android ou no frontend.

## Desenvolvimento
Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

## Gerar APK
O workflow **Android APK** em GitHub Actions gera um APK de depuração e publica o arquivo como artefato da execução. A primeira compilação ocorre após o push do workflow.

## Configuração da integração DG IA
No backend, configurar:
- `DG_EDUCACAO_DGIA_ENDPOINT`
- `DG_EDUCACAO_DGIA_TOKEN`
- `DG_EDUCACAO_JWT_SECRET`

A integração só funcionará quando o endpoint real e a autenticação forem configurados. Não coloque tokens no frontend.

## Estado atual
Este repositório contém uma base MVP. Login real, banco de dados, vínculos de responsáveis, endpoint DG IA de produção, políticas de privacidade e testes de segurança ainda precisam ser implementados antes de uso institucional com dados reais de estudantes.
