# Sistema de Desenvolvimento — Hub de Aplicativos

> Documento vivo. Este arquivo é atualizado sempre que um novo padrão é estabelecido no Hub ou em um app. Consulte-o antes de criar qualquer aplicativo.

---

## 1. Visão geral do projeto

O objetivo é um ecossistema de aplicativos web independentes, organizados dentro de um **Hub central**.

Cada aplicativo é desenvolvido em **um único arquivo HTML** (`app.html`), contendo todo o HTML, CSS e JavaScript necessários ao seu funcionamento.

O Hub é uma camada de organização e acesso: descobre, apresenta e permite abrir os aplicativos disponíveis.

**Princípios inegociáveis:**

- Funcionar em qualquer PC, em qualquer sistema operacional.
- Executar ao abrir o `index.html` diretamente (protocolo `file://`), sem servidor, sem backend, sem instalação.
- Não exigir ferramentas de build (sem `npm install`, sem bundler).
- Cada app funcionar de forma independente do Hub.

A arquitetura é modular e escalável: adicionar um app novo não exige modificar a estrutura interna dos apps existentes, nem do Hub.

---

## 2. Ordem de desenvolvimento

A construção do projeto segue esta ordem obrigatória:

1. **`index.html` (o Hub)** — estabelece a identidade visual base (tipografia, espaçamentos, bordas arredondadas, tema claro/escuro, animações, microinterações), o padrão de listagem dos apps e o formato de `apps.js`.
2. **`prompt.md` (este documento)** — formaliza as regras a partir do que foi estabelecido no Hub. É um documento vivo: atualizado sempre que um novo padrão surgir.
3. **`apps/<id>/app.html`** — cada aplicativo, seguindo a identidade visual do Hub (e do Infinite Canvas como referência de app), as regras deste documento e sua cor temática própria.

Essa ordem evita retrabalho: primeiro fixa a linguagem visual, depois formaliza as regras, só então constrói os apps.

---

## 3. Estrutura de diretórios

```
/
├── index.html          ← o Hub
├── apps.js             ← registro central de apps
├── readme.md           ← visão geral para usuários
├── prompt.md           ← este documento
│
└── apps/
    ├── infinite-canvas/
    │   ├── app.html
    │   ├── thumbnail.png
    │   └── icon.png
    │
    ├── conversor-pdf/
    │   ├── app.html
    │   ├── thumbnail.png
    │   └── icon.png
    │
    └── calculadora-cientifica/
        ├── app.html
        ├── thumbnail.png
        └── icon.png
```

### Responsabilidade dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Interface do Hub: listagem, busca, filtro, tema. Único arquivo a **não** ser editado ao adicionar apps. |
| `apps.js` | Registro central de apps. **Único arquivo editado** ao adicionar um app novo. |
| `readme.md` | Documentação voltada ao usuário final: como executar, funcionalidades, compatibilidade. |
| `prompt.md` | Diretrizes de desenvolvimento para quem (humano ou IA) for criar apps. |
| `app.html` | O aplicativo em si — HTML + CSS + JS em um único arquivo. |
| `thumbnail.png` | Imagem de apresentação do app no card do Hub. **Nome padronizado.** |
| `icon.png` | Ícone do app. **Nome padronizado.** |

---

## 4. Registro de apps — `apps.js`

Em vez de um `manifest.json` por app (que não pode ser lido em `file://` por bloqueio de CORS), o Hub usa **um único arquivo `apps.js`** na raiz, carregado via `<script>`. Essa escolha garante:

- Funcionamento idêntico em `file://` e `http(s)://`.
- **Fonte única de verdade** — sem duplicação, sem fallback, sem sincronização manual.
- **Um arquivo editado por app novo** — nunca `index.html`.

### Modelo de entrada

```js
window.__APP_MANIFESTS__ = [
  {
    id: 'meu-app',              // obrigatório — único, minúsculo, hífens, igual ao nome da pasta
    name: 'Meu App',            // obrigatório — nome de exibição
    description: '...',         // obrigatório — usada na busca do Hub
    author: 'Seu Nome',         // obrigatório
    version: '1.0.0',           // obrigatório — versionamento semântico
    category: 'Utilidades',     // obrigatório — usada nos filtros do Hub
    themeColor: '#10b981',      // obrigatório — hexadecimal
    tags: ['tag1', 'tag2'],     // opcional — usadas na busca
    socials: []                 // opcional — canais de contato do desenvolvedor
  }
];
```

