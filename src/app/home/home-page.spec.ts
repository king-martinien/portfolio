import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home-page';

async function render() {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(HomePage);
  fixture.componentRef.setInput('lang', 'fr');
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('HomePage', () => {
  it('introduces himself as a software engineer and fullstack developer', async () => {
    const el = await render();
    const h1 = el.querySelector('h1')!.textContent!;
    expect(h1).toContain('Martinien FOKOUE');
    expect(h1).toContain('ingénieur logiciel');
    expect(h1).toContain('fullstack');
    expect(el.querySelector('[data-intro]')!.textContent).toContain('Polytechnique de Douala');
    expect(h1).not.toContain('Douala');
  });

  it('keeps the intro short, with tech chips like Arthur', async () => {
    const intro = (await render()).querySelector('[data-intro]')!;
    expect(intro.querySelectorAll('p').length).toBe(2);
    expect(intro.textContent).not.toContain('Écrivez-moi');
    expect(intro.textContent).not.toContain('mes propres serveurs');
    const chip = intro.querySelector('[data-chip]')!;
    expect(chip.textContent).toContain('Angular');
    expect(chip.querySelector('img')).not.toBeNull();
  });

  it('lists Claude among the tools', async () => {
    expect((await render()).querySelector('[data-stack-group]:last-child')!.textContent).toContain('Claude');
  });

  it('shows 6 projects, including SOS Enfants Disparus', async () => {
    const el = await render();
    expect(el.querySelectorAll('app-project-row').length).toBe(6);
    expect(el.textContent).toContain('SOS Enfants Disparus');
  });

  it('has no availability pill', async () => {
    expect((await render()).querySelector('[data-availability]')).toBeNull();
  });

  it('uses icons, never text arrows or symbols', async () => {
    const el = await render();
    expect(el.textContent).not.toMatch(/[→←↓↗✦]/);
    expect(el.querySelector('a[href="/projets"] svg')).not.toBeNull();
  });

  it('offers a contact button with its icon', async () => {
    const el = await render();
    expect(el.querySelector('a[href="mailto:martinienfokoue@gmail.com"] svg')).not.toBeNull();
  });

  it('gives the contact and CV buttons the same width on mobile', async () => {
    const el = await render();
    const contact = el.querySelector('a[href^="mailto:"].btn-lg')!;
    const cv = el.querySelector('app-cv-button')!;
    for (const b of [contact, cv]) expect(b.className).toMatch(/(^|\s)flex-1(\s|$)/);
  });

  it('offers the CV download next to the contact button', async () => {
    const a = (await render()).querySelector('app-cv-button a[href="/cv-martinien-fokoue.pdf"]')!;
    expect(a.textContent).toContain('Télécharger le CV');
    expect(a.querySelector('svg')).not.toBeNull();
  });

  it('shows tech logos in the stack', async () => {
    const el = await render();
    expect(el.querySelector('[data-stack-group] svg')).not.toBeNull();
  });

  it('shows the profile photo instead of a banner', async () => {
    const el = await render();
    expect(el.querySelector('img[src="/me.webp"]')!.getAttribute('alt')).toContain('Martinien');
    expect(el.textContent).not.toContain('MF');
  });

  it('puts the experience next to the projects with a link to the full path', async () => {
    const el = await render();
    const aside = el.querySelector('aside')!;
    expect(aside.querySelector('a[href="/parcours"]')).not.toBeNull();
    expect(aside.querySelector('[data-current]')).not.toBeNull();
  });

  it('lists the networks under the photo as "Suivre sur …" links', async () => {
    const el = await render();
    const links = el.querySelectorAll('[data-photo-socials] a');
    expect(links.length).toBe(3);
    expect(links[0].textContent).toContain('Suivre sur GitHub');
    expect(links[0].querySelector('svg')).not.toBeNull();
  });

  it('never breaks a "Suivre sur …" label over two lines (iPhone 12)', async () => {
    const links = (await render()).querySelectorAll('[data-photo-socials] a');
    for (const a of links) expect(a.className).toContain('whitespace-nowrap');
  });

  it('puts education in the parcours card, in its own block after the experience', async () => {
    const el = await render();
    const edu = el.querySelector('[data-education]')!;
    expect(edu.textContent).toContain('Formation');
    expect(edu.closest('aside')!.querySelector('[data-current]')).not.toBeNull();
    expect(edu.querySelector('[data-current]')).toBeNull();
  });

  it('renders the 4 stats with their final values', async () => {
    const el = await render();
    const stats = el.querySelectorAll('[data-stat]');
    expect(stats.length).toBe(4);
    expect(stats[0].textContent).toContain('40+');
  });

  it('titles the stack section with a real heading', async () => {
    expect((await render()).querySelector('h2#stack-title')).not.toBeNull();
  });

  it('shows the 4 stack groups', async () => {
    const el = await render();
    expect(el.querySelectorAll('[data-stack-group]').length).toBe(4);
  });

  it('never uses the copied headings', async () => {
    const text = (await render()).textContent!;
    expect(text).not.toContain('En ce moment');
    expect(text).not.toContain('Projets à la une');
  });
});

describe('HomePage SEO', () => {
  it('describes him as a Person with his schools and networks', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const f = TestBed.createComponent(HomePage);
    f.componentRef.setInput('lang', 'fr');
    await f.whenStable();
    const ld = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(ld['@type']).toBe('Person');
    expect(ld.name).toBe('Martinien FOKOUE');
    expect(ld.jobTitle).toContain('Ingénieur logiciel');
    expect(ld.sameAs).toContain('https://github.com/king-martinien');
    expect(ld.alumniOf.map((s: { name: string }) => s.name)).toContain('Polytechnique de Douala (ENSPD)');
  });
});
