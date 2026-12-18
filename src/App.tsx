import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Building2, ChevronRight, FlaskConical, Map as MapIcon, Minus, Moon, Plus, RotateCcw, Snowflake, Sun, UserRound } from 'lucide-react'
import { FloorPlan, getFloorDrawing } from './FloorPlan'
import { findCampusRooms, findEquipmentRooms } from './campus-finder'
import { hasRelevantEquipment, roomEquipment } from './equipment'
import { RoomProfileDialog, type ProfileDialogMode } from './RoomProfilePanel'
import { useRoomProfile } from './room-profile'
import { presenceLabel, useRoomPresence } from './room-presence'
import { matchesRoomPreferences, roomUsage, type RoomPreferences } from './room-usage'
import { WeatherPanel } from './WeatherPanel'
import { TechnicalView } from './TechnicalView'
import { thermalColor, thermalGradient, buildings, demoFloor } from './model'
import type { Direction, FloorRef, RoomRating } from './model'
import { useThermalSimulation } from './use-thermal-simulation'
import { finderExclusions, thermalBlocker, thermalZoneDetails } from './thermal-simulation'

const expertStorageKey = 'ensea-thermal-expert'
const themeStorageKey = 'ensea-thermal-theme'
const displayTemperature = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const displayNumber = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const degrees = (temperature: number) => `${displayTemperature.format(temperature)} °C`
const compassDirections = ['Nord', 'Nord-nord-est', 'Nord-est', 'Est-nord-est', 'Est', 'Est-sud-est', 'Sud-est', 'Sud-sud-est',
  'Sud', 'Sud-sud-ouest', 'Sud-ouest', 'Ouest-sud-ouest', 'Ouest', 'Ouest-nord-ouest', 'Nord-ouest', 'Nord-nord-ouest']
const compassDirection = (angle: number) => compassDirections[Math.round(((angle % 360 + 360) % 360) / 22.5) % compassDirections.length]

function readExpertPreference(): boolean {
  try {
    return localStorage.getItem(expertStorageKey) === '1'
  } catch {
    return false
  }
}

function readThemePreference(): boolean {
  try {
    return localStorage.getItem(themeStorageKey) === 'dark'
  } catch {
    return false
  }
}

