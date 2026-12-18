import { useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeft, BookMarked, ChevronDown, Cpu, Database, ExternalLink, FlaskConical, Lightbulb, ShieldAlert, SlidersHorizontal, Sparkles } from 'lucide-react'

const flowSteps = [
  {
    id: 'forcing',
    kicker: 'Entrée',
    title: 'Météo & Soleil',
    symbol: 'Text, Φsol',
    summary: 'Open-Meteo fournit la température extérieure et le rayonnement ; SunCalc projette le soleil sur chaque façade vitrée.',
    tone: 'input',
  },
  {
    id: 'mass',
    kicker: 'Nœud 1 · 1C',
    title: 'Masse des murs',
    symbol: 'Tm (Cm)',
    summary: 'Les murs stockent la chaleur des heures précédentes (inertie Cm) et échangent lentement avec l’extérieur (Hem).',
    tone: 'neutral',
  },
  {
    id: 'surface',
    kicker: 'Nœud 2 · Parois',
    title: 'Surfaces internes',
    symbol: 'Ts',
    summary: 'Les parois intérieures reçoivent le soleil direct (Φst), les pertes des vitrages (Hw) et la chaleur de la masse (Hms).',
    tone: 'neutral',
  },
  {
    id: 'air',
    kicker: 'Sortie carte',
    title: 'Air intérieur',
    symbol: 'Tair',
    summary: 'La température affichée sur la carte résulte de l’équilibre entre les parois (His) et l’air extérieur infiltré (Hve).',
    tone: 'output',
  },
] as const

const sources = [
  {
    tag: 'Norme · 5R1C',
    title: 'ISO/FDIS 13790 (projet public)',
    detail: 'Méthode horaire 5R1C (§7.2.2, §12, Annexe C) et ratio surface interne At / Af = 4,5.',
    href: 'https://www.sysecol2.ethz.ch/OptiControl/LiteratureOC/ISO_07_FDIS_13790_ApprovalDraft.pdf',
  },
  {
    tag: 'Modèle & Inertie',
    title: 'Modelica Buildings · ISO 13790',
    detail: 'Structure du réseau 5R1C et classes d’inertie (classe moyenne : Cm = 165 kJ/(m²·K)).',
    href: 'https://simulationresearch.lbl.gov/modelica/releases/v10.0.0/help/Buildings_ThermalZones_ISO13790_Data.html',
  },
  {
    tag: 'Solveur horaire',
    title: 'RC_BuildingSimulator (ETH Zürich)',
    detail: 'Implémentation open-source corroborant la récurrence horaire et la répartition des apports.',
    href: 'https://github.com/architecture-building-systems/RC_BuildingSimulator/blob/master/rc_simulator/building_physics.py',
  },
  {
    tag: 'Enveloppe · U',
    title: 'Arrêté RT 2000 (29 nov. 2000 · INERIS)',
    detail: 'Ordres de grandeur de référence des coefficients U (murs, toiture, baies) pour les scénarios.',
    href: 'https://sstie.ineris.fr/reglementation/arrete-291100-relatif-caracteristiques-thermiques-batiments-nouveaux-parties',
  },
  {
    tag: 'Vitrages · g',
    title: 'AGC Glass - Pocket Value (2024)',
    detail: 'Données fabricants pour le facteur solaire g de vitrages nus de référence (g = 0,57).',
    href: 'https://www.agc-yourglass.com/sites/default/files/2024-08/Pocket_Value_07-2024_EN.pdf',
  },
  {
    tag: 'Infiltration',
    title: 'Poza-Casado et al. (2021, Sustainability)',
    detail: 'Mesures d’infiltration en salles d’enseignement supérieur (0,44–0,49 vol/h).',
    href: 'https://doi.org/10.3390/su13126875',
  },
  {
    tag: 'Infiltration · FR',
    title: 'Enquête écoles françaises (EPA HERO)',
    detail: 'Taux médian nocturne (~0,10 vol/h par décroissance CO₂) cadrant la borne basse.',
    href: 'https://hero.epa.gov/reference/5941960/',
  },
  {
    tag: 'Météo horaire',
    title: 'Open-Meteo Forecast API',
    detail: 'Séries horaires de température à 2 m et rayonnements (DNI, diffus, global) à Cergy.',
    href: 'https://open-meteo.com/en/docs',
  },
  {
    tag: 'Solaire',
    title: 'SunCalc (position solaire)',
    detail: 'Calcul astronomique de l’azimut et de la hauteur du soleil pour chaque façade.',
    href: 'https://github.com/mourner/suncalc',
  },
] as const

