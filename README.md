# NutriShare — Projeto Completo (Passos 1 a 9 — CHECKLIST COMPLETO)

Este zip é um **projeto Next.js já completo** — não é preciso correr
`create-next-app` nem copiar pedaços de zips anteriores. Este ficheiro
substitui sempre qualquer zip anterior que tenhas.

## O que já está implementado

- ✅ **Passo 1** — Autenticação (login/registo) e perfis (`doador`,
  `receptor`, `voluntario`, `admin`), com criação automática do perfil via
  trigger na base de dados
- ✅ **Passo 2** — Mapa interativo com raio ajustável, clusters e
  atualização em tempo real
- ✅ **Passo 3** — Criar doação, com upload de foto e localização
  automática
- ✅ **Passo 4** — Reservar doação + Chat em tempo real entre doador e
  quem recolhe (com proteção contra reserva dupla)
- ✅ **Passo 5** — Perfil de Voluntário Estafeta: seleciona doações
  reservadas próximas, calcula a rota otimizada (via OSRM) e confirma as
  recolhas
- ✅ **Passo 6** — PWA instalável (com ícones incluídos) + Modo Escuro
  automático (com alternador manual claro/escuro/automático no menu)
- ✅ **Passo 7** — Botão "Marcar como entregue" no chat (disponível a
  todos os envolvidos) + Dashboard ESG do Doador (kg salvos, CO2 evitado,
  gráfico mensal com Recharts)
- ✅ **Passo 8** — Painel Admin: métricas globais da plataforma, moderação
  de denúncias, listagem de utilizadores. Botão "Denunciar" adicionado ao
  chat para haver denúncias reais a moderar
- ✅ **Passo 9** — Smart Matching preditivo: deteção de padrões de doação
  recorrentes + Edge Function agendada que envia lembretes automáticos +
  sino de notificações em tempo real no menu
- 🎨 **Polimento visual "Colheita"** — sistema de design próprio aplicado
  a todo o app: paleta verde-floresta + laranja-papaia, tipografia
  Fraunces + Schibsted Grotesk, e um selo circular como elemento de
  assinatura (logótipo, marcadores do mapa, seletor de papel no registo).
  Já não é o verde/branco genérico do Tailwind — cobre landing, auth,
  nav, mapa, chat, dashboards e painel admin.
- 🧭 **Correção de navegação** — botão flutuante "+ Nova Doação" no mapa
  (visível a Doadores) e nova página "💬 Conversas" (lista de todos os
  teus chats, com link permanente no menu). Antes, essas páginas só eram
  acessíveis sabendo o URL de cor.
  nav, mapa, chat, dashboards e painel admin.


## Como pôr a correr (do zero)

### 1. Descompacta este zip

Escolhe um sítio simples, ex: `Desktop\PROGRAMAÇÃO\nutrishare` — a pasta
que resulta de descompactar já É a raiz do projeto (deve conter
`package.json` diretamente dentro dela, não uma subpasta).

### 2. Abre essa pasta no VS Code

No VS Code: **File → Open Folder** → escolhe a pasta `nutrishare`
(a que tem `package.json`).

### 3. Instala as dependências

No terminal do VS Code (**Terminal → New Terminal**):

```bash
npm install
```

### 4. Cria o projeto no Supabase (se ainda não tens)

