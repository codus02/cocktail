"use client";

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20 animate-fade-in">
      {/* Animated cocktail glass */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-gold/20 animate-ping" />
        <div className="absolute inset-2 rounded-full border border-gold/30 animate-pulse" />
        <span className="text-4xl animate-pulse-gold">🍸</span>
      </div>

      <div className="text-center space-y-1">
        <p className="text-ink font-medium">AI가 최적의 칵테일을 찾고 있어요</p>
        <p className="text-ink-muted text-sm">임베딩 분석 중...</p>
      </div>

      {/* Progress bar shimmer */}
      <div className="w-48 h-1 bg-bg-elevated rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
            backgroundSize: "200% 100%",
            animation: "shimmer 1.5s linear infinite",
          }}
        />
      </div>
    </div>
  );
}
