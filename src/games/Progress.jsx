export default function Progress({index, total, score}) {
  return (
    <div className="progress" aria-label={`Question ${index + 1} of ${total}`}>
      <div className="dots">
        {Array.from({length: total}, (_, i) => <i key={i} className={i < index ? 'done' : i === index ? 'now' : ''} />)}
      </div>
      <span className="score-pill">⭐ {score}</span>
    </div>
  );
}
