"""Build the step-2 geometry tables from the room crosswalk and plan observations."""

import argparse
import csv
import io
from collections import Counter
from decimal import Decimal, InvalidOperation
from pathlib import Path


DATA = Path(__file__).resolve().parents[1] / 'agregaded data'


def records(name):
    with (DATA / name).open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source, delimiter=';'))


def inventory(name):
    with (DATA / name).open(encoding='utf-8-sig', newline='') as source:
        reader = csv.reader(source)
        for _ in range(3):
            next(reader)
        headers = next(reader)
        return {reader.line_num: dict(zip(headers, row, strict=True)) for row in reader}


def number(value):
    try:
        result = Decimal(value.replace(',', '.'))
        return result if result.is_finite() and result > 0 else None
    except InvalidOperation:
        return None


def percentage(value):
    value = value.strip()
    if not value.endswith('%'):
        return None
    try:
        pct = Decimal(value[:-1].strip().replace(',', '.'))
    except InvalidOperation:
        return None
    return pct / 100 if pct.is_finite() and 0 <= pct <= 100 else None


def geometry(rooms, observations, supplements):
    sources = {f'bat {b} tab.csv': inventory(f'bat {b} tab.csv') for b in ('A', 'D')}
    c_source = 'Batiment_C_44_salles.csv'
    with (DATA / c_source).open(encoding='utf-8-sig', newline='') as source:
        reader = csv.DictReader(source, delimiter=';')
        c_rows = {}
        for entry in reader:
            level = '0' if entry['Étage'] == 'RDC' else entry['Étage']
            key = (level, entry['Code / Nom Salle'])
            if entry['Bâtiment'] != 'C' or key in c_rows:
                raise ValueError(f'Invalid or duplicate C inventory record: {key}')
            c_rows[key] = (reader.line_num, entry)
    for room in rooms:
        id_ = room['id_carte']
        photo = observations.get(id_, {})
        supplement = supplements.get(id_, {})
        raw = {}
        status = room['statut_raccordement']
        source_name, source_line, usage = (room[k] for k in ('fichier_csv_source', 'ligne_csv_source', 'statut_usage_csv'))
        c_inventory = c_rows.get((room['niveau'], id_)) if room['batiment'] == 'C' else None
        if c_inventory:
            source_line, raw = c_inventory
            source_name, usage, status = c_source, raw['Statut'], 'code exact'
        elif room['fichier_csv_source'] and status != 'fiche groupée':
            raw = sources[room['fichier_csv_source']][int(room['ligne_csv_source'])]
            if raw['Code / Nom Salle'] != room['code_csv_original']:
                raise ValueError(f'Obsolete crosswalk for {id_}')
        sf = raw.get('Surface (m²)', '')
        hf = raw.get('Hauteur (m)', '')
        vf = raw.get('Volume (m³)', '')
        area = number(sf) or number(photo.get('surface_sol_m2', ''))
        confirmed = number(supplement.get('hauteur_confirmee_m', ''))
        height = confirmed or number(hf) or number(photo.get('hauteur_m', ''))
        volume = (area * height).quantize(Decimal('0.01')) if area and height else None
        flags = []
        if not area:
            flags.append('surface au sol manquante')
        if not height:
            flags.append('hauteur manquante')
        if vf.startswith('#'):
            flags.append('erreur de tableur sur volume CSV')
        volume_csv = number(vf)
        if volume is not None and volume_csv is not None and abs(volume - volume_csv) > Decimal('0.02'):
            flags.append('écart volume CSV vs surface × hauteur > 0,02 m³')
        glass = raw.get('Surface vitrée estimée (m²)', '')
        if glass.startswith('#'):
            flags.append('erreur de tableur sur vitrage estimé CSV')
        if id_ == 'D379':
            flags.append('local explicitement exclu du calcul dans le CSV')
        if id_ == 'A09':
            flags.append('calcul différé par décision équipe')
        orientation = raw.get('Orientation (Boussole)', raw.get('Orientation (Schéma Nord/Sud)', ''))
        glazing_rate = raw.get('Taux vitrage (%)', '').strip()
        fraction = percentage(glazing_rate + '%' if c_inventory and not glazing_rate.endswith('%') else glazing_rate)
        exterior_fraction = percentage(raw.get('Part mur ext.', ''))
        if fraction is None:
            fraction = percentage(supplement.get('taux_vitrage_estime', ''))
        if exterior_fraction is None:
            exterior_fraction = percentage(supplement.get('part_mur_ext_estimee', ''))
        # Rectangular proxy inferred by reproducing the source CSV glazing estimates.
        ratio_root = Decimal('1.35').sqrt()
        length = 2 * area.sqrt() * (ratio_root + 1 / ratio_root) * exterior_fraction if area and exterior_fraction is not None else None
        gross = length * height if length is not None and height else None
        glazed = gross * fraction if gross is not None and fraction is not None else None
        method = 'proxy rectangle A/D' if length is not None else ''
        if c_inventory:
            glass_area = number(glass)
            if fraction == 0 and raw['Part mur ext.'] == '0 façade (aveugle)' and glass.replace(',', '.').strip() in ('0', '0.0', '0.00'):
                length = gross = glazed = Decimal(0)
                method = 'aucune façade selon inventaire C'
            elif fraction and glass_area and raw['Réduc. mur/barre rouge (%)'].strip() in ('0', '0%'):
                glazed = glass_area
                gross = glazed / fraction
                length = gross / height if height else None
                method = 'proxy vitrage estimé / taux C'
            elif id_ == 'C17' and area and height and glass_area and raw['Part mur ext.'] == '1 façade':
                # One short frontage from the same rectangular aspect-ratio proxy used for A/D.
                candidate_length = area.sqrt() / ratio_root
                candidate_gross = candidate_length * height
                if candidate_gross >= glass_area:
                    length, gross, glazed = candidate_length, candidate_gross, glass_area
                    fraction = (glazed / gross).quantize(Decimal('0.0001'))
                    method = 'proxy rectangle côté court C17 ; vitrage déjà estimé dans CSV'
                flags.append('taux C17 de 120 % écarté ; géométrie de façade approximative')
            elif fraction is None:
                flags.append('taux de vitrage C invalide : pas de calcul de façade')
            else:
                flags.append('vitrage C non exploitable sans confirmer sa surface et sa réduction')
        opaque = gross - glazed if glazed is not None else None
        def rounded(value):
            return value.quantize(Decimal('0.01')) if value is not None else None
        yield [
            room['batiment'], room['niveau'], id_, status,
            source_name, source_line, usage, room['plan_photo_reference'],
            area, ('CSV individuel' if number(sf) else 'plan imprimé') if area else '',
            height, ('confirmation équipe' if confirmed else 'CSV individuel' if number(hf) else 'annotation du plan') if height else '',
            vf, volume, orientation,
            raw.get('Part mur ext.', ''), raw.get('Taux vitrage (%)', ''), glass,
            raw.get('Surface vitrée effective (m²)', ''), raw.get('Protections solaires', ''),
            raw.get('Réduc. mur/barre rouge', raw.get('Réduc. mur/barre rouge (%)', raw.get('Réduc. volet violet (%)', ''))),
            raw.get('Facteur protection', ''), raw.get('Facteur ombrage', ''),
            ' | '.join(flags), ' | '.join(filter(None, (room['note'], photo.get('observations'), supplement.get('source')))),
            fraction, 'oui' if room['niveau'] == '3' else 'non', exterior_fraction,
            *(rounded(value) for value in (length, gross, glazed, opaque)),
            'A01+A02' if id_ in ('A01', 'A02') else id_, method,
        ]


