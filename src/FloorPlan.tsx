import { useId } from 'react'
import { additionalPlans } from './data/building-a-plans'
import { buildingCPlans } from './data/building-c-plans'
import { buildingDPlans } from './data/building-d-plans'
import type { FloorDrawing, PlanRoom } from './data/building-a-plans'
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

export function FloorPlan({ floor, drawing, ratings, compact = false, selectedRoom, onSelectRoom }: {
  floor: FloorRef
  drawing: FloorDrawing
  ratings: RoomRating[]
  compact?: boolean
  selectedRoom?: string
  onSelectRoom?: (id: string) => void
}) {
  const titleId = useId()
  const descriptionId = useId()
  const byId = new Map(ratings.map((item) => [item.room.id, item]))
  const interactive = !compact && !!onSelectRoom
  return (
    <svg className={compact ? 'mini-plan' : 'floor-plan'} viewBox={drawing.viewBox ?? (compact ? '10 14 660 478' : '0 0 680 500')}
      aria-hidden={compact || undefined} aria-labelledby={compact ? undefined : titleId}
      aria-describedby={compact ? undefined : descriptionId} role={compact ? undefined : interactive ? 'group' : 'img'}>
      {!compact && <>
        <title id={titleId}>Bâtiment {floor.buildingId} — niveau {floor.level}</title>
        <desc id={descriptionId}>Plan schématique non coté. {ratings.length ? 'Les couleurs thermiques sont des données de démonstration.' : 'Aucune donnée thermique pour ce niveau.'}</desc>
      </>}
      {drawing.exteriorLines && <path d={drawing.exteriorLines} fill="none" stroke="#81918b" strokeWidth={compact ? 3 : 1.4} opacity=".75" aria-hidden="true" pointerEvents="none" />}
      <path d={drawing.outline} fill="#edf0e8" stroke="#526563" strokeWidth={compact ? 5 : 2} />
      <g className="plan-fixtures" stroke="#81918b" strokeWidth="1.4" fill="#dfe5df">
        {drawing.fixtures && <path d={drawing.fixtures} />}
      </g>
      {drawing.referenceSpaces?.map(({ d, x, y, label, labelWidth, vertical }) => (
        <g key={d} data-reference-space={label}>
          <path d={d} fill="#f7f7f4" stroke="#81918b" strokeWidth={compact ? 3 : 1.4} strokeDasharray="4 3" />
          {!compact && <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="reference-label" fontSize={Math.min(14, labelWidth / (label.length * 0.62))} transform={vertical ? `rotate(-90 ${x} ${y})` : undefined}>{label}</text>}
        </g>
      ))}
      {drawing.rooms.map(({ id, d, x, y, badge, label = id.slice(1), name }) => {
        const item = byId.get(id)
        const selected = selectedRoom === id
        return (
          <g key={id} data-room-id={id} className={`plan-room${selected ? ' is-selected' : ''}`}
            role={interactive ? 'button' : undefined} tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? (name ?? `Salle ${label}`) : undefined} aria-pressed={interactive ? selected : undefined}
            onClick={interactive ? () => onSelectRoom?.(id) : undefined}
            onKeyDown={interactive ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                if (!event.repeat) onSelectRoom?.(id)
              }
            } : undefined}>
            <path className="room-surface" d={d} fill={item?.fill ?? '#dbded5'} stroke="#526563" strokeWidth={compact ? 4 : 1.7} />
            {!compact && <g pointerEvents="none" aria-hidden={interactive || undefined}>
              <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill="#253e38" className={`room-label${floor.buildingId === 'D' ? ' room-label-d' : ''}${label.length > 3 ? ' room-label-long' : ''}`}>{label}</text>
              {item?.optimal && <g transform={`translate(${badge?.[0] ?? x} ${badge?.[1] ?? y + 25})`}>
                <circle r="8.5" fill="#174b53" />
                <path d="M0-4V4M-3.5-2L3.5 2M-3.5 2L3.5-2" stroke="#fff" strokeWidth="1.15" strokeLinecap="round" />
              </g>}
              <path className="room-highlight" d={d} fill="none" />
            </g>}
          </g>
        )
      })}
      {!compact && <g aria-hidden="true" pointerEvents="none">
        {drawing.details && <path d={drawing.details} fill="none" stroke="#81918b" strokeWidth="1.4" />}
        <g className="corridor-label" textAnchor="middle" fill="#526563">
          {drawing.landmarks?.map(({ x, y, label }) => <text key={label} x={x} y={y}>{label}</text>)}
        </g>
      </g>}
    </svg>
  )
}
