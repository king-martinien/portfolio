import { TestBed } from '@angular/core/testing';
import { contentFor } from '../content/content';
import { ExperiencePage } from './experience-page';

async function render() {
  const fixture = TestBed.createComponent(ExperiencePage);
  fixture.componentRef.setInput('lang', 'fr');
  await fixture.whenStable();
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

describe('ExperiencePage', () => {
  it('lists every experience on a timeline, the current one flagged running', async () => {
    const { el } = await render();
    const rows = el.querySelectorAll('[data-timeline] > li');
    expect(rows.length).toBe(contentFor('fr').experiences.length);
    expect(rows[0].textContent).toContain('running');
  });

  it('filters the timeline by kind', async () => {
    const { fixture, el } = await render();
    const pill = el.querySelector('button[data-kind="freelance"]') as HTMLButtonElement;
    pill.click();
    await fixture.whenStable();
    const n = contentFor('fr').experiences.filter((e) => e.kind === 'freelance').length;
    expect(el.querySelectorAll('[data-timeline] > li').length).toBe(n);
    expect(pill.getAttribute('aria-pressed')).toBe('true');
  });

  it('only offers the kinds that have at least one experience', async () => {
    const { el } = await render();
    const shown = [...el.querySelectorAll('button[data-kind]')].map((b) => b.getAttribute('data-kind'));
    const used = new Set(contentFor('fr').experiences.map((e) => e.kind));
    expect(shown).toEqual(['all', ...(['entreprise', 'mission', 'freelance'] as const).filter((k) => used.has(k))]);
  });

  it('shows the education with the school logos', async () => {
    const { el } = await render();
    const section = el.querySelector('[data-education]')!;
    expect(section.textContent).toContain('Formation');
    const edu = contentFor('fr').education;
    expect(section.querySelectorAll('li').length).toBe(edu.length);
    expect(section.querySelector('img[src="/schools/enspd.webp"]')).not.toBeNull();
    expect(section.textContent).toContain('IUT de Douala');
  });

  it('lays out each degree like the timeline: dates on the left, degree as a heading', async () => {
    const { el } = await render();
    const rows = el.querySelectorAll('[data-education] ol > li');
    expect(rows.length).toBe(3);
    expect(rows[0].firstElementChild!.hasAttribute('data-edu-dates')).toBe(true);
    expect(rows[0].querySelector('h3')!.textContent).toContain('Master');
    expect(el.querySelector('[data-edu-card]')).toBeNull();
  });

  it('lists every ongoing role in the header card', async () => {
    const { el } = await render();
    const names = [...el.querySelectorAll('[data-now] [data-now-item] b')].map((b) => b.textContent);
    expect(names).toEqual(['YesDrives', 'L.SAHA TECH', 'Nextbiot Consulting']);
  });

  it('announces the number of experiences when filtering', async () => {
    const { el } = await render();
    expect(el.querySelector('[role="status"]')!.textContent).toContain('expériences');
  });
});
