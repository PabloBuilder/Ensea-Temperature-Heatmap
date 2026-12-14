import { findCampusRooms, findEquipmentRooms } from './campus-finder'
import { defaultPreferences, matchesRoomPreferences, roomUsage } from './room-usage'
import type { RoomRating } from './model'

const rating = (id: string, score: number): RoomRating => ({
  room: { id, score, heating: false, cooling: false }, fill: '#fff', optimal: false,
})

it('takes eligibility from the CSV, not from the floor or the fact that a temperature exists', () => {
  expect(roomUsage('D374').access).toBe('allowed')
  expect(roomUsage('D376').access).toBe('allowed')
  expect(roomUsage('D253').access).toBe('excluded')
  expect(roomUsage('D267').access).toBe('excluded')
  expect(roomUsage('A102').access).toBe('unknown')
  expect(roomUsage('unlisted').access).toBe('unknown')
})

it('only suggests rooms with matching uses and does not infer PCs from a generic study space', () => {
  const solo = { ...defaultPreferences, workMode: 'solo' } as const
  const group = { ...defaultPreferences, workMode: 'group' } as const
  expect(matchesRoomPreferences('D101', solo)).toBe(true)
  expect(matchesRoomPreferences('D101', group)).toBe(false)
  expect(matchesRoomPreferences('C17', group)).toBe(true)
  expect(matchesRoomPreferences('C17', solo)).toBe(false)
  expect(matchesRoomPreferences('D151', group)).toBe(true)
  expect(matchesRoomPreferences('D151', { ...group, needsWorkstation: true })).toBe(false)
  expect(matchesRoomPreferences('D297', { ...group, needsWorkstation: true })).toBe(true)
})

it('filters before ranking, including when equipment priority is enabled', () => {
  const eligible = (id: string) => matchesRoomPreferences(id, { workMode: 'group', needsWorkstation: true })
  const candidates = [rating('A302', 14), rating('D253', 15), rating('D151', 16), rating('D374', 21), rating('D376', 23)]
  expect(findCampusRooms(candidates, 'cool', {}, new Set(), eligible).map(x => x.room.id)).toEqual(['D374'])
  const equipment = Object.fromEntries(candidates.map(x => [x.room.id, { cooling: true }]))
  expect(findEquipmentRooms('cool', {}, equipment, eligible).map(x => x.id)).toEqual(['D374', 'D376'])
})
