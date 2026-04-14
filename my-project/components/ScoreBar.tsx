interface Props {
  score: number;
  correct: number;
  wrong: number;
  onReset: () => void;
}

export default function ScoreBar({
  score,
  correct,
  wrong,
  onReset,
}: Props) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-800 rounded-xl">
      <div className="flex gap-4">
        <span>Score: {score}</span>
        <span className="text-green-400">✓ {correct}</span>
        <span className="text-red-400">✗ {wrong}</span>
      </div>
      
      <button
        onClick={onReset}
        className="text-xs px-3 py-1 bg-slate-700 rounded-lg hover:bg-slate-600"
      >
        Reset
      </button>
    </div>
  );
}