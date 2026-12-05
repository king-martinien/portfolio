import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeToggle } from './theme-toggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('light');
  });

  async function render() {
    const fixture = TestBed.createComponent(ThemeToggle);
    await fixture.whenStable();
    return fixture;
  }

  it('switches to the light theme and remembers it', async () => {
    const fixture = await render();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.getAttribute('aria-label')).toBe('Passer au thème clair');
    button.click();
    await fixture.whenStable();
    expect(TestBed.inject(DOCUMENT).documentElement.classList.contains('light')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('light');
    expect(button.getAttribute('aria-label')).toBe('Passer au thème sombre');
  });

  it('uses the shared icon-button style (pointer cursor)', async () => {
    const fixture = await render();
    expect((fixture.nativeElement as HTMLElement).querySelector('button')!.classList).toContain('cursor-pointer');
  });

  it('switches back to dark', async () => {
    document.documentElement.classList.add('light');
    const fixture = await render();
    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();
    await fixture.whenStable();
    expect(document.documentElement.classList.contains('light')).toBe(false);
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});