### Regras do registro

- `id` é único, em minúsculas, com hífens, e **deve corresponder exatamente ao nome da pasta** em `apps/`.
- `version` segue versionamento semântico (`MAJOR.MINOR.PATCH`).
- `themeColor` define a cor temática principal do app (ver Seção 6).
- `tags` e `socials` são opcionais.
- **`thumbnail` e `icon` não são declarados** — os nomes são padronizados (ver Seção 5) e resolvidos automaticamente pelo Hub.

### Adicionar um app novo

1. Crie `apps/<id>/` com `app.html`, `thumbnail.png` e `icon.png`.
2. Adicione um objeto ao array em `apps.js`.

Nada mais. O Hub já exibe o app na próxima abertura.

---

## 5. Assets padronizados — `thumbnail.png` e `icon.png`

Os nomes dos assets são **convenções impostas pelo Hub**, não dados do registro. Todo app deve fornecer, na sua própria pasta:

| Arquivo | Formato | Função |
|---|---|---|
| `thumbnail.png` | PNG (ideal 16:10) | Imagem de apresentação do card no Hub |
| `icon.png` | PNG (ideal quadrado) | Ícone do app, exibido no badge do card |

- O Hub resolve `apps/<id>/thumbnail.png` e `apps/<id>/icon.png` automaticamente.
- Se `thumbnail.png` estiver ausente, o card mostra a cor temática do app como fundo.
- Se `icon.png` estiver ausente, o badge mostra a **inicial do nome** do app em branco sobre a cor temática.
- Esses fallbacks garantem que um app recém-criado nunca quebre o Hub visualmente.

---

## 6. Identidade visual e design

A identidade visual segue o padrão do **Hub (`index.html`)** e do **Infinite Canvas** (`apps/infinite-canvas/app.html`), que são as referências visuais principais. Todos os aplicativos devem parecer pertencer à mesma família de produtos, mantendo consistência visual sem perder personalidade própria.

### Diretrizes de design

- Interface moderna, minimalista e sofisticada.
- Layout limpo, com boa hierarquia visual.
- Bordas arredondadas (`rounded-xl`/`rounded-2xl`).
- Espaçamentos consistentes.
- Tipografia moderna e legível — padrão:
  `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- Ícones minimalistas — padrão: **Material Symbols Outlined** (Google Fonts).
- Animações e transições suaves (0.15s–0.3s).
- Microinterações que melhoram a experiência (hover, focus, active).
- Design responsivo para desktop, tablet e mobile.
- Evitar excesso de elementos visuais e informações desnecessárias.
- Priorizar usabilidade e experiência do usuário.

### Cor temática individual

Cada app possui uma **cor de destaque própria**, escolhida de acordo com sua finalidade. Exemplos:

| App | Cor temática |
|---|---|
| Infinite Canvas | `#8b5cf6` (violeta) |
| Conversor de PDF | `#ef4444` (vermelho) |
| Calculadora Científica | `#3b82f6` (azul) |
| Editor de imagens | `#f97316` (laranja) |
| Gerenciador de tarefas | `#10b981` (verde) |

A cor temática deve ser aplicada de forma equilibrada em botões, ícones, elementos ativos, indicadores e outros componentes relevantes. **A cor pode mudar entre apps; a linguagem visual, a estrutura dos componentes e o padrão de acabamento permanecem consistentes.**

---

## 7. Tema claro e escuro

Todos os apps (e o Hub) devem suportar **modo claro e escuro completos**.

### Requisitos

- Opção visível para alternar entre temas.
- Cores controladas por **variáveis CSS**.
- Contraste adequado nos dois modos.
- Adaptar fundos, textos, bordas, campos, menus, botões e demais componentes.
- Manter a cor temática do app nos dois modos.
- Salvar a preferência em `localStorage`.
- Na primeira utilização (sem preferência salva), considerar a preferência do sistema operacional via `window.matchMedia('(prefers-color-scheme: dark)')`.
- Aplicar o tema via atributo **`data-theme`** no `<html>` (`"dark"` ou ausente para claro).
- Quando usar Tailwind, adicionar também a classe `dark` no `<html>` e configurar `darkMode: 'class'`.
- Aplicar o tema **antes do primeiro paint** (script inline no `<head>`) para evitar flash de tema claro.

