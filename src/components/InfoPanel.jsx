import { PIECE_INFO } from '../game/pieces';
import './InfoPanel.css';

export default function InfoPanel() {
  return (
    <div className="info-panel">
      {Object.entries(PIECE_INFO).map(([key, info]) => (
        <div key={key} className="info-item">
          <span className="info-icon">{info.symbol.w}</span>
          <span>{info.name} — {info.description}</span>
        </div>
      ))}
    </div>
  );
}
