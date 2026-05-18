import { getQuizHistory } from "../utility/LocalStorage";

function Leaderboard() {
  const quizHistory = getQuizHistory();

  if (quizHistory.length === 0) return null;

  //--- ^^ Conditonal render Leaderboard fyrir local storage ^^---


  //--- ↓↓ Reverse array og convert to string ↓↓---

  return (
    <div className="leaderboard">
      <h3>Previous runs</h3>
      <ul>
        {[...quizHistory].reverse().map((run, i) => (
          <li key={i}>
            <span className="leaderboard-difficulty">{run.difficulty}</span>
            <span className="leaderboard-score">
              {run.score}/{run.total}
            </span>
            <span className="leaderboard-date">
              {new Date(run.timestamp).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Leaderboard;
