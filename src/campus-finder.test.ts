import { findCampusRooms } from './campus-finder'
import type { RoomRating } from './model'

const rating = (id: string, score: number): RoomRating => ({
  room: { id, score, heating: false, cooling: false }, fill: '#fff', optimal: false,
})

it('ranks the whole campus and returns the actual floor of each result', () => {
  const ratings = [rating('A105', 23), rating('C301', 21), rating('D293', 21.1), rating('D350', 28)]
  expect(findCampusRooms(ratings, 'cool', {}).map(({ room, floor }) => [room.id, floor])).toEqual([
    ['C301', { buildingId: 'C', level: 3 }], ['D293', { buildingId: 'D', level: 2 }],
  ])
  expect(findCampusRooms(ratings, 'warm', {})[0].room.id).toBe('D350')
})

it('ignores restricted rooms and entries absent from the campus map', () => {
  const ratings = [rating('not-a-room', 1), rating('D293', 17), rating('A105', 22)]
  expect(findCampusRooms(ratings, 'cool', { D293: 'Non utilisable' }).map(r => r.room.id)).toEqual(['A105'])
  expect(findCampusRooms(ratings, 'cool', { D293: 'Non utilisable', A105: 'Non utilisable' })).toEqual([])
})

it('ranks by declared presence per square metre only within the selected thermal margin', () => {
  const ratings = [rating('A105', 20), rating('D293', 20.5), rating('C301', 20.6)]
  const area: Record<string, number> = { A105: 30, D293: 100, C301: 100 }
  const options = { delta: .5, counts: { A105: 3, D293: 5 }, areaFor: (id: string) => area[id] }
  const rank = (opts: typeof options) => findCampusRooms(ratings, 'cool', {}, undefined, undefined, opts).map(x => x.room.id)
  expect(rank(options)).toEqual(['D293', 'A105'])
  expect(rank({ ...options, delta: 0 })).toEqual(['A105'])
  expect(rank({ ...options, delta: 1 })).toEqual(['C301', 'D293', 'A105'])
})

it('respects the warm margin, keeps unknown areas in place, and falls back to thermal order', () => {
  const ratings = [rating('D293', 22), rating('C301', 21.9), rating('A105', 21.5), rating('D350', 21.4)]
  const options = { delta: .5, areaFor: (id: string) => id === 'C301' ? undefined : 50 }
  const rank = (counts?: Record<string, number>) => findCampusRooms(ratings, 'warm', {}, undefined, undefined,
    { ...options, counts }).map(x => x.room.id)
  expect(rank()).toEqual(['D293', 'C301', 'A105'])
  expect(rank({ D293: 3 })).toEqual(['A105', 'C301', 'D293'])
  expect(rank({})).toEqual(['D293', 'C301', 'A105'])
})
