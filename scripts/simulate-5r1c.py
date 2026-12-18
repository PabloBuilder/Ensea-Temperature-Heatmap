"""Offline passive 5R1C batch for the current heatmap; does not drive the UI."""

import argparse
import csv
import json
import math
from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen
from zoneinfo import ZoneInfo

DATA = Path(__file__).resolve().parents[1] / 'agregaded data'
PARIS = ZoneInfo('Europe/Paris')
LAT, LON = 49.03937, 2.07279
FIELDS = ('temperature_2m', 'direct_normal_irradiance', 'diffuse_radiation', 'shortwave_radiation')
AZIMUTH = dict(zip(('Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ouest', 'Ouest', 'Nord-Ouest'), range(0, 360, 45)))
# Approximate facade normals from the north-up Maps captures. Cardinal labels identify
# the side of the schematic; they are not bearings used in the irradiance calculation.
MAP_BEARINGS = {0: 332, 45: 62, 90: 62, 135: 152, 180: 152, 225: 242, 270: 242, 315: 332}
SHUTTER_SOLAR_THRESHOLD = 200  # W/m² incident on the facade, weighted over the room glazing.
SHUTTER_TEMPERATURE_THRESHOLD = 27
UNKNOWN_SHUTTER_BLOCK_TEMPERATURE = 30  # Preserve the existing coverage policy.


def weather(path):
    if path:
        data = json.loads(path.read_text(encoding='utf-8-sig'))
    else:
        query = urlencode(dict(latitude=LAT, longitude=LON, hourly=','.join(FIELDS),
                               past_days=14, forecast_days=2, timezone='UTC', timeformat='unixtime'))
        with urlopen(f'https://api.open-meteo.com/v1/forecast?{query}', timeout=20) as response:
            data = json.load(response)
    expected = ('°C', 'W/m²', 'W/m²', 'W/m²')
    if any(data['hourly_units'].get(k) != unit for k, unit in zip(FIELDS, expected)):
        raise ValueError('Unités météo inattendues')
    hourly = data['hourly']
    rows = list(zip(hourly['time'], *(hourly[k] for k in FIELDS), strict=True))
    if any(t2 - t1 != 3600 for (t1, *_), (t2, *__) in zip(rows, rows[1:])):
        raise ValueError('Historique météo discontinu ou non horaire')
    return rows


def projected_direct_beam(dni, incidence_cosine):
    if incidence_cosine <= 0:
        return 0
    cos_i = min(1, incidence_cosine)
    # Fresnel approximation for two uncoated panes, normalized at normal incidence.
    n = 1.52
    cos_t = math.sqrt(1 - (1 - cos_i ** 2) / n ** 2)
    rs = ((cos_i - n * cos_t) / (cos_i + n * cos_t)) ** 2
    rp = ((n * cos_i - cos_t) / (n * cos_i + cos_t)) ** 2
    r0 = ((1 - n) / (1 + n)) ** 2

    def transmission(r):
        return (1 - r) / (1 + 3 * r)

    relative = (transmission(rs) + transmission(rp)) / (2 * transmission(r0))
    return dni * cos_i * relative


def solar_vectors(t):
    # Approximate solar position at the centre of Open-Meteo's preceding-hour interval.
    dt = datetime.fromtimestamp(t - 1800, timezone.utc)
    angle = 2 * math.pi / 365 * (dt.timetuple().tm_yday - 1 + (dt.hour + dt.minute / 60 - 12) / 24)
    c, s = math.cos, math.sin
    eq = 229.18 * (.000075 + .001868*c(angle) - .032077*s(angle) - .014615*c(2*angle) - .040849*s(2*angle))
    dec = (.006918 - .399912*c(angle) + .070257*s(angle) - .006758*c(2*angle)
           + .000907*s(2*angle) - .002697*c(3*angle) + .00148*s(3*angle))
    latitude = math.radians(LAT)
    ha = math.radians((dt.hour*60 + dt.minute + eq + 4*LON)/4 - 180)
    return (-c(dec)*s(ha), c(latitude)*s(dec) - s(latitude)*c(dec)*c(ha),
            s(latitude)*s(dec) + c(latitude)*c(dec)*c(ha))


