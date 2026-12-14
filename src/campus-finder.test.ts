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
