import { useState, useEffect } from "react";
import { useQuestions } from "../hooks/useQuestions";
import Question from "../components/Question";
import type { Difficulty } from "../types";

type QuizProps = {
  onFinish: (score: number, total: number) => void;
  difficulty: Difficulty;
};

function Quiz({ onFinish, difficulty }: QuizProps) {
  const { questions, loading, error } = useQuestions();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [seconds, setSeconds] = useState(20);
  const [hasAnswered, setHasAnswered] = useState(false);

  const filtered = questions.filter((q) => q.difficulty === difficulty);

  // --- ↓↓ Question reset eftir svar ↓↓ ---

  useEffect(() => {
    setShowHint(false);
    setSeconds(20);
    setFeedback("");
    setHasAnswered(false);
  }, [questionIndex]);

  // --- ↓↓ Timer ↓↓ ---

  useEffect(() => {
    if (hasAnswered) return;
    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [questionIndex, hasAnswered]);

  // --- ↓↓ Gengur áfram ef ekkert er valið + Hint og feedback ↓↓ ---

  useEffect(() => {
    if (seconds === 8) setShowHint(true);
    if (seconds === 0 && !hasAnswered) {
      setFeedback("Time's up!");
      setHasAnswered(true);

      setTimeout(() => {
        setQuestionIndex((i) => i + 1);
      }, 2000);
    }
  }, [seconds, hasAnswered]);

  // --- ↓↓ Keyrir þegar Quiz er búið og tekur með sér score/total í app ↓↓ ---

  useEffect(() => {
    if (filtered.length > 0 && questionIndex >= filtered.length) {
      onFinish(score, filtered.length);
    }
  }, [questionIndex, filtered.length]);

  // --- ↓↓ Error/loading state úr custom hook ↓↓ ---

  if (loading) return <p>Loading…</p>;
  if (error) return <p>{error}</p>;
  if (questionIndex >= filtered.length) return null;

  const currentQuestion = filtered[questionIndex];

  // --- ↓↓ Click handler, score, feedback og conditional svo button spam sé ekki hægt ↓↓ ---

  function handleAnswer(clickedIndex: number) {
    if (hasAnswered) return;
    if (clickedIndex === currentQuestion.correctAnswer) {
      setScore(score + 1);
      setFeedback("Correct!");
    } else {
      setFeedback("Incorrect");
    }
    setHasAnswered(true);
    setTimeout(() => {
      setQuestionIndex(questionIndex + 1);
    }, 2000);
  }

  return (
    <div className="quiz-container">
      <div className="quiz-hud">
        <span className="quiz-stat">Score: {score}</span>
        <span className="quiz-stat">
          Question {questionIndex + 1} / {filtered.length}
        </span>

        <span className="quiz-timer">Time Left: {seconds}</span>
      </div>

      <div className="quiz-main">
        <Question question={currentQuestion} onAnswer={handleAnswer} />
        {feedback && <p className="quiz-feedback">{feedback}</p>}
        {showHint && !hasAnswered && (
          <p className="quiz-hint">Hint: {currentQuestion.hint}</p>
        )}
      </div>
    </div>
  );
}

export default Quiz;
