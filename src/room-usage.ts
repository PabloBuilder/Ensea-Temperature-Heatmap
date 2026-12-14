import catalog from './data/room-catalog.json'

export type WorkMode = 'any' | 'solo' | 'group'
export type RoomPreferences = { workMode: WorkMode; needsWorkstation: boolean }
export const defaultPreferences: RoomPreferences = { workMode: 'any', needsWorkstation: false }

const rooms: Readonly<Record<string, { type: string; status: string } | undefined>> = catalog

export function roomUsage(id: string) {
  const entry = rooms[id]
  const type = entry?.type ?? ''
  const normalizedType = type.toLocaleLowerCase('fr')
  const status = entry?.status.toLocaleLowerCase('fr') ?? ''
  const studySpace = normalizedType === 'salle des élèves' || normalizedType === 'foyer étudiant'
  const workstation = normalizedType.startsWith('salle informatique')
  const groupSpace = normalizedType === 'salle réunion' || normalizedType === 'salle de réunion'
  // An explicit restriction in the same CSV takes precedence over a contradictory status.
  const restricted = normalizedType.includes('accès restreint')
  return {
    type,
    access: restricted ? 'excluded' : status === 'exploitable' ? 'allowed' : status ? 'excluded' : 'unknown',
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
