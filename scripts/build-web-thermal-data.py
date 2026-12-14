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
    for row in rows:
        room, zone = (row[k] for k in ('id_carte', 'id_zone_thermique'))
        if room in zone_by_room:
            raise ValueError(f'Duplicate room: {room}')
        zone_by_room[room] = zone
        usage = row['statut_usage_csv']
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
    result = '\n'.join([*compact, '}']) + '\n'
    if args.check:
        if target.read_bytes() != result.encode('utf-8'):
            raise SystemExit('Browser inputs are stale')
    else:
        target.write_bytes(result.encode('utf-8'))
    print(f'{len(zone_by_room)} room polygons, {len(zones)} thermal zones')


if __name__ == '__main__':
    main()
