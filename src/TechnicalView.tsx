import { ArrowLeft, ArrowRight, BookMarked, Cpu, Database, ExternalLink, FlaskConical, Lightbulb, ShieldAlert } from 'lucide-react'

const sources = [
  {
    tag: 'Norme · 5R1C',
    title: 'ISO/FDIS 13790 (projet public)',
    detail: 'Référence de la méthode horaire 5R1C (§7.2.2, §12, Annexe C) et ratio surface interne At / Af = 4,5.',
    href: 'https://www.sysecol2.ethz.ch/OptiControl/LiteratureOC/ISO_07_FDIS_13790_ApprovalDraft.pdf',
  },
  {
    tag: 'Modèle & Inertie',
    title: 'Modelica Buildings · ISO 13790',
    detail: 'Structure du réseau 5R1C et classes d’inertie (classe moyenne : Cm = 165 kJ/(m²·K), Am = 2,5·Af).',
    href: 'https://simulationresearch.lbl.gov/modelica/releases/v10.0.0/help/Buildings_ThermalZones_ISO13790_Data.html',
  },
  {
    tag: 'Solveur horaire',
    title: 'RC_BuildingSimulator (ETH Zürich)',
    detail: 'Implémentation open-source corroborant la récurrence horaire et la répartition des apports solaires.',
    href: 'https://github.com/architecture-building-systems/RC_BuildingSimulator/blob/master/rc_simulator/building_physics.py',
  },
  {
    tag: 'Enveloppe · U',
    title: 'Arrêté RT 2000 (29 nov. 2000 · INERIS)',
    detail: 'Ordres de grandeur de référence des coefficients U (murs, toiture, baies) pour les scénarios comparatifs.',
    href: 'https://sstie.ineris.fr/reglementation/arrete-291100-relatif-caracteristiques-thermiques-batiments-nouveaux-parties',
  },
  {
    tag: 'Vitrages · g',
    title: 'AGC Glass — Pocket Value (2024)',
    detail: 'Données fabricants pour le facteur solaire g de vitrages nus de référence (g = 0,57).',
    href: 'https://www.agc-yourglass.com/sites/default/files/2024-08/Pocket_Value_07-2024_EN.pdf',
  },
  {
    tag: 'Infiltration',
    title: 'Poza-Casado et al. (2021, Sustainability)',
    detail: 'Mesures d’infiltration en salles d’enseignement supérieur (0,44–0,49 vol/h), complétées par l’enquête écoles FR (~0,10 vol/h).',
    href: 'https://doi.org/10.3390/su13126875',
  },
  {
    tag: 'Infiltration · FR',
    title: 'Enquête écoles françaises (EPA HERO)',
    detail: 'Taux médian nocturne (~0,10 vol/h par décroissance CO₂) cadrant la borne basse du scénario d’infiltration.',
    href: 'https://hero.epa.gov/reference/5941960/',
  },
  {
    tag: 'Météo horaire',
    title: 'Open-Meteo Forecast API',
    detail: 'Séries horaires de température à 2 m et rayonnements (DNI, diffus, global) aux coordonnées de l’ENSEA Cergy.',
    href: 'https://open-meteo.com/en/docs',
  },
  {
    tag: 'Solaire',
    title: 'SunCalc (position solaire)',
    detail: 'Calcul astronomique de l’azimut et de la hauteur du soleil pour la projection du rayonnement direct sur chaque façade.',
    href: 'https://github.com/mourner/suncalc',
  },
] as const

