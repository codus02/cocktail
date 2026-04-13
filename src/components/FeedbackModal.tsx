"use client";

import { useState } from "react";
import type { CocktailResult } from "@/lib/types";
import { submitFeedback } from "@/lib/api";

interface Props {
  cocktail: CocktailResult;
  sessionId: string;
  onClose: () => void;
  onSubmitted: () => void;
}

function StarRating({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-ink-muted w-24">{label}</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`text-xl transition-colors ${
              n <= value ? "text-gold" : "text-ink-faint/40 hover:text-gold/50"
            }`}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FeedbackModal({ cocktail, sessionId, onClose, onSubmitted }: Props) {
  const [overall, setOverall] = useState(0);
  const [sweetness, setSweetness] = useState(0);
  const [sourness, setSourness] = useState(0);
  const [bitterness, setBitterness] = useState(0);
  const [aroma, setAroma] = useState(0);
  const [freeText, setFreeText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit() {
    if (overall === 0) return;
    setSubmitting(true);
    try {
      await submitFeedback({
        session_id: sessionId,
        cocktail_id: cocktail.name, // name을 id로 사용 (백엔드 호환)
        cocktail_name: cocktail.name,
        overall_rating: overall,
        sweetness_rating: sweetness || undefined,
        sourness_rating: sourness || undefined,
        bitterness_rating: bitterness || undefined,
        aroma_rating: aroma || undefined,
        free_text: freeText,
      });
      setDone(true);
      setTimeout(() => {
        onSubmitted();
        onClose();
      }, 1500);
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-bg-card border border-ink-faint/20 rounded-2xl p-6 shadow-2xl animate-slide-up">
        {done ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🥂</div>
            <p className="text-lg font-semibold text-gold">피드백 감사해요!</p>
            <p className="text-sm text-ink-muted mt-1">취향이 업데이트됐어요</p>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="font-semibold text-ink text-lg">{cocktail.name}</h3>
                <p className="text-xs text-ink-muted mt-0.5">어떠셨나요?</p>
              </div>
              <button onClick={onClose} className="text-ink-faint hover:text-ink p-1">
                ✕
              </button>
            </div>

            <div className="space-y-3 mb-5">
              <StarRating label="종합 만족도 *" value={overall} onChange={setOverall} />
              <StarRating label="단맛" value={sweetness} onChange={setSweetness} />
              <StarRating label="신맛" value={sourness} onChange={setSourness} />
              <StarRating label="쓴맛" value={bitterness} onChange={setBitterness} />
              <StarRating label="향 (아로마)" value={aroma} onChange={setAroma} />
            </div>

            <textarea
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              placeholder="자유롭게 느낌을 적어주세요 (선택)"
              rows={3}
              className="w-full px-4 py-3 bg-bg-elevated border border-ink-faint/20 rounded-xl text-sm text-ink placeholder-ink-faint/50 resize-none focus:outline-none focus:border-gold/40 transition-colors mb-4"
            />

            <button
              onClick={handleSubmit}
              disabled={overall === 0 || submitting}
              className={[
                "w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                overall > 0 && !submitting
                  ? "bg-gold text-bg hover:bg-gold-light shadow-[0_0_20px_rgba(201,168,76,0.3)]"
                  : "bg-ink-faint/20 text-ink-faint cursor-not-allowed",
              ].join(" ")}
            >
              {submitting ? "저장 중..." : "피드백 저장"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
