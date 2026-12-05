import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { contentFor } from '../content/content';
import { NotFoundPage } from '../not-found/not-found-page';
import { SetupPage } from './setup-page';

describe('SetupPage', () => {
  it('lists every tool grouped by category, linking out', async () => {
    const fixture = TestBed.createComponent(SetupPage);
    fixture.componentRef.setInput('lang', 'fr');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const setup = contentFor('fr').setup;
    expect(el.querySelectorAll('h2').length).toBe(setup.length);
    const total = setup.reduce((n, g) => n + g.items.length, 0);
    expect(el.querySelectorAll('li a[target="_blank"]').length).toBe(total);
  });
});

describe('NotFoundPage', () => {
  it('says the page does not exist and links home', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(NotFoundPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain("Cette page n'existe pas.");
    expect(el.querySelector('a[href="/"]')).not.toBeNull();
  });
});
