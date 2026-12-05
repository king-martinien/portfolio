import { TestBed } from '@angular/core/testing';
import { contentFor } from '../content/content';
import { ExperiencePage } from './experience-page';

describe('ExperiencePage', () => {
  it('shows the education path after the work experience', async () => {
    const fixture = TestBed.createComponent(ExperiencePage);
    fixture.componentRef.setInput('lang', 'fr');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const section = el.querySelector('[data-education]')!;
    expect(section.textContent).toContain('Formation');
    const items = section.querySelectorAll('li');
    expect(items.length).toBe(contentFor('fr').education.length);
    expect(items[0].textContent).toContain(contentFor('fr').education[0].school);
  });
});
