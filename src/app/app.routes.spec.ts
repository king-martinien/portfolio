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
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Expériences & formation');
  });

  it('serves / as the French home', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Martinien FOKOUE');
  });
});

describe('bundle splitting', () => {
  it('loads every page but the home only when visited', () => {
    const children = routes[routes.length - 1].children!;
    const eager = children.filter((r) => r.component).map((r) => r.path);
    expect(eager).toEqual(['']);
    expect(routes.find((r) => r.path === 'og-card/:id')!.loadComponent).toBeDefined();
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