# Sides refer to the source photos rotated with building D above C, not to the app SVG.
C_SIDES = {
    'côté D': 'C13 C14 C15 C16 C106 C107 C108 C109 C110 C201 C206 C207 C208 C209 C210 C301 C306 C307 C308 C309 C310',
    'opposé à D': 'C06 C07 C08 C09 C10 C11 C12 C103 C104 C105 C202 C203 C204 C205 C302 C303 C304 C305',
    'pignon gauche': 'C01 C04 C05 C06 C201 C202 C301 C302',
    'pignon droit': 'C12 C13 C105 C106 C205 C206 C305 C306',
}
# u coordinates after rectifying the photographed floor-2 exterior rectangle.
# Only the axis parallel to the visible 10 m scale bar is calibrated.
C2_SEGMENTS = {
    'C201': (0.0000, 0.2051), 'C206': (0.8249, 1.0000), 'C207': (0.7405, 0.8249),
    'C208': (0.6561, 0.7405), 'C209': (0.5708, 0.6561), 'C210': (0.4837, 0.5708),
    'C202': (0.0000, 0.2019), 'C203': (0.3012, 0.5514), 'C204': (0.5514, 0.7406),
    'C205': (0.7406, 1.0000),
}


def facades(rooms_by_id):
    def row(id_, side, state, length='', note=''):
        room = rooms_by_id[id_]
        return [room['batiment'], room['niveau'], id_, side, state, length, room['plan_photo_reference'], note]

    for side, ids in C_SIDES.items():
        for id_ in ids.split():
            if id_ in C2_SEGMENTS and side in ('côté D', 'opposé à D'):
                start, end = C2_SEGMENTS[id_]
                estimate = 10 * (end - start) / (1.0202 - 0.7869)
                yield row(id_, side, 'contact extérieur repéré', f'{round(estimate * 2) / 2:.1f}',
                          'Longueur indicative sur photographie rectifiée, arrondie à 0,5 m ; pas un relevé coté.')
            else:
                yield row(id_, side, 'contact extérieur repéré')
    for id_ in ('C01', 'C17'):
        yield row(id_, 'côté D', 'contact à vérifier', note='Bande Vide interposée sur le plan RDC.')
    for id_ in ('C19', 'C20'):
        yield row(id_, '', 'aucun contact visible sur le plan horizontal', note='Ne pas convertir en surface extérieure nulle confirmée.')
    yield row('A01', 'grand côté extérieur', 'annotation de vitrage', note='Mention 100% vitré ; vérifier le périmètre avant quantification.')
    for id_ in ('A01', 'A02'):
        yield row(id_, 'extrémité extérieure du bloc A01/A02', 'annotation de vitrage',
                  note='Mention 50% vitré pour le côté du bloc ; pas de répartition chiffrée entre zones.')
    for id_ in ('D213', 'D215'):
        yield row(id_, 'côté extérieur de l’aile bureaux', 'annotation de vitrage',
                  note='Mention 50% vitré sur la bande, pas une surface mesurée pour le local.')


