"""Generate compact browser inputs from the offline room geometry and actual app plans."""

import argparse
import csv
import importlib.util
import json
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('passive', Path(__file__).with_name('simulate-5r1c.py'))
model = importlib.util.module_from_spec(spec)
spec.loader.exec_module(model)


def source_types(filename):
    with (model.DATA / filename).open(encoding='utf-8-sig', newline='') as source:
        is_c = filename == 'Batiment_C_44_salles.csv'
        reader = csv.reader(source, delimiter=';' if is_c else ',')
        if not is_c:
            for _ in range(3):
                next(reader)
        column = next(reader).index('Type de salle')
        return {reader.line_num: row[column].strip() for row in reader if len(row) > column}


def write_generated(path, content, check):
    data = content.encode('utf-8')
    if check:
        if not path.exists() or path.read_bytes().replace(b'\r\n', b'\n') != data:
            raise SystemExit(f'Stale generated file: {path.name}')
    else:
        path.write_bytes(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as tmp:
        scratch = Path(tmp) / 'contacts.json'
        subprocess.run(['node', 'scripts/read-svg-facades.cjs', str(scratch)], cwd=ROOT, check=True)
        contacts = json.loads(scratch.read_text(encoding='utf-8'))
    with (model.DATA / 'geometrie-par-salle.csv').open(encoding='utf-8-sig', newline='') as source:
        rows = list(csv.DictReader(source, delimiter=';'))
    zone_by_room = {}
    zones = {}
    finder_exclusions = {}
    types = {filename: source_types(filename) for filename in (
        'bat A tab.csv', 'Batiment_C_44_salles.csv', 'bat D tab.csv',
    )}
    catalog = {}
    for row in rows:
        room, zone = (row[k] for k in ('id_carte', 'id_zone_thermique'))
        if room in zone_by_room:
            raise ValueError(f'Duplicate room: {room}')
        zone_by_room[room] = zone
        usage = row['statut_usage_csv'].strip()
        filename, line = row['fichier_csv_source'], row['ligne_csv_source']
        room_type = types[filename][int(line)] if filename and line else ''
        if room_type or usage:
            catalog[room] = dict(type=room_type, status=usage)
        if usage.casefold().startswith(('non utilisable', 'non exploitable')):
            finder_exclusions[room] = usage
        inputs, issue = model.prepare_room(row, contacts.get(zone, {}))
        value = inputs if inputs is not None else issue
        if zones.setdefault(zone, value) != value:
            raise ValueError(f'Inconsistent shared zone: {zone}')
    target = ROOT / 'src/data/thermal-zones.json'
    data = dict(zoneByRoom=zone_by_room, zones=zones, finderExclusions=finder_exclusions)
    # Keep one entry per line for small diffs after an inventory correction.
    compact = ['{']
    for i, (name, entries) in enumerate(data.items()):
        compact.append(f'  "{name}": {{')
        compact.extend('    ' + json.dumps(key) + ': ' + json.dumps(value, ensure_ascii=False) + (',' if j < len(entries)-1 else '')
                       for j, (key, value) in enumerate(entries.items()))
        compact.append('  }' + (',' if i < len(data)-1 else ''))
    write_generated(target, '\n'.join([*compact, '}']) + '\n', args.check)
    entries = [f'  {json.dumps(key)}: {json.dumps(value, ensure_ascii=False)}' for key, value in catalog.items()]
    write_generated(target.with_name('room-catalog.json'), '{\n' + ',\n'.join(entries) + '\n}\n', args.check)
    print(f'{len(zone_by_room)} room polygons, {len(zones)} thermal zones')


if __name__ == '__main__':
    main()
