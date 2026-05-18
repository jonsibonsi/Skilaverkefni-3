import type { QuestionData } from "../types";

type QuestionProp = {
  question: QuestionData;
  onAnswer: (clickedIndex: number) => void;
};

function Question({ question, onAnswer }: QuestionProp) {
  return (
    <div className="question">
      <h2 className="question-prompt">{question.prompt}</h2>
      <div className="question-options">
        {question.options.map((option, i) => (
          <button key={option} className="btn" onClick={() => onAnswer(i)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;
