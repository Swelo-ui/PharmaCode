import test from 'node:test';
import assert from 'node:assert/strict';
import { examples } from '../components/formulaExamples.ts';

test('doubling final volume halves dilution concentration', () => {
  assert.equal(examples.dilution.solve(100), '0.100 mol/L');
  assert.equal(examples.dilution.solve(200), '0.050 mol/L');
});
test('molarity converts mL to litres', () => {
  assert.equal(examples.molarity.solve(250), '0.400 mol/L');
});
test('Beer–Lambert converts micromolar input and gives dimensionless absorbance', () => {
  assert.equal(examples.beer.solve(50), '0.500');
  assert.equal(examples.beer.solve(0), '0.000');
});
test('outlier changes mean and sample SD, not median', () => {
  assert.equal(examples.stats.solve(45), 'Mean 18.00 · Median 12 · Sample SD 15.12');
  assert.equal(examples.stats.solve(12), 'Mean 11.40 · Median 12 · Sample SD 0.89');
});