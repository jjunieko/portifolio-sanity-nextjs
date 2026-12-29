# Portfólio de João Júnior

Use Node.js 26.x e npm para o site, como na Vercel. O Sanity Studio possui um lockfile independente.

## Site

Na raiz, execute `npm ci` e `npm run dev`. Abra http://localhost:3000.
Para validar, rode `npm run lint` e `npm run build`. O comando `npm start` serve a compilação.

- O arquivo `pages/index.js` contém as especialidades e os links de contato.
- A experiência em `src/career.json` segue a ordem do currículo, com as consultorias simultâneas. O primeiro vínculo alimenta o destaque. Ao mudar a empresa atual, atualize também as frentes de atuação em `pages/index.js`.
- Para gerar o CV público no Windows, use `python cv.py` com ReportLab e as fontes Arial instaladas. Revise o PDF antes de publicar. Mantenha o perfil original fora do projeto.
- O site usa os projetos de `src/profile.js` por padrão. Para habilitar o CMS, defina SANITY_PROJECT_ID e SANITY_DATASET em `.env.local`. A lista do CMS substitui a local quando houver projetos com URL HTTPS marcados para exibição pública. A página é revalidada a cada hora sob demanda.
- Para regenerar a ilustração, execute `node src/generate-knot.cjs`.

## Sanity Studio

Em `portifoliojr`, execute `npm ci`, depois `npm run dev` ou `npm run build`.
O Studio usa o dataset production. Publicar alterações no Studio altera esse dataset.

O site só lê dados públicos. Não inclua tokens em variáveis NEXT_PUBLIC nem em arquivos versionados. O contato é feito pelo LinkedIn.

A opção de exibição controla apenas a página. Não coloque contatos privados nem mensagens em datasets públicos. Revogue a credencial antiga no painel do Sanity e revise os dados já publicados.
