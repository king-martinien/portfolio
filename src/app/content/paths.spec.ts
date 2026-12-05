import { PATHS, postPath } from './paths';

describe('paths', () => {
  it('maps pages to per-language URLs', () => {
    expect(PATHS.en.projects).toBe('/en/projects');
    expect(PATHS.fr.experience).toBe('/parcours');
    expect(PATHS.fr.home).toBe('/');
    expect(PATHS.en.home).toBe('/en');
  });

  it('builds post URLs per language', () => {
    expect(postPath('en', 'x')).toBe('/en/blog/x');
    expect(postPath('fr', 'x')).toBe('/blog/x');
  });
});