def make_hours(rows, end):
    daily = defaultdict(list)
    hours = []
    for t, temp, dni, diffuse, ghi in rows:
        instant = datetime.fromtimestamp(t, PARIS)
        if isinstance(temp, (int, float)) and math.isfinite(temp):
            daily[instant.date()].append((instant, temp))
        if t <= end:
            if any(not isinstance(value, (int, float)) or not math.isfinite(value) for value in (temp, dni, diffuse, ghi)) or min(dni, diffuse, ghi) < 0:
                raise ValueError(f'Météo invalide à {instant.isoformat()}')
            hours.append((t, temp, dni, diffuse, ghi))
    if not hours or end != hours[-1][0] or len(hours) < 8 * 24:
        raise ValueError('Il faut au moins 8 jours horaires jusqu’à la date de calcul (initialisation comprise)')
    # At local midnight the provider's temperature belongs to the new date, but the radiation to the previous hour/day.
    result = []
    for t, temp, dni, diffuse, ghi in hours:
        day = datetime.fromtimestamp(t - 1800, PARIS).date()
        summer_daily_max = None
        if 6 <= day.month <= 9:
            if len(daily[day]) != 24:
                if t <= hours[0][0] + 86400:
                    continue  # Ignore any partial first day before warm-up.
                raise ValueError(f'Journée météo incomplète pour décider des volets : {day}')
            summer_daily_max = max(value for _, value in daily[day])
        east, north, up = solar_vectors(t)
        effective, incident = {}, {}
        indirect = .5 * diffuse + .1 * ghi
        for a in set(MAP_BEARINGS.values()):
            angle = math.radians(a)
            cosine = max(0, east * math.sin(angle) + north * math.cos(angle)) if up > 0 else 0
            incident[a] = dni * cosine + indirect
            effective[a] = projected_direct_beam(dni, cosine) + indirect
        result.append((temp, effective, summer_daily_max, incident))
    if len(result) < 7 * 24:
        raise ValueError('Historique insuffisant après suppression du premier jour incomplet')
    return result


def directions(label):
    # Parse complete labels only; a mixed boundary or a relative junction is not an azimuth.
    parts = [part.split(' (', 1)[0].strip() for part in label.split('/')]
    return [AZIMUTH[p] for p in parts] if all(p in AZIMUTH for p in parts) else []


def shutter_layers(label):
    value = label.casefold()
    if any(marker in value for marker in ('préciser', 'vérifier', '/ pv', 'pv /')) or not value:
        return None
    if any(marker in value for marker in ('aucun', 'pas de volet', 'sans objet')):
        return 0
    if 'double' in value or ('extérieur' in value and 'intérieur' in value):
        return 2
    return 1 if 'volet' in value else None


def solve(hours, area, volume, gross, glass, opaque, azimuths, layers, roof, wall_u, initial,
          *, ach=.25, mass=(165000, 2.5), solar_factor=.57, shutter_factor=.70, weights=None):
    # Reference inputs in hypotheses-thermiques.csv. Non-exterior boundaries are adiabatic in this trial only.
    at, am = 4.5 * area, mass[1] * area
    hms, his, hw = 9.1 * am, 3.45 * at, 2.90 * glass
    hop = wall_u * opaque + (.36 * area if roof else 0)
    if min(area, volume) <= 0 or not 0 <= glass <= gross or not 0 <= hop < hms:
        raise ValueError('Géométrie ou conductance hors domaine')
    hem, hve = hop * hms / (hms - hop), 1200 * ach * volume / 3600
    h1 = hve * his / (hve + his)
    h2 = h1 + hw
    d = hms + h2
    k, capacity = hem + hms * h2 / d, mass[0] * area / 3600
    if azimuths and weights is None:
        weights = [1 / len(azimuths)] * len(azimuths)
    tm = initial
    for te, solar, summer_daily_max, incident in hours:
        # The CSV glass proxy is used for transmission as well.
        flux = sum(solar[a] * weight for a, weight in zip(azimuths, weights, strict=True)) if glass else 0
        gain = glass * solar_factor * flux
        if glass and layers and summer_daily_max is not None and (
            summer_daily_max >= SHUTTER_TEMPERATURE_THRESHOLD
            or sum(incident[a] * weight for a, weight in zip(azimuths, weights, strict=True)) >= SHUTTER_SOLAR_THRESHOLD
        ):
            gain *= shutter_factor ** layers
        b = (1 - am / at - hw / (9.1 * at)) * gain + (hw + h1) * te
        f = gain * am / at + hem * te + hms * b / d
        next_tm = ((capacity - .5*k) * tm + f) / (capacity + .5*k)
        surf = (hms * .5 * (tm + next_tm) + b) / d
        air = (his * surf + hve * te) / (his + hve)
        tm = next_tm
    return air


