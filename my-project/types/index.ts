export type Mode = "grammar" | "vocab" | "idiom";

export interface Question {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}