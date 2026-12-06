import { TestBed } from '@angular/core/testing';
import { contentFor } from '../content/content';
import { ExperiencePage } from './experience-page';

async function render() {
  const fixture = TestBed.createComponent(ExperiencePage);
  fixture.componentRef.setInput('lang', 'fr');
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ExperiencePage', () => {
  it('keeps title, intro, CV and a short summary in a side column', async () => {
    const side = (await render()).querySelector('[data-side]')!;
    expect(side.querySelector('h1')!.textContent).toContain('Expériences & formation');
    expect(side.querySelector('app-cv-button')).not.toBeNull();
    const summary = side.querySelector('[data-summary]')!.textContent!;
    expect(summary).toContain('2021');
    expect(summary).toContain('3'); // ongoing roles, degrees
  });

  it('draws every experience as a node on one vertical line, ongoing ones running', async () => {
    const el = await render();
    const rows = el.querySelectorAll('[data-timeline] > li');
    expect(rows.length).toBe(contentFor('fr').experiences.length);
    for (const r of rows) expect(r.querySelector('[data-node]')).not.toBeNull();
    expect(rows[0].textContent).toContain('running');
    expect(rows[0].querySelector('h3')!.textContent).toContain('YesDrives');
  });

  it('has no filters and no counter (that layout was LN-like)', async () => {
    const el = await render();
    expect(el.querySelector('button[data-kind]')).toBeNull();
    expect(el.querySelector('[role="status"]')).toBeNull();
    expect(el.querySelector('[data-now]')).toBeNull();
  });

  it('shows the education on the same line style, dates first, with school logos', async () => {
    const section = (await render()).querySelector('[data-education]')!;
    const rows = section.querySelectorAll('ol > li');
    expect(rows.length).toBe(contentFor('fr').education.length);
    expect(rows[0].querySelector('[data-node]')).not.toBeNull();
    expect(rows[0].querySelector('[data-edu-dates]')!.textContent).toContain('2024');
    expect(rows[0].querySelector('h3')!.textContent).toContain('Master');
    expect(section.querySelector('img[src="/schools/enspd.webp"]')).not.toBeNull();
  });
});