SCENARIOS = {
    'reference': {}, 'murs_identiques': {'wall_u': .47}, 'fuites_faibles': {'ach': .10},
    'fuites_fortes': {'ach': .50}, 'inertie_legere': {'mass': (110000, 2.5)},
    'inertie_lourde': {'mass': (260000, 3.0)}, 'vitrage_g_bas': {'solar_factor': .41},
    'vitrage_g_haut': {'solar_factor': .75},
    'volets_attenuation_faible': {'shutter_factor': .80},
    'volets_attenuation_forte': {'shutter_factor': .60},
}


# Nominal bearings of the top/right/bottom/left edges of the original drawings.
# A/D: wing and courtyard alignment on the annotated map. Both of C's
# opposite facade pairs were reversed following user confirmation.
BUILDING_FRAMES = {'A': (0, 90, 180, 270), 'D': (0, 90, 180, 270), 'C': (225, 315, 45, 135)}


def facade_geometry(room, contacts):
    frame = BUILDING_FRAMES.get(room['batiment'])
    if frame and contacts:
        exposed = [(angle, contacts.get(side, 0))
                   for side, angle in zip(('top', 'right', 'bottom', 'left'), frame, strict=True)
                   if contacts.get(side, 0) > 0]
        if exposed:
            exposed.sort(key=lambda edge: -edge[1])
            total = sum(size for _, size in exposed)
            return [angle for angle, _ in exposed], [size / total for _, size in exposed]
    # Schematic outlines can omit real facades. If no contact is drawn, keep only
    # explicit CSV bearings; do not generate a bearing from “junction” or “wing”.
    parts = [part.split(' (', 1)[0].strip() for part in room['orientation_csv_brute'].split('/')]
    angles = [AZIMUTH[p] for p in parts if p in AZIMUTH]
    if room['batiment'] == 'C':
        angles = [(angle + 180) % 360 for angle in angles]
    return angles, None


def prepare_room(room, contacts):
    if room['id_zone_thermique'] == 'A01+A02':
        with (DATA / 'bat A tab.csv').open(encoding='utf-8-sig', newline='') as source:
            reader = csv.reader(source)
            for _ in range(3):
                next(reader)
            headers = next(reader)
            entry = next(dict(zip(headers, row, strict=True)) for row in reader if row[3] == 'A01 + A02')
        area = float(entry['Surface (m²)'])
        height = float(entry['Hauteur (m)'])
        # Same simple rectangular envelope proxy as the room table, excluding old shading reductions.
        ratio = math.sqrt(1.35)
        gross = 2 * math.sqrt(area) * (ratio + 1 / ratio) * height * float(entry['Part mur ext.'].rstrip('%')) / 100
        glass = gross * float(entry['Taux vitrage (%)'].rstrip('%')) / 100
        room = dict(room, id_carte='A01+A02', surface_sol_m2=str(area), volume_calcule_m3=str(area * height),
                    mur_exterieur_total_estime_m2=str(gross), vitrage_total_estime_sans_reduction_m2=str(glass),
                    mur_opaque_total_estime_m2=str(gross-glass), protections_solaires_csv=entry['Protections solaires'])
    if room['id_carte'] in ('A09', 'D379'):
        return None, 'Calcul différé ou exclu dans les données source'
    keys = ('surface_sol_m2', 'volume_calcule_m3', 'mur_exterieur_total_estime_m2',
            'vitrage_total_estime_sans_reduction_m2', 'mur_opaque_total_estime_m2')
    labels = ('surface au sol', 'volume', 'surface de façade', 'surface de vitrage', 'surface de mur opaque')
    missing = [label for key, label in zip(keys, labels, strict=True) if not room[key]]
    if missing:
        return None, 'Données manquantes : ' + ', '.join(missing)
    area, volume, gross, glass, opaque = [float(room[key]) for key in keys]
    azimuths, weights = facade_geometry(room, contacts)
    if glass and not azimuths:
        label = room['orientation_csv_brute'] or 'absente'
        if room['id_carte'] in ('A03', 'A04', 'A01+A02'):
            return None, 'Contacts de façade du SVG requis pour ce calcul au RDC A'
        return None, f'Pas de direction de façade exploitable ({label})'
    layers = shutter_layers(room['protections_solaires_csv']) if glass else 0
    return dict(area=area, volume=volume, gross=gross, glass=glass, opaque=opaque,
                azimuths=[MAP_BEARINGS[a] for a in azimuths], weights=weights, layers=layers,
                roof=room['sous_toiture_regle_projet'] == 'oui', wallU=.94 if room['batiment'] == 'D' else .47), None


