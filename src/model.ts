import data from './data/demo.json'

// Fixed thermographic scale shared by every view. Never stretch it to the visible rooms.
const scale = [
  [38, 92, 168],
  [76, 158, 214],
  [245, 238, 178],
  [239, 134, 58],
  [208, 52, 42],
] as const
const rgb = (channels: readonly number[]) => `rgb(${channels.join(', ')})`
export const thermalGradient = `linear-gradient(90deg in srgb, ${scale.map(rgb).join(', ')})`

export function thermalColor(score: number): string {
  const maxSegment = scale.length - 1
  const position = (Math.max(0, Math.min(100, score)) / 100) * maxSegment
  const segment = Math.min(maxSegment - 1, Math.floor(position))
  return rgb(scale[segment].map((start, i) => Math.round(start + (scale[segment + 1][i] - start) * (position - segment))))
}

export function isDarkFill(fill?: string): boolean {
  const match = fill?.match(/\d+/g)
  if (!match || match.length < 3) return false
  const [r, g, b] = match.map(Number)
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 138
}

export type Season = 'cooling' | 'heating'
export type Direction = 'cool' | 'warm'
export type FloorRef = { buildingId: string; level: number }
export type Room = { id: string; score: number; cooling: boolean; heating: boolean }
export type RoomRating = { room: Room; fill: string; optimal: boolean }

export const buildings = data.buildings
export const demoFloor: FloorRef = data.floor

function parseSeason(value: string): Season {
  if (value !== 'cooling' && value !== 'heating') throw new Error('Invalid demo scenario')
  return value
}

export const scenario = parseSeason(data.scenario)
export const demoRooms: Room[] = data.rooms

export function sameFloor(a: FloorRef, b: FloorRef): boolean {
  return a.buildingId === b.buildingId && a.level === b.level
}

// Equipment changes recommendation priority, not the estimated size of a thermal gap.
export function rateRooms(rooms: Room[], withEquipment: boolean, season: Season): RoomRating[] {
  return rooms.map((room) => ({ room, fill: thermalColor(room.score), optimal: withEquipment && room[season] }))
}

// Prototype threshold in fictional index points, not a validated uncertainty estimate.
export const demoTieTolerance = 2

export function recommend(ratings: RoomRating[], direction: Direction, season: Season) {
  const preferred = (direction === 'cool' && season === 'cooling') || (direction === 'warm' && season === 'heating')
  const optimal = preferred ? ratings.filter((entry) => entry.optimal) : []
  const passive = ratings.filter((entry) => !entry.optimal)
  const best = passive.reduce((current, { room }) => direction === 'cool' ? Math.min(current, room.score) : Math.max(current, room.score), direction === 'cool' ? Infinity : -Infinity)
  return { optimal, passive: passive.filter(({ room }) => Math.abs(room.score - best) <= demoTieTolerance) }
}
