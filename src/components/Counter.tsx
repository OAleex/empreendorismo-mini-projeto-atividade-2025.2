import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="inline-flex items-center gap-2 border border-slate-200 rounded p-2 bg-white">
      <button
        className="h-8 w-8 grid place-items-center border border-slate-200 rounded text-slate-700 hover:bg-slate-50"
        onClick={() => setCount((c) => c - 1)}
      >
        -
      </button>
      <span className="min-w-8 text-center text-sm font-medium text-slate-900">{count}</span>
      <button
        className="h-8 w-8 grid place-items-center bg-slate-900 text-white rounded hover:bg-slate-800"
        onClick={() => setCount((c) => c + 1)}
      >
        +
      </button>
    </div>
  );
}
