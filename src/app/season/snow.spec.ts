import { TestBed } from '@angular/core/testing';
import { isSnowSeason, Snow } from './snow';

describe('isSnowSeason', () => {
  it('is on in December only', () => {
    expect(isSnowSeason(new Date(2026, 11, 5))).toBe(true);
    expect(isSnowSeason(new Date(2026, 11, 31))).toBe(true);
    expect(isSnowSeason(new Date(2027, 0, 1))).toBe(false);
    expect(isSnowSeason(new Date(2026, 10, 30))).toBe(false);
  });
});

describe('Snow', () => {
  it('draws nothing when motion is not allowed (jsdom has no matchMedia)', async () => {
    const f = TestBed.createComponent(Snow);
    await f.whenStable();
    expect((f.nativeElement as HTMLElement).querySelector('canvas')).toBeNull();
  });
});
