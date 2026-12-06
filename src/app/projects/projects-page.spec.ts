import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { contentFor } from '../content/content';
import { ProjectsPage } from './projects-page';
import { ProjectsSection } from './projects-section';

describe('ProjectsSection (home)', () => {
  it('lists only featured projects, without filters', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProjectsSection);
    fixture.componentRef.setInput('lang', 'fr');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const featured = contentFor('fr').projects.filter((p) => p.featured).length;
    expect(el.querySelectorAll('app-project-row').length).toBe(featured);
    expect(el.querySelector('[aria-pressed]')).toBeNull();
    expect(el.textContent).toContain('Projets récents');
  });
});

describe('ProjectsPage', () => {
  it('filters to client projects when the client pill is pressed', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.componentRef.setInput('lang', 'fr');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const pill = el.querySelector('button[data-filter="client"]') as HTMLButtonElement;
    expect(pill.className).not.toContain('rounded-full'); // squarer, like the Freelance badge
    pill.click();
    await fixture.whenStable();
    expect(pill.getAttribute('aria-pressed')).toBe('true');
    const clients = contentFor('fr').projects.filter((p) => p.category === 'client').length;
    expect(el.querySelectorAll('app-project-card').length).toBe(clients);
  });

  it('shows every project as a card in a grid', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.componentRef.setInput('lang', 'fr');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-project-card').length).toBe(contentFor('fr').projects.length);
  });

  it('only offers filters that have projects behind them', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.componentRef.setInput('lang', 'fr');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const used = new Set(contentFor('fr').projects.map((p) => p.category));
    const shown = [...el.querySelectorAll('button[data-filter]')].map((b) => b.getAttribute('data-filter'));
    expect(shown).toEqual(['all', ...(['client', 'produit', 'open-source'] as const).filter((k) => used.has(k))]);
  });

  it('announces how many projects the filter shows', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.componentRef.setInput('lang', 'fr');
    await fixture.whenStable();
    const status = (fixture.nativeElement as HTMLElement).querySelector('[role="status"]')!;
    expect(status.textContent).toContain(`${contentFor('fr').projects.length} projets`);
  });
});
