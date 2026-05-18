import type { QuizLeaderboard } from "../types";

export function getQuizHistory(): QuizLeaderboard[] {
  const stored = localStorage.getItem("quizHistory");
  return stored ? JSON.parse(stored) : [];
}

