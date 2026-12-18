import { additionalPlans } from './data/building-a-plans'
import { buildingCPlans } from './data/building-c-plans'
import { buildingDPlans } from './data/building-d-plans'
import type { FloorDrawing, PlanRoom } from './data/building-a-plans'
import { isDarkFill } from './model'
import type { FloorRef, RoomRating } from './model'

// Schéma non coté d’après « Batiment A/Etage 1.jpg ». La géométrie ne sert pas au calcul thermique.
export const planRooms: readonly PlanRoom[] = [
  { id: 'A101', d: 'M441 54H484V122H472V128H441Z', x: 462, y: 91, door: 'M449 128h14' },
  { id: 'A102', d: 'M484 54H662V152H626V144H472V122H484Z', x: 562, y: 101, door: 'M472 132v10', badge: [648, 68] },
  { id: 'A103', d: 'M441 149H626V155H662V326H441Z', x: 552, y: 232, door: 'M441 174v16' },
  { id: 'A104', d: 'M545 326H662V484H545Z', x: 604, y: 408, door: 'M545 337v17' },
  { id: 'A105', d: 'M451 352H545V484H451V382H472V359H451Z', x: 505, y: 426, door: 'M479 352h16' },
  { id: 'A106', d: 'M246 367H347V484H246V377Z', x: 298, y: 427, door: 'M258 367h16' },
  { id: 'A107', d: 'M140 372H246V484H140Z', x: 192, y: 430, door: 'M220 372h16' },
  { id: 'A108', d: 'M18 389H123V378H140V484H18Z', x: 78, y: 441, door: 'M124 378h13', badge: [32, 402] },
  { id: 'A109', d: 'M18 175H52V190H125V344H18Z', x: 72, y: 267, door: 'M125 320v15' },
  { id: 'A110', d: 'M18 54H145V191H125V190H52V175H18Z', x: 88, y: 113, door: 'M128 191h14' },
  { id: 'A111', d: 'M145 54H246V207H145Z', x: 196, y: 126, door: 'M221 207h16' },
  { id: 'A112', d: 'M246 54H347V207H246Z', x: 296, y: 126, door: 'M320 207h16' },
]

const first: FloorDrawing = {
  outline: 'M18 54H403V20H441V54H662V484H18Z',
  fixtures: 'M18 344H123V389H18Z M347 54H403V192H347Z M347 411H451V484H347Z M157 231H347V333H157Z M157 291H231 M231 231V333 M157 276H231 M231 272H347 M287 231V272 M319 231V272',
  details: 'M30 351v31m8-31v31m8-31v31m8-31v31m8-31v31m8-31v31m8-31v31m8-31v31m8-31v31M353 141h44m-44 7h44m-44 7h44m-44 7h44m-44 7h44m-44 7h44m-44 7h44M246 281v43m8-43v43m8-43v43m8-43v43m8-43v43m8-43v43m8-43v43m8-43v43m8-43v43',
  landmarks: [{ x: 422, y: 14, label: 'Passerelle' }, { x: 193, y: 258, label: 'WC' }, { x: 395, y: 282, label: 'Hall' }],
  rooms: planRooms,
}

export function getFloorDrawing({ buildingId, level }: FloorRef) {
  if (buildingId === 'A') return level === 1 ? first : additionalPlans[level]
  if (buildingId === 'C') return buildingCPlans[level]
  if (buildingId === 'D') return buildingDPlans[level]
  return undefined
}

function PresenceMarker({ x, y, mine = false }: { x: number; y: number; mine?: boolean }) {
  return <g transform={`translate(${x} ${y})`} className={`presence-marker${mine ? ' is-mine' : ''}`}>
    <g className="presence-marker-icon">
      <circle r="8" className="presence-marker-bg" />
      <circle cy="-2.2" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.15" />
      <path d="M-3.5 4V3a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
    </g>
  </g>
}

