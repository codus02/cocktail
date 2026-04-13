"use client";

import { useState, useCallback } from "react";
import ChipSelector from "./ChipSelector";
import CocktailCard from "./CocktailCard";
import FeedbackModal from "./FeedbackModal";
import LoadingSpinner from "./LoadingSpinner";
import {
  SPIRITS,
  FLAVOR_TAGS,
  SITUATIONS,
  STRENGTHS,
  type WizardStep,
  type WizardState,
  type CocktailResult,
} from "@/lib/types";
import { recommend } from "@/lib/api";

const TOTAL_STEPS = 5; // spirit → flavor → avoid → situation → strength → desc → results

interface StepProps {
  state: WizardState;
  dispatch: (update: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
}

// ─── Step Components ──────────────────────────────────────────────────────────

function StepSpirit({ state, dispatch, onNext }: StepProps) {
  const toggle = (id: string) => dispatch({ base_spirit: id });
  return (
    <StepLayout
      step={1}
      title="어떤 베이스를 선호하세요?"
      subtitle="칵테일의 기본이 되는 술을 선택해주세요"
      onNext={onNext}
      canNext={true}
    >
      <ChipSelector
        items={SPIRITS}
        selected={[state.base_spirit]}
        onToggle={toggle}
        single
        size="lg"
      />
    </StepLayout>
  );
}

function StepFlavor({ state, dispatch, onNext, onBack }: StepProps) {
  const toggle = (id: string) => {
    const tags = state.preferred_tags.includes(id)
      ? state.preferred_tags.filter((t) => t !== id)
      : [...state.preferred_tags, id];
    dispatch({ preferred_tags: tags });
  };
  return (
    <StepLayout
      step={2}
      title="좋아하는 풍미를 골라주세요"
      subtitle="여러 개 선택 가능해요"
      onNext={onNext}
      onBack={onBack}
      canNext={true}
    >
      <ChipSelector
        items={FLAVOR_TAGS}
        selected={state.preferred_tags}
        onToggle={toggle}
      />
    </StepLayout>
  );
}

function StepAvoid({ state, dispatch, onNext, onBack }: StepProps) {
  const toggle = (id: string) => {
    const tags = state.avoid_tags.includes(id)
      ? state.avoid_tags.filter((t) => t !== id)
      : [...state.avoid_tags, id];
    dispatch({ avoid_tags: tags });
  };
  return (
    <StepLayout
      step={3}
      title="피하고 싶은 풍미가 있나요?"
      subtitle="선택하지 않아도 괜찮아요"
      onNext={onNext}
      onBack={onBack}
      canNext={true}
    >
      <ChipSelector
        items={FLAVOR_TAGS}
        selected={state.avoid_tags}
        onToggle={toggle}
      />
    </StepLayout>
  );
}

function StepSituation({ state, dispatch, onNext, onBack }: StepProps) {
  const toggle = (id: string) => dispatch({ situation: id });
  return (
    <StepLayout
      step={4}
      title="어떤 자리인가요?"
      subtitle="상황에 맞는 칵테일을 찾아드릴게요"
      onNext={onNext}
      onBack={onBack}
      canNext={true}
    >
      <ChipSelector
        items={SITUATIONS}
        selected={[state.situation]}
        onToggle={toggle}
        single
        size="lg"
      />
    </StepLayout>
  );
}

function StepStrength({ state, dispatch, onNext, onBack }: StepProps) {
  const toggle = (id: string) => dispatch({ strength_preference: id });
  return (
    <StepLayout
      step={5}
      title="도수 강도는요?"
      subtitle="취향에 맞게 선택해주세요"
      onNext={onNext}
      onBack={onBack}
      canNext={true}
    >
      <ChipSelector
        items={STRENGTHS}
        selected={[state.strength_preference]}
        onToggle={toggle}
        single
        size="lg"
      />
    </StepLayout>
  );
}

function StepDescription({ state, dispatch, onNext, onBack }: StepProps) {
  return (
    <StepLayout
      step={0} // 0 = 추가 스텝 (진행바 제외)
      title="더 설명해주실 게 있나요?"
      subtitle="예: '달콤하지만 너무 달지 않고 상큼한 것', '기분 전환되는 뭔가' (선택사항)"
      onNext={onNext}
      onBack={onBack}
      canNext={true}
      nextLabel="✨ 추천 받기"
    >
      <textarea
        value={state.nl_description}
        onChange={(e) => dispatch({ nl_description: e.target.value })}
        placeholder="자유롭게 원하는 칵테일을 묘사해주세요..."
        rows={5}
        className="w-full px-4 py-4 bg-bg-elevated border border-ink-faint/20 rounded-xl text-ink placeholder-ink-faint/50 resize-none focus:outline-none focus:border-gold/40 transition-colors text-sm leading-relaxed"
      />
    </StepLayout>
  );
}

// ─── Generic Step Layout ──────────────────────────────────────────────────────

interface StepLayoutProps {
  step: number;
  title: string;
  subtitle: string;
  onNext: () => void;
  onBack?: () => void;
  canNext: boolean;
  nextLabel?: string;
  children: React.ReactNode;
}

function StepLayout({
  step,
  title,
  subtitle,
  onNext,
  onBack,
  canNext,
  nextLabel = "다음",
  children,
}: StepLayoutProps) {
  return (
    <div className="animate-slide-up space-y-6">
      {/* Progress */}
      {step > 0 && (
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-ink-faint">
            <span>STEP {step} / {TOTAL_STEPS}</span>
            <span>{Math.round((step / TOTAL_STEPS) * 100)}%</span>
          </div>
          <div className="h-1 bg-bg-elevated rounded-full overflow-hidden">
            <div
              className="h-full bg-gold rounded-full transition-all duration-500"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-ink">{title}</h2>
        <p className="text-ink-muted text-sm mt-1.5">{subtitle}</p>
      </div>

      {/* Content */}
      <div>{children}</div>

      {/* Navigation */}
      <div className="flex gap-3 pt-2">
        {onBack && (
          <button
            onClick={onBack}
            className="flex-1 py-3 rounded-xl border border-ink-faint/20 text-ink-muted text-sm font-medium hover:border-ink-muted hover:text-ink transition-all"
          >
            ← 이전
          </button>
        )}
        <button
          onClick={onNext}
          disabled={!canNext}
          className={[
            "flex-[2] py-3 rounded-xl text-sm font-semibold transition-all duration-200",
            canNext
              ? "bg-gold text-bg hover:bg-gold-light shadow-[0_0_24px_rgba(201,168,76,0.25)] hover:shadow-[0_0_32px_rgba(201,168,76,0.4)]"
              : "bg-ink-faint/20 text-ink-faint cursor-not-allowed",
          ].join(" ")}
        >
          {nextLabel}
        </button>
      </div>
    </div>
  );
}

// ─── Results View ──────────────────────────────────────────────────────────────

interface ResultsViewProps {
  results: CocktailResult[];
  sessionId: string | null;
  onRestart: () => void;
  onRetry: () => void;
}

function ResultsView({ results, sessionId, onRestart, onRetry }: ResultsViewProps) {
  const [feedbackTarget, setFeedbackTarget] = useState<CocktailResult | null>(null);
  const [feedbackDone, setFeedbackDone] = useState<Set<string>>(new Set());

  const handleFeedbackDone = (name: string) => {
    setFeedbackDone((prev) => new Set(prev).add(name));
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-ink">추천 결과</h2>
          <p className="text-ink-muted text-sm mt-1">
            {results.length}개의 칵테일을 찾았어요
          </p>
        </div>
        <button
          onClick={onRetry}
          className="text-xs px-3 py-1.5 rounded-lg border border-ink-faint/20 text-ink-muted hover:border-gold/30 hover:text-gold transition-all"
        >
          🔄 다시 추천
        </button>
      </div>

      <div className="space-y-4">
        {results.map((c, i) => (
          <CocktailCard
            key={c.name}
            cocktail={c}
            rank={i + 1}
            sessionId={sessionId}
            onFeedback={sessionId && !feedbackDone.has(c.name) ? setFeedbackTarget : undefined}
          />
        ))}
      </div>

      <button
        onClick={onRestart}
        className="w-full py-3 rounded-xl border border-ink-faint/20 text-ink-muted text-sm hover:border-gold/30 hover:text-gold transition-all"
      >
        ↩ 처음부터 다시
      </button>

      {feedbackTarget && sessionId && (
        <FeedbackModal
          cocktail={feedbackTarget}
          sessionId={sessionId}
          onClose={() => setFeedbackTarget(null)}
          onSubmitted={() => handleFeedbackDone(feedbackTarget!.name)}
        />
      )}
    </div>
  );
}

// ─── Welcome Screen ───────────────────────────────────────────────────────────

function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center text-center space-y-8 py-10 animate-fade-in">
      <div className="relative">
        <div className="absolute inset-0 rounded-full blur-2xl bg-gold/20 scale-150 animate-pulse" />
        <div className="relative text-7xl animate-pulse-gold">🍸</div>
      </div>

      <div className="space-y-3">
        <h1 className="text-4xl font-bold text-ink tracking-tight">
          <span className="text-gold">SPIRITLY</span>
        </h1>
        <p className="text-ink-muted text-base max-w-xs leading-relaxed">
          AI가 당신의 취향을 분석해 완벽한 칵테일을 추천해드려요
        </p>
      </div>

      <div className="flex flex-col gap-2 text-xs text-ink-faint">
        <div className="flex items-center gap-2">
          <span className="text-gold">✦</span>
          <span>임베딩 + 룰 기반 하이브리드 AI</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gold">✦</span>
          <span>피드백으로 취향을 계속 학습</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gold">✦</span>
          <span>100+ 클래식 & 모던 칵테일 DB</span>
        </div>
      </div>

      <button
        onClick={onStart}
        className="px-10 py-4 bg-gold text-bg text-base font-bold rounded-2xl hover:bg-gold-light transition-all duration-200 shadow-[0_0_32px_rgba(201,168,76,0.4)] hover:shadow-[0_0_48px_rgba(201,168,76,0.6)] active:scale-95"
      >
        취향 분석 시작하기 →
      </button>
    </div>
  );
}

// ─── Main Wizard ──────────────────────────────────────────────────────────────

const INITIAL_STATE: WizardState = {
  step: "welcome",
  sessionId: null,
  base_spirit: "None",
  preferred_tags: [],
  avoid_tags: [],
  situation: "None",
  strength_preference: "None",
  nl_description: "",
  results: null,
};

const STEP_ORDER: WizardStep[] = [
  "welcome",
  "spirit",
  "flavor",
  "avoid",
  "situation",
  "strength",
  "description",
  "loading",
  "results",
];

export default function StepWizard({ initialSessionId }: { initialSessionId: string | null }) {
  const [state, setState] = useState<WizardState>({
    ...INITIAL_STATE,
    sessionId: initialSessionId,
  });
  const [error, setError] = useState<string | null>(null);

  const dispatch = useCallback((update: Partial<WizardState>) => {
    setState((prev) => ({ ...prev, ...update }));
  }, []);

  const goToStep = useCallback((step: WizardStep) => {
    dispatch({ step });
  }, [dispatch]);

  const goNext = useCallback(() => {
    const idx = STEP_ORDER.indexOf(state.step);
    if (idx < STEP_ORDER.length - 1) {
      dispatch({ step: STEP_ORDER[idx + 1] });
    }
  }, [state.step, dispatch]);

  const goBack = useCallback(() => {
    const idx = STEP_ORDER.indexOf(state.step);
    if (idx > 0) {
      dispatch({ step: STEP_ORDER[idx - 1] });
    }
  }, [state.step, dispatch]);

  const handleRecommend = useCallback(async () => {
    goToStep("loading");
    setError(null);
    try {
      const res = await recommend({
        preferred_tags: state.preferred_tags,
        avoid_tags: state.avoid_tags,
        situation: state.situation,
        strength_preference: state.strength_preference,
        base_spirit: state.base_spirit,
        top_n: 3,
        use_llm: false,
        session_id: state.sessionId ?? undefined,
        nl_description: state.nl_description,
      });
      dispatch({ results: res.cocktails, step: "results" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "추천 오류가 발생했어요");
      goToStep("description");
    }
  }, [state, dispatch, goToStep]);

  const handleDescriptionNext = useCallback(() => {
    handleRecommend();
  }, [handleRecommend]);

  const handleRestart = () => setState({ ...INITIAL_STATE, sessionId: state.sessionId });

  const stepProps: StepProps = {
    state,
    dispatch,
    onNext: goNext,
    onBack: goBack,
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {error && (
        <div className="mb-4 px-4 py-3 bg-red-900/30 border border-red-500/30 rounded-xl text-sm text-red-300">
          ⚠ {error}
        </div>
      )}

      {state.step === "welcome" && <WelcomeScreen onStart={goNext} />}
      {state.step === "spirit" && <StepSpirit {...stepProps} />}
      {state.step === "flavor" && <StepFlavor {...stepProps} />}
      {state.step === "avoid" && <StepAvoid {...stepProps} />}
      {state.step === "situation" && <StepSituation {...stepProps} />}
      {state.step === "strength" && <StepStrength {...stepProps} />}
      {state.step === "description" && (
        <StepDescription
          {...stepProps}
          onNext={handleDescriptionNext}
        />
      )}
      {state.step === "loading" && <LoadingSpinner />}
      {state.step === "results" && state.results && (
        <ResultsView
          results={state.results}
          sessionId={state.sessionId}
          onRestart={handleRestart}
          onRetry={handleRecommend}
        />
      )}
    </div>
  );
}