function CollapsibleSection({
  icon,
  title,
  subtitle,
  defaultOpen = false,
  children,
}: {
  icon: ReactNode
  title: string
  subtitle: string
  defaultOpen?: boolean
  children: ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className={`panel tech-accordion${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="accordion-trigger"
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        <span className="accordion-icon" aria-hidden="true">{icon}</span>
        <span className="accordion-head">
          <strong>{title}</strong>
          <small>{subtitle}</small>
        </span>
        <ChevronDown className="accordion-chevron" size={18} aria-hidden="true" />
      </button>
      {open && <div className="accordion-body">{children}</div>}
    </section>
  )
}

export function TechnicalView({ onBack }: { onBack: () => void }) {
  const [activeStep, setActiveStep] = useState<number>(3)
  const currentFlow = flowSteps[activeStep]

  return (
    <div className="tech-view">
      <div className="tech-topbar">
        <div>
          <span className="tech-kicker">Documentation scientifique · Mode expert</span>
          <h1>Modèle thermique &amp; Méthodologie</h1>
        </div>
        <button type="button" className="tech-back" onClick={onBack}>
          <ArrowLeft size={15} aria-hidden="true" /> Retour à la carte
        </button>
      </div>

      {/* 1. Short vulgarisation */}
      <section className="vulgarisation-banner" aria-label="Vulgarisation du fonctionnement">
        <div className="vulg-icon"><Lightbulb size={18} aria-hidden="true" /></div>
        <div className="vulg-body">
          <strong>En bref - comment fonctionne le calcul ?</strong>
          <p>
            Chaque salle est modélisée comme une <strong>boîte thermique passive</strong> (sans chauffage ni clim). Ses murs agissent comme une <em>éponge à chaleur</em> qui mémorise la météo des jours précédents, pendant que le soleil chauffe les vitrages et que l’air extérieur s’infiltre doucement. Heure par heure, la norme <strong>EN ISO 13790 (5R1C)</strong> fait ce bilan d’énergie pour estimer la température d’air intérieur.
          </p>
        </div>
      </section>

      {/* 2. Interactive animated heat-flow + Hero formula */}
      <section className="panel tech-hero-card">
        <div className="flow-header">
          <div>
            <span className="step-tag"><Sparkles size={13} aria-hidden="true" /> Parcours de la chaleur · cliquez une étape</span>
          </div>
        </div>

        <div className="flow-track" role="tablist" aria-label="Étapes du flux thermique 5R1C">
          {flowSteps.map((step, index) => {
            const selected = activeStep === index
            return (
              <div className="flow-segment" key={step.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`flow-node flow-${step.tone}${selected ? ' is-selected' : ''}`}
                  onClick={() => setActiveStep(index)}
                >
                  <span className="flow-kicker">{step.kicker}</span>
                  <strong>{step.title}</strong>
                  <span className="flow-symbol mono">{step.symbol}</span>
                </button>
                {index < flowSteps.length - 1 && (
                  <span className="flow-connector" aria-hidden="true">
                    <span className="flow-pulse" style={{ animationDelay: `${index * 0.45}s` }} />
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <p className="flow-caption" key={currentFlow.id}>
          <strong>{currentFlow.title} :</strong> {currentFlow.summary}
        </p>

        <div className="formula-hero">
          <span className="formula-badge">Formule finale · Température d’air affichée</span>
          <div className="math-display" aria-label="T air égale (H is fois T s plus H ve fois T ext) divisé par (H is plus H ve)">
            <span className="math-lhs">
              T<sub>air</sub>(t) <span className="math-op">=</span>
            </span>
            <span className="math-frac">
              <span className="math-num">
                H<sub>is</sub> · T<sub>s</sub>(t) <span className="math-op">+</span> H<sub>ve</sub> · T<sub>ext</sub>(t)
              </span>
              <span className="math-den">
                H<sub>is</sub> <span className="math-op">+</span> H<sub>ve</sub>
              </span>
            </span>
          </div>
          <p className="formula-explain">
            L’air intérieur est la <strong>moyenne pondérée</strong> entre les parois internes (<span className="math-inline">T<sub>s</sub></span>, échange convectif <span className="math-inline">H<sub>is</sub></span>) et l’air extérieur infiltré (<span className="math-inline">T<sub>ext</sub></span>, ventilation <span className="math-inline">H<sub>ve</sub></span>).
          </p>
        </div>
      </section>

      {/* 3. Collapsible deep-dive sections */}
      <div className="accordion-stack">
        <CollapsibleSection
          icon={<Cpu size={17} />}
          title="Étapes de calcul & légende complète des lettres"
          subtitle="Équations intermédiaires (Crank–Nicolson sur Tm et équilibre Ts) + dictionnaire de chaque symbole"
          defaultOpen
        >
          <div className="formula-desktop-split">
            <div className="formula-steps-col">
              <article className="formula-step">
                <span className="step-tag">Étape 1 · Mémoire thermique des murs (Crank–Nicolson)</span>
                <div className="math-display math-sm">
                  <span className="math-lhs">
                    T<sub>m</sub>(t) <span className="math-op">=</span>
                  </span>
                  <span className="math-frac">
                    <span className="math-num">
                      (C<sub>m</sub> − ½ K) · T<sub>m</sub>(t−1) + F(t)
                    </span>
                    <span className="math-den">
                      C<sub>m</sub> + ½ K
                    </span>
                  </span>
                </div>
                <p className="formula-explain">
                  Met à jour la température de la <strong>masse des murs</strong> d’une heure à l’autre selon son inertie <span className="math-inline">C<sub>m</sub></span>, ses déperditions <span className="math-inline">K</span> et les apports totaux <span className="math-inline">F(t)</span>.
                </p>
              </article>

              <article className="formula-step">
                <span className="step-tag">Étape 2 · Équilibre des surfaces internes</span>
                <div className="math-display math-sm">
                  <span className="math-lhs">
                    T<sub>s</sub>(t) <span className="math-op">=</span>
                  </span>
                  <span className="math-frac">
                    <span className="math-num">
                      H<sub>ms</sub> · T̄<sub>m</sub> + Φ<sub>st</sub> + (H<sub>w</sub> + H<sub>1</sub>) · T<sub>ext</sub>(t)
                    </span>
                    <span className="math-den">
                      H<sub>ms</sub> + H<sub>w</sub> + H<sub>1</sub>
                    </span>
                  </span>
                </div>
                <p className="formula-explain">
                  Calcule la température des <strong>surfaces internes</strong> à l’équilibre entre la masse moyenne <span className="math-inline">T̄<sub>m</sub></span>, le solaire direct <span className="math-inline">Φ<sub>st</sub></span>, les vitrages <span className="math-inline">H<sub>w</sub></span> et la branche air <span className="math-inline">H<sub>1</sub></span>.
                </p>
              </article>
            </div>

            <aside className="symbol-key" aria-label="Légende complète des lettres utilisées dans les formules">
              <h3>Que signifie chaque lettre ?</h3>

              <div className="symbol-group">
                <span className="symbol-group-title">Températures (°C) &amp; temps</span>
                <dl className="symbol-list">
                  <div><dt><span className="math-inline">t</span></dt><dd>Heure courante (<span className="math-inline">t−1</span> = heure précédente)</dd></div>
                  <div><dt><span className="math-inline">T<sub>air</sub></span></dt><dd><strong>Air intérieur</strong> (valeur affichée sur la carte)</dd></div>
                  <div><dt><span className="math-inline">T<sub>s</sub></span></dt><dd>Température moyenne des <strong>surfaces internes</strong></dd></div>
                  <div><dt><span className="math-inline">T<sub>m</sub></span>, <span className="math-inline">T̄<sub>m</sub></span></dt><dd><strong>Masse thermique</strong> des murs (et moyenne sur l’heure)</dd></div>
                  <div><dt><span className="math-inline">T<sub>ext</sub></span></dt><dd>Température de l’<strong>air extérieur</strong> (Open-Meteo)</dd></div>
                </dl>
              </div>

              <div className="symbol-group">
                <span className="symbol-group-title">Apports &amp; termes agrégés</span>
                <dl className="symbol-list">
                  <div><dt><span className="math-inline">Φ<sub>st</sub></span></dt><dd>Part du <strong>flux solaire</strong> (W) reçue par les surfaces</dd></div>
                  <div><dt><span className="math-inline">F(t)</span></dt><dd>Flux thermique total (W) injecté dans la masse</dd></div>
                  <div><dt><span className="math-inline">K</span></dt><dd>Conductance globale équivalente (W/K) masse ↔ extérieur</dd></div>
                  <div><dt><span className="math-inline">H<sub>1</sub></span></dt><dd>Conductance série air–surfaces (<span className="mono">H<sub>ve</sub>·H<sub>is</sub>/(H<sub>ve</sub>+H<sub>is</sub>)</span>)</dd></div>
                  <div><dt><span className="math-inline">A<sub>sol</sub></span>, <span className="math-inline">V</span></dt><dd>Surface au sol (m²) et volume d’air (m³)</dd></div>
                </dl>
              </div>
            </aside>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          icon={<SlidersHorizontal size={17} />}
          title="Les 5 conductances (R) & la capacité thermique (1C)"
          subtitle="Définition physique, unité et formule de calcul de Hve, Hw, Hem, His, Hms et Cm"
        >
          <div className="glossary-grid">
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>ve</sub></span><span className="mono">W/K</span></div>
              <strong>Renouvellement d’air</strong>
              <p className="mono">1200 × 0,25 × V / 3600</p>
            </div>
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>w</sub></span><span className="mono">W/K</span></div>
              <strong>Déperdition des vitrages</strong>
              <p className="mono">2,90 × A<sub>vitrage</sub></p>
            </div>
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>em</sub></span><span className="mono">W/K</span></div>
              <strong>Enveloppe murs &amp; toit</strong>
              <p className="mono">H<sub>op</sub>·H<sub>ms</sub> / (H<sub>ms</sub> − H<sub>op</sub>)</p>
            </div>
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>is</sub></span><span className="mono">W/K</span></div>
              <strong>Convection air ↔ parois</strong>
              <p className="mono">3,45 × (4,5 · A<sub>sol</sub>)</p>
            </div>
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>ms</sub></span><span className="mono">W/K</span></div>
              <strong>Couplage parois ↔ masse</strong>
              <p className="mono">9,1 × (2,5 · A<sub>sol</sub>)</p>
            </div>
            <div className="glossary-item glossary-cap">
              <div className="glossary-head"><span className="math-inline">C<sub>m</sub></span><span className="mono">Wh/K</span></div>
              <strong>Inertie thermique (1C)</strong>
              <p className="mono">165 000 × A<sub>sol</sub> / 3600</p>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          icon={<Database size={17} />}
          title="Pipeline météo & solaire (Open-Meteo · SunCalc)"
          subtitle="14 jours de préchauffage, projection sur 8 orientations, volets estivaux et convergence"
        >
          <ul className="tech-list">
            <li><strong>Historique Open-Meteo :</strong> 14 jours de préchauffage + 2 jours de prévision (T° à 2 m, DNI, diffus, global) à Cergy, actualisés toutes les 15 min.</li>
            <li><strong>Projection SunCalc :</strong> position solaire au milieu de l’heure écoulée sur les quatre orientations de façade du campus. Le soleil direct est projeté sur la façade, puis réduit lorsqu’il frappe le vitrage de biais. Le diffus (<span className="mono">0,5 × diffus</span>) et la réflexion du sol (<span className="mono">0,1 × global</span>) ne changent pas.</li>
            <li><strong>Protections solaires renseignées :</strong> de juin à septembre, déployées si le maximum extérieur journalier (heure de Paris) atteint <span className="mono">27 °C</span> ou si le rayonnement moyen reçu sur les façades vitrées atteint <span className="mono">200 W/m²</span> avant correction par le vitrage, pour l’heure simulée. Atténuation : <span className="mono">0,70^couches</span>.</li>
            <li><strong>Convergence numérique :</strong> deux initialisations à <span className="mono">T<sub>ext</sub>(0) ± 5 °C</span> doivent converger à <span className="mono">≤ 0,2 °C</span> pour valider la sortie.</li>
          </ul>
        </CollapsibleSection>

        <CollapsibleSection
          icon={<FlaskConical size={17} />}
          title="Hypothèses physiques & limites connues"
          subtitle="Scénario passif, contraste bât. D vs A/C, zones bloquées et sensibilité des classements"
        >
          <div className="tech-two-col">
            <table className="tech-table">
              <tbody>
                <tr><th>Scénario</th><td>Passif libre : fenêtres fermées, sans CVC, <span className="mono">Φ<sub>int</sub> = 0</span></td></tr>
                <tr><th>Infiltration</th><td className="mono">0,25 vol/h (ρ·c<sub>p</sub> = 1200 J/(m³·K))</td></tr>
                <tr><th>Vitrage</th><td className="mono">U<sub>w</sub> = 2,90 W/(m²·K) · g = 0,57</td></tr>
                <tr><th>Enveloppe</th><td>Bât. D moins isolé que A et C</td></tr>
                <tr><th>Toiture / sol</th><td>Toit direct niv. 3 (<span className="mono">0,36 W/(m²·K)</span>) ; sol &amp; cloisons adiabatiques</td></tr>
                <tr><th>Inertie</th><td className="mono">Classe moyenne : 165 kJ/(m²·K)</td></tr>
              </tbody>
            </table>

            <div className="limits-box">
              <h3><ShieldAlert size={15} aria-hidden="true" /> Portée &amp; limites</h3>
              <ul className="tech-list">
                <li><strong>Non mesuré sur site :</strong> aucune calibration par capteurs locaux ; les valeurs sont des estimations physiques relatives.</li>
                <li><strong>Zones grisées :</strong> toute salle à géométrie incomplète, orientation ambiguë ou protection inconnue en période chaude est bloquée plutôt qu’interpolée.</li>
                <li><strong>Sensibilité des rangs :</strong> sur les épisodes chauds 2025, les écarts faibles (<span className="mono">≤ 0,2 °C</span>) peuvent s’inverser selon les hypothèses d’isolation ou d’inertie.</li>
              </ul>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          icon={<BookMarked size={17} />}
          title="Sources scientifiques & références (9)"
          subtitle="Norme ISO 13790, Modelica, ETH Zürich, RT 2000, AGC Glass, études d’infiltration, Open-Meteo et SunCalc"
        >
          <div className="sources-grid">
            {sources.map(source => (
              <a
                key={source.href}
                className="source-card"
                href={source.href}
                target="_blank"
                rel="noreferrer"
              >
                <div className="source-top">
                  <span className="source-tag">{source.tag}</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </div>
                <strong>{source.title}</strong>
                <p>{source.detail}</p>
              </a>
            ))}
          </div>
        </CollapsibleSection>

        <section className="panel tech-hero-card" aria-labelledby="credits-title">
          <h2 id="credits-title">Crédits</h2>
          <p>Projet créé par Pablo Cantini et Ilan Hagege.</p>
          <a href="https://github.com/PabloBuilder/Ensea-Temperature-Heatmap" target="_blank" rel="noreferrer">
            Dépôt GitHub du projet <ExternalLink size={13} aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  )
}
