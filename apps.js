/* =====================================================================
   apps.js — Registro central de aplicativos do Hub
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo a editar quando um app novo é criado.

   Para adicionar um app:
     1. Crie a pasta apps/<id>/ com app.html, thumbnail.png e icon.png
     2. Adicione um objeto no array abaixo (siga o modelo)
     3. Pronto — o Hub já exibe o app, sem mexer em mais nada

   Campos obrigatórios:
     id          → único, minúsculo, hífens. Deve corresponder ao nome da pasta
     name        → nome de exibição
     description → breve descrição (usada na busca)
     author      → desenvolvedor
     version     → versionamento semântico (X.Y.Z)
     category    → categoria (usada nos filtros)
     themeColor  → cor hexadecimal da identidade do app

   Campos opcionais:
     tags        → palavras-chave (usadas na busca)
     thumbnail   → nome do arquivo (default: "thumbnail.png")
     icon        → nome do arquivo (default: "icon.png")
     socials     → canais de contato do desenvolvedor
   ===================================================================== */

window.__APP_MANIFESTS__ = [

  {
    id: 'infinite-canvas',
    name: 'Infinite Canvas',
    description: 'Um canvas infinito para desenhar, organizar ideias e criar diagramas. Suporta tabelas, notas, checklists, calendários, imagens, galerias, mapas e vídeos do YouTube.',
    author: 'Barcelos875',
    version: '1.0.0',
    category: 'Criatividade',
    themeColor: '#8b5cf6',
    tags: ['canvas', 'desenho', 'produtividade', 'diagramas', 'notas', 'organização', 'whiteboard'],
    socials: [
      { platform: 'instagram', value: '@barcelos489452' },
      { platform: 'email', value: 'contato@exemplo.com' }
    ]
  },{
  id: 'notas',
  name: 'Notas',
  description: 'Aplicativo de notas simples e rápido, com salvamento automático e exportação.',
  author: 'Seu Nome',
  version: '1.0.0',
  category: 'Utilidades',
  themeColor: '#f59e0b',
  tags: ['notas', 'anotações', 'texto', 'produtividade'],
  socials: []
}
];