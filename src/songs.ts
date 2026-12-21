// The songs live in songs.json, described by songs.schema.json.
// Run `npm test` after editing them to check the list.

import file from './songs.json' with { type: 'json' }
import type { Group } from './types.ts'

/** The song file as it is, for checking with `findProblems`. */
export const songFile: unknown = file

/** The groups of the song file, assuming that it passed the checks. */
export const groups = (file as unknown as { groups: Group[] }).groups
