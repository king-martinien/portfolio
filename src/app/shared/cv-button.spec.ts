import { TestBed } from '@angular/core/testing';
import { CvButton } from './cv-button';

async function render() {
  const f = TestBed.createComponent(CvButton);
  f.componentRef.setInput('href', '/cv.pdf');
  f.componentRef.setInput('label', 'Télécharger le CV');
  await f.whenStable();
  return f;
}

describe('CvButton', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('is a plain link to the PDF before any script runs', async () => {
    const a = (await render()).nativeElement.querySelector('a')! as HTMLAnchorElement;
    expect(a.getAttribute('href')).toBe('/cv.pdf');
    expect(a.textContent).toContain('Télécharger le CV');
  });

  it('spins while downloading, then opens the PDF in a new tab', async () => {
    let finish!: (r: Response) => void;
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>((r) => (finish = r))));
    const open = vi.spyOn(window, 'open').mockReturnValue({} as Window);
    const f = await render();
    const a = f.nativeElement.querySelector('a')! as HTMLAnchorElement;

    a.click();
    await f.whenStable();
    expect(a.getAttribute('aria-busy')).toBe('true');
    expect(a.querySelector('[data-spinner]')).not.toBeNull();
    expect(open).not.toHaveBeenCalled(); // the tab opens once the file is here, not on an empty page

    finish(new Response(new Blob(['%PDF'], { type: 'application/pdf' })));
    await new Promise((r) => setTimeout(r));
    await f.whenStable();
    expect(open).toHaveBeenCalledWith('/cv.pdf', '_blank', 'noopener');
    expect(a.getAttribute('aria-busy')).toBe('false');
    expect(a.querySelector('[data-spinner]')).toBeNull();
  });

  it('falls back to the link when the download fails', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('offline'))));
    const open = vi.spyOn(window, 'open').mockReturnValue({} as Window);
    const f = await render();
    const a = f.nativeElement.querySelector('a')! as HTMLAnchorElement;
    a.click();
    await new Promise((r) => setTimeout(r));
    await f.whenStable();
    expect(open).toHaveBeenCalledWith('/cv.pdf', '_blank', 'noopener');
    expect(a.getAttribute('aria-busy')).toBe('false');
  });
});
