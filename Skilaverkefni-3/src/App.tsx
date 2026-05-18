import "./App.css";
import { useState } from "react";
import Quiz from "./pages/Quiz";
import Start from "./pages/Start";
import Results from "./pages/Results";
import type { Difficulty } from "./types";
import { getQuizHistory } from "./utility/LocalStorage";

type Phase = "start" | "playing" | "results";

function App() {
  const [phase, setPhase] = useState<Phase>("start");
  const [finalScore, setFinalScore] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");

  function handleStart(diff: Difficulty) {
    setDifficulty(diff);
    setPhase("playing");
  }

  function handleFinish(score: number, total: number) {
    setFinalScore(score);
    setFinalTotal(total);
    setPhase("results");

    const quizHistory = getQuizHistory();
    quizHistory.push({ score, total, difficulty, timestamp: Date.now() });
    localStorage.setItem("quizHistory", JSON.stringify(quizHistory));
  }

  function handleRestart() {
    setPhase("start");
  }

  // --- ↓↓ Veit ég hefði bara getað routað en langaði að æfa state ↓↓ ---

  if (phase === "start") return <Start onStart={handleStart} />;
  if (phase === "playing")
    return <Quiz onFinish={handleFinish} difficulty={difficulty} />;
  return (
    <Results score={finalScore} total={finalTotal} onRestart={handleRestart} />
  );
}

export default App;
