import { ROWS, COLS } from '../game/pieces';
import Cell from './Cell';
import './Board.css';

export default function Board({ board, selected, validMoves, lastMove, onCellClick }) {
  const cells = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const isSelected = selected && selected.r === r && selected.c === c;
      const move = validMoves.find(m => m.r === r && m.c === c);
      const isLastMove = lastMove && (
        (r === lastMove.from.r && c === lastMove.from.c) ||
        (r === lastMove.to.r && c === lastMove.to.c)
      );
      let moveType = null;
      if (move) moveType = move.capture ? 'capture' : 'move';

      cells.push(
        <Cell
          key={`${r}-${c}`}
          r={r}
          c={c}
          piece={board[r][c]}
          isSelected={isSelected}
          isLastMove={isLastMove}
          moveType={moveType}
          onClick={() => onCellClick(r, c)}
        />
      );
    }
  }

  return <div className="board">{cells}</div>;
}
