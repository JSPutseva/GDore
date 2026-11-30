/**
 * Localised content. English is the source (works.ts, timeline.ts, collections.ts); French comes from fr.ts.
 * A missing French entry fails the build rather than silently showing English.
 */
import { rooms as roomsEn, type Room } from './works';
import { intro as introEn, timeline as timelineEn } from './timeline';
import {
  featured as featuredEn,
  index as indexEn,
  elsewhere as elsewhereEn,
  inPrint as inPrintEn,
  type Country,
} from './collections';
import * as fr from './fr';
import { typeset, type Lang } from '../i18n/ui';

function need<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error(`Missing French translation: ${what} (src/data/fr.ts)`);
  return value;
}

export function getRooms(lang: Lang): Room[] {
  if (lang === 'en') return roomsEn;
  return roomsEn.map((r) => ({
    ...r,
    ...typeset(need(fr.rooms[r.id], `room ${r.id}`)),
    plates: r.plates.map((p) => {
      const t = typeset(need(fr.plates[p.slug], `plate ${p.slug}`));
      // French fields replace the English ones entirely (no English note/quote leaking through)
      return { slug: p.slug, title: t.title, ref: t.ref, alt: t.alt, quote: t.quote, translation: t.translation, note: t.note };
    }),
  }));
}

/** Flat, numbered list of every plate — catalogue numbers run through the whole show. */
export function getCatalogue(lang: Lang) {
  return getRooms(lang)
    .flatMap((room) => room.plates.map((plate) => ({ ...plate, room })))
    .map((p, i) => ({ ...p, no: i + 1 }));
}

export function getIntro(lang: Lang): string[] {
  return lang === 'en' ? introEn : typeset(fr.intro);
}

export function getTimeline(lang: Lang) {
  if (lang === 'en') return timelineEn;
  if (fr.timeline.length !== timelineEn.length) throw new Error('fr.timeline must have one entry per timeline moment');
  return timelineEn.map((m, i) => ({ ...m, ...typeset(fr.timeline[i]) }));
}

export function getFeatured(lang: Lang) {
  if (lang === 'en') return featuredEn;
  return featuredEn.map((f) => ({ ...f, original: undefined, ...typeset(need(fr.featured[f.slug], `featured ${f.slug}`)) }));
}

export function getIndex(lang: Lang): Country[] {
  if (lang === 'en') return indexEn;
  return indexEn.map((c) => ({
    country: need(fr.countries[c.country], `country ${c.country}`),
    museums: c.museums.map((m) => ({
      ...m,
      name: fr.museums[m.name] ?? m.name,
      city: fr.cities[m.city] ?? m.city,
      works: m.works.map((w) => typeset(need(fr.works[w], `work title "${w}"`))),
    })),
  }));
}

export function getElsewhere(lang: Lang) {
  if (lang === 'en') return elsewhereEn;
  return elsewhereEn.map((e, i) => ({ ...e, ...typeset(need(fr.elsewhere[i], `elsewhere #${i}`)) }));
}

export function getInPrint(lang: Lang) {
  if (lang === 'en') return inPrintEn;
  return inPrintEn.map((p, i) => ({ ...p, ...typeset(need(fr.inPrint[i], `inPrint #${i}`)) }));
}

export function getCounts() {
  return {
    museums: indexEn.reduce((n, c) => n + c.museums.length, 0),
    countries: indexEn.length,
  };
}