function FormulaShowcase() {
  return (
    <div className="formula-desktop-split">
      <div className="formula-main-col">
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
            L’air intérieur est une <strong>moyenne pondérée</strong> entre les parois internes (<span className="math-inline">T<sub>s</sub></span>, poids <span className="math-inline">H<sub>is</sub></span>) et l’air extérieur infiltré (<span className="math-inline">T<sub>ext</sub></span>, poids <span className="math-inline">H<sub>ve</sub></span>).
          </p>
        </div>

        <div className="formula-steps">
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
              Met à jour la température de la <strong>masse des murs</strong> d’une heure à l’autre selon son inertie <span className="math-inline">C<sub>m</sub></span>, ses pertes équivalentes <span className="math-inline">K</span> et les apports totaux <span className="math-inline">F(t)</span>.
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
      </div>

      <aside className="symbol-key" aria-label="Légende complète des lettres utilisées dans les formules">
        <h3>Que signifie chaque lettre ?</h3>

        <div className="symbol-group">
          <span className="symbol-group-title">Températures (°C) &amp; temps</span>
          <dl className="symbol-list">
            <div><dt><span className="math-inline">t</span></dt><dd>Heure courante (<span className="math-inline">t−1</span> = heure précédente)</dd></div>
            <div><dt><span className="math-inline">T<sub>air</sub></span></dt><dd><strong>Air intérieur</strong> (valeur affichée sur la carte)</dd></div>
            <div><dt><span className="math-inline">T<sub>s</sub></span></dt><dd>Température moyenne des <strong>surfaces internes</strong></dd></div>
            <div><dt><span className="math-inline">T<sub>m</sub></span>, <span className="math-inline">T̄<sub>m</sub></span></dt><dd><strong>Masse thermique</strong> des murs (et sa moyenne sur l’heure)</dd></div>
            <div><dt><span className="math-inline">T<sub>ext</sub></span></dt><dd>Température de l’<strong>air extérieur</strong> (Open-Meteo)</dd></div>
          </dl>
        </div>

        <div className="symbol-group">
          <span className="symbol-group-title">Apports &amp; termes agrégés</span>
          <dl className="symbol-list">
            <div><dt><span className="math-inline">Φ<sub>st</sub></span></dt><dd>Part du <strong>flux solaire</strong> (W) reçue par les surfaces</dd></div>
            <div><dt><span className="math-inline">F(t)</span></dt><dd>Flux thermique total (W) injecté dans la masse (soleil + extérieur)</dd></div>
            <div><dt><span className="math-inline">K</span></dt><dd>Conductance globale équivalente (W/K) entre la masse et l’extérieur</dd></div>
            <div><dt><span className="math-inline">H<sub>1</sub></span></dt><dd>Conductance série air–surfaces (<span className="mono">H<sub>ve</sub>·H<sub>is</sub>/(H<sub>ve</sub>+H<sub>is</sub>)</span>)</dd></div>
          </dl>
        </div>

        <div className="symbol-group">
          <span className="symbol-group-title">Géométrie de la salle</span>
          <dl className="symbol-list">
            <div><dt><span className="math-inline">A<sub>sol</sub></span>, <span className="math-inline">V</span></dt><dd>Surface au sol (m²) et volume d’air (m³)</dd></div>
            <div><dt><span className="math-inline">A<sub>vitrage</sub></span></dt><dd>Surface vitrée exposée à l’extérieur (m²)</dd></div>
          </dl>
        </div>
      </aside>
    </div>
  )
}

function PhysicalChain() {
  return (
    <div className="physical-chain" aria-label="Chaîne d'échanges thermiques du modèle 5R1C">
      <div className="chain-node chain-input">
        <span className="chain-kicker">Forçages extérieurs</span>
        <strong>Météo &amp; Soleil</strong>
        <p>Air extérieur <span className="math-inline">T<sub>ext</sub></span> + flux solaire projeté <span className="math-inline">Φ<sub>sol</sub></span> sur chaque vitrage.</p>
      </div>

      <span className="chain-arrow" aria-hidden="true"><ArrowRight size={16} /></span>

      <div className="chain-node">
        <span className="chain-kicker">Nœud 1 · Inertie (1C)</span>
        <strong>Masse des murs · T<sub>m</sub></strong>
        <p>Stocke et restitue la chaleur au fil des heures (<span className="math-inline">C<sub>m</sub></span>), perd vers l’extérieur via l’enveloppe (<span className="math-inline">H<sub>em</sub></span>).</p>
      </div>

      <span className="chain-arrow" aria-hidden="true"><ArrowRight size={16} /></span>

      <div className="chain-node">
        <span className="chain-kicker">Nœud 2 · Parois</span>
        <strong>Surfaces internes · T<sub>s</sub></strong>
        <p>Interface entre la masse (<span className="math-inline">H<sub>ms</sub></span>), les vitrages (<span className="math-inline">H<sub>w</sub></span>) et les apports solaires directs (<span className="math-inline">Φ<sub>st</sub></span>).</p>
      </div>

      <span className="chain-arrow" aria-hidden="true"><ArrowRight size={16} /></span>

      <div className="chain-node chain-output">
        <span className="chain-kicker">Nœud 3 · Sortie carte</span>
        <strong>Air intérieur · T<sub>air</sub></strong>
        <p>Échange avec les parois (<span className="math-inline">H<sub>is</sub></span>) et l’air extérieur infiltré (<span className="math-inline">H<sub>ve</sub></span>).</p>
      </div>
    </div>
  )
}

