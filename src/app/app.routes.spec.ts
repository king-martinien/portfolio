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

  it('serves /en/projects in English', async () => {
    const harness = await RouterTestingHarness.create('/en/projects');
    expect(harness.routeNativeElement?.textContent).toContain('en:projects');
  });

  it('serves /parcours in French', async () => {
    const harness = await RouterTestingHarness.create('/parcours');
    expect(harness.routeNativeElement?.textContent).toContain('fr:experience');
  });

  it('serves / as the French home', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.textContent).toContain('fr:home');
  });
});
