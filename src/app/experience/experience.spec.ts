import { TestBed } from '@angular/core/testing';
import { contentFor } from '../content/content';
import { ExperienceList } from './experience-list';

async function render(detailed: boolean) {
  const fixture = TestBed.createComponent(ExperienceList);
  fixture.componentRef.setInput('items', contentFor('fr').experiences);
  fixture.componentRef.setInput('lang', 'fr');
  fixture.componentRef.setInput('detailed', detailed);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ExperienceList', () => {
  it('pins every ongoing role with a running dot', async () => {
    const el = await render(false);
    const n = contentFor('fr').experiences.filter((e) => e.current).length;
    expect(n).toBeGreaterThan(1);
    expect(el.querySelectorAll('[data-current]').length).toBe(n);
    expect(el.querySelectorAll('[data-current] .running-dot').length).toBe(n);
  });

  it('pins the current role first with a running dot', async () => {
    const el = await render(false);
    const current = el.querySelector('[data-current]')!;
    expect(current.textContent).toContain('running');
    expect(current.querySelector('.running-dot')).not.toBeNull();
    expect(current.textContent).toContain('depuis 2026');
  });

  it('lists past roles with a mono date range and their kind', async () => {
    const el = await render(false);
    const rows = el.querySelectorAll('[data-row]');
    expect(rows.length).toBe(contentFor('fr').experiences.filter((e) => !e.current).length);
    expect(rows[0].textContent).toContain('2025');
    expect(rows[0].textContent).not.toContain('2025 — 2025');
    expect(rows[0].textContent).toContain('Freelance');
  });

  it('shows summaries only when detailed', async () => {
    const summary = contentFor('fr').experiences[1].summary;
    expect((await render(false)).textContent).not.toContain(summary);
    TestBed.resetTestingModule();
    expect((await render(true)).textContent).toContain(summary);
  });

  it('shows each company logo in the compact list too', async () => {
    TestBed.resetTestingModule();
    const fixture = TestBed.createComponent(ExperienceList);
    fixture.componentRef.setInput('items', contentFor('fr').experiences);
    fixture.componentRef.setInput('lang', 'fr');
    fixture.componentRef.setInput('compact', true);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const withLogo = contentFor('fr').experiences.filter((e) => e.logo).length;
    expect(el.querySelectorAll('img[data-company-logo]').length).toBe(withLogo);
  });
});
