import { useState, useCallback, useRef } from 'react';
import { createInitialBoard, getMoves, applyMove } from './game/board';
import { getBestMove } from './game/ai';
import Board from './components/Board';
import InfoPanel from './components/InfoPanel';
import Overlay from './components/Overlay';
import './App.css';

export default function App() {
  const [board, setBoard] = useState(createInitialBoard);
  const [turn, setTurn] = useState('w');
  const [selected, setSelected] = useState(null);
  const [validMoves, setValidMoves] = useState([]);
  const [lastMove, setLastMove] = useState(null);
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);
  const aiPending = useRef(false);

  const reset = useCallback(() => {
    setBoard(createInitialBoard());
    setTurn('w');
    setSelected(null);
    setValidMoves([]);
    setLastMove(null);
    setWinner(null);
    setHistory([]);
    aiPending.current = false;
  }, []);

  const runAi = useCallback((currentBoard, currentLastMove) => {
    aiPending.current = true;
    setTimeout(() => {
      const move = getBestMove(currentBoard);
      if (!move) { aiPending.current = false; return; }
      const { board: newBoard, captured } = applyMove(currentBoard, move.fr, move.fc, move.tr, move.tc);

      setHistory(h => [...h, { board: currentBoard, turn: 'b', lastMove: currentLastMove }]);
      setBoard(newBoard);
      setLastMove({ from: { r: move.fr, c: move.fc }, to: { r: move.tr, c: move.tc } });

      if (captured && captured.type === 'KING') {
        setWinner('Black');
      } else {
        setTurn('w');
      }
      aiPending.current = false;
    }, 350);
  }, []);

  const handleCellClick = useCallback((r, c) => {
    if (winner || turn !== 'w' || aiPending.current) return;

    const move = validMoves.find(m => m.r === r && m.c === c);
    if (move && selected) {
      const { board: newBoard, captured } = applyMove(board, selected.r, selected.c, r, c);
      const newLastMove = { from: { r: selected.r, c: selected.c }, to: { r, c } };

      setHistory(h => [...h, { board, turn: 'w', lastMove }]);
      setBoard(newBoard);
      setLastMove(newLastMove);
      setSelected(null);
      setValidMoves([]);

      if (captured && captured.type === 'KING') {
        setWinner('White');
      } else {
        setTurn('b');
        runAi(newBoard, newLastMove);
      }
      return;
    }

    const piece = board[r][c];
    if (piece && piece.color === 'w') {
      setSelected({ r, c });
      setValidMoves(getMoves(board, r, c));
    } else {
      setSelected(null);
      setValidMoves([]);
    }
  }, [board, turn, selected, validMoves, winner, lastMove, runAi]);

  const undo = useCallback(() => {
    if (winner || history.length < 2 || aiPending.current) return;
    const prev = history[history.length - 2];
    setBoard(prev.board);
    setTurn('w');
    setLastMove(prev.lastMove);
    setSelected(null);
    setValidMoves([]);
    setHistory(h => h.slice(0, -2));
  }, [history, winner]);

  const statusText = winner
    ? `${winner} wins!`
    : turn === 'w'
      ? 'Your turn (White)'
      : 'AI thinking...';

  return (
    <div className="app">
      <h1>MICRO TACTICS</h1>
      <div className="status">{statusText}</div>
      <Board
        board={board}
        selected={selected}
        validMoves={validMoves}
        lastMove={lastMove}
        onCellClick={handleCellClick}
      />
      <InfoPanel />
      <div className="controls">
        <button onClick={reset}>New Game</button>
        <button onClick={undo}>Undo</button>
      </div>
      <div className="rules">
        Capture the enemy King to win. White moves first.<br />
        Click a piece, then click a highlighted square to move.
      </div>
      <Overlay winner={winner} onReset={reset} />
    </div>
  );
}