1. [supabase.com/dashboard](https://supabase.com/dashboard) → **New Project**
2. Espera o projeto ficar pronto (~2 min)
3. **Project Settings → API** → copia `Project URL` e `anon public key`

### 5. Configura o `.env.local`

Duplica o `.env.local.example` e renomeia para `.env.local`, depois
preenche com os valores do Supabase:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<teu-projeto>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<a-tua-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<a-tua-service-role-key>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 6. Corre o schema SQL

No painel do Supabase → **SQL Editor** → **New Query** → copia e cola
**todo o conteúdo** de `supabase/migrations/schema.sql` → **Run**.

### 7. Configura o redirect de email

Painel do Supabase → **Authentication → URL Configuration** → em
**Redirect URLs**, adiciona:
```
http://localhost:3000/auth/confirm
```

### 8. Corre o projeto

```bash
npm run build
```

Se isto correr sem erros, está tudo ligado corretamente. Depois:

```bash
npm run dev
```

Abre `http://localhost:3000`.

## Testar o fluxo completo

1. `/registo` → cria conta como **Doador**
2. Confirma o email (ou no Supabase: **Authentication → Users** → clica no
   utilizador → **Confirm email**, para testares sem esperar pelo email real)
3. `/login` → entra → cais em `/mapa`
4. O browser pede permissão de localização — aceita
5. `/doacoes/nova` → preenche o formulário → publica
6. Volta a `/mapa` → o pino da tua doação deve aparecer
7. **Testa o chat:** regista uma segunda conta como **Recetor** (num
   separador anónimo do browser, para teres duas sessões ao mesmo tempo)
   → confirma o email dessa conta também → no mapa, clica no pino da
   doação → **Reservar e conversar** → cais no chat → envia uma mensagem
8. Volta ao separador da conta **Doador** e confirma que a mensagem
   aparece automaticamente, sem precisares de dar refresh
9. **Testa o voluntário:** regista uma terceira conta como
   **Voluntário Estafeta** → entra → clica em **🚴 As minhas rotas** no
   menu → deves ver a doação "arroz" (reservada) como um pino azul
   clicável → clica para adicionar à rota → **Otimizar rota** → depois
   **Confirmar recolhas**
10. Confirma no Supabase (**Table Editor → donations**) que essa doação
    passou a `status = 'em_transito'` e tem o `voluntario_id` preenchido
11. **Testa o Dark Mode:** no menu, clica no ícone de tema (☀️/🌙/🖥️) —
    alterna entre claro, escuro e automático (segue o sistema operativo)
12. **Testa a PWA:** o modo PWA só ativa em **produção**, não em
    `npm run dev`. Corre:
    ```bash
    npm run build
    npm start
    ```
    Abre `http://localhost:3000` — no Chrome/Edge deve aparecer um ícone
    de instalação na barra de endereço (ou o banner "Instalar NutriShare"
    que criámos, a aparecer em baixo no ecrã)
13. **Testa a entrega + dashboard ESG:** com a conta **Recetor** (ou
    **Voluntário**) que reservou/aceitou a doação "arroz", entra no chat
    dessa doação → clica **Marcar como entregue** no canto superior
    direito do chat
14. Volta à conta **Doador** → clica em **🌍 O meu impacto** no menu →
    deves ver as estatísticas atualizadas (1 doação entregue, os kg e o
    CO2 evitado) e o gráfico mensal
15. **Testa a denúncia:** em qualquer chat, clica em **Denunciar** no
    cabeçalho → escreve um motivo de teste
16. **Torna-te Admin:** o registo público nunca oferece esse papel (por
    segurança) — atribui manualmente no Supabase. Vai a **Table Editor →
    profiles**, encontra a tua conta, e edita a coluna `role` para
    `admin` diretamente na tabela (duplo clique na célula)
17. Faz logout e login outra vez nessa conta (para o menu atualizar) →
    deve aparecer **🛡️ Admin** → confirma que consegues ver as métricas
    globais, a denúncia que criaste em **⚠️ Denúncias**, e a lista
    completa de utilizadores
18. **Testa o sino de notificações:** deve aparecer 🔔 no menu de
    qualquer conta autenticada (mesmo sem notificações ainda) — clica
    para veres o dropdown vazio por agora (as notificações reais só
    chegam depois do deploy da Edge Function, abaixo)

## Passo 9 — Deploy da Edge Function (único passo manual do projeto)

Ao contrário de tudo o resto, isto **não corre dentro do Next.js** — é
uma função separada que vive no Supabase. Precisas da **Supabase CLI**:

```bash
npm install -g supabase
supabase login
```

Na raiz do projeto:

```bash
supabase link --project-ref <teu-project-ref>
```
*(o `project-ref` está no URL do teu projeto Supabase, ex:
`https://abcdefgh.supabase.co` → o ref é `abcdefgh`)*

```bash
supabase functions deploy smart-matching
```

### Ativar as extensões necessárias

No painel do Supabase → **Database → Extensions** → ativa:
- `pg_cron`
- `pg_net`

### Agendar a execução diária

No SQL Editor, corre isto (substitui os dois valores marcados —
o `project-ref` já sabes, e a `service_role key` está em
**Project Settings → API**):

```sql
select cron.schedule(
  'smart-matching-diario',
  '0 18 * * *',
  $$
  select net.http_post(
    url := 'https://<TEU_PROJECT_REF>.supabase.co/functions/v1/smart-matching',
    headers := jsonb_build_object(
      'Authorization', 'Bearer <A_TUA_SERVICE_ROLE_KEY>',
      'Content-Type', 'application/json'
    )
  );
  $$
);
```

### Testar sem esperar pelo agendamento

Podes correr a função manualmente para testar já, sem esperar até às 18h:

```bash
supabase functions invoke smart-matching
```

Como a deteção de padrões exige pelo menos 3 doações **entregues** do
mesmo doador, na mesma categoria, no mesmo dia da semana, nos últimos 90
dias — nesta fase de testes é normal a resposta vir com
`padroes_detetados: 0`. É o comportamento esperado, não um erro.

## Se algo der erro

Corre `npm run build` primeiro — apanha a maioria dos problemas antes
mesmo de abrires o browser. Copia a mensagem de erro completa do terminal
e traz aqui para resolvermos juntos.

**Nota sobre o Passo 6:** se o `npm run build` falhar por causa do
`next-pwa`, confirma que correste `npm install` depois de receberes este
zip — o `next-pwa` e o `next-themes` são dependências novas.

**Nota sobre o Passo 7:** a `recharts` também é uma dependência nova —
corre `npm install` outra vez depois de atualizares os ficheiros.

**Nota sobre o Passo 8:** não há dependências novas, só ficheiros e SQL.

**Nota sobre o Passo 9:** o deploy da Edge Function é feito fora do
`npm run dev`/`npm run build` normal — segue a secção acima com calma, é
o único passo do projeto todo que precisa da Supabase CLI.

## Subir para o teu GitHub

```bash
git init
git add .
git commit -m "Passos 1-9: NutriShare completo (Auth, Mapa, Doacoes, Chat, Voluntario, PWA, Dark Mode, ESG, Admin, Smart Matching)"
git branch -M main
git remote add origin https://github.com/sergiojoao375-lang/NutriShare_V2.git
git push -u origin main
```

*(Se o repositório no GitHub já tiver algum ficheiro, como um `README.md`
inicial, pode ser preciso `git pull origin main --allow-unrelated-histories`
antes do `push`.)*

## Se já tinhas corrido o schema.sql antes

Não precisas de apagar nada — corre apenas os ficheiros novos, pela
ordem dos números, no SQL Editor do Supabase:
- `supabase/migrations/004_chat_e_trigger.sql` (se ainda não tinhas corrido)
- `supabase/migrations/005_voluntario.sql` (se ainda não tinhas corrido)
- `supabase/migrations/006_dashboard_esg.sql` (se ainda não tinhas corrido)
- `supabase/migrations/007_admin.sql` (se ainda não tinhas corrido)
- `supabase/migrations/008_smart_matching.sql`

O Passo 6 não tem alterações à base de dados — é só frontend.

Todos os ficheiros SQL são seguros de correr mais do que uma vez.

## 🎉 Checklist completo

Todos os 9 passos do plano original estão implementados. O que resta é
sempre trabalho de polimento (ícones definitivos em vez dos placeholders,
mais testes, talvez o teu próprio domínio) — mas a arquitetura e todas as
funcionalidades pedidas no início estão de pé.
