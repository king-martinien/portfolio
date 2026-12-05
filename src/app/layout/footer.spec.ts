import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  async function render() {
    TestBed.configureTestingModule({ imports: [Footer], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Footer);
    fixture.componentRef.setInput('lang', 'fr');
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('invites to get in touch with a mailto link', async () => {
    const el = await render();
    expect(el.textContent).toContain('Un projet en tête ?');
    expect(el.querySelector('a[href="mailto:martinienfokoue@gmail.com"]')).not.toBeNull();
  });

  it('separates links with decorative ✦ hidden from screen readers', async () => {
    const el = await render();
    const seps = [...el.querySelectorAll('[data-sep]')];
    expect(seps.length).toBeGreaterThan(0);
    expect(seps.every((s) => s.textContent!.includes('✦') && s.getAttribute('aria-hidden') === 'true')).toBe(true);
  });

  it('has a "Me retrouver" column with every network and the email', async () => {
    const el = await render();
    const col = el.querySelector('[data-find-me]')!;
    expect(col.textContent).toContain('Me retrouver');
    for (const label of ['GitHub', 'LinkedIn', 'X', 'Email']) expect(col.textContent).toContain(label);
    expect(col.querySelectorAll('svg').length).toBe(4);
  });

  it('shows the copyright with the current year', async () => {
    const el = await render();
    expect(el.textContent).toContain(`© ${new Date().getFullYear()} Martinien Fokoue`);
  });
});
