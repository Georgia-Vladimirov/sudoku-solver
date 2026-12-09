
class SudokuSolver {

  validate(puzzleString) {
    return typeof puzzleString === 'string' &&
      puzzleString.length === 81 &&
      /^[1-9.]+$/.test(puzzleString);
  }

  checkRowPlacement(puzzleString, row, column, value) {
    for (let col = 0; col < 9; col++) {
      if (col !== column && puzzleString[row * 9 + col] === value) {
        return false;
      }
    }
    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    for (let r = 0; r < 9; r++) {
      if (r !== row && puzzleString[r * 9 + column] === value) {
        return false;
      }
    }
    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(column / 3) * 3;

    for (let r = startRow; r < startRow + 3; r++) {
      for (let c = startCol; c < startCol + 3; c++) {
        if (
          (r !== row || c !== column) &&
          puzzleString[r * 9 + c] === value
        ) {
          return false;
        }
      }
    }
    return true;
  }

  solve(puzzleString) {
    if (!this.validate(puzzleString)) return false;

    const board = puzzleString.split('');

    // Проверяем исходные цифры на конфликты.
    for (let i = 0; i < 81; i++) {
      if (board[i] === '.') continue;

      const row = Math.floor(i / 9);
      const column = i % 9;
      const value = board[i];

      board[i] = '.';

      const valid =
        this.checkRowPlacement(board.join(''), row, column, value) &&
        this.checkColPlacement(board.join(''), row, column, value) &&
        this.checkRegionPlacement(board.join(''), row, column, value);

      board[i] = value;

      if (!valid) return false;
    }

    const solveBoard = () => {
      const index = board.indexOf('.');
      if (index === -1) return true;

      const row = Math.floor(index / 9);
      const column = index % 9;

      for (let n = 1; n <= 9; n++) {
        const value = String(n);
        const current = board.join('');

        if (
          this.checkRowPlacement(current, row, column, value) &&
          this.checkColPlacement(current, row, column, value) &&
          this.checkRegionPlacement(current, row, column, value)
        ) {
          board[index] = value;

          if (solveBoard()) return true;

          board[index] = '.';
        }
      }

      return false;
    };

    return solveBoard() ? board.join('') : false;
  }
}

module.exports = SudokuSolver;
