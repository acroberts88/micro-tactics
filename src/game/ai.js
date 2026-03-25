import { ROWS, COLS, PIECE_VALUES } from './pieces';
import { getMoves } from './board';

function evaluateBoard(board) {
  let score = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = board[r][c];
      if (!p) continue;
      const v = PIECE_VALUES[p.type];
      const centerBonus = p.type !== 'KING'
        ? (3 - Math.abs(r - 2.5) + 3 - Math.abs(c - 2.5)) * 1.5
        : 0;
      const mobility = getMoves(board, r, c).length * 0.8;
      const total = v + centerBonus + mobility;
      score += p.color === 'b' ? total : -total;
    }
  }
  return score;
}

function cloneBoard(board) {
  return board.map(row => row.map(cell => (cell ? { ...cell } : null)));
}

function minimax(board, depth, alpha, beta, maximizing) {
  if (depth === 0) return evaluateBoard(board);

  const color = maximizing ? 'b' : 'w';
  const allMoves = [];

  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (board[r][c] && board[r][c].color === color)
        for (const m of getMoves(board, r, c))
          allMoves.push({ fr: r, fc: c, tr: m.r, tc: m.c, capture: m.capture });

  allMoves.sort((a, b) => (b.capture ? 1 : 0) - (a.capture ? 1 : 0));

  if (allMoves.length === 0) return evaluateBoard(board);

  if (maximizing) {
    let maxEval = -Infinity;
    for (const m of allMoves) {
      const nb = cloneBoard(board);
      const captured = nb[m.tr][m.tc];
      nb[m.tr][m.tc] = nb[m.fr][m.fc];
      nb[m.fr][m.fc] = null;
      if (captured && captured.type === 'KING') return 10000 + depth;
      const ev = minimax(nb, depth - 1, alpha, beta, false);
      maxEval = Math.max(maxEval, ev);
      alpha = Math.max(alpha, ev);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const m of allMoves) {
      const nb = cloneBoard(board);
      const captured = nb[m.tr][m.tc];
      nb[m.tr][m.tc] = nb[m.fr][m.fc];
      nb[m.fr][m.fc] = null;
      if (captured && captured.type === 'KING') return -10000 - depth;
      const ev = minimax(nb, depth - 1, alpha, beta, true);
      minEval = Math.min(minEval, ev);
      beta = Math.min(beta, ev);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

export function getBestMove(board) {
  const allMoves = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (board[r][c] && board[r][c].color === 'b')
        for (const m of getMoves(board, r, c))
          allMoves.push({ fr: r, fc: c, tr: m.r, tc: m.c, capture: m.capture });

  let bestMove = null;
  let bestScore = -Infinity;

  for (const m of allMoves) {
    const nb = cloneBoard(board);
    const captured = nb[m.tr][m.tc];
    nb[m.tr][m.tc] = nb[m.fr][m.fc];
    nb[m.fr][m.fc] = null;

    if (captured && captured.type === 'KING') return m;

    const score = minimax(nb, 3, -Infinity, Infinity, false);
    if (score > bestScore) {
      bestScore = score;
      bestMove = m;
    }
  }
  return bestMove;
}
