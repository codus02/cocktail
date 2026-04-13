// ─── API Types (Python 백엔드 스키마 반영) ────────────────────────────────────

export interface CocktailResult {
  name: string;
  category: string;
  glass_type: string;
  preparation: string;
  description: string;
  origin: string;
  garnish: string;
  base_spirit: string;
  abv: number;
  sweetness: number;
  sourness: number;
  bitterness: number;
  body: string;
  strength_level: string;
  top_notes: string[];
  mid_notes: string[];
  base_notes: string[];
  flavor_tags: string[];
  situation_tags: string[];
  score: number;
  embedding_score: number;
  hybrid_score: number;
  reasons: string[];
  ingredients: string[];
  explanation: string;
}

export interface RecommendRequest {
  preferred_tags: string[];
  avoid_tags: string[];
  situation: string;
  strength_preference: string;
  base_spirit: string;
  top_n: number;
  use_llm: boolean;
  session_id?: string;
  nl_description: string;
}

export interface RecommendResponse {
  cocktails: CocktailResult[];
  profile_used: Record<string, unknown>;
  session_id?: string;
}

export interface FeedbackRequest {
  session_id: string;
  cocktail_id: string;
  cocktail_name: string;
  overall_rating: number;
  sweetness_rating?: number;
  sourness_rating?: number;
  bitterness_rating?: number;
  aroma_rating?: number;
  free_text: string;
}

export interface FeedbackResponse {
  feedback_id: number;
  updated_profile: Record<string, unknown>;
}

export interface UserProfile {
  session_id: string;
  base_spirit: string;
  preferred_tags: string[];
  avoid_tags: string[];
  situation: string;
  strength_preference: string;
  nl_description: string;
}

// ─── UI State Types ───────────────────────────────────────────────────────────

export type WizardStep =
  | "welcome"
  | "spirit"
  | "flavor"
  | "avoid"
  | "situation"
  | "strength"
  | "description"
  | "loading"
  | "results";

export interface WizardState {
  step: WizardStep;
  sessionId: string | null;
  base_spirit: string;
  preferred_tags: string[];
  avoid_tags: string[];
  situation: string;
  strength_preference: string;
  nl_description: string;
  results: CocktailResult[] | null;
}

// ─── Constants ────────────────────────────────────────────────────────────────

export const SPIRITS = [
  { id: "Gin",     label: "Gin",     emoji: "🌿" },
  { id: "Vodka",   label: "Vodka",   emoji: "❄️" },
  { id: "Rum",     label: "Rum",     emoji: "🌴" },
  { id: "Whisky",  label: "Whisky",  emoji: "🥃" },
  { id: "Tequila", label: "Tequila", emoji: "🌵" },
  { id: "Brandy",  label: "Brandy",  emoji: "🍇" },
  { id: "None",    label: "상관없음",  emoji: "✨" },
] as const;

export const FLAVOR_TAGS = [
  { id: "sweet",    label: "달콤함",   emoji: "🍬" },
  { id: "sour",     label: "새콤함",   emoji: "🍋" },
  { id: "bitter",   label: "쓴맛",    emoji: "☕" },
  { id: "herbal",   label: "허브향",   emoji: "🌱" },
  { id: "fruity",   label: "과일향",   emoji: "🍑" },
  { id: "floral",   label: "꽃향기",   emoji: "🌸" },
  { id: "smoky",    label: "스모키",   emoji: "🔥" },
  { id: "creamy",   label: "크리미",   emoji: "🥛" },
  { id: "spicy",    label: "스파이시",  emoji: "🌶️" },
  { id: "tropical", label: "트로피컬",  emoji: "🥭" },
  { id: "citrus",   label: "시트러스",  emoji: "🍊" },
  { id: "nutty",    label: "고소함",   emoji: "🌰" },
] as const;

export const SITUATIONS = [
  { id: "celebration", label: "축하·파티",  emoji: "🥂" },
  { id: "date",        label: "데이트",    emoji: "💕" },
  { id: "relaxation",  label: "휴식·여유",  emoji: "🌙" },
  { id: "night",       label: "나이트아웃", emoji: "🌃" },
  { id: "afternoon",   label: "오후 한잔",  emoji: "☀️" },
  { id: "work",        label: "비즈니스",   emoji: "🤝" },
] as const;

export const STRENGTHS = [
  { id: "light",  label: "가볍게",  desc: "ABV 10% 이하", emoji: "🌸" },
  { id: "medium", label: "적당히",  desc: "ABV 10-20%",   emoji: "🍹" },
  { id: "strong", label: "강하게",  desc: "ABV 20% 이상", emoji: "🔥" },
] as const;
