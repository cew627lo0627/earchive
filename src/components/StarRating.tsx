"use client";

type StarRatingProps = {
  value: number;
  onChange: (v: number) => void;
  max?: number;
  step?: number;
};

export default function StarRating({ value, onChange, max = 5, step = 0.5 }: StarRatingProps) {
  const options: number[] = [];
  for (let i = 0; i <= max; i += step) {
    if (i > 0) options.push(i);
  }

  return (
    <div className="flex flex-wrap gap-1 justify-center">
      {options.map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className={`w-10 h-10 rounded-lg text-sm font-medium transition ${
            value >= v
              ? "bg-amber-500/30 text-amber-400 border border-amber-500/50"
              : "bg-dark-card text-dark-muted border border-dark-border hover:border-dark-muted"
          }`}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
