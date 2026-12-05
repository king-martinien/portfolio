import { PATHS, postPath } from './paths';

describe('paths', () => {
  it('maps pages to French URLs', () => {
    expect(PATHS.fr.home).toBe('/');
    expect(PATHS.fr.projects).toBe('/projets');
    expect(PATHS.fr.experience).toBe('/parcours');
  });

  it('builds post URLs', () => {
    expect(postPath('fr', 'x')).toBe('/blog/x');
  });
});