### Exemplo de organização

```css
:root {
  --background: #fafafa;
  --surface: #ffffff;
  --surface-2: #f5f5f5;
  --text: #0f172a;
  --text-muted: #64748b;
  --border: #e2e8f0;
}

[data-theme="dark"] {
  --background: #0a0a0a;
  --surface: #141414;
  --surface-2: #1f1f1f;
  --text: #fafafa;
  --text-muted: #a1a1aa;
  --border: #262626;
}
```

Os valores são ilustrativos e devem ser adaptados ao design de cada app.

---

## 8. Persistência em contexto `file://` — regra crítica

Os apps são executados **abrindo o `app.html` diretamente no navegador** (protocolo `file://`), sem servidor. Nesse contexto:

- `localStorage` pode funcionar, mas é por origem (`null`) e pode ser limpo ou compartilhado entre arquivos.
- `IndexedDB` pode funcionar em alguns navegadores, mas é instável ou indisponível em outros quando a origem é `file://`.
- **Não é confiável depender apenas de armazenamento automático do navegador** para persistir dados do usuário.

### Regra obrigatória — todo app deve oferecer

**1) Salvar (Exportar):**

- Botão/menu visível (ex.: menu superior esquerdo → "Exportar").
- Gera um arquivo para download: `.json` (ou `.zip` quando houver assets binários).
- O arquivo contém todo o estado necessário para reconstruir o app: dados, configurações, câmera, objetos, imagens, etc.
- Feedback de confirmação (toast) após salvar.

**2) Carregar (Importar):**

- Botão/menu visível (ex.: menu → "Importar").
- Abre um `<input type="file">` aceitando `.json` e `.zip`.
- Reconstrói o estado completo a partir do arquivo.
- Valida o arquivo e trata erros de forma amigável.
- Feedback de confirmação (toast) após carregar.

**3) Cache de sessão (best effort, opcional):**

- Recomendável manter auto-save via **IndexedDB** com debounce (~800ms) para recuperar o trabalho se o usuário fechar a aba sem exportar.
- É uma camada **opcional** — não substitui Salvar/Carregar explícitos.
- Envolver em `try/catch` e degradar com aviso no console, sem quebrar o app.

**4) Preferências simples (ex.: tema):**

- Podem ser salvas em `localStorage`.
- Podem ser incluídas no arquivo exportado, se fizer sentido para portabilidade.

**5) Formato do arquivo exportado (recomendado):**

- `.zip` contendo um JSON interno (ex.: `canvas.json`) + assets (ex.: `assets/`).
- Alternativamente, `.json` único quando não houver assets binários grandes.
- O app deve ser capaz de **importar o próprio formato que exporta**.

**6) Aviso de saída sem salvar:**

Quando houver alterações não salvas (`dirty`), ao tentar sair da página:

- **`beforeunload`** — registrar handler que dispara o diálogo nativo do navegador quando o estado estiver sujo. (O texto do diálogo nativo não pode ser customizado por segurança.)
- **Modal in-app** — sempre que houver uma ação de fechamento/descarte dentro do app (ex.: botão "Fechar", "Limpar", "Novo"), exibir confirmação com a mensagem exata:

  > **"Deseja sair sem salvar? para salvar ctrl + s rapidamente"**

  Botões: **"Sair sem salvar"** (destrutivo) e **"Salvar e sair"** (primário).
- Remover o handler de `beforeunload` (ou marcar `clean`) após salvar com sucesso, para não disparar o aviso em saídas legítimas.

**7) Salvamento rápido via teclado:**

- Atalho global **`Ctrl+S` / `Cmd+S`** executa o mesmo fluxo de "Salvar" sem abrir diálogo:
  - Dispara download do arquivo `.zip`/`.json` **ou** atualiza o cache IndexedDB (o que fizer sentido para o app; o ideal é ambos).
  - Chama `event.preventDefault()` para impedir o diálogo nativo "Salvar página" do navegador.
  - Feedback via toast ("Salvo com sucesso").
- O atalho aparece listado no menu **"Comandos"** (ver Seção 11).
- Ignorar o atalho quando o foco estiver em `input`, `textarea` ou `contenteditable` **apenas se** o app já usa `Ctrl+S` para outra finalidade nesse contexto (ex.: salvar campo inline). Caso contrário, o quick save global prevalece.

### Resumo

