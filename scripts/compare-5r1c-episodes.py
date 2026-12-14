"""Compare passive room rankings across separate hot episodes, without changing the app."""

import argparse
import csv
import importlib.util
import json
import math
from collections import defaultdict
from datetime import datetime, time, timedelta
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

spec = importlib.util.spec_from_file_location('passive', Path(__file__).with_name('simulate-5r1c.py'))
model = importlib.util.module_from_spec(spec)
spec.loader.exec_module(model)


def archive(year, cache):
    if cache and cache.is_file():
        return model.weather(cache)
    query = urlencode(dict(latitude=model.LAT, longitude=model.LON, hourly=','.join(model.FIELDS),
                           start_date=f'{year}-05-15', end_date=f'{year}-10-02', timezone='UTC', timeformat='unixtime'))
    with urlopen(f'https://archive-api.open-meteo.com/v1/archive?{query}', timeout=25) as response:
        data = response.read()
    if cache is None:
        raise ValueError('Provide a cache path to retain the archive response')
    cache.write_bytes(data)
    return model.weather(cache)


def episodes(rows, year):
    daily = defaultdict(list)
    for t, temp, *_ in rows:
        d = datetime.fromtimestamp(t, model.PARIS).date()
        if d.year == year and 6 <= d.month <= 9:
            daily[d].append(temp)
    maxima = {day: max(values) for day, values in daily.items()
              if len(values) == 24 and all(isinstance(v, (int, float)) and math.isfinite(v) for v in values)}
    hot = sorted(d for d, t in maxima.items() if t >= 30)
    runs = []
    for day in hot:
        if not runs or day - runs[-1][-1] > timedelta(days=1):
            runs.append([])
        runs[-1].append(day)
    for run in runs:
        day = max(run, key=maxima.__getitem__)
        for hour in (15, 18):
            yield run[0], run[-1], datetime.combine(day, time(hour), model.PARIS), maxima[day]


def cold_group(values):
    """Top local quartile, accepting near ties; no recommendation when all values are near tied."""
    ordered = sorted(values.values())
    if len(ordered) < 3 or ordered[-1] - ordered[0] <= .2:
        return None
    limit = ordered[math.ceil(len(ordered) / 4) - 1] + .2
    return {key for key, value in values.items() if value <= limit}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--year', type=int, default=2025)
    parser.add_argument('--weather-cache', type=Path, required=True)
    parser.add_argument('--svg-contacts', type=Path, required=True)
    parser.add_argument('--output-dir', type=Path, required=True)
    args = parser.parse_args()
    data = archive(args.year, args.weather_cache)
    contacts = json.loads(args.svg_contacts.read_text(encoding='utf-8'))
    with (model.DATA / 'geometrie-par-salle.csv').open(encoding='utf-8-sig', newline='') as source:
        rooms = list(csv.DictReader(source, delimiter=';'))
    by_zone = {r['id_zone_thermique']: r for r in rooms}
    dates = list(episodes(data, args.year))
    if not dates:
        parser.error('No complete days at or above 30 °C found')
    all_cases = len(dates) * len(model.SCENARIOS)
    summary = defaultdict(lambda: dict(compared=0, cold=0, excluded=set(), missed=set(), lost=set()))
    args.output_dir.mkdir(parents=True, exist_ok=True)
    with (args.output_dir / 'comparaison-episodes-detail.csv').open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.writer(f, delimiter=';', lineterminator='\n')
        writer.writerow(('debut_episode', 'fin_episode', 'fin_heure_locale', 'max_exterieure_jour_c', 'scenario',
                         'batiment', 'niveau', 'id_zone_thermique', 'air_simule_c', 'groupe_frais', 'note'))
        for first, last, instant, high in dates:
            end = int(instant.timestamp())
            hours = model.make_hours([row for row in data if end - 14 * 86400 <= row[0] <= end + 2 * 86400], end)
            results = {name: {zone: model.simulate(room, hours, contacts.get(zone, {}), options)
                              for zone, room in by_zone.items()} for name, options in model.SCENARIOS.items()}
            floors = defaultdict(list)
            for zone, room in by_zone.items():
                if all(result[zone][0] is not None for result in results.values()):
                    floors[room['batiment'], room['niveau']].append(zone)
            selected = {name: {floor: cold_group({z: result[z][0] for z in zones}) for floor, zones in floors.items()}
                        for name, result in results.items()}
            for name, result in results.items():
                for zone, room in by_zone.items():
                    value, note = result[zone]
                    floor = (room['batiment'], room['niveau'])
                    eligible = zone in floors.get(floor, ())
                    group = selected[name].get(floor)
                    stat = summary[zone]
                    if not eligible or group is None:
                        tag = ''
                        why = note if value is None else ('absente du groupe commun' if not eligible else 'étage non départageable')
                        stat['excluded'].add(why)
                        writer.writerow([first, last, instant.isoformat(), high, name, *floor, zone, value, tag, why])
                        continue
                    stat['compared'] += 1
                    tag = 'oui' if zone in group else 'non'
                    if tag == 'oui':
                        stat['cold'] += 1
                    else:
                        stat['missed'].add(name)
                        if zone in (selected['reference'].get(floor) or set()):
                            stat['lost'].add(name)
                    writer.writerow([first, last, instant.isoformat(), high, name, *floor, zone, value, tag, ''])
    with (args.output_dir / 'comparaison-episodes-salles.csv').open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.writer(f, delimiter=';', lineterminator='\n')
        writer.writerow(('batiment', 'niveau', 'id_carte', 'id_zone_thermique', 'cas_frais', 'cas_comparables',
                         'cas_attendus', 'statut', 'scenarios_hors_groupe_frais',
                         'scenarios_perd_groupe_frais_vs_reference', 'motifs_non_comparables'))
        counts = defaultdict(int)
        for room in rooms:
            zone = room['id_zone_thermique']
            s = summary[zone]
            status = 'données insuffisantes' if not s['compared'] else 'parmi les plus fraîches dans les cas testés' if s['cold'] == s['compared'] == all_cases else 'pas de recommandation stable'
            counts[status] += 1
            writer.writerow([room[key] for key in ('batiment', 'niveau', 'id_carte')] + [zone, s['cold'], s['compared'], all_cases,
                             status, ' | '.join(sorted(s['missed'])), ' | '.join(sorted(s['lost'])), ' | '.join(sorted(s['excluded']))])
    print(f'{len(dates)//2} épisodes, {len(dates)} instants, {len(model.SCENARIOS)} scénarios : {dict(counts)}')


if __name__ == '__main__':
    main()
