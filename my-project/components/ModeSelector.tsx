import { Mode } from "@/types";

interface Props {
  onSelect: (mode: Mode) => void;
}

export default function ModeSelector({ onSelect }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {["grammar", "vocab", "idiom"].map((m) => (
        <button
          key={m}
          onClick={() => onSelect(m as Mode)}
          className="p-4 rounded-xl bg-slate-800 hover:scale-105 transition"
        >
          {m}
        </button>
      ))}
    </div>
  );
}