export function TechnicalView({ onBack }: { onBack: () => void }) {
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

      <section className="vulgarisation-banner" aria-label="Vulgarisation du fonctionnement">
        <div className="vulg-icon"><Lightbulb size={18} aria-hidden="true" /></div>
        <div className="vulg-body">
          <strong>En bref — comment fonctionne le calcul ?</strong>
          <p>
            Imaginez chaque salle comme une <strong>boîte thermique</strong> sans chauffage ni climatisation. Ses murs agissent comme une <em>éponge à chaleur</em> (inertie) qui garde en mémoire la météo des jours précédents : le soleil chauffe les surfaces à travers les vitres, les murs absorbent puis restituent lentement cette énergie, et l’air extérieur s’infiltre doucement. Heure par heure, on fait ce bilan d’énergie (norme <strong>EN ISO 13790 · 5R1C</strong>) pour obtenir la température d’air estimée.
          </p>
        </div>
      </section>

      <div className="tech-grid">
        <section className="panel tech-card tech-wide">
          <h2><Cpu size={17} aria-hidden="true" /> 1. Les équations du modèle 5R1C &amp; signification des symboles</h2>
          <FormulaShowcase />
          <PhysicalChain />

          <div className="glossary-grid" aria-label="Les 5 conductances (R) et la capacité thermique (1C)">
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>ve</sub></span><span className="mono">W/K</span></div>
              <strong>Renouvellement d’air (infiltration)</strong>
              <p className="mono">1200 × 0,25 × V / 3600</p>
            </div>
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>w</sub></span><span className="mono">W/K</span></div>
              <strong>Déperdition par les vitrages</strong>
              <p className="mono">2,90 × A<sub>vitrage</sub></p>
            </div>
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>em</sub></span><span className="mono">W/K</span></div>
              <strong>Déperdition murs &amp; toiture</strong>
              <p className="mono">H<sub>op</sub>·H<sub>ms</sub> / (H<sub>ms</sub> − H<sub>op</sub>)</p>
            </div>
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>is</sub></span><span className="mono">W/K</span></div>
              <strong>Convection air ↔ surfaces</strong>
              <p className="mono">3,45 × (4,5 · A<sub>sol</sub>)</p>
            </div>
            <div className="glossary-item">
              <div className="glossary-head"><span className="math-inline">H<sub>ms</sub></span><span className="mono">W/K</span></div>
              <strong>Couplage surfaces ↔ masse</strong>
              <p className="mono">9,1 × (2,5 · A<sub>sol</sub>)</p>
            </div>
            <div className="glossary-item glossary-cap">
              <div className="glossary-head"><span className="math-inline">C<sub>m</sub></span><span className="mono">Wh/K</span></div>
              <strong>Inertie thermique (1C)</strong>
              <p className="mono">165 000 × A<sub>sol</sub> / 3600</p>
            </div>
          </div>
        </section>

        <section className="panel tech-card">
          <h2><Database size={17} aria-hidden="true" /> 2. Pipeline météo &amp; solaire</h2>
          <ul className="tech-list">
            <li><strong>Historique Open-Meteo :</strong> 14 jours de préchauffage + 2 jours de prévision (T° à 2 m, DNI, diffus, global) à Cergy, actualisés toutes les 15 min.</li>
            <li><strong>Projection SunCalc :</strong> position solaire au milieu de l’heure écoulée sur 8 azimuts (pas de 45°). Flux par façade : direct projeté + <span className="mono">0,5 × diffus</span> + <span className="mono">0,1 × global</span>.</li>
            <li><strong>Protections solaires :</strong> activées de juin à septembre si le max journalier local (Paris) atteint <span className="mono">≥ 30 °C</span>, atténuation <span className="mono">0,70^couches</span>.</li>
            <li><strong>Convergence :</strong> deux initialisations à <span className="mono">T<sub>ext</sub>(0) ± 5 °C</span> doivent converger à <span className="mono">≤ 0,2 °C</span> pour valider la sortie.</li>
          </ul>
        </section>

        <section className="panel tech-card">
          <h2><FlaskConical size={17} aria-hidden="true" /> 3. Hypothèses physiques</h2>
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
        </section>

        <section className="panel tech-card">
          <h2><ShieldAlert size={17} aria-hidden="true" /> 4. Limites &amp; sensibilité</h2>
          <ul className="tech-list">
            <li><strong>Non mesuré sur site :</strong> aucune calibration par capteurs locaux ; les valeurs sont des estimations physiques relatives, pas des relevés en direct.</li>
            <li><strong>Zones grisées :</strong> toute salle à géométrie incomplète, orientation ambiguë ou protection inconnue en période chaude est bloquée plutôt qu’interpolée.</li>
            <li><strong>Sensibilité des rangs :</strong> sur les épisodes chauds 2025, les écarts faibles (<span className="mono">≤ 0,2 °C</span>) peuvent s’inverser selon les hypothèses d’isolation, d’inertie ou d’infiltration.</li>
          </ul>
        </section>

        <section className="panel tech-card tech-wide">
          <h2><BookMarked size={17} aria-hidden="true" /> 5. Sources scientifiques &amp; références</h2>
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
        </section>
      </div>
    </div>
  )
}
