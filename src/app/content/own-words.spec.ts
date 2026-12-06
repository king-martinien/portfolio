import { contentFor } from './content';

// Phrases too close to lndev.me (LN): the site must say things in its own words.
const TOO_CLOSE = [
  /ce que j'ai construit/i, // "Products I've built and shipped"
  /de bout en bout/i, // "end to end"
  /de la maquette à/i, // "from designs to maintenance"
  /m'ont appris/i, // "Teams, products, and plenty learned along the way"
  /^mon parcours$/i, // "The journey"
  /quelques projets open source/i, // "some open source, some free, some paid"
];

describe('French copy', () => {
  it('uses none of the phrasings borrowed from LN', () => {
    const text = JSON.stringify(contentFor('fr'));
    const values = [text, ...Object.values(contentFor('fr').ui).map(String)];
    for (const re of TOO_CLOSE) for (const v of values) expect(v).not.toMatch(re);
  });
});