def write_table(name, headers, rows, check):
    output = io.StringIO(newline='')
    writer = csv.writer(output, delimiter=';', lineterminator='\n')
    writer.writerow(headers)
    writer.writerows(rows)
    content = output.getvalue().encode('utf-8-sig')
    target = DATA / name
    if check:
        if target.read_bytes().replace(b'\r\n', b'\n') != content:
            raise SystemExit(f'Stale output: {target}')
    else:
        target.write_bytes(content)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verify generated tables without writing.')
    args = parser.parse_args()
    rooms = records('correspondance-salles-carte.csv')
    observations = records('releves-geometrie-plans.csv')
    by_id = {r['id_carte']: r for r in rooms}
    from_photo = {r['id_carte']: r for r in observations}
    if len(by_id) != len(rooms) or len(from_photo) != len(observations) or from_photo.keys() - by_id.keys():
        raise ValueError('Duplicate or unmatched room IDs')
    supplements = records('complements-geometrie.csv')
    by_supplement = {r['id_carte']: r for r in supplements}
    if len(by_supplement) != len(supplements) or by_supplement.keys() - by_id.keys():
        raise ValueError('Duplicate or unmatched supplement IDs')
    dimensions = list(geometry(rooms, from_photo, by_supplement))
    exposures = list(facades(by_id))
    write_table('geometrie-par-salle.csv', (
        'batiment niveau id_carte statut_raccordement fichier_csv_source ligne_csv_source statut_usage_csv '
        'plan_photo_reference surface_sol_m2 origine_surface hauteur_m origine_hauteur volume_csv_brut '
        'volume_calcule_m3 orientation_csv_brute part_mur_ext_csv_brute taux_vitrage_csv_brut '
        'vitrage_estime_csv_m2_brut vitrage_effectif_csv_m2_brut protections_solaires_csv '
        'reduction_csv_brute facteur_protection_csv_brut facteur_ombrage_csv_brut alertes observations '
        'fraction_vitree_du_mur_csv sous_toiture_regle_projet fraction_mur_exterieur_csv '
        'longueur_exterieure_totale_estimee_m mur_exterieur_total_estime_m2 '
        'vitrage_total_estime_sans_reduction_m2 mur_opaque_total_estime_m2 id_zone_thermique methode_geometrie'
    ).split(), dimensions, args.check)
    write_table('facades-reperees.csv', (
        'batiment niveau id_carte cote_plan statut longueur_indicative_m plan_photo_reference note'
    ).split(), exposures, args.check)
    print(f'{len(dimensions)} zones; {sum(r[8] is not None for r in dimensions)} surfaces; '
          f'{sum(r[13] is not None for r in dimensions)} volumes calculables; '
          f'{sum(bool(r[5]) for r in exposures)} longueurs indicatives.')
    print('Origine des surfaces :', dict(Counter(r[9] or 'manquante' for r in dimensions)))


if __name__ == '__main__':
    main()
