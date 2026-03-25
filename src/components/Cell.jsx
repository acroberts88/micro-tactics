import { PIECE_INFO } from '../game/pieces';
import './Cell.css';

export default function Cell({ r, c, piece, isSelected, isLastMove, moveType, onClick }) {
  const shade = (r + c) % 2 === 0 ? 'cell-light' : 'cell-dark';
  const classes = [
    'cell',
    shade,
    isSelected && 'selected',
    isLastMove && 'last-move',
    moveType === 'move' && 'move-target',
    moveType === 'capture' && 'capture-target',
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} onClick={onClick}>
      {piece && (
        <span className={`piece ${piece.color === 'w' ? 'white-piece' : 'black-piece'}`}>
          {PIECE_INFO[piece.type].symbol[piece.color]}
        </span>
      )}
    </div>
  );
}
