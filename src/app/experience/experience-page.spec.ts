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

  it('shows the education with the school logos', async () => {
    const { el } = await render();
    const section = el.querySelector('[data-education]')!;
    expect(section.textContent).toContain('Formation');
    const edu = contentFor('fr').education;
    expect(section.querySelectorAll('li').length).toBe(edu.length);
    expect(section.querySelector('img[src="/schools/enspd.png"]')).not.toBeNull();
    expect(section.textContent).toContain('IUT de Douala');
  });
});
