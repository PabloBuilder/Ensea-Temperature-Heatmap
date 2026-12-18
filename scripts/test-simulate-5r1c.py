import importlib.util
import math
import unittest
from datetime import datetime
from pathlib import Path


spec = importlib.util.spec_from_file_location('passive', Path(__file__).with_name('simulate-5r1c.py'))
model = importlib.util.module_from_spec(spec)
spec.loader.exec_module(model)


class PassiveModelTests(unittest.TestCase):
    def test_direct_beam_glazing_angle(self):
        beam = model.projected_direct_beam
        self.assertEqual(beam(800, 1), 800)
        self.assertEqual(beam(800, 0), 0)
        self.assertEqual(beam(800, -.5), 0)
        self.assertAlmostEqual(beam(800, .5) / 400 * .57, .510, places=3)
        cosine_75 = math.cos(math.radians(75))
        self.assertAlmostEqual(beam(800, cosine_75) / (800 * cosine_75) * .57, .317, places=3)

    def test_equilibrium_without_solar(self):
        weather = [(18, {180: 0}, None, {180: 0})] * 14 * 24
        self.assertAlmostEqual(model.solve(weather, 50, 140, 20, 10, 10, [180], 0, False, .47, 18), 18)

    def test_shutter_layers_reduce_solar_gain_on_hot_days(self):
        for daily_max in (26.9, 27):
            weather = [(25, {90: 100, 180: 150}, daily_max, {90: 120, 180: 160})] * 14 * 24
            out = [model.solve(weather, 50, 140, 20, 10, 10, [90, 180], n, True, .47, 25) for n in range(3)]
            self.assertTrue(all(math.isfinite(x) for x in out))
            if daily_max == 27:
                self.assertGreater(out[0], out[1])
                self.assertGreater(out[1], out[2])
            else:
                self.assertEqual(out[0], out[2])

    def test_solar_shutter_trigger_uses_weighted_flux_in_summer(self):
        def run(east_incident, daily_max, layers):
            hours = [(25, {90: 100, 180: 80}, daily_max, {90: east_incident, 180: 100})] * 336
            return model.solve(hours, 50, 145, 30, 18, 12, [90, 180], layers, True, .47, 25,
                               weights=[.25, .75])

        open_shutters = run(500, None, 2)
        deployed = run(500, 25, 2)
        self.assertLess(deployed, open_shutters)
        self.assertEqual(run(499, 26.9, 2), open_shutters)
        self.assertEqual(run(499, 27, 2), deployed)
        self.assertEqual(run(500, 27, 0), open_shutters)
        self.assertEqual(run(500, 27, None), open_shutters)

    def test_direction_and_protection_ambiguity_is_not_zero(self):
        self.assertEqual(model.directions('Nord-Ouest / Sud-Ouest'), [315, 225])
        self.assertEqual(model.directions('Sud / Jonction Bât. C'), [])
        self.assertEqual(model.shutter_layers('Volet extérieur + intérieur (VE + VI)'), 2)
        self.assertIsNone(model.shutter_layers('PV / À préciser'))

    def test_registered_facades_take_precedence_over_csv_labels(self):
        room = dict(id_carte='A209', orientation_csv_brute='Latéral / Arrière (boussole)', batiment='A', niveau='2')
        self.assertEqual(model.facade_geometry(room, {'top': 30, 'left': 10}), ([0, 270], [.75, .25]))
        self.assertEqual(model.facade_geometry(dict(room, batiment='D'), {'top': 30}), ([0], [1]))
        self.assertEqual(model.facade_geometry(dict(room, orientation_csv_brute='Sud (boussole)'), {'top': 30}), ([0], [1]))
        self.assertEqual(model.facade_geometry(dict(room, orientation_csv_brute='Sud (boussole)'), {}), ([180], None))
        self.assertEqual(model.facade_geometry(dict(room, id_carte='A03', niveau='0'), {'right': 126, 'bottom': 98})[0], [90, 180])

    def test_hot_day_uses_local_date_for_hour_ending_at_midnight(self):
        start = int(datetime(2025, 6, 1, tzinfo=model.PARIS).timestamp())
        end = start + 8 * 86400
        rows = [(t, 31 if end-86400 <= t < end else 20, 0, 0, 0) for t in range(start, end+86400, 3600)]
        previous_day = model.make_hours(rows, end)
        next_day = model.make_hours(rows, end+3600)
        self.assertEqual(previous_day[-1][2], 31)
        self.assertEqual(next_day[-1][2], 20)


if __name__ == '__main__':
    unittest.main()
