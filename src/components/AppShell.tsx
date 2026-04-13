"use client";

import { useEffect, useState } from "react";
import StepWizard from "./StepWizard";
import { createSession } from "@/lib/api";

const SESSION_KEY = "spiritly_session_id";

export default function AppShell() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function init() {
      // 로컬스토리지에서 세션 복원 시도
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) {
        setSessionId(stored);
        setReady(true);
        return;
      }
      // 새 세션 생성
      try {
        const sid = await createSession();
        localStorage.setItem(SESSION_KEY, sid);
        setSessionId(sid);
      } catch (e) {
        console.warn("세션 생성 실패 (백엔드 연결 확인):", e);
        // 세션 없이도 동작 (session_id = null)
      } finally {
        setReady(true);
      }
    }
    init();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 border-b border-ink-faint/10 bg-bg/80 backdrop-blur-xl">
        <span className="text-gold font-bold tracking-widest text-sm">SPIRITLY</span>
        {sessionId && (
          <span className="text-[10px] text-ink-faint font-mono">
            SID: {sessionId.slice(0, 8)}
          </span>
        )}
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-start pt-20 pb-16 px-4">
        {ready ? (
          <StepWizard initialSessionId={sessionId} />
        ) : (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-[11px] text-ink-faint border-t border-ink-faint/10">
        SPIRITLY · AI Cocktail Recommendation · v3 Hybrid Engine
      </footer>
    </div>
  );
}
