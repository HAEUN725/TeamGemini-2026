import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { ScoreBreakdownItem } from '../types/game';

interface TestReviewCardProps {
  testNumber: string;
  score: number;
  maxScore?: number;
  headline: string;
  explanation?: string;
  breakdown: ScoreBreakdownItem[];
  nextLabel: string;
  onNext: () => void;
}

export function TestReviewCard({
  testNumber,
  score,
  maxScore = 20,
  headline,
  explanation,
  breakdown,
  nextLabel,
  onNext,
}: TestReviewCardProps) {
  const isStrong = score >= 16;

  return (
    <div className="bg-white border border-neutral-200 p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <p className="font-mono text-xs text-neutral-500">TEST {testNumber} EVALUATION</p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A0A0A] mt-1">
              {headline}
            </h3>
          </div>
          <div className="text-right shrink-0">
            <span
              className={`font-mono text-3xl sm:text-4xl font-extrabold tabular-nums ${
                isStrong ? 'text-[#1D4ED8]' : 'text-[#0A0A0A]'
              }`}
            >
              {score}
            </span>
            <span className="font-mono text-sm text-neutral-400"> / {maxScore}</span>
          </div>
        </div>

        {explanation && (
          <p className="text-sm text-neutral-700 leading-relaxed mt-4 bg-neutral-50 border border-neutral-200 p-3.5">
            {explanation}
          </p>
        )}

        <ul className="divide-y divide-neutral-100 mt-4">
          {breakdown.map((item) => {
            const full = item.earned >= item.max;
            return (
              <li key={item.label} className="py-3 flex items-start justify-between gap-4">
                <div className="flex items-start gap-2.5 min-w-0">
                  {full ? (
                    <CheckCircle2
                      className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0A0A0A]">{item.label}</p>
                    <p className="text-xs text-neutral-600 mt-0.5 leading-relaxed">{item.note}</p>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-[#0A0A0A] whitespace-nowrap shrink-0">
                  {item.earned} / {item.max}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-neutral-200">
        <button
          type="button"
          onClick={onNext}
          className="w-full h-12 px-6 bg-[#0A0A0A] text-white font-semibold text-sm hover:bg-[#1D4ED8] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
