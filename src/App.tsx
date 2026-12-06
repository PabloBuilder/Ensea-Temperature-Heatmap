import { useRef, useState } from 'react'
import { ArrowRight, Building2, ChevronRight, Compass, FlaskConical, Layers, Map, MapPin, Minus, Plus, RotateCcw, SlidersHorizontal, Snowflake, Sun } from 'lucide-react'
import { FloorPlan, getFloorDrawing } from './FloorPlan'
import { WeatherPanel } from './WeatherPanel'
import { thermalGradient, buildings, demoFloor, demoRooms, rateRooms, recommend, sameFloor, scenario } from './model'
import type { Direction, FloorRef, RoomRating } from './model'

export default function App() {
  const [floor, setFloor] = useState<FloorRef>(demoFloor)
  const [equipment, setEquipment] = useState(false)
  const [direction, setDirection] = useState<Direction | null>(null)
  const [selectedRoom, setSelectedRoom] = useState<string>()
  const [zoom, setZoom] = useState(1)
  const mapHeading = useRef<HTMLHeadingElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const activeBuilding = buildings.find(({ id }) => id === floor.buildingId)!
  const ratings = rateRooms(demoRooms, equipment, scenario)
  const drawing = getFloorDrawing(floor)
  const hasThermalData = sameFloor(floor, demoFloor)
  const selectedZone = drawing?.rooms.find(({ id }) => id === selectedRoom)
  const results = direction ? recommend(ratings, direction, scenario) : null

  function openFloor(next: FloorRef, room?: string) {
    setFloor(next)
    setSelectedRoom(room)
    setZoom(1)
    if (viewport.current) viewport.current.scrollTo(0, 0)
  }

  function locate(room?: string) {
    openFloor(demoFloor, room)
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

  function renderResultGroup(entries: RoomRating[], optimal = false) {
    if (!entries.length) return null
    return (
      <div className="result-group">
        <p>{optimal ? 'Priorité équipement' : entries.length > 1 ? 'Écart faible · ex æquo' : 'Meilleur résultat hors équipements'}</p>
        <div className="result-buttons">
          {entries.map(({ room, fill }) => (
            <button type="button" key={room.id} onClick={() => locate(room.id)} aria-label={`Repérer ${room.id} sur le plan`}>
              <span className="swatch" style={{ background: fill }} />{room.id}<ArrowRight size={13} />
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
      <header className="site-header">
        <div className="shell topbar">
          <div className="wordmark">
            <img src={`${import.meta.env.BASE_URL}atlas.svg`} alt="" width="38" height="38" />
            <span>ENSEA<span className="brand-slash" aria-hidden="true">/</span><span className="brand-project">Atlas thermique</span></span>
          </div>
          <span className="demo-badge"><FlaskConical size={15} aria-hidden="true" /> Démonstration</span>
        </div>
      </header>

      <main className="shell">
        <section className="intro" aria-labelledby="page-title">
          <div>
            <div className="eyebrow"><MapPin size={15} aria-hidden="true" /> Campus ENSEA</div>
            <h1 id="page-title">Atlas thermique<span>.</span></h1>
            <p>Explorez les salles du campus, de la plus fraîche à la plus chaude.</p>
          </div>
          <div className="coverage" aria-label="Périmètre et couverture du prototype">
            <div><strong>{buildings.length}</strong><span>Bâtiments</span></div>
            <div><strong>{buildings.reduce((sum, building) => sum + building.levels.length, 0)}</strong><span>Niveaux prévus</span></div>
            <div><strong>{buildings.reduce((sum, { id, levels }) => sum + levels.filter((level) => getFloorDrawing({ buildingId: id, level })).length, 0)}</strong><span>Plans disponibles</span></div>
          </div>
        </section>

        <div className="dashboard">
          <section className="panel explorer" aria-labelledby="explore-title">
            <h2 id="explore-title"><Layers size={18} aria-hidden="true" /> Explorer le campus</h2>
            <p className="support">Choisissez un bâtiment puis un niveau.</p>
            <div className="building-list" role="group" aria-label="Bâtiments">
              {buildings.map(({ id, levels }) => {
                const selected = floor.buildingId === id
                const previewFloor = { buildingId: id, level: id === demoFloor.buildingId ? demoFloor.level : levels[0] }
                const previewDrawing = getFloorDrawing(previewFloor)
                return (
                  <button className={`building ${selected ? 'selected' : ''}`} type="button" key={id} aria-pressed={selected} onClick={() => openFloor(previewFloor)}>
                    <span className={`building-thumbnail ${previewDrawing ? 'has-preview' : ''}`}>
                      {previewDrawing ? <FloorPlan floor={previewFloor} drawing={previewDrawing} ratings={sameFloor(previewFloor, demoFloor) ? ratings : []} compact /> : <Building2 size={19} strokeWidth={1.45} aria-hidden="true" />}
                    </span>
                    <span className="building-text"><strong>Bâtiment {id}</strong><small>{previewDrawing ? `Aperçu · niveau ${previewFloor.level}` : 'Aucun plan disponible'}</small></span>
                    <ChevronRight className="building-arrow" size={16} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
            <div className="levels">
              <p className="field-label" id="levels-label">Niveaux du bâtiment {activeBuilding.id}</p>
              <div className="level-buttons" role="group" aria-labelledby="levels-label">
                {activeBuilding.levels.map((level) => {
                  const available = !!getFloorDrawing({ buildingId: activeBuilding.id, level })
                  const selected = floor.level === level
                  return <button key={level} type="button" aria-pressed={selected} aria-label={`Niveau ${level}${available ? ', plan disponible' : ', plan non renseigné'}`} onClick={() => openFloor({ buildingId: activeBuilding.id, level })}>{level}{available && <span className="level-dot" aria-hidden="true" />}</button>
                })}
              </div>
            </div>
          </section>

          <section className="panel map-card" aria-labelledby="map-title">
            <div className="map-header">
              <div>
                <div className="map-kicker"><Map size={14} aria-hidden="true" /> Plan thermique</div>
                <h2 id="map-title" ref={mapHeading} tabIndex={-1}>Bâtiment {floor.buildingId}<span className="title-dot" aria-hidden="true">·</span><span className="title-level">Niveau {floor.level}</span></h2>
              </div>
              <button type="button" className="equipment-toggle" hidden={!hasThermalData} role="switch" aria-checked={equipment} onClick={() => setEquipment(!equipment)} aria-describedby="mode-detail">
                <SlidersHorizontal size={15} aria-hidden="true" /> Avec équipements <span className="switch-track" aria-hidden="true" />
              </button>
            </div>
            <p className="mode-detail" id="mode-detail">{!hasThermalData ? (drawing ? 'Aucune donnée thermique pour ce niveau.' : 'Aucun plan disponible pour ce niveau.') : equipment ? 'Scénario fictif : climatisation en fonctionnement.' : 'Classement hors effet du chauffage et de la climatisation.'}</p>

            <div className={`map-frame ${drawing ? '' : 'map-frame-empty'}`}>
              {drawing ? <>
                <div className="map-tag" role="status"><span /> {selectedZone ? `Sélection : ${selectedZone.name ?? selectedZone.id}` : `${drawing.rooms.length} zones · plan schématique`}</div>
                
                <div className={zoom > 1 ? 'plan-viewport is-zoomed' : 'plan-viewport'} ref={viewport} aria-label="Zone du plan" tabIndex={zoom > 1 ? 0 : undefined}>
                  <div className={floor.buildingId === 'D' ? 'plan-stage plan-stage-d' : 'plan-stage'} style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}><FloorPlan floor={floor} drawing={drawing} ratings={hasThermalData ? ratings : []} selectedRoom={selectedRoom} onSelectRoom={(id) => setSelectedRoom((current) => current === id ? undefined : id)} /></div>
                </div>
                <div className="zoom-controls" role="group" aria-label="Zoom du plan">
                  <button type="button" aria-label="Zoomer" title="Zoomer" disabled={zoom >= 2} onClick={() => changeZoom(zoom + .25)}><Plus size={16} /></button>
                  <button type="button" aria-label="Dézoomer" title="Dézoomer" disabled={zoom <= 1} onClick={() => changeZoom(zoom - .25)}><Minus size={16} /></button>
                  <button type="button" aria-label="Réinitialiser le zoom" title="Réinitialiser le zoom" disabled={zoom <= 1} onClick={() => changeZoom(1)}><RotateCcw size={14} /></button>
                </div>
              </> : <div className="empty-state">
                <span className="empty-icon"><Map size={25} strokeWidth={1.55} aria-hidden="true" /></span>
                <h3>Plan non renseigné</h3>
                <p>Ce niveau n’a pas encore de plan. Les niveaux 0 à 3 des bâtiments A, C et D sont disponibles.</p>
                <button type="button" onClick={() => locate()}>Voir le plan du bâtiment A <ArrowRight size={16} /></button>
              </div>}
            </div>

            {!!drawing?.referenceSpaces?.length && <p className="reference-key">Espaces visibles, hors carte thermique</p>}
             <div className="legend" hidden={!hasThermalData} aria-label="Échelle thermique commune">
              <div className="legend-label"><strong>Échelle thermique</strong><span>Classement relatif</span></div>
              <div className="legend-range">
                <div className="legend-gradient" style={{ backgroundImage: thermalGradient }} aria-hidden="true" />
                <div className="legend-endpoints"><span>Plus frais</span><span>Plus chaud</span></div>
              </div>
            </div>
            {hasThermalData && equipment && <div className="optimal-note"><Snowflake size={15} aria-hidden="true" /> Flocon : salle prioritaire dans ce scénario. La couleur reste celle du classement sans équipement.</div>}
          </section>

          <section className="panel finder" aria-labelledby="find-title">
            <h2 id="find-title"><Compass size={18} aria-hidden="true" /> Trouver une salle</h2>
            <p className="support">Comparez les salles de l’étage 1 avec les données fictives.</p>
            <div className="find-buttons" role="group" aria-label="Confort recherché">
              <button type="button" className="find-cool" aria-pressed={direction === 'cool'} onClick={() => { setDirection(direction === 'cool' ? null : 'cool'); setSelectedRoom(undefined) }}><Snowflake size={16} aria-hidden="true" /> Du frais</button>
              <button type="button" className="find-warm" aria-pressed={direction === 'warm'} onClick={() => { setDirection(direction === 'warm' ? null : 'warm'); setSelectedRoom(undefined) }}><Sun size={16} aria-hidden="true" /> Du chaud</button>
            </div>
            <div aria-live="polite">
              {results && <div className="results">
                <p className="result-location">Bâtiment {demoFloor.buildingId} · Niveau {demoFloor.level}</p>
                {renderResultGroup(results.optimal, true)}
                {renderResultGroup(results.passive)}
                {!results.optimal.length && !results.passive.length && <p>Aucune salle dans ce mode.</p>}
                <p className="result-note">L’accès et l’occupation ne sont pas vérifiés.</p>
              </div>}
            </div>
          </section>
        </div>

        <WeatherPanel />
        <footer className="footer">
          <p><FlaskConical size={16} aria-hidden="true" /><span><strong>Données fictives.</strong> Ni mesure de température, ni classement validé.</span></p>
        </footer>
      </main>
    </>
  )
}
