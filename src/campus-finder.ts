import { getFloorDrawing } from './FloorPlan'
import { buildings } from './model'
import type { Direction, FloorRef, RoomRating } from './model'
import { hasRelevantEquipment } from './equipment'
import type { RoomEquipment } from './equipment'

const roomFloors = new Map<string, FloorRef>()
for (const { id: buildingId, levels } of buildings) {
  for (const level of levels) {
    const floor = { buildingId, level }
    for (const room of getFloorDrawing(floor)?.rooms ?? []) roomFloors.set(room.id, floor)
  }
}

export function findEquipmentRooms(direction: Direction, exclusions: Readonly<Record<string, string | undefined>>,
  inventory: Readonly<Record<string, RoomEquipment | undefined>>, eligible: (id: string) => boolean = () => true) {
  return Array.from(roomFloors, ([id, floor]) => ({ id, floor }))
    .filter(({ id }) => !exclusions[id] && eligible(id) && hasRelevantEquipment(id, direction, inventory))
}

export function findCampusRooms(ratings: Iterable<RoomRating>, direction: Direction,
  exclusions: Readonly<Record<string, string | undefined>>, excludedIds: ReadonlySet<string> = new Set(),
  eligible: (id: string) => boolean = () => true) {
  const candidates = Array.from(ratings).flatMap(rating => {
    const { id } = rating.room
    const floor = roomFloors.get(id)
    return floor && !exclusions[id] && !excludedIds.has(id) && eligible(id) ? [{ ...rating, floor }] : []
  })
  candidates.sort((a, b) => direction === 'cool' ? a.room.score - b.room.score : b.room.score - a.room.score)
  const best = candidates[0]
  return best ? candidates.filter(({ room }) => Math.abs(room.score - best.room.score) <= .2) : []
}
