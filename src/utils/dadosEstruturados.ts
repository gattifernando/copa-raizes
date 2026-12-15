/** Dados schema.org compartilhados entre as páginas. */

export const SITE = 'https://coparaizes.com.br';

export const organizacao = {
  '@type': 'SportsOrganization',
  '@id': `${SITE}/#organizacao`,
  name: 'Copa Raízes',
  url: `${SITE}/`,
  sport: 'Futebol',
  sameAs: ['https://instagram.com/coparaizes'],
};

export const local = {
  '@type': 'Place',
  name: 'Vinhático',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Montanha',
    addressRegion: 'ES',
    addressCountry: 'BR',
  },
};
