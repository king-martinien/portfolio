import { motionAllowed } from './motion';

const fakeWindow = (reduce: boolean) => ({ matchMedia: () => ({ matches: reduce }) }) as unknown as Window;

describe('motionAllowed', () => {
  it('is false on the server', () => expect(motionAllowed(null)).toBe(false));
  it('is false when the user prefers reduced motion', () => expect(motionAllowed(fakeWindow(true))).toBe(false));
  it('is false when matchMedia is unavailable', () => expect(motionAllowed({} as Window)).toBe(false));
  it('is true otherwise', () => expect(motionAllowed(fakeWindow(false))).toBe(true));
});
