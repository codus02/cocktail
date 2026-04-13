"use client";

import { useState } from "react";
import type { CocktailResult } from "@/lib/types";

interface CocktailCardProps {
  cocktail: CocktailResult;
  rank: number;
  sessionId: string | null;
  onFeedback?: (cocktail: CocktailResult) => void;
}

const GLASS_ICONS: Record<string, string> = {
  "Martini Glass": "🍸",
  "Highball Glass": "🥃",
  "Rocks Glass": "🥃",
  "Coupe Glass": "🥂",
  "Hurricane Glass": "🍹",
  "Collins Glass": "🥤",
  "Champagne Flute": "🥂",
  "Copper Mug": "☕",
  "Margarita Glass": "🍹",
};

function getGlassIcon(glass: string): string {
  for (const [key, icon] of Object.entries(GLASS_ICONS)) {
    if (glass.toLowerCase().includes(key.toLowerCase())) return icon;
  }
  return "🍷";
}

function ScoreBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(value * 5) * 20; // 0~5 scale to percent
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-14 text-ink-muted shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-bg rounded-full overflow-hidden">
        <div
          className="h-full bg-gold/60 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-6 text-right text-ink-faint">{value.toFixed(1)}</span>
    </div>
  );
}

export default function CocktailCard({
  cocktail: c,
  rank,
  onFeedback,
}: CocktailCardProps) {
  const [expanded, setExpanded] = useState(false);

  const glassIcon = getGlassIcon(c.glass_type);
  const hasNotes = c.top_notes.length > 0 || c.mid_notes.length > 0 || c.base_notes.length > 0;

  return (
    <div className="group animate-slide-up" style={{ animationDelay: `${rank * 80}ms` }}>
      <div className="bg-card-gradient border border-ink-faint/20 rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-300 hover:shadow-[0_0_32px_rgba(201,168,76,0.08)]">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Rank badge */}
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold text-sm font-bold">
                {rank}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink leading-tight">
                  {c.name}
                </h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  {c.category} · {c.origin || "Unknown Origin"}
                </p>
              </div>
            </div>
            {/* Hybrid score */}
            <div className="text-right shrink-0">
              <div className="text-2xl font-bold text-gold">
                {Math.round(c.hybrid_score * 100)}
                <span className="text-sm font-normal text-gold/60">%</span>
              </div>
              <div className="text-[10px] text-ink-faint uppercase tracking-wide">match</div>
            </div>
          </div>

          {/* Meta badges */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            <span className="chip-badge">{glassIcon} {c.glass_type || "Glass"}</span>
            <span className="chip-badge">🍷 ABV {c.abv}%</span>
            {c.strength_level && (
              <span className="chip-badge strength-badge">
                {c.strength_level === "strong" ? "💪" : c.strength_level === "light" ? "🌸" : "⚖️"}{" "}
                {c.strength_level}
              </span>
            )}
            {c.base_spirit && c.base_spirit !== "None" && (
              <span className="chip-badge base-badge">🌿 {c.base_spirit}</span>
            )}
            {c.preparation && (
              <span className="chip-badge">🔄 {c.preparation}</span>
            )}
          </div>
        </div>

        {/* Description */}
        {c.description && (
          <div className="px-6 pb-4">
            <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
              {c.description}
            </p>
          </div>
        )}

        {/* Taste bars */}
        <div className="px-6 pb-4 space-y-1.5">
          <ScoreBar value={c.sweetness}  label="단맛" />
          <ScoreBar value={c.sourness}   label="신맛" />
          <ScoreBar value={c.bitterness} label="쓴맛" />
        </div>

        {/* Explanation */}
        {c.explanation && (
          <div className="mx-6 mb-4 px-4 py-3 bg-violet-muted border border-violet/20 rounded-xl">
            <p className="text-xs text-ink-muted leading-relaxed">{c.explanation}</p>
          </div>
        )}

        {/* Reasons */}
        {c.reasons.length > 0 && (
          <div className="px-6 pb-4">
            <div className="flex flex-wrap gap-1.5">
              {c.reasons.map((r, i) => (
                <span key={i} className="text-[11px] px-2 py-0.5 bg-gold-muted border border-gold/20 text-gold rounded-full">
                  {r}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Expandable details */}
        <div className="border-t border-ink-faint/10">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="w-full px-6 py-3 flex items-center justify-between text-xs text-ink-muted hover:text-ink transition-colors"
          >
            <span>상세 정보</span>
            <span className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}>
              ▼
            </span>
          </button>

          {expanded && (
            <div className="px-6 pb-5 space-y-4 animate-fade-in">
              {/* Ingredients */}
              {c.ingredients.length > 0 && (
                <div>
                  <div className="text-xs font-medium text-ink-muted uppercase tracking-wide mb-2">재료</div>
                  <div className="flex flex-wrap gap-1.5">
                    {c.ingredients.map((ing, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 bg-bg-elevated border border-ink-faint/20 text-ink-muted rounded-lg">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tasting notes */}
              {hasNotes && (
                <div>
                  <div className="text-xs font-medium text-ink-muted uppercase tracking-wide mb-2">테이스팅 노트</div>
                  <div className="space-y-1.5">
                    {c.top_notes.length > 0 && (
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-gold/60 w-8 shrink-0">Top</span>
                        <span className="text-ink-muted">{c.top_notes.join(" · ")}</span>
                      </div>
                    )}
                    {c.mid_notes.length > 0 && (
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-gold/60 w-8 shrink-0">Mid</span>
                        <span className="text-ink-muted">{c.mid_notes.join(" · ")}</span>
                      </div>
                    )}
                    {c.base_notes.length > 0 && (
                      <div className="flex items-start gap-2 text-xs">
                        <span className="text-gold/60 w-8 shrink-0">Base</span>
                        <span className="text-ink-muted">{c.base_notes.join(" · ")}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Flavor tags */}
              {c.flavor_tags.length > 0 && (
                <div>
                  <div className="text-xs font-medium text-ink-muted uppercase tracking-wide mb-2">풍미 태그</div>
                  <div className="flex flex-wrap gap-1.5">
                    {c.flavor_tags.map((t, i) => (
                      <span key={i} className="text-[11px] px-2 py-0.5 bg-bg border border-ink-faint/20 text-ink-faint rounded-full">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Garnish */}
              {c.garnish && (
                <p className="text-xs text-ink-faint">
                  <span className="text-ink-muted">가니시:</span> {c.garnish}
                </p>
              )}

              {/* Score breakdown */}
              <div className="pt-1 space-y-1 border-t border-ink-faint/10">
                <div className="text-xs font-medium text-ink-muted uppercase tracking-wide mb-2">점수 분석</div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-lg font-semibold text-gold">{(c.embedding_score * 100).toFixed(0)}%</div>
                    <div className="text-[10px] text-ink-faint">임베딩</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-violet">{(c.hybrid_score * 100).toFixed(0)}%</div>
                    <div className="text-[10px] text-ink-faint">하이브리드</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-ink-muted">{c.score.toFixed(1)}</div>
                    <div className="text-[10px] text-ink-faint">종합 점수</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Feedback button */}
        {onFeedback && (
          <div className="px-6 pb-5">
            <button
              onClick={() => onFeedback(c)}
              className="w-full py-2.5 rounded-xl border border-gold/30 text-gold text-sm font-medium hover:bg-gold/10 transition-all duration-200 hover:shadow-[0_0_16px_rgba(201,168,76,0.15)]"
            >
              이 칵테일 마셨어요 · 리뷰 남기기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
