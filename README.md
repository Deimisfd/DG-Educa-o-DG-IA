# DG Educação

Plataforma educacional em desenvolvimento, com interface responsiva e preparação para Android.

## 📲 Baixar APK para Android

Quando a compilação automática terminar com sucesso, o APK ficará disponível nesta seção:

**[⬇️ Baixar DG Educação para Android (APK)](https://github.com/Deimisfd/DG-Educa-o-DG-IA/releases/download/android-latest/DG-Educacao.apk)**

Se o link ainda não abrir, a compilação pode estar em andamento. Confira o [histórico de compilações](https://github.com/Deimisfd/DG-Educa-o-DG-IA/actions) ou as [versões publicadas](https://github.com/Deimisfd/DG-Educa-o-DG-IA/releases).

## Perfis previstos
- Aluno
- Professor
- Administrador
- Responsável

## Recursos da base atual
- Painel inicial responsivo
- Áreas de atividades e calendário
- Tela de conversa demonstrativa da DG IA
- Configuração inicial do Capacitor para Android

## Integração DG IA
A integração foi preparada para ocorrer pelo backend, usando endpoint e token privados em variáveis de ambiente. Nenhum segredo deve ser incluído no aplicativo Android ou no frontend.

Variáveis previstas:
- `DG_EDUCACAO_DGIA_ENDPOINT`
- `DG_EDUCACAO_DGIA_TOKEN`
- `DG_EDUCACAO_JWT_SECRET`

A integração real só funcionará quando o endpoint privado e a autenticação forem configurados.

## Desenvolvimento
Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

## Compilação Android
O workflow **Android APK** do GitHub Actions compila um APK de depuração em cada atualização da branch `main` e publica o arquivo na seção Releases. O arquivo só estará disponível para download após uma compilação concluída com sucesso.

## Aviso de estado
Este repositório contém uma base inicial/MVP. Login real, banco de dados, vínculos de responsáveis, endpoint DG IA de produção, políticas de privacidade e testes de segurança ainda precisam ser implementados antes do uso institucional com dados reais de estudantes. O APK gerado pelo workflow é uma versão de depuração, não uma versão assinada para distribuição na Play Store.