> **O trabalho do usuário precisa sobreviver a fechar o navegador.** Como `file://` não garante persistência, todo app é obrigado a oferecer **Salvar e Carregar** explícitos, além de **quick save (`Ctrl+S`)** e **aviso ao sair sem salvar**.

---

## 9. Funcionamento independente

Cada aplicativo funciona de maneira **independente do Hub**.

- O `app.html` **não depende** do `index.html`.
- O aplicativo possui toda a lógica necessária para funcionar sozinho.
- Caminhos de arquivos são relativos à pasta do próprio app.
- O app não acessa diretamente arquivos internos de outros projetos.
- O app mantém seu próprio estado e suas próprias configurações.
- O app **funciona em `file://`** (abrir com duplo clique, sem servidor).
- O app **oferece Salvar e Carregar** (Seção 8) para persistência confiável entre sessões.

O Hub é apenas uma camada de organização e acesso às ferramentas.

---

## 10. Padrão obrigatório de desenvolvimento

Todo aplicativo deve obedecer:

- Desenvolvido em **um único arquivo `app.html`**.
- Todo CSS dentro de `<style>`.
- Todo JS dentro de `<script>`.
- Sem arquivos separados para CSS ou JS.
- Independente do Hub (Seção 9).
- Funciona em `file://` sem servidor, backend ou build step.
- Sem frameworks ou bibliotecas pesadas sem necessidade.
- Priorizar **HTML, CSS e JavaScript puros**.
- **Bibliotecas externas (CDN) permitidas** quando realmente necessárias. Exemplos aceitos:
  - **Tailwind CSS** (CDN) — utilitários de layout.
  - **JSZip** (CDN) — exportar/importar pacotes ZIP.
  - **Material Symbols Outlined** (Google Fonts) — ícones.
- Usar CDNs confiáveis (`jsdelivr`, `cdnjs`, `unpkg`, `Google Fonts`) **com versão fixa na URL**.
- Código organizado, legível e de fácil manutenção.
- Sem recursos que exijam backend, a menos que a ferramenta solicite explicitamente.
- **Oferecer Salvar e Carregar** (Seção 8).
- **Oferecer quick save (`Ctrl/Cmd+S`) e aviso ao sair sem salvar** (Seção 8).
- **Oferecer o menu "Comandos"** listando os atalhos do app, sempre que houver pelo menos um atalho implementado (Seção 11).

---

## 11. Padrões técnicos de referência (observados no `app.html` do Infinite Canvas)

Estes padrões servem de referência para novos apps, adaptando-se ao contexto de cada ferramenta:

### Stack base

- HTML + CSS puro + JavaScript puro (vanilla).
- Tailwind CSS via CDN quando conveniente.
- Material Symbols Outlined para ícones, com variação de preenchimento e tamanho configurável.
- JSZip via CDN para exportar/importar múltiplos arquivos.

### Estrutura de estado

- Um objeto `state` centralizado (câmera, objetos, seleção, imagens).
- Funções separadas por responsabilidade: `applyCamera()`, `renderObjects()`, `selectObject(id)`, etc.
- Dirty tracking: `markDirty()` agenda auto-save com debounce; `markClean()` limpa.

### Persistência

- **Salvar** → gera `.zip` (JSON + assets) ou `.json`; download via `<a download>`.
- **Carregar** → `<input type="file">` aceita `.zip`/`.json`; parse e reconstrução do estado.
- **Quick save** → `Ctrl/Cmd+S` dispara o fluxo de salvar sem diálogo (Seção 8, item 7).
- **Aviso de saída sem salvar** → `beforeunload` + modal in-app com a mensagem padrão (Seção 8, item 6).
- **Cache de sessão** → IndexedDB com:
  - `DB_NAME`, `DB_VERSION`, `STORE_NAME` constantes no topo.
  - `saveToCache(key, value)` / `loadFromCache(key)` / `deleteFromCache(key)` promisificados.
  - Auto-save com debounce (~800ms) após qualquer mutação.
  - Sanitização do estado antes de salvar (blobs → referências a `imageKey`).
  - Na inicialização: tentar `loadFromCache` antes de começar vazio.

### Feedback ao usuário

- Componente **toast** (canto superior, auto-dismiss, transição suave).
- `showToast(msg, duration = 3000)` com timeout cancelável.

### Navegação

