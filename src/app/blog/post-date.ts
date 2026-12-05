const FMT = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** "2026-11-12" → "12 nov. 2026" (Intl, so no Angular locale data to register). */
export function postDate(iso: string): string {
  return FMT.format(new Date(`${iso}T00:00:00Z`));
}
