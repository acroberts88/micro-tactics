import { ROWS, COLS } from './pieces';

export function createInitialBoard() {
  const board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));

  // Black (top)
  board[0][0] = { type: 'TOWER',  color: 'b' };
  board[0][1] = { type: 'KNIGHT', color: 'b' };
  board[0][2] = { type: 'BISHOP', color: 'b' };
  board[0][3] = { type: 'KING',   color: 'b' };
  board[0][4] = { type: 'KNIGHT', color: 'b' };
  board[0][5] = { type: 'TOWER',  color: 'b' };
  board[1][1] = { type: 'BISHOP', color: 'b' };
  board[1][4] = { type: 'BISHOP', color: 'b' };

  // White (bottom)
  board[5][0] = { type: 'TOWER',  color: 'w' };
  board[5][1] = { type: 'KNIGHT', color: 'w' };
  board[5][2] = { type: 'KING',   color: 'w' };
  board[5][3] = { type: 'BISHOP', color: 'w' };
  board[5][4] = { type: 'KNIGHT', color: 'w' };
  board[5][5] = { type: 'TOWER',  color: 'w' };
  board[4][1] = { type: 'BISHOP', color: 'w' };
  board[4][4] = { type: 'BISHOP', color: 'w' };

  return board;
}

export function cloneBoard(board) {
  return board.map(row => row.map(cell => (cell ? { ...cell } : null)));
}

function inBounds(r, c) {
  return r >= 0 && r < ROWS && c >= 0 && c < COLS;
}

export function getMoves(board, r, c) {
  const piece = board[r][c];
  if (!piece) return [];
  const moves = [];
  const color = piece.color;

  function addIfValid(nr, nc) {
    if (!inBounds(nr, nc)) return false;
    const target = board[nr][nc];
    if (target && target.color === color) return false;
    moves.push({ r: nr, c: nc, capture: !!target });
    return !target;
  }

  switch (piece.type) {
    case 'KING':
      for (let dr = -1; dr <= 1; dr++)
        for (let dc = -1; dc <= 1; dc++)
          if (dr || dc) addIfValid(r + dr, c + dc);
      break;

    case 'KNIGHT':
      for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]])
        addIfValid(r + dr, c + dc);
      break;

    case 'TOWER':
      for (const [dr, dc] of [[0,1],[0,-1],[1,0],[-1,0]])
        for (let i = 1; i <= 3; i++)
          if (!addIfValid(r + dr * i, c + dc * i)) break;
      break;

    case 'BISHOP':
      for (const [dr, dc] of [[1,1],[1,-1],[-1,1],[-1,-1]])
        for (let i = 1; i <= 2; i++)
          if (!addIfValid(r + dr * i, c + dc * i)) break;
      break;
  }
  return moves;
}

export function applyMove(board, fromR, fromC, toR, toC) {
  const newBoard = cloneBoard(board);
  const captured = newBoard[toR][toC];
  newBoard[toR][toC] = newBoard[fromR][fromC];
  newBoard[fromR][fromC] = null;
  return { board: newBoard, captured };
}
