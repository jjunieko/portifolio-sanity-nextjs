const play = 'https://play.google.com/store/apps/details?id='
export const projects = [
  [
    'FitBank 450',
    'Desenvolvi funcionalidades de Pix, extrato e prova de vida para aplicativos bancários.',
    'Flutter, React, Node.js',
    play + 'br.com.fitbank.NewPortalApp',
  ],
  [
    'BRBCARD',
    'Criei e atualizei aplicativos de cartões e publiquei novas versões nas lojas.',
    'Ionic, Angular, PHP, SQL Server',
    play + 'br.com.moringadigital.cartaobrbapp',
  ],
  [
    'Ebserh · Gov.br',
    'Adaptei as interfaces dos aplicativos da Ebserh ao padrão visual do governo federal.',
    'React Native, Ionic, PHP, PostgreSQL',
    play + 'br.gov.ebserh.institucional',
  ],
  [
    'Assefaz',
    'Migrei o portal para uma arquitetura com Next.js e gestão de conteúdo pelo Sanity.',
    'Next.js, Sanity, Node.js',
    'https://www.assefaz.org.br/',
  ],
  [
    'Nação BRB FLA',
    'Participei da criação e evolução do aplicativo em Flutter.',
    'Flutter, Firebase, Node.js',
    play + 'br.com.brb.digitalflamengo',
  ],
  [
    'ASO Medicina',
    'Desenvolvi o site da clínica com conteúdo gerenciado pelo Sanity.',
    'React, Sanity',
    'https://asomedicina.com.br/',
  ],
  [
    'Working Tech',
    'Criei sites e painéis de dados e fiz ajustes em aplicativos móveis.',
    'Angular, PHP, React, Firebase, Ionic, Flutter',
    'https://workingtech.com.br/',
  ],
].map(([title, description, stack, url]) => ({
  title,
  description,
  stack,
  url,
}))
