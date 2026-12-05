import { iconColor, socialIcon, techIcon } from './brand-icons';

describe('brand icons', () => {
  it('finds tech icons whatever the case', () => {
    expect(techIcon('Angular')?.title).toBe('Angular');
    expect(techIcon('angular')?.title).toBe('Angular');
    expect(techIcon('Tailwind CSS')?.title).toBe('Tailwind CSS');
  });

  it('returns undefined for unknown tech', () => {
    expect(techIcon('Cobol 85')).toBeUndefined();
  });

  it('has an icon for every social network', () => {
    expect(socialIcon('GitHub').path).toBeTruthy();
    expect(socialIcon('LinkedIn').path).toBeTruthy();
    expect(socialIcon('X').path).toBeTruthy();
  });

  it('keeps bright brand colours and falls back to currentColor for dark ones', () => {
    expect(iconColor({ title: 'A', path: 'M0', hex: 'DD0031' })).toBe('#DD0031');
    expect(iconColor({ title: 'B', path: 'M0', hex: '181717' })).toBe('currentColor');
    expect(iconColor({ title: 'C', path: 'M0' })).toBe('currentColor');
  });
});
