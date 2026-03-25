import './Overlay.css';

export default function Overlay({ winner, onReset }) {
  if (!winner) return null;
  const isPlayer = winner === 'White';

  return (
    <div className="overlay">
      <div className="overlay-box">
        <h2>{winner} Wins!</h2>
        <p>{isPlayer ? 'You captured the enemy King!' : 'The AI captured your King.'}</p>
        <button onClick={onReset}>Play Again</button>
      </div>
    </div>
  );
}
