"use client";

import { useState } from "react";
import { Mode, Question } from "@/types";
import { questions } from "@/data/question";

export function useQuiz() {
  const [mode, setMode] = useState<Mode | null>(null);
  const [currentQ, setCurrentQ] = useState<Question | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [answered, setAnswered] = useState(false);

  const shuffle = (q: Question): Question => {
    const indexed = q.options.map((o, i) => ({ text: o, i }));
    indexed.sort(() => Math.random() - 0.5);
    const answer = indexed.findIndex(x => x.i === q.answer);
    return {
      ...q,
      options: indexed.map(x => x.text),
      answer,
    };
  };

  const loadQuestion = (selectedMode: Mode) => {
    const pool = questions[selectedMode];
    const random = pool[Math.floor(Math.random() * pool.length)];
    setCurrentQ(shuffle(random));
    setAnswered(false);
  };

  const startMode = (m: Mode) => {
    setMode(m);
    loadQuestion(m);
  };
  const resetScore = () => {
  setScore(0);
  setCorrect(0);
  setWrong(0);
};
const goBack = () => {
  setMode(null);
  setCurrentQ(null);
};

  const answerQuestion = (idx: number) => {
    if (!currentQ || answered) return;

    setAnswered(true);

    if (idx === currentQ.answer) {
      setScore(s => s + 10);
      setCorrect(c => c + 1);
    } else {
      setWrong(w => w + 1);
    }
  };

  return {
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
  };
}