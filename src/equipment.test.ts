import { findCampusRooms, findEquipmentRooms } from './campus-finder'
import { hasRelevantEquipment } from './equipment'
import type { RoomRating } from './model'

it('prioritizes only confirmed mapped equipment, respecting exclusions and direction', () => {
  const inventory = { A105: { cooling: true }, C301: { cooling: true }, D293: { heating: true }, unknown: { cooling: true } }
  expect(findEquipmentRooms('cool', { C301: 'restricted' }, inventory).map(({ id }) => id)).toEqual(['A105'])
  expect(findEquipmentRooms('warm', {}, inventory).map(({ id }) => id)).toEqual(['D293'])
  expect(hasRelevantEquipment('A105', 'warm', inventory)).toBe(false)
  expect(hasRelevantEquipment('missing', 'cool', inventory)).toBe(false)
})

it('finds the best remaining passive room after excluding equipped recommendations', () => {
  const rating = (id: string, score: number): RoomRating => ({ room: { id, score, cooling: false, heating: false }, fill: '#fff', optimal: false })
  expect(findCampusRooms([rating('A105', 20), rating('C301', 22)], 'cool', {}, new Set(['A105'])).map(({ room }) => room.id)).toEqual(['C301'])
})
