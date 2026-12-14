import catalog from './data/room-catalog.json'
import { confirmedRestrictedRooms, confirmedUsableRooms } from './room-access-overrides'

export type WorkMode = 'any' | 'solo' | 'group'
export type RoomPreferences = { workMode: WorkMode; needsWorkstation: boolean }
export const defaultPreferences: RoomPreferences = { workMode: 'any', needsWorkstation: false }

const rooms: Readonly<Record<string, { type: string; status: string } | undefined>> = catalog

// User-confirmed usable building A rooms. A305–A317 remain excluded.
const confirmedBuildingA = new Set([
  ...Array.from({ length: 9 }, (_, i) => `A0${i + 1}`),
  ...Array.from({ length: 12 }, (_, i) => `A${101 + i}`),
  ...Array.from({ length: 12 }, (_, i) => `A${201 + i}`),
  ...Array.from({ length: 4 }, (_, i) => `A${301 + i}`),
])
const excludedBuildingA = new Set(Array.from({ length: 13 }, (_, i) => `A${305 + i}`))

export function roomUsage(id: string) {
  const entry = rooms[id]
  const type = id === 'D297' ? 'Bureau de professeur' : confirmedUsableRooms.has(id) ? '' : entry?.type ?? ''
  const normalizedType = type.toLocaleLowerCase('fr')
  const status = entry?.status.toLocaleLowerCase('fr') ?? ''
  const studySpace = normalizedType === 'salle des élèves' || normalizedType === 'foyer étudiant'
  const workstation = normalizedType.startsWith('salle informatique')
  const groupSpace = normalizedType === 'salle réunion' || normalizedType === 'salle de réunion'
  // An explicit restriction in the same CSV takes precedence over a contradictory status.
  const restricted = normalizedType.includes('accès restreint')
  return {
    type,
    access: restricted || excludedBuildingA.has(id) || confirmedRestrictedRooms.has(id) ? 'excluded' : confirmedBuildingA.has(id) || confirmedUsableRooms.has(id) || status === 'exploitable' ? 'allowed' : status ? 'excluded' : 'unknown',
    solo: studySpace || workstation || normalizedType === 'centre de documentation',
    group: studySpace || workstation || groupSpace,
    workstation,
  } as const
}

export function matchesRoomPreferences(id: string, preferences: RoomPreferences) {
  const room = roomUsage(id)
  return room.access === 'allowed'
    && (!preferences.needsWorkstation || room.workstation)
    && (preferences.workMode === 'any' || room[preferences.workMode])
}