export default function App() {
  const [floor, setFloor] = useState<FloorRef>(demoFloor)
  const [direction, setDirection] = useState<Direction | null>(null)
  const [delta, setDelta] = useState(.5)
  const [withEquipment, setWithEquipment] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<string>()
  const [locatedRoom, setLocatedRoom] = useState<string>()
  const profile = useRoomProfile()
  const presence = useRoomPresence(!!(direction || selectedRoom || profile.account), profile.account?.id)
  const [dialogMode, setDialogMode] = useState<ProfileDialogMode>()
  const [pendingDirection, setPendingDirection] = useState<Direction>()
  const [answeredNeeds, setAnsweredNeeds] = useState(false)
  const [hover, setHover] = useState<{ id: string; left: number; top: number; above: boolean }>()
  const [zoom, setZoom] = useState(1)
  const [expertMode, setExpertMode] = useState(readExpertPreference)
  const [darkMode, setDarkMode] = useState(readThemePreference)
  const [tab, setTab] = useState<'map' | 'method'>('map')
  const frame = useRef<HTMLDivElement>(null)
  const mapHeading = useRef<HTMLHeadingElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const zoomRef = useRef(zoom)
  zoomRef.current = zoom

  useEffect(() => {
    try { localStorage.setItem(expertStorageKey, expertMode ? '1' : '0') } catch { /* Storage is optional. */ }
    if (!expertMode) setTab('map')
  }, [expertMode])

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', darkMode ? '#171b24' : '#ffffff')
    try { localStorage.setItem(themeStorageKey, darkMode ? 'dark' : 'light') } catch { /* Storage is optional. */ }
  }, [darkMode])

  const activeBuilding = buildings.find(({ id }) => id === floor.buildingId)!
  const { snapshot, loading, error } = useThermalSimulation()
  const drawing = getFloorDrawing(floor)

  useEffect(() => {
    const element = viewport.current
    const stage = element?.firstElementChild as HTMLElement | null
    if (!element || !stage) return
    let gesture: { distance: number; zoom: number; x: number; y: number } | undefined
    const measure = (touches: TouchList) => {
      const a = touches[0], b = touches[1]
      const rect = element.getBoundingClientRect()
      return { distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2 - rect.left, y: (a.clientY + b.clientY) / 2 - rect.top }
    }
    const start = (event: TouchEvent) => {
      if (event.touches.length !== 2) return
      const point = measure(event.touches)
      if (!point.distance) return
      gesture = { distance: point.distance, zoom: zoomRef.current, x: (element.scrollLeft + point.x) / zoomRef.current, y: (element.scrollTop + point.y) / zoomRef.current }
      setHover(undefined)
    }
    const move = (event: TouchEvent) => {
      if (!gesture || event.touches.length !== 2) return
      event.preventDefault()
      const point = measure(event.touches)
      const next = Math.max(1, Math.min(2, gesture.zoom * point.distance / gesture.distance))
      stage.style.width = `${next * 100}%`
      stage.style.height = `${next * 100}%`
      element.scrollLeft = gesture.x * next - point.x
      element.scrollTop = gesture.y * next - point.y
      zoomRef.current = next
      setZoom(next)
    }
    const end = (event: TouchEvent) => { if (event.touches.length < 2) gesture = undefined }
    element.addEventListener('touchstart', start, { passive: true })
    element.addEventListener('touchmove', move, { passive: false })
    element.addEventListener('touchend', end)
    element.addEventListener('touchcancel', end)
    return () => {
      element.removeEventListener('touchstart', start)
      element.removeEventListener('touchmove', move)
      element.removeEventListener('touchend', end)
      element.removeEventListener('touchcancel', end)
    }
  }, [drawing, tab])

  const { ratingsById, min, max } = useMemo(() => {
    const values = Object.entries(snapshot?.rooms ?? {}).flatMap(([id, estimate]) =>
      'temperature' in estimate ? [{ id, temperature: estimate.temperature }] : [])
    const temperatures = values.map(value => value.temperature)
    const min = temperatures.length ? Math.min(...temperatures) : undefined
    const max = temperatures.length ? Math.max(...temperatures) : undefined
    const ratingsById = new Map<string, RoomRating>(values.map(({ id, temperature }) => [id, {
      room: { id, score: temperature, heating: false, cooling: false },
      fill: thermalColor(min !== undefined && max !== undefined && max - min > .2 ? (temperature - min) / (max - min) * 100 : 50),
      optimal: false,
    }]))
    return { ratingsById, min, max }
  }, [snapshot])

  const ratingsFor = (plan: typeof drawing) => plan?.rooms.flatMap(({ id }) => {
    const rating = ratingsById.get(id)
    return rating ? [rating] : []
  }) ?? []
  const ratings = ratingsFor(drawing)
  const hasThermalData = ratings.length > 0
  const activeRoom = hover?.id ?? selectedRoom
  const selectedZone = drawing?.rooms.find(({ id }) => id === activeRoom)
  const selectedUsage = activeRoom ? roomUsage(activeRoom) : undefined
  const selectedEstimate = activeRoom ? snapshot?.rooms[activeRoom] : undefined
  const selectedBlocker = activeRoom ? thermalBlocker(activeRoom) : undefined
  const selectedDetails = activeRoom && expertMode ? thermalZoneDetails(activeRoom) : undefined
  const pendingRooms = new Set(snapshot ? [] : drawing?.rooms.filter(({ id }) => !thermalBlocker(id)).map(({ id }) => id))
  const equipmentLabel = direction === 'warm' ? 'Chauffage' : 'Climatisation'
  const eligible = (id: string) => matchesRoomPreferences(id, profile.preferences)
  const equipmentResults = withEquipment && direction ? findEquipmentRooms(direction, finderExclusions, roomEquipment, eligible) : []
  const equipmentResultIds = new Set(equipmentResults.map(({ id }) => id))
  const unrankedEquipment = equipmentResults.filter(({ id }) => !ratingsById.has(id))
  // Mark all known equipped rooms on the plan, even when excluded from recommendations.
  const equipmentRooms = new Set(withEquipment && direction ? (drawing?.rooms ?? []).filter(({ id }) => hasRelevantEquipment(id, direction)).map(({ id }) => id) : [])
  const results = direction ? findCampusRooms(ratingsById.values(), direction, finderExclusions, undefined, eligible, {
    delta,
    counts: presence.counts,
    areaFor(id) {
      const details = thermalZoneDetails(id)
      return details.zoneId === id ? details.inputs?.area : undefined
    },
  }) : null

  function clearLocation() {
    setHover(undefined)
    setLocatedRoom(undefined)
    setSelectedRoom(undefined)
  }

  function startSearch(next: Direction, toggle = false) {
    if (!profile.account || (!answeredNeeds && !profile.hasSavedProfile)) {
      setPendingDirection(next)
      setDialogMode(profile.account ? 'questions' : 'entry')
      return
    }
    setDirection(toggle && direction === next ? null : next)
    clearLocation()
  }

  function closeProfile() {
    setDialogMode(undefined)
    setPendingDirection(undefined)
  }

  function resumeSearch() {
    if (pendingDirection) {
      setDirection(pendingDirection)
      clearLocation()
    }
    closeProfile()
  }

  function completeQuestions(draft: RoomPreferences) {
    profile.updatePreferences(draft)
    setAnsweredNeeds(true)
    if (profile.account) void profile.save(draft)
    setTab('map')
    setDirection(pendingDirection ?? direction ?? 'cool')
    clearLocation()
    closeProfile()
  }

  function openFloor(next: FloorRef, room?: string) {
    setFloor(next)
    clearLocation()
    setSelectedRoom(room)
    setZoom(1)
    if (viewport.current) viewport.current.scrollTo(0, 0)
  }

  function selectFloor(next: FloorRef) {
    openFloor(next)
    if (profile.ready && !profile.account) {
      setPendingDirection(undefined)
      setDialogMode('entry')
    }
  }

  function locate(target: FloorRef = demoFloor, room?: string) {
    openFloor(target, room)
    setLocatedRoom(room)
    requestAnimationFrame(() => {
      mapHeading.current?.focus({ preventScroll: true })
      mapHeading.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  function changeZoom(next: number) {
    const previous = viewport.current
    const centerX = previous ? (previous.scrollLeft + previous.clientWidth / 2) / previous.scrollWidth : .5
    const centerY = previous ? (previous.scrollTop + previous.clientHeight / 2) / previous.scrollHeight : .5
    const newZoom = Math.max(1, Math.min(2, next))
    setZoom(newZoom)
    requestAnimationFrame(() => {
      const target = viewport.current
      if (target) target.scrollTo(target.scrollWidth * centerX - target.clientWidth / 2, target.scrollHeight * centerY - target.clientHeight / 2)
    })
  }

  function openMethodology() {
    setExpertMode(true)
    setTab('method')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <header className="site-header">
        <div className="shell topbar">
          <div className="brand-group">
            <button type="button" className="profile-trigger" aria-haspopup="dialog" onClick={() => {
              setPendingDirection(undefined)
              setDialogMode(profile.account ? 'account' : 'entry')
            }}>
              <UserRound size={17} aria-hidden="true" />
              <span>{profile.account ? 'Mon profil' : 'Se connecter'}</span>
            </button>
            <img
              className="ensea-logo"
              src={`${import.meta.env.BASE_URL}ensea-logo.png`}
              alt="ENSEA Beyond Engineering"
            />
            <span className="brand-divider" aria-hidden="true" />
            <div className="brand-copy">
              <span className="brand-kicker">Campus de Cergy</span>
              <span className="brand-title">Ensea Temperature Heatmap</span>
            </div>
          </div>

          <div className="header-controls">
            {expertMode && (
              <nav className="mode-tabs" aria-label="Navigation principale">
                <button type="button" aria-current={tab === 'map' ? 'page' : undefined} onClick={() => setTab('map')}>
                  <MapIcon size={14} aria-hidden="true" /> Carte
                </button>
                <button type="button" aria-current={tab === 'method' ? 'page' : undefined} onClick={() => setTab('method')}>
                  <BookOpen size={14} aria-hidden="true" /> Modèle &amp; Méthode
                </button>
              </nav>
            )}

            <button
              type="button"
              role="switch"
              aria-checked={expertMode}
              className={`expert-toggle${expertMode ? ' is-active' : ''}`}
              onClick={() => setExpertMode(current => !current)}
            >
              <FlaskConical size={14} aria-hidden="true" />
              <span>Mode expert</span>
              <span className="switch-track" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="theme-toggle"
              aria-pressed={darkMode}
              aria-label={darkMode ? 'Passer en mode clair' : 'Passer en mode sombre'}
              title={darkMode ? 'Mode clair' : 'Mode sombre'}
              onClick={() => setDarkMode(current => !current)}
            >
              {darkMode ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main className="shell app-main">
        {presence.mine && <div className="presence-current">
          <UserRound size={16} aria-hidden="true" />
          <span role="status">Tu es en salle <strong>{presence.mine}</strong></span>
          <button type="button" className="presence-action" disabled={presence.busy} onClick={() => void presence.declare(null)}>
            {presence.busy ? 'Mise à jour…' : 'Quitter la salle'}
          </button>
          {presence.notice && <span className="profile-note" role="status">{presence.notice}</span>}
        </div>}
        {expertMode && tab === 'method' ? (
          <TechnicalView onBack={() => setTab('map')} />
        ) : (
          <>
            <WeatherPanel
              expertMode={expertMode}
              simulationHour={snapshot?.hour}
              simulationLoading={loading}
              simulationError={error}
            />

            <div className="dashboard">
              <section className="panel explorer" aria-label="Sélection du bâtiment et du niveau">
                <div className="mobile-selectors">
                  <div className="selector-row" role="group" aria-label="Bâtiment">
                    <span className="selector-label">Bât.</span>
                    <div className="segmented">
                      {buildings.map(({ id, levels }) => {
                        const selected = floor.buildingId === id
                        const targetLevel = levels.includes(floor.level) ? floor.level : levels[0]
                        return (
                          <button
                            key={id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => selectFloor({ buildingId: id, level: targetLevel })}
                          >
                            {id}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <div className="selector-row" role="group" aria-label="Niveau">
                    <span className="selector-label">Niv.</span>
                    <div className="segmented">
                      {activeBuilding.levels.map(level => (
                        <button
                          key={level}
                          type="button"
                          aria-pressed={floor.level === level}
                          onClick={() => selectFloor({ buildingId: activeBuilding.id, level })}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="desktop-selectors">
                  <div className="building-list" role="group" aria-label="Bâtiments">
                    {buildings.map(({ id, levels }) => {
                      const selected = floor.buildingId === id
                      const previewFloor = { buildingId: id, level: selected ? floor.level : id === demoFloor.buildingId ? demoFloor.level : levels[0] }
                      const previewDrawing = getFloorDrawing(previewFloor)
                      return (
                        <button
                          className={`building${selected ? ' selected' : ''}`}
                          type="button"
                          key={id}
                          aria-pressed={selected}
                          onClick={() => selectFloor({ buildingId: id, level: levels.includes(floor.level) ? floor.level : levels[0] })}
                        >
                          <span className={`building-thumbnail${previewDrawing ? ' has-preview' : ''}`}>
                            {previewDrawing
                              ? <FloorPlan floor={previewFloor} drawing={previewDrawing} ratings={ratingsFor(previewDrawing)} compact />
                              : <Building2 size={18} strokeWidth={1.5} aria-hidden="true" />}
                          </span>
                          <span className="building-text">
                            <strong>Bâtiment {id}</strong>
                            <small>Niveaux 0–3</small>
                          </span>
                          <ChevronRight className="building-arrow" size={15} aria-hidden="true" />
                        </button>
                      )
                    })}
                  </div>

                  <div className="levels">
                    <span className="field-label" id="levels-label">Niveau · Bâtiment {activeBuilding.id}</span>
                    <div className="level-buttons" role="group" aria-labelledby="levels-label">
                      {activeBuilding.levels.map(level => (
                        <button
                          key={level}
                          type="button"
                          aria-pressed={floor.level === level}
                          onClick={() => selectFloor({ buildingId: activeBuilding.id, level })}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section className="panel map-card" aria-labelledby="map-title">
                <div className="map-header">
                  <h1 id="map-title" ref={mapHeading} tabIndex={-1}>
                    Bâtiment {floor.buildingId}<span className="title-sep" aria-hidden="true">·</span><span className="title-level">Niveau {floor.level}</span>
                  </h1>
                </div>

                {locatedRoom && (
                  <div className="map-location">
                    <span>Salle repérée : <strong>{locatedRoom}</strong></span>
                    <button type="button" onClick={() => { clearLocation(); mapHeading.current?.focus() }}>Revenir à la heatmap</button>
                  </div>
                )}
                <div
                  className={`map-frame${drawing ? '' : ' map-frame-empty'}`}
                  ref={frame}
                  onKeyDown={e => { if (e.key === 'Escape') clearLocation() }}
                >
                  {drawing ? (
                    <>
                      <div
                        className={zoom > 1 ? 'plan-viewport is-zoomed' : 'plan-viewport'}
                        ref={viewport}
                        onScroll={() => setHover(undefined)}
                        aria-label="Zone du plan"
                        tabIndex={zoom > 1 ? 0 : undefined}
                      >
                        <div
                          className={`plan-stage${floor.buildingId === 'C' ? ' plan-stage-c' : floor.buildingId === 'D' ? ' plan-stage-d' : ''}`}
                          style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}
                        >
                          <FloorPlan
                            floor={floor}
                            drawing={drawing}
                            ratings={ratings}
                            selectedRoom={selectedRoom}
                            locatedRoom={locatedRoom}
                            hoveredRoom={hover?.id}
                            infoId="room-info"
                            pendingRooms={pendingRooms}
                            equipmentRooms={equipmentRooms}
                            equipmentLabel={equipmentLabel}
                            presenceCounts={presence.counts}
                            myRoom={presence.mine}
                            onSelectRoom={id => { if (locatedRoom) return; setHover(undefined); setSelectedRoom(current => current === id ? undefined : id) }}
                            onHoverRoom={(id, point) => {
                              if (locatedRoom || selectedRoom) return
                              const bounds = frame.current?.getBoundingClientRect()
                              if (!id || !point || !bounds) { setHover(undefined); return }
                              const y = point.clientY - bounds.top
                              const above = y > bounds.height / 2
                              setHover({ id, above, left: Math.max(8, Math.min(point.clientX - bounds.left + 12, bounds.width - 230)), top: y + (above ? -10 : 10) })
                            }}
                          />
                        </div>
                      </div>

                      {selectedZone && (
                        <div
                          id="room-info"
                          role={hover ? 'tooltip' : undefined}
                          className={`room-info${hover ? ' room-info-hover' : ''}${hover?.above ? ' room-info-above' : ''}`}
                          style={hover ? { left: hover.left, top: hover.top } : undefined}
                        >
                          <div className="room-info-heading">
                            <strong>{selectedZone.id}</strong>
                            <span>Niv. {floor.level}</span>
                            {!hover && <button className="room-info-close" type="button" aria-label="Fermer la fiche de la salle" onClick={clearLocation}>×</button>}
                          </div>
                          {selectedZone.name && <span className="room-info-name">{selectedZone.name}</span>}
                          {selectedUsage?.type && selectedUsage.type !== selectedZone.name && <span className="room-info-name">{selectedUsage.type}</span>}
                          {selectedUsage?.access === 'excluded' && <span className="room-info-issue">Non recommandée selon l’inventaire</span>}
                          {selectedUsage?.access === 'unknown' && <span className="room-info-issue">Accès non renseigné pour le Localisateur</span>}
                          {activeRoom && equipmentRooms.has(activeRoom) && <span className="room-info-name">{equipmentLabel} présente - fonctionnement supposé. Température simulée sans équipement.</span>}
                          {selectedEstimate && 'temperature' in selectedEstimate ? (
                            <strong className="room-info-temperature mono">{degrees(selectedEstimate.temperature)}</strong>
                          ) : (
                            <>
                              <strong className="room-info-unavail">{activeRoom && pendingRooms.has(activeRoom) ? 'En attente de météo' : 'Non calculée'}</strong>
                              <span className="room-info-issue">
                                {selectedEstimate && 'issue' in selectedEstimate ? selectedEstimate.issue : selectedBlocker ?? 'Indisponible'}
                              </span>
                            </>
                          )}
                          {presenceLabel(presence.counts, selectedZone.id) && <span className="room-info-issue">{presenceLabel(presence.counts, selectedZone.id)}</span>}
                          {!hover && profile.account && <>
                            <button className="presence-action" type="button" disabled={presence.busy || presence.unavailable}
                              onClick={() => void presence.declare(presence.mine === selectedZone.id ? null : selectedZone.id)}>
                              {presence.busy ? 'Mise à jour…' : presence.mine === selectedZone.id ? 'J’ai quitté la salle' : 'Je suis dans cette salle'}
                            </button>
                            <span className="room-info-issue" role="status">
                              {presence.busy ? 'Mise à jour de la présence…'
                                : presence.notice || (presence.unavailable ? 'Le service de présence est indisponible.'
                                  : presence.mine === selectedZone.id ? 'Votre présence est enregistrée jusqu’à minuit, heure de Paris.' : '')}
                            </span>
                          </>}
                          {!hover && !profile.account && profile.configured && <span className="room-info-issue">Connectez-vous pour signaler votre présence.</span>}
                          {expertMode && selectedDetails?.inputs && (
                            <dl className="room-expert-params mono">
                              <div><dt>Surface</dt><dd>{displayNumber.format(selectedDetails.inputs.area)} m²</dd></div>
                              <div><dt>Vitrage</dt><dd>{displayNumber.format(selectedDetails.inputs.glass)} m²</dd></div>
                              <div><dt>Orientation des façades</dt><dd>{selectedDetails.inputs.azimuths.map(compassDirection).join(' et ') || 'Aucune façade extérieure'}</dd></div>
                              <div><dt>U mur</dt><dd>{displayNumber.format(selectedDetails.inputs.wallU)} W/m²K</dd></div>
                              {selectedDetails.inputs.roof && <div><dt>Toiture</dt><dd>Directe</dd></div>}
                            </dl>
                          )}
                        </div>
                      )}

                      <div className="zoom-controls" role="group" aria-label="Zoom du plan">
                        <button type="button" aria-label="Zoomer" title="Zoomer" disabled={zoom >= 2} onClick={() => changeZoom(zoom + .25)}><Plus size={15} /></button>
                        <button type="button" aria-label="Dézoomer" title="Dézoomer" disabled={zoom <= 1} onClick={() => changeZoom(zoom - .25)}><Minus size={15} /></button>
                        <button type="button" aria-label="Réinitialiser le zoom" title="Réinitialiser le zoom" disabled={zoom <= 1} onClick={() => changeZoom(1)}><RotateCcw size={14} /></button>
                      </div>
                    </>
                  ) : (
                    <div className="empty-state">
                      <MapIcon size={24} strokeWidth={1.5} aria-hidden="true" />
                      <p>Plan non renseigné pour ce niveau.</p>
                      <button type="button" onClick={() => locate()}>Bâtiment A · Niveau 1 <ArrowRight size={14} /></button>
                    </div>
                  )}
                </div>

                <div className="map-footer">
                  <div className="legend" hidden={!hasThermalData} aria-label="Échelle thermique commune au campus">
                    <span className="legend-min mono">{min !== undefined && degrees(min)}</span>
                    <div
                      className="legend-gradient"
                      style={min !== undefined && max !== undefined && max - min > .2 ? { backgroundImage: thermalGradient } : { background: thermalColor(50) }}
                      aria-hidden="true"
                    />
                    <span className="legend-max mono">{max !== undefined && degrees(max)}</span>
                  </div>
                  <div className="map-micro-keys">
                    <span className="key-uncomputed">Non calculé</span>
                    {drawing?.rooms.some(({ id }) => presence.mine === id) && <span className="presence-key is-mine"><UserRound size={12} aria-hidden="true" /> Vous</span>}
                    {drawing?.rooms.some(({ id }) => (presence.counts?.[id] ?? 0) > (presence.mine === id ? 1 : 0)) && <span className="presence-key"><UserRound size={12} aria-hidden="true" /> Autres présences</span>}
                    {withEquipment && direction && <span><span className="equipment-badge">{direction === 'cool' ? 'C' : 'R'}</span> {equipmentLabel} présente</span>}
                    {!!drawing?.referenceSpaces?.length && <span className="key-ref">Hors carte</span>}
                  </div>
                </div>
              </section>

              <section className="panel finder" aria-label="Trouver une salle fraîche ou chaude">
                <div className="finder-head">
                  <h2><button className="finder-launch" type="button" onClick={() => startSearch(direction ?? 'cool')}>Repérer dans toute l’école</button></h2>
                  <div className="find-buttons" role="group" aria-label="Confort recherché">
                    <button
                      type="button"
                      className="find-cool"
                      aria-pressed={direction === 'cool'}
                      onClick={() => startSearch('cool', true)}
                    >
                      <Snowflake size={15} aria-hidden="true" /> Frais
                    </button>
                    <button
                      type="button"
                      className="find-warm"
                      aria-pressed={direction === 'warm'}
                      onClick={() => startSearch('warm', true)}
                    >
                      <Sun size={15} aria-hidden="true" /> Chaud
                    </button>
                  </div>
                </div>

                <button className="profile-edit" type="button" aria-haspopup="dialog" onClick={() => {
                  setPendingDirection(undefined)
                  setDialogMode('questions')
                }}>Modifier mes besoins</button>
                {!dialogMode && profile.notice && <p className="profile-note" role="status">{profile.notice}</p>}
                {presence.notice && !selectedRoom && !presence.mine && <p className="profile-note" role="status">{presence.notice}</p>}
                <label className="profile-field">Écart accepté avec la meilleure estimation
                  <select value={delta} onChange={event => setDelta(Number(event.currentTarget.value))}>
                    {[0, .5, 1, 2].map(value => <option key={value} value={value}>{degrees(value)}</option>)}
                  </select>
                </label>
                <label className="equipment-toggle">
                  <input type="checkbox" checked={withEquipment} onChange={event => setWithEquipment(event.target.checked)} />
                  Prendre en compte les équipements
                </label>
                {withEquipment && <p className="equipment-note">{direction ? 'Équipement connu supposé fonctionnel ; températures simulées sans équipement. Inventaire incomplet : absence de repère ne signifie pas absence d’équipement.' : 'Choisissez Frais ou Chaud pour afficher les équipements correspondants.'}</p>}

                <div aria-live="polite">
                  {results && (
                    <div className="results">
                      {presence.unavailable ? <p className="profile-note">Présences indisponibles · classement thermique.</p>
                        : presence.counts && <p className="profile-note">Suggestions classées par présences déclarées au m², dans la marge choisie. Ce n’est pas l’occupation réelle.</p>}
                      {results.length ? (
                        <>
                        <div className="result-buttons">
                          {results.map(({ room, fill, floor: target }) => (
                            <button type="button" key={room.id} onClick={() => locate(target, room.id)} aria-label={`Repérer ${room.id}, bâtiment ${target.buildingId}, niveau ${target.level}${equipmentResultIds.has(room.id) ? `, ${equipmentLabel}` : ''}${presence.counts ? `, ${presenceLabel(presence.counts, room.id)}` : ''}`}>
                              {equipmentResultIds.has(room.id) && <span className="equipment-badge">{direction === 'cool' ? 'C' : 'R'}</span>}
                              <span className="swatch" style={{ background: fill }} />
                              <span>{room.id} · niv. {target.level}</span>
                              <span className="mono">{degrees(room.score)}</span>
                              {presenceLabel(presence.counts, room.id) && <small className="result-presence">{presenceLabel(presence.counts, room.id)}</small>}
                              <ArrowRight size={13} aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                        </>
                      ) : (
                        <p className="result-empty">{loading ? 'Calcul en cours…' : !snapshot ? 'Le classement thermique est indisponible sans données météo.' : 'Aucune salle calculée ne correspond à ces critères parmi les salles exploitables.'}</p>
                      )}
                      {unrankedEquipment.length > 0 && <>
                        <p className="equipment-group">Autres salles équipées · pas d’estimation thermique</p>
                        <div className="result-buttons">
                          {unrankedEquipment.map(({ id, floor: target }) => <button type="button" key={id} onClick={() => locate(target, id)}>
                            <span className="equipment-badge" aria-hidden="true">{direction === 'cool' ? 'C' : 'R'}</span>
                            <span>{id} · niv. {target.level} · {equipmentLabel}</span>
                            {presenceLabel(presence.counts, id) && <small className="result-presence">{presenceLabel(presence.counts, id)}</small>}
                            <ArrowRight size={13} aria-hidden="true" />
                          </button>)}
                        </div>
                      </>}
                    </div>
                  )}
                </div>
              </section>
            </div>

            <footer className="science-bar">
              <div className="science-brand">
                <img
                  className="science-logo"
                  src={`${import.meta.env.BASE_URL}ensea-logo.png`}
                  alt=""
                  aria-hidden="true"
                />
                <p>
                  <strong>ENSEA · Modèle EN ISO 13790 (5R1C)</strong> · Simulation passive horaire (fenêtres fermées, sans CVC ni mesures sur place) ·{' '}
                  <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a> &amp; SunCalc.
                </p>
              </div>
              <button type="button" className="science-link" onClick={openMethodology}>
                Méthodologie &amp; modèle <ArrowRight size={13} aria-hidden="true" />
              </button>
            </footer>
          </>
        )}
      </main>
      {dialogMode && <RoomProfileDialog profile={profile} mode={dialogMode}
        onClose={closeProfile} onQuestions={() => setDialogMode('questions')}
        onGuest={() => {
          if (!pendingDirection || answeredNeeds) resumeSearch()
          else setDialogMode('questions')
        }}
        needsQuestions={!!pendingDirection && !answeredNeeds}
        onComplete={completeQuestions} onResume={resumeSearch} />}
    </>
  )
}
