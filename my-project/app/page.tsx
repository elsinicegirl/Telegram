"use client";

import Header from "@/components/Header";
import ModeSelector from "@/components/ModeSelector";
import QuestionCard from "@/components/QuestionCard";
import ScoreBar from "@/components/ScoreBar";
import { useQuiz } from "@/hooks/useQuiz";
import { useEffect, useState } from "react";

export default function Page() {
  const [user, setUser] = useState<any>(null);
useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      setUser(tg.initDataUnsafe?.user);
    }
  }, []);

  const {
    mode,
    currentQ,
    score,
    correct,
    wrong,
    answered,
    startMode,
    loadQuestion,
    answerQuestion,
    resetScore,
    goBack,
  } = useQuiz();

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <Header />
 {user ? (
          <div>
            <h1 className="text-xl font-bold">
              Welcome {user.first_name}
            </h1>
          </div>
        ) : (
          <p></p>
        )}
    
        {!mode && <ModeSelector onSelect={startMode} />}

        {mode && (
  <>
    {/* ✅ NEW BACK BUTTON */}
    <button
      onClick={goBack}
      className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition w-fit"
    >
      ← Back
    </button>
            <ScoreBar score={score} correct={correct} wrong={wrong} onReset={resetScore} />

            {currentQ && (
              <>
                <QuestionCard
                  question={currentQ}
                  onAnswer={answerQuestion}
                  answered={answered}
                />

                {answered && (
                  <button
                    onClick={() => loadQuestion(mode)}
                    className="w-full bg-yellow-500 text-black p-3 rounded-xl"
                  >
                    Next Question →
                  </button>
                )}
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}