export function FloorPlan({ floor, drawing, ratings, compact = false, selectedRoom, locatedRoom, hoveredRoom, infoId, pendingRooms, equipmentRooms, equipmentLabel, presenceCounts, myRoom, onSelectRoom, onHoverRoom }: {
  floor: FloorRef
  drawing: FloorDrawing
  ratings: RoomRating[]
  compact?: boolean
  selectedRoom?: string
  locatedRoom?: string
  hoveredRoom?: string
  infoId?: string
  pendingRooms?: ReadonlySet<string>
  equipmentRooms?: ReadonlySet<string>
  equipmentLabel?: string
  presenceCounts?: Readonly<Record<string, number>>
  myRoom?: string | null
  onSelectRoom?: (id: string) => void
  onHoverRoom?: (id?: string, point?: { clientX: number; clientY: number }) => void
}) {
  const byId = new Map(ratings.map((item) => [item.room.id, item]))
  const interactive = !compact && !locatedRoom && !!onSelectRoom
  const focusedRoom = locatedRoom ?? selectedRoom
  // C's original drawing is 680 × 460, with the bridge at the top.
  const rotated = floor.buildingId === 'C'
  const upright = (x: number, y: number, angle = 0) => rotated || angle ? `rotate(${angle + (rotated ? 90 : 0)} ${x} ${y})` : undefined
  return (
    <svg className={compact ? 'mini-plan' : 'floor-plan'} viewBox={rotated ? '0 0 460 680' : drawing.viewBox ?? (compact ? '10 14 660 478' : '0 0 680 500')}
      aria-hidden={compact || undefined}
      aria-label={compact ? undefined : `Bâtiment ${floor.buildingId} - niveau ${floor.level}`}
      aria-description={compact ? undefined : locatedRoom ? `Salle repérée : ${locatedRoom}. Les autres salles sont atténuées.` : `Plan schématique non coté. ${ratings.length ? 'Les couleurs représentent des températures simulées sans chauffage ni climatisation.' : 'Aucune donnée thermique pour ce niveau.'}`}
      role={compact ? undefined : interactive ? 'group' : 'img'}>
      <g transform={rotated ? 'translate(0 680) rotate(-90)' : undefined}>
      {drawing.exteriorLines && <path d={drawing.exteriorLines} fill="none" stroke="var(--plan-detail)" strokeWidth={compact ? 3 : 1.4} opacity=".75" aria-hidden="true" pointerEvents="none" />}
      <path d={drawing.outline} fill="var(--plan-bg)" stroke="var(--plan-stroke)" strokeWidth={compact ? 5 : 2} />
      <g className="plan-fixtures" stroke="var(--plan-detail)" strokeWidth="1.4" fill="var(--plan-fixture)">
        {drawing.fixtures && <path d={drawing.fixtures} />}
      </g>
      {drawing.referenceSpaces?.map(({ d, x, y, label, labelWidth, vertical }) => (
        <g key={d} data-reference-space={label}>
          <path d={d} fill="var(--plan-ref)" stroke="var(--plan-detail)" strokeWidth={compact ? 3 : 1.4} strokeDasharray="4 3" />
          {!compact && <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="reference-label" fontSize={Math.min(14, labelWidth / (label.length * 0.62))} transform={upright(x, y, vertical ? -90 : 0)}>{label}</text>}
        </g>
      ))}
      {drawing.rooms.map(({ id, d, x, y, badge, label = id.slice(1), name }) => {
        const item = byId.get(id)
        const selected = selectedRoom === id
        const hovered = hoveredRoom === id
        const pending = !item && pendingRooms?.has(id)
        const dimmed = !!focusedRoom && focusedRoom !== id
        return (
          <g key={id} data-room-id={id} className={`plan-room${selected ? ' is-selected' : ''}${hovered ? ' is-hovered' : ''}${dimmed ? ' is-dimmed' : ''}`}
            role={interactive ? 'button' : undefined} tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? `${name ?? `Salle ${label}`}${item ? '' : pending ? ', en attente de météo' : ', température non calculée'}${equipmentRooms?.has(id) ? `, ${equipmentLabel}` : ''}${myRoom === id ? ', votre présence' : ''}${presenceCounts?.[id] ? `, ${presenceCounts[id]} présence(s) déclarée(s)` : ''}` : undefined}
            aria-pressed={interactive ? selected : undefined} aria-describedby={interactive && (selected || hovered) ? infoId : undefined}
            onPointerEnter={interactive ? e => { if (e.pointerType === 'mouse') onHoverRoom?.(id, e) } : undefined}
            onPointerLeave={interactive ? e => { if (e.pointerType === 'mouse') onHoverRoom?.() } : undefined}
            onClick={interactive ? () => onSelectRoom?.(id) : undefined}
            onKeyDown={interactive ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                if (!event.repeat) onSelectRoom?.(id)
              }
            } : undefined}>
            <path className="room-surface" d={d} fill={item?.fill ?? 'var(--plan-uncomputed)'} stroke="var(--plan-stroke)" strokeWidth={compact ? 4 : 1.65} />
            {!compact && <g pointerEvents="none" aria-hidden={interactive || undefined}>
              <g transform={upright(x, y)}>
              <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill={item ? (isDarkFill(item.fill) ? '#ffffff' : '#1d1d1b') : 'var(--ink)'} className={`room-label${floor.buildingId === 'D' ? ' room-label-d' : ''}${label.length > 3 ? ' room-label-long' : ''}${item && isDarkFill(item.fill) ? ' room-label-light' : ''}`}>{label}</text>
              {!item && <g className="room-no-estimate" transform={`translate(${x} ${y + (floor.buildingId === 'D' ? 16 : 18)})`}>
                <circle r="5" /><path fill="none" d={pending ? 'M0 -2.5V0L2 1.5' : 'M-2.25 0h4.5'} />
              </g>}
              {equipmentRooms?.has(id) && <g transform={`translate(${badge?.[0] ?? x} ${badge?.[1] ?? y + 25})`}>
                <circle r="8.5" fill="#174b53" />
                <text textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="11" fontWeight="700">{equipmentLabel === 'Climatisation' ? 'C' : 'R'}</text>
              </g>}
              </g>
              <path className="room-highlight" d={d} fill="none" />
            </g>}
          </g>
        )
      })}
      {!compact && focusedRoom && drawing.rooms.filter(({ id }) => id === focusedRoom).map(({ id, d }) => (
        <path key={`outline-${id}-${d}`} d={d} fill="none" className="room-selected-outline" aria-hidden="true" pointerEvents="none" />
      ))}
      {!compact && <g aria-hidden="true" pointerEvents="none">
        {drawing.rooms.map(({ id, x, y }) => {
          const mine = myRoom === id
          const others = (presenceCounts?.[id] ?? 0) > (mine ? 1 : 0)
          if (!mine && !others) return null
          return <g key={id} transform={upright(x, y)}>
            {mine && <PresenceMarker x={x - (others ? 12 : 0)} y={y - 18} mine />}
            {others && <PresenceMarker x={x + (mine ? 12 : 0)} y={y - 18} />}
          </g>
        })}
      </g>}
      {!compact && <g aria-hidden="true" pointerEvents="none">
        {drawing.details && <path d={drawing.details} fill="none" stroke="var(--plan-detail)" strokeWidth="1.4" />}
        <g className="corridor-label" textAnchor="middle" fill="var(--muted)">
          {drawing.landmarks?.map(({ x, y, label }) => <text key={label} x={rotated ? 22 : x} y={rotated ? 680 - x : y} transform={rotated ? 'translate(680 0) rotate(90)' : undefined} textAnchor={rotated ? 'start' : undefined}>{label}</text>)}
        </g>
      </g>}
      </g>
    </svg>
  )
}
