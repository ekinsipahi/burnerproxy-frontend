// The visit meter (app/data/visit-meter.ts): whose visit needs a yes first, and how long an answer counts.
//   node tests/visit-meter.test.mjs      (Node 22.18 or newer, no packages)
import assert from 'node:assert/strict'
import { needsYes, readAnswer, writeAnswer } from '../app/data/visit-meter.ts'

// Asked first: Europe, its islands and overseas regions, and every browser that names no place
for (const zone of ['Europe/Berlin', 'Europe/Dublin', 'Europe/Kyiv', 'Arctic/Longyearbyen', 'Atlantic/Canary', 'Atlantic/Azores', 'Atlantic/Madeira',
  'Atlantic/Reykjavik', 'Atlantic/Faroe', 'Africa/Ceuta', 'Asia/Nicosia', 'Asia/Famagusta', 'Indian/Reunion', 'Indian/Mayotte', 'America/Martinique',
  'America/Cayenne', 'Etc/UTC', 'UTC', 'GMT', 'CET', '', 'America/', null, undefined]) {
  assert.equal(needsYes(zone), true, `asked first: ${zone}`)
}
// Counted from the first page
for (const zone of ['America/New_York', 'America/Argentina/Buenos_Aires', 'America/Sao_Paulo', 'Asia/Jakarta', 'Asia/Dubai', 'Africa/Lagos',
  'Australia/Sydney', 'Pacific/Auckland', 'Atlantic/Bermuda', 'Indian/Maldives', 'Antarctica/McMurdo']) {
  assert.equal(needsYes(zone), false, `not asked: ${zone}`)
}

// An answer counts for six months
const day = new Date('2027-03-15T09:00:00Z')
const yes = writeAnswer(true, day), no = writeAnswer(false, day)
assert.equal(readAnswer(yes, new Date('2027-03-16T09:00:00Z')), true)
assert.equal(readAnswer(no, new Date('2027-09-14T09:00:00Z')), false)
assert.equal(readAnswer(yes, new Date('2027-09-16T09:00:00Z')), null, 'asked again after six months')
assert.equal(readAnswer(no, new Date('2027-09-16T09:00:00Z')), null)

// Whatever else stands in the storage is no answer
for (const junk of [null, '', 'false', '[]', '{', '{}', '{"run":true}', '{"run":"yes","on":"2027-03-15T09:00:00Z"}', '{"run":true,"on":"one day"}', '{"run":false,"on":7}']) {
  assert.equal(readAnswer(junk, day), null, `no answer: ${junk}`)
}
console.log('visit meter: all checks passed')
