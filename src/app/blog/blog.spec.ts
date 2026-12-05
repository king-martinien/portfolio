import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BlogSection } from './blog-section';
import { PostPage } from './post-page';

describe('blog', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  const post = { slug: 's', lang: 'fr' as const, title: 'Titre', date: '2026-11-12', summary: 'R', tags: [], readingMinutes: 6, html: '<p>x</p>' };

  async function section(posts: (typeof post)[]) {
    const fixture = TestBed.createComponent(BlogSection);
    fixture.componentRef.setInput('lang', 'fr');
    fixture.componentRef.setInput('posts', posts);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('BlogSection renders nothing without posts', async () => {
    expect((await section([])).querySelector('section')).toBeNull();
  });

  it('BlogSection shows date and reading time above the title', async () => {
    const el = await section([post]);
    expect(el.querySelector('time')!.getAttribute('datetime')).toBe('2026-11-12');
    expect(el.textContent).toContain('6 min');
    expect(el.querySelector('a[href="/blog/s"]')!.textContent).toContain('Titre');
  });

  it('PostPage shows not found and a link home for an unknown slug', async () => {
    const fixture = TestBed.createComponent(PostPage);
    fixture.componentRef.setInput('lang', 'fr');
    fixture.componentRef.setInput('slug', 'nope');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain("Cette page n'existe pas.");
    expect(el.querySelector('a[href="/"]')).not.toBeNull();
  });
});
