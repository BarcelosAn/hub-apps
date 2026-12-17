# Hub de Aplicativos

Um hub central para aplicativos web independentes — **cada app é um único arquivo HTML**, sem servidor, sem backend, sem instalação. Basta abrir e usar.

![status](https://img.shields.io/badge/status-ativo-brightgreen)
![plataforma](https://img.shields.io/badge/plataforma-web-blue)
![dependências](https://img.shields.io/badge/dependências-nenhuma-success)

---

## Como usar

**Duplo clique no `index.html`. Pronto.**

Não precisa instalar nada, nem Node, nem Python, nem extensões do navegador. Funciona em qualquer PC — Windows, macOS, Linux — direto pelo navegador, sem servidor local.

Isso é possível porque:

- Os apps são **arquivos HTML únicos** com todo o CSS e JS embutidos.
- O registro de apps vive em **um único arquivo `apps.js`**, carregado via `<script>` — que funciona em `file://` (onde `fetch()` seria bloqueado).
- Não há build step, não há bundler, não há `node_modules`.

---

## Estrutura

```
/
├── index.html          ← o Hub (abra este arquivo)
├── apps.js             ← registro central de apps
├── readme.md           ← este documento
├── prompt.md           ← diretrizes de desenvolvimento de apps
│
└── apps/
    └── <id-do-app>/
        ├── app.html        ← o aplicativo (HTML+CSS+JS em um arquivo)
        ├── thumbnail.png   ← imagem de apresentação (nome fixo)
        └── icon.png        ← ícone do app (nome fixo)
```

- **`index.html`** — interface principal do Hub: lista, busca e filtra os apps.
- **`apps.js`** — registro onde cada app é declarado (nome, descrição, cor, tags...).
- **`apps/<id>/app.html`** — o app propriamente dito, executado em nova aba ao clicar no card.
- **`apps/<id>/thumbnail.png`** e **`apps/<id>/icon.png`** — assets obrigatórios com nomes padronizados. O Hub os resolve automaticamente; não é preciso declará-los em `apps.js`.
- **`prompt.md`** — documento vivo com as regras de desenvolvimento, design e arquitetura para criar novos apps.

---

## Funcionalidades do Hub

- **Listagem de cards** com thumbnail, ícone, nome, versão, descrição, categoria e tags.
- **Busca instantânea** por nome, descrição, categoria, autor e tags (insensível a acentos e maiúsculas).
- **Filtro por categoria** via chips clicáveis.
- **Tema claro/escuro** com:
  - detecção automática da preferência do sistema operacional,
  - persistência em `localStorage`,
  - alternância manual pelo botão no header.
- **Atalho `/`** para focar o campo de busca.
- **Fallback visual** — se `thumbnail.png` ou `icon.png` estiverem ausentes, o card usa a cor temática do app e a inicial do nome como placeholder.
- **Responsivo** para desktop, tablet e mobile.

---

## Adicionar um novo app

Dois passos, **um único arquivo editado**:

1. Crie a pasta `apps/<id>/` com `app.html`, `thumbnail.png` e `icon.png`.
2. Adicione um objeto no array de `apps.js`:

```js
{
  id: 'meu-app',                 // obrigatório — igual ao nome da pasta
  name: 'Meu App',               // obrigatório
  description: '...',            // obrigatório
  author: 'Seu Nome',            // obrigatório
  version: '1.0.0',              // obrigatório (semver)
  category: 'Utilidades',        // obrigatório
  themeColor: '#10b981',         // obrigatório (hex)
  tags: ['tag1', 'tag2'],        // opcional
  socials: []                    // opcional
}
```

Pronto. O Hub já exibe o app, sem mexer em `index.html` e sem nenhuma outra configuração.

> **Importante:** `thumbnail` e `icon` **não** são declarados em `apps.js` — os nomes são padronizados e resolvidos automaticamente pelo Hub.

---

## Compatibilidade

| Navegador | Status |
|-----------|--------|
| Chrome    | ✅ testado |
| Edge      | ✅ testado |
| Firefox   | ✅ esperado funcionar |
| Safari    | ✅ esperado funcionar |

**Sem dependência de sistema operacional.** O protocolo `file://` usado ao abrir direto o `index.html` funciona em Windows, macOS e Linux de forma idêntica.

### Bibliotecas externas (CDN)

O Hub carrega de CDNs confiáveis:

- **Tailwind CSS** (via CDN) — utilitários de layout.
- **Material Symbols Outlined** (Google Fonts) — ícones.

Isso exige conexão com a internet na primeira carga (depois o navegador faz cache). Para uso 100% offline, basta baixar os assets e apontar as URLs para cópias locais — o restante do código não muda.

---

## Tecnologia

- **HTML + CSS + JavaScript puros** no Hub.
- **Zero dependências de build** — sem `npm install`, sem `webpack`, sem `vite`.
- **Tema** via `data-theme` no `<html>` + variáveis CSS + `localStorage` + `prefers-color-scheme`.
- **Registro de apps** via `<script src="apps.js">` — escolha deliberada para funcionar em `file://`, onde `fetch()` é bloqueado por CORS.

---

## Sobre o desenvolvimento

Este projeto foi criado com **DeepSeek-V4.1-Flash-1214**.

**Recomendação:** se você for continuar usando uma ferramenta **gratuita**, prefira o **DeepSeek**. Se for usar uma ferramenta **premium**, qualquer outra de sua preferência costuma funcionar bem — as regras do projeto estão totalmente documentadas em [`prompt.md`](prompt.md), o que torna o código portável entre modelos.

---

## Próximos passos

As regras completas de desenvolvimento — identidade visual, padrões técnicos, tema claro/escuro, persistência via `Salvar`/`Carregar` em `file://`, estrutura de manifests e checklist para novos apps — estão em **[`prompt.md`](prompt.md)**. Consulte-o antes de criar qualquer aplicativo novo.

---

## Licença

Projeto pessoal. Consulte o autor para uso e distribuição.
