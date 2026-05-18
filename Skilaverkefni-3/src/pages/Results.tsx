type ResultsProps = { score: number; total: number; onRestart: () => void };

function Results({ score, total, onRestart }: ResultsProps) {
  const percent = (score / total) * 100;
  let resultsFeedback = "Tough one!, try easier difficulty levels";

  if (percent >= 40) resultsFeedback = "Keep practicing you'll get it!";
  if (percent >= 60) resultsFeedback = "Nice try! you're getting there";
  if (percent >= 80) resultsFeedback = "Excellent work!";
  if (percent === 100) resultsFeedback = "Perfect score!";

  return (
    <div className="results-container">
      <h1 className="results-feedback">{resultsFeedback}</h1>
      <p className="results-score">
        Your score: {score}/{total}
      </p>
      <button className="btn" onClick={onRestart}>
        Try again!
      </button>
    </div>
  );
}

export default Results;