- Botão de menu (canto superior esquerdo) que abre menu suspenso.
- Fechar menu ao clicar fora (`Esc` também fecha).
- Estrutura recomendada do menu, em ordem:
  1. **Salvar** (`Ctrl+S`)
  2. **Carregar**
  3. **Comandos** — abre modal com a lista de atalhos do app (ver abaixo)
  4. **Tema** (claro/escuro)
  5. *(seção separada, com cor de alerta)* **Limpar** / ações destrutivas
- Agrupar ações destrutivas em seção separada com cor de alerta.

### Menu "Comandos" (atalhos do app)

- Opção visível no menu: **"Comandos"** ou **"Atalhos de teclado"**.
- Abre um **modal** (ou painel lateral) listando todos os atalhos de teclado suportados **por aquele app** — a lista é específica de cada ferramenta, montada a partir dos atalhos realmente implementados.
- Formato: lista/tabela de duas colunas — `Tecla` → `Ação`. Ex.:

  | Tecla | Ação |
  |---|---|
  | `Ctrl/Cmd+S` | Salvar |
  | `Ctrl/Cmd+C` | Copiar |
  | `Ctrl/Cmd+V` | Colar |
  | `Delete` | Apagar seleção |
  | `Esc` | Limpar seleção / fechar |

- Fechar com `Esc` ou clique fora.
- **Obrigatório** em todo app que possua pelo menos um atalho de teclado. Se o app não tiver atalhos, a opção "Comandos" pode ser omitida do menu.

### Atalhos de teclado

- `Ctrl/Cmd+S` — **salvar imediatamente** (quick save). Deve chamar `preventDefault()` para não abrir o diálogo "Salvar página" do navegador. Ver Seção 8, item 7.
- `Ctrl/Cmd+C`, `Ctrl/Cmd+X`, `Ctrl/Cmd+V` — copiar, recortar, colar (contexto-dependente).
- `Delete` / `Backspace` — apagar seleção (quando não em campo editável).
- `Esc` — limpar seleção / fechar toolbar flutuante / fechar modais e menus.
- Ignorar atalhos quando o foco estiver em `input`, `textarea` ou `contenteditable` (exceto `Ctrl/Cmd+S`, que é global — ver regra na Seção 8).

### Toolbar flutuante contextual

- Aparece ao selecionar texto ou trecho editável.
- Posicionada acima da seleção, com clamp para não sair da viewport.
- Botões com `mousedown` → `preventDefault()` para não perder a seleção antes do `click`.

### Interação com iframes externos

- Iframes (mapas, YouTube) têm `pointer-events: none` por padrão.
- Ao selecionar o objeto que contém o iframe, `pointer-events: auto` é ativado.
- Clicar fora do objeto volta a `pointer-events: none`.

### Tema

- `data-theme` + variáveis CSS (Seção 7).
- **O `app.html` do Infinite Canvas ainda precisa ser atualizado** para incluir o toggle de tema visível e o script inline anti-flash — os demais apps devem nascer já com isso.

### Assets e binários

- Imagens carregadas via `<input type="file">` ou URL (com fallback de proxy CORS, ex.: `images.weserv.nl`).
- Cada imagem gera uma `imageKey` única + blob no `Map` `state.images`.
- Ao deletar um objeto, verificar se a `imageKey` é usada em outro lugar antes de remover do `Map`.
- URLs de blob são revogadas (`URL.revokeObjectURL`) quando não mais usadas.

---

## 12. Experiência do usuário

Prioridades:

- Facilidade de utilização.
- Interface visual consistente com o Hub e o Infinite Canvas.
- Rapidez de carregamento.
- Responsividade (desktop, tablet, mobile).
- Acessibilidade: foco visível, contraste, `aria-label` quando aplicável.
- Feedback visual para ações (toasts, estados ativos, loading).
- Tratamento adequado de erros (mensagens claras, sem quebrar o app).
- Persistência via **Salvar/Carregar** (Seção 8) e, opcionalmente, cache de sessão.
- **Proteção contra perda de trabalho:** aviso ao sair com alterações não salvas ("Deseja sair sem salvar? para salvar ctrl + s rapidamente") e quick save via `Ctrl+S` (Seção 8).
- **Descoberta de comandos:** menu "Comandos" visível sempre que o app tiver atalhos de teclado (Seção 11).

**Não adicionar funcionalidades desnecessárias** que comprometam a simplicidade da interface.

