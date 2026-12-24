import { useState } from "react";
import type { ChangeEvent } from "react";
import { analyzeText } from "./stats";
import type { ContextWindow } from "./types";
import { StatCard } from "./components/StatCard";
import "./App.css";

const CONTEXT_OPTIONS: ContextWindow[] = [4000, 8000, 32000, 128000];

export default function App() {
  const [text, setText] = useState("");
  const [limit, setLimit] = useState<ContextWindow>(8000);

  const stats = analyzeText(text);
  const percentUsed = Math.min(100, Math.round((stats.estimatedTokens / limit) * 100));
  const nearLimit = percentUsed >= 90;

  function handleLimitChange(e: ChangeEvent<HTMLSelectElement>) {
    setLimit(Number(e.target.value) as ContextWindow);
  }

  function clearText(): void {
    setText("");
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-blue-950 to-slate-900 text-slate-100">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <header className="mb-8">
          <span className="inline-flex items-center rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
            Free, no API key needed
          </span>
          <h1 className="mt-4 bg-linear-to-r from-white via-blue-100 to-red-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
            Token Estimator
          </h1>
          <p className="mt-2 text-blue-200/70">
            Paste text to see roughly how many tokens it uses.
          </p>
        </header>

        <section className="rounded-2xl border border-blue-900 bg-blue-950/60 p-6 shadow-2xl shadow-red-950/40 backdrop-blur">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your prompt or text here..."
            rows={10}
            className="w-full resize-y rounded-xl border border-blue-800 bg-slate-950/70 p-4 text-slate-100 outline-none placeholder:text-blue-400/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-sm text-blue-200/80">
              Context window
              <select
                value={limit}
                onChange={handleLimitChange}
                className="rounded-lg border border-blue-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-red-500"
              >
                {CONTEXT_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size.toLocaleString()} tokens
                  </option>
                ))}
              </select>
            </label>

            <div className="flex items-center gap-3">
              <span
                className={`text-sm font-semibold ${nearLimit ? "text-red-400" : "text-blue-200"}`}
              >
                {percentUsed}% used
              </span>
              <button
                type="button"
                onClick={clearText}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-900/50 transition hover:bg-red-500"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-blue-900/60">
            <div
              className="h-full rounded-full bg-linear-to-r from-red-600 to-red-400 shadow-[0_0_12px_rgba(239,68,68,0.6)] transition-all duration-500"
              style={{ width: `${percentUsed}%` }}
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <StatCard label="Estimated tokens" value={stats.estimatedTokens} />
            <StatCard label="Words" value={stats.words} />
            <StatCard label="Characters" value={stats.characters} />
            <StatCard label="Sentences" value={stats.sentences} />
            <StatCard label="Lines" value={stats.lines} />
            <StatCard label="Reading time" value={`${stats.readingMinutes} min`} />
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-blue-300/50">
          Estimates use about 4 characters per token, a rough rule for English. Exact counts
          depend on the model's tokenizer.
        </p>
      </div>
    </main>
  );
}