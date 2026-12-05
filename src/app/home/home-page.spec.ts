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
  it('introduces him by name, title and degree', async () => {
    const el = await render();
    expect(el.querySelector('h1')!.textContent!.trim()).toBe('Martinien Fokoue');
    const title = el.querySelector('[data-title]')!.textContent!;
    expect(title).toContain('Ingénieur logiciel');
    expect(title).toContain('Douala');
    expect(el.querySelector('[data-intro]')!.textContent).toContain('Polytechnique de Douala');
  });

  it('shows availability for freelance and jobs', async () => {
    expect((await render()).querySelector('[data-availability]')!.textContent).toContain('Disponible');
  });

  it('offers a contact button with its icon', async () => {
    const el = await render();
    expect(el.querySelector('a[href="mailto:martinienfokoue@gmail.com"] svg')).not.toBeNull();
  });

  it('hides the CV button while there is no CV file', async () => {
    expect((await render()).querySelector('a[download]')).toBeNull();
  });

  it('shows tech logos in the stack', async () => {
    const el = await render();
    expect(el.querySelector('[data-stack-group] svg')).not.toBeNull();
  });

  it('shows the profile photo instead of a banner', async () => {
    const el = await render();
    expect(el.querySelector('img[src="/me.jpg"]')!.getAttribute('alt')).toContain('Martinien');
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

  it('keeps education in its own card, apart from the experience', async () => {
    const el = await render();
    const edu = el.querySelector('[data-education]')!;
    expect(edu.textContent).toContain('Formation');
    expect(edu.closest('aside')!.querySelector('[data-current]')).toBeNull();
  });

  it('renders the 4 stats with their final values', async () => {
    const el = await render();
    const stats = el.querySelectorAll('[data-stat]');
    expect(stats.length).toBe(4);
    expect(stats[0].textContent).toContain('40+');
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
