export const ROWS = 6;
export const COLS = 6;

export const PIECE_INFO = {
  KING:   { symbol: { w: '♔', b: '♚' }, name: 'King',   description: '1 square, any direction' },
  KNIGHT: { symbol: { w: '♘', b: '♞' }, name: 'Knight', description: 'L-shape jump' },
  TOWER:  { symbol: { w: '♖', b: '♜' }, name: 'Tower',  description: '1–3 squares straight' },
  BISHOP: { symbol: { w: '♗', b: '♝' }, name: 'Bishop', description: '1–2 squares diagonal' },
};

export const PIECE_VALUES = { KING: 1000, KNIGHT: 30, TOWER: 50, BISHOP: 25 };
