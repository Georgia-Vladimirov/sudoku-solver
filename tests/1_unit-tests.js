
const chai = require('chai');
const assert = chai.assert;

const Solver = require('../controllers/sudoku-solver.js');
let solver;

suite('Unit Tests', () => {
  setup(() => {
    solver = new Solver();
  });

  test('1. Valid puzzle string of 81 characters', () => {
  const puzzle =
    '53..7....' +
    '6..195...' +
    '.98....6.' +
    '8...6...3' +
    '4..8.3..1' +
    '7...2...6' +
    '.6....28.' +
    '...419..5' +
    '....8..79';

  assert.isTrue(solver.validate(puzzle));
});

  test('2. Puzzle string with invalid characters', () => {
    assert.isFalse(solver.validate('x'.repeat(81)));
  });

  test('3. Puzzle string with incorrect length', () => {
    assert.isFalse(solver.validate('12345'));
  });

  test('4. Row placement is valid', () => {
    assert.isTrue(solver.checkRowPlacement('.23456789' + '.'.repeat(72), 0, 0, '1'));
  });

  test('5. Row placement detects a conflict', () => {
    assert.isFalse(solver.checkRowPlacement('1........' + '.'.repeat(72), 0, 1, '1'));
  });

  test('6. Column placement is valid', () => {
    const puzzle = '.' + '.'.repeat(8) + '2' + '.'.repeat(71);
    assert.isTrue(solver.checkColPlacement(puzzle, 0, 0, '1'));
  });

  test('7. Column placement detects a conflict', () => {
    const puzzle = '1' + '.'.repeat(8) + '1' + '.'.repeat(71);
    assert.isFalse(solver.checkColPlacement(puzzle, 0, 0, '1'));
  });

  test('8. Region placement is valid', () => {
    assert.isTrue(solver.checkRegionPlacement('.' + '........'.repeat(1) + '.'.repeat(72), 0, 0, '1'));
  });

  test('9. Region placement detects a conflict', () => {
    const puzzle = '1........' + '.........' + '.........' + '.'.repeat(54);
    assert.isFalse(solver.checkRegionPlacement(puzzle, 0, 1, '1'));
  });

  test('10. Solve a valid puzzle', () => {
    const puzzle =
      '53..7....' +
      '6..195...' +
      '.98....6.' +
      '8...6...3' +
      '4..8.3..1' +
      '7...2...6' +
      '.6....28.' +
      '...419..5' +
      '....8..79';

    const solution = solver.solve(puzzle);
    assert.isString(solution);
    assert.equal(solution.length, 81);
  });

  test('11. An unsolvable puzzle returns false', () => {
    const puzzle =
      '11.......' +
      '.........'.repeat(8);

    assert.isFalse(solver.solve(puzzle));
  });

  test('12. Invalid puzzle returns false', () => {
    assert.isFalse(solver.solve('invalid'));
  });
});
