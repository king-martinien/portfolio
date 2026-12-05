import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('language routing', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding(), withRouterConfig({ paramsInheritanceStrategy: 'always' }))],
    });
  });

  it('serves /parcours in French', async () => {
    const harness = await RouterTestingHarness.create('/parcours');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Mon parcours');
  });

  it('serves / as the French home', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain("Salut, moi c'est Martinien.");
  });
});

describe('layout', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding(), withRouterConfig({ paramsInheritanceStrategy: 'always' }))],
    });
  });

  it('starts with a skip link to the main content', async () => {
    const harness = await RouterTestingHarness.create('/');
    const first = harness.routeNativeElement!.querySelector('a');
    expect(first!.getAttribute('href')).toBe('#main');
    expect(harness.routeNativeElement!.querySelector('main#main')).not.toBeNull();
  });
});