---

## 13. Regras para novos projetos

Fluxo ao criar um novo aplicativo:

1. **Entender** a finalidade e as funcionalidades da ferramenta.
2. **Definir a cor temática** coerente com a finalidade (Seção 6).
3. **Criar a estrutura de interface** seguindo a identidade visual do Hub e do Infinite Canvas (Seção 6).
4. **Desenvolver** todo o app em um único `app.html` (Seção 10).
5. **Implementar Salvar e Carregar** (Seção 8) e, se possível, cache de sessão em IndexedDB com debounce.
5a. **Implementar quick save (`Ctrl/Cmd+S`) e aviso de saída sem salvar** (`beforeunload` + modal in-app com a mensagem padrão) — Seção 8, itens 6 e 7.
5b. **Implementar o menu "Comandos"** listando os atalhos do app — Seção 11.
6. **Garantir suporte aos temas** claro e escuro (Seção 7).
7. **Verificar a responsividade** em desktop, tablet e mobile.
8. **Garantir funcionamento** independente do Hub e via `file://` (Seção 9).
9. **Registrar o app** em `apps.js` (Seção 4) — único arquivo editado além da própria pasta.
10. **Fornecer `thumbnail.png` e `icon.png`** na pasta do app (Seção 5).
11. **Testar** abrindo o `app.html` diretamente no navegador (sem servidor) e validar que Salvar/Carregar, quick save e aviso de saída funcionam.

---

## 14. Regra principal

O objetivo não é criar aplicativos visualmente idênticos, mas aplicativos que **compartilhem o mesmo sistema de design**.

Cada ferramenta tem personalidade própria, determinada principalmente por sua finalidade e cor temática, enquanto mantém os mesmos princípios de interface, organização, qualidade e experiência do usuário.

**Sempre priorize:**

- Consistência visual com o Hub.
- Simplicidade.
- Modularidade.
- Independência entre os aplicativos.
- Persistência confiável dos dados do usuário (Salvar/Carregar).
- **Proteção do trabalho do usuário:** quick save (`Ctrl+S`) + aviso ao sair sem salvar.
- **Transparência de comandos:** todo atalho implementado deve ser descobrível pelo menu "Comandos".
- Funcionamento sem instalação, em qualquer PC, via `file://`.

---

### O que consolidamos neste `prompt.md`

| Seção | Decisão que veio da conversa |
|---|---|
| **2. Ordem de desenvolvimento** | `index.html` → `prompt.md` → apps |
| **4. `apps.js`** | Substitui `manifest.json` por app; fonte única em `file://` |
| **5. Assets padronizados** | `thumbnail.png` e `icon.png` removidos do registro; convenção do Hub |
| **7. Tema** | `data-theme` + `prefers-color-scheme` + script anti-flash |
| **8. Persistência `file://`** | Salvar/Carregar obrigatórios; cache IndexedDB opcional; **aviso de saída sem salvar (`beforeunload` + modal in-app) e quick save via `Ctrl/Cmd+S`** |
| **9. Independência** | + itens "funcionar em `file://`" e "oferecer Salvar/Carregar" |
| **10. Bibliotecas CDN** | Lista explícita do que é aceito + versão fixa na URL |
| **11. Padrões técnicos** | Extraídos do `app.html` do Infinite Canvas; **+ opção "Comandos" no menu (lista de atalhos por app) e `Ctrl/Cmd+S` como quick save** |
| **13. Fluxo novo app** | + passo de Salvar/Carregar + quick save/aviso de saída + menu "Comandos" + `apps.js` + assets + teste em `file://` |

### Pendência conhecida (registrada no próprio documento)

O `app.html` do Infinite Canvas **ainda não tem o toggle de tema** (Seção 7) nem o script anti-flash. Também ainda não possui o menu "Comandos" nem o quick save/aviso de saída (Seções 8 e 11). Está marcado na Seção 11 como "ainda precisa ser atualizado". Os próximos apps devem nascer já com isso.

Quando quiser, posso:
1. Adicionar o toggle de tema ao `infinite-canvas/app.html` (fechando essa pendência).
2. Criar um app novo do zero seguindo este `prompt.md` (ex.: o `conversor-pdf` ou a `calculadora-cientifica`).
3. Gerar `thumbnail.png` e `icon.png` em SVG/PNG para o Infinite Canvas.