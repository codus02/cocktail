import type {
  RecommendRequest,
  RecommendResponse,
  FeedbackRequest,
  FeedbackResponse,
  UserProfile,
} from "./types";

// Next.js rewrite가 /api/* → 백엔드로 프록시하므로 상대경로 사용
const BASE = "";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(`API ${path} → ${res.status}: ${text}`);
  }
  return res.json() as Promise<T>;
}

// ─── Session ─────────────────────────────────────────────────────────────────

export async function createSession(): Promise<string> {
  const data = await request<{ session_id: string }>("/api/session", {
    method: "POST",
  });
  return data.session_id;
}

export async function getProfile(sessionId: string): Promise<UserProfile> {
  return request<UserProfile>(`/api/session/${sessionId}/profile`);
}

// ─── Recommend ────────────────────────────────────────────────────────────────

export async function recommend(
  payload: RecommendRequest
): Promise<RecommendResponse> {
  return request<RecommendResponse>("/api/recommend", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// ─── Feedback ─────────────────────────────────────────────────────────────────

export async function submitFeedback(
  payload: FeedbackRequest
): Promise<FeedbackResponse> {
  return request<FeedbackResponse>("/api/feedback", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getFeedbackSummary(sessionId: string) {
  return request(`/api/feedback/${sessionId}/summary`);
}

// ─── Health ───────────────────────────────────────────────────────────────────

export async function healthCheck() {
  return request<{ status: string; engine: string }>("/api/health");
}
