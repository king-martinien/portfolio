import { TestBed } from '@angular/core/testing';
import { contentFor } from '../content/content';
import { OgCard } from './og-card';

async function render(id: string) {
  const f = TestBed.createComponent(OgCard);
  f.componentRef.setInput('id', id);
  await f.whenStable();
  return f.nativeElement as HTMLElement;
}

describe('OgCard (1200×630 link preview, screenshotted at build)', () => {
  it('shows the project logo, name, summary and stack', async () => {
    const p = contentFor('fr').projects.find((x) => x.id === 'zowia')!;
    const el = await render('zowia');
    const card = el.querySelector('[data-og]') as HTMLElement;
    expect(card.style.width).toBe('1200px');
    expect(card.style.height).toBe('630px');
    expect(el.querySelector('img[src="/projects/zowia.webp"]')).not.toBeNull();
    expect(el.querySelector('h1')!.textContent).toContain('Zowia');
    expect(el.textContent!.replace(/\u00a0/g, ' ')).toContain(p.summary);
    expect(el.querySelectorAll('[data-og-stack] li').length).toBe(p.stack.length);
    expect(el.textContent).toContain('martinienfokoue.me');
  });

  it('keeps itself out of search results', async () => {
    await render('zowia');
    expect(document.head.querySelector('meta[name="robots"]')!.getAttribute('content')).toBe('noindex');
  });
});
