# Gestão RH · IMBAT

Sistema web do RH da IMBAT, ligado ao projeto Supabase **imbat-rh**.

## Módulos
- **Painel**: indicadores, férias dos próximos 30 dias, aniversariantes e tempo de casa
- **Funcionários**: cadastro completo, anexo de documento, histórico automático de cargo, setor, salário e situação
- **Férias**: períodos programados e saldo por funcionário
- **Atestados**: lançamento com anexo do atestado
- **Avaliações**: ciclos, notas por critério e média ponderada
- **PDI**: planos e ações de desenvolvimento
- **Candidatos**: processo seletivo por etapa, **anexo do currículo** e histórico de entrevistas
- **Vagas**, **Campanhas** e **Cadastros** (setores, cargos, critérios, usuários do RH)

## Arquivos
- `index.html`: página e visual
- `app.js`: lógica e conexão com o Supabase
- `logo.png`: logo da IMBAT

## Acesso
Entram somente os usuários listados em `usuarios_rh`.
- **Administrador**: cadastra e edita
- **Consulta**: só visualiza

Os anexos (currículos, atestados e documentos) ficam no bucket privado `documentos`. Eles abrem por um link temporário de 5 minutos.

## Publicar
Ative o GitHub Pages em Settings → Pages → Deploy from branch → `main` / root.
Depois, no Supabase, em Authentication → URL Configuration, adicione o endereço do site em **Site URL** e em **Redirect URLs**. Isso faz o link de "Esqueci minha senha" funcionar.
