import type { Direction } from './model'

// Inventory reported by the user; operating hours are unknown.
// Missing rooms and fields mean unknown, not absent. D241 is not currently mapped.
export type RoomEquipment = { cooling?: boolean; heating?: boolean }
export const roomEquipment: Readonly<Record<string, RoomEquipment | undefined>> = {
  A09: { cooling: true },
  D041: { cooling: true }, D055: { cooling: true }, D057: { cooling: true }, D059: { cooling: true }, D061: { cooling: true },
  D063: { cooling: true }, D065: { cooling: true }, D067: { cooling: true },
  D069: { cooling: true }, D071: { cooling: true }, D101: { cooling: true },
  D241: { cooling: true },
}

export function hasRelevantEquipment(id: string, direction: Direction, inventory = roomEquipment): boolean {
  return inventory[id]?.[direction === 'cool' ? 'cooling' : 'heating'] === true
}
