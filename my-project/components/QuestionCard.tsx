import { Question } from "@/types";

interface Props {
  question: Question;
  onAnswer: (i: number) => void;
  answered: boolean;
}

export default function QuestionCard({ question, onAnswer, answered }: Props) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl">
      <p className="text-lg text-white mb-4">{question.q}</p>

      <div className="space-y-3">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onAnswer(i)}
            className="w-full text-left p-3 bg-slate-900 rounded-lg hover:bg-slate-700"
          >
            {opt}
          </button>
        ))}
      </div>

      {answered && (
        <div className="mt-4 text-sm text-yellow-400">
          💡 {question.explanation}
        </div>
      )}
    </div>
  );
}