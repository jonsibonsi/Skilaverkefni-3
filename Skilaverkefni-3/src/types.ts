export type Difficulty = "easy" | "medium" | "hard";

export type QuestionData = {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: number;
  hint: string;
  difficulty: Difficulty;
};

export type QuizLeaderboard = {
  score: number;
  total: number;
  difficulty: Difficulty;
  timestamp: number;
};
