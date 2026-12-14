import { getFloorDrawing } from './FloorPlan'
import { buildings } from './model'
import type { Direction, FloorRef, RoomRating } from './model'

const roomFloors = new Map<string, FloorRef>()
for (const { id: buildingId, levels } of buildings) {
  for (const level of levels) {
    const floor = { buildingId, level }
    for (const room of getFloorDrawing(floor)?.rooms ?? []) roomFloors.set(room.id, floor)
  }
}

export function findCampusRooms(ratings: Iterable<RoomRating>, direction: Direction,
  exclusions: Readonly<Record<string, string | undefined>>) {
  const candidates = Array.from(ratings).flatMap(rating => {
    const floor = roomFloors.get(rating.room.id)
    return floor && !exclusions[rating.room.id] ? [{ ...rating, floor }] : []
  })
  candidates.sort((a, b) => direction === 'cool' ? a.room.score - b.room.score : b.room.score - a.room.score)
  const best = candidates[0]
  return best ? candidates.filter(({ room }) => Math.abs(room.score - best.room.score) <= .2) : []
}
