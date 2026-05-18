import { useState } from "react";
import type { Difficulty } from "../types";
import DotPattern from "../components/DotPattern";
import Leaderboard from "../components/Leaderboard";
import { getQuizHistory } from "../utility/LocalStorage";

type StartProps = {
  onStart: (difficulty: Difficulty) => void;
};

function Start({ onStart }: StartProps) {
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const hasHistory = getQuizHistory().length > 0;

  return (
    <div className="start-container">
      <div className="start-content">
        <div className="start-header">
          <h1>
            <span>Trivia</span>
            <span>Challenge</span>
          </h1>
          <p>Test your knowledge!</p>
        </div>
        <div className="start-difficulty">
          <p className="difficulty-label">Select difficulty</p>
          <div className="difficulty-buttons">
            <button className="btn" onClick={() => onStart("easy")}>
              Easy
            </button>
            <button className="btn" onClick={() => onStart("medium")}>
              Medium
            </button>
            <button className="btn" onClick={() => onStart("hard")}>
              Hard
            </button>
          </div>
        </div>
      </div>
      <div
        /* Felur leaderboard ef history/local storage er tómt + Hover event listener */
        className="leaderboard-animation"
        onMouseEnter={() => hasHistory && setShowLeaderboard(true)}
        onMouseLeave={() => setShowLeaderboard(false)}
      >
        {!showLeaderboard && <DotPattern />}
        {showLeaderboard && <Leaderboard />}
      </div>
    </div>
  );
}

export default Start;
