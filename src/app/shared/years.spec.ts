import { years } from './years';

describe('years', () => {
  it('shows a range, a single year, or an open range', () => {
    expect(years(2022, 2024, 'depuis')).toBe('2022 — 2024');
    expect(years(2026, 2026, 'depuis')).toBe('2026');
    expect(years(2024, undefined, 'depuis')).toBe('2024 — depuis');
  });
});