def simulate(room, hours, contacts, scenario):
    inputs, issue = prepare_room(room, contacts)
    if inputs is None:
        return None, issue
    layers, weights, azimuths = (inputs[k] for k in ('layers', 'weights', 'azimuths'))
    if layers is None and any(t is not None and t >= UNKNOWN_SHUTTER_BLOCK_TEMPERATURE for _, _, t, _ in hours):
        return None, 'Protection solaire inconnue sur la période chaude'
    args = (hours, *(inputs[k] for k in ('area', 'volume', 'gross', 'glass', 'opaque')),
            azimuths, layers or 0, inputs['roof'])
    options = dict(scenario)
    wall_u = options.pop('wall_u', inputs['wallU'])
    start = hours[0][0]
    try:
        value = solve(*args, wall_u, start, weights=weights, **options)
        spread = abs(solve(*args, wall_u, start-5, weights=weights, **options)
                     - solve(*args, wall_u, start+5, weights=weights, **options))
    except ValueError as exc:
        return None, str(exc)
    if spread > .2:
        return None, f'Initialisation encore sensible ({spread:.2f} °C) : historique plus long nécessaire'
    note = 'V1 passive expérimentale ; frontières intérieures et sol adiabatiques'
    if weights:
        note += ' ; façades déduites des contacts SVG, parts proportionnelles aux segments du dessin'
    elif len(azimuths) > 1:
        note += ' ; répartition égale des surfaces entre façades'
    return round(value, 2), note


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--weather-json', type=Path, help='Use a saved Open-Meteo JSON response')
    parser.add_argument('--at', type=int, help='End of hour to calculate as a UTC Unix timestamp')
    parser.add_argument('--svg-contacts', type=Path, help='Optional JSON produced by scripts/read-svg-facades.cjs')
    parser.add_argument('--compare', action='store_true', help='Run one-parameter sensitivity scenarios')
    parser.add_argument('--output', type=Path, required=True)
    ns = parser.parse_args()
    end = ns.at if ns.at is not None else int(datetime.now(timezone.utc).timestamp()) // 3600 * 3600
    hours = make_hours(weather(ns.weather_json), end)
    with (DATA / 'geometrie-par-salle.csv').open(encoding='utf-8-sig', newline='') as source:
        rooms = list(csv.DictReader(source, delimiter=';'))
    contacts = json.loads(ns.svg_contacts.read_text(encoding='utf-8')) if ns.svg_contacts else {}
    scenarios = SCENARIOS if ns.compare else {'reference': {}}
    results = {}
    with ns.output.open('w', encoding='utf-8-sig', newline='') as target:
        writer = csv.writer(target, delimiter=';')
        writer.writerow(('batiment', 'niveau', 'id_carte', 'id_zone_thermique', 'fin_heure_unix', 'air_simule_c', 'statut', 'note', *list(scenarios)[1:]))
        statuses = Counter()
        for room in rooms:
            zone = room['id_zone_thermique']
            if zone not in results:
                results[zone] = [simulate(room, hours, contacts.get(zone, {}), options)
                                 for options in scenarios.values()]
            (value, note), *variants = results[zone]
            status = 'simulé' if value is not None else 'bloqué'
            statuses[status] += 1
            writer.writerow([room[key] for key in ('batiment', 'niveau', 'id_carte')] + [zone, end, value, status, note, *(variant[0] for variant in variants)])
    print(dict(statuses))
    for i, name in enumerate(list(scenarios)[1:], 1):
        pairs = [(r[0][0], r[i][0]) for r in results.values() if r[0][0] is not None and r[i][0] is not None]
        # Ignore pairs closer than 0.2 °C in either run; compare only zones computed in both.
        flips = sum((a-b > .2 and c-d < -.2) or (a-b < -.2 and c-d > .2)
                    for n, (a, c) in enumerate(pairs) for b, d in pairs[n+1:])
        spread = max((abs(a-c) for a, c in pairs), default=0)
        print(f'{name}: {len(pairs)} zones communes, écart max {spread:.2f} °C, {flips} inversions de paires')


if __name__ == '__main__':
    main()
