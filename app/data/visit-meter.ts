/**
 * The visit meter (Google Analytics): whose visit runs it, and who is asked first.
 *
 * Every page is one cached copy for the whole world, so the server cannot know
 * where a visitor is. The browser's time zone can. In the zones of Europe, where
 * the law wants a yes before a statistics cookie is set, the meter stands still
 * until the visitor says yes; a browser that names no zone is treated the same.
 * Everywhere else it runs until the visitor says no.
 * Tested in tests/visit-meter.test.mjs, used by composables/useVisitMeter.ts.
 */

/** An answer is asked for again after this many months. */
const ANSWER_LASTS_MONTHS = 6

/** Europe reaches further than the zones called Europe/…: islands, enclaves, overseas regions. */
const EUROPE_ELSEWHERE = new Set([
  'Atlantic/Azores', 'Atlantic/Canary', 'Atlantic/Faroe', 'Atlantic/Faeroe', 'Atlantic/Jan_Mayen', 'Atlantic/Madeira', 'Atlantic/Reykjavik',
  'Africa/Ceuta', 'Asia/Nicosia', 'Asia/Famagusta', 'Indian/Reunion', 'Indian/Mayotte',
  'America/Cayenne', 'America/Guadeloupe', 'America/Marigot', 'America/Martinique',
])
const OTHER_CONTINENTS = ['Africa', 'America', 'Antarctica', 'Asia', 'Atlantic', 'Australia', 'Indian', 'Pacific']

/** Does this visit need a yes before anything is counted? */
export function needsYes(zone?: string | null): boolean {
  const [area, place] = String(zone || '').split('/')
  return !place || !OTHER_CONTINENTS.includes(area!) || EUROPE_ELSEWHERE.has(zone!)
}

/** What the visitor answered: true, false, or null when there is no answer or it has run out. */
export function readAnswer(stored: string | null, now = new Date()): boolean | null {
  try {
    const { run, on } = JSON.parse(stored || '{}') as { run?: unknown; on?: unknown }
    if (typeof run !== 'boolean' || typeof on !== 'string') return null
    const ends = new Date(on)
    ends.setMonth(ends.getMonth() + ANSWER_LASTS_MONTHS)
    return ends > now ? run : null      // a date nobody can read is never later than now
  } catch {
    return null
  }
}

export const writeAnswer = (run: boolean, now = new Date()) => JSON.stringify({ run, on: now.toISOString() })
