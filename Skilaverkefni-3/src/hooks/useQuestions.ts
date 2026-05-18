import { useState, useEffect } from "react";
import type { QuestionData } from "../types";

export function useQuestions() {
  const [questions, setQuestions] = useState<QuestionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const response = await fetch(
          "https://gist.githubusercontent.com/jonsibonsi/b8a7b6288d503c56c259e22ac536144f/raw/gistfile1.txt",
        );
        if (!response.ok) throw new Error("Network Error");
        const data: QuestionData[] = await response.json();
        setQuestions(data);
      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : "Unknown Error");
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);

  return { questions, loading, error };
}
