"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { submitQuiz } from "@/lib/actions/progress";

export function QuizCard({
  questionId,
  question,
  options,
}: {
  questionId: string;
  question: string;
  type: string;
  options: string[] | null;
}) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ correct: boolean; explanation: string } | null>(null);

  async function handleSubmit() {
    const result = await submitQuiz({ questionId, answer });
    setFeedback(result);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-normal">{question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {options ? (
          <div className="space-y-2">
            {options.map((opt) => (
              <Button
                key={opt}
                variant={answer === opt ? "default" : "outline"}
                className="w-full justify-start text-left"
                onClick={() => setAnswer(opt)}
              >
                {opt}
              </Button>
            ))}
          </div>
        ) : (
          <input
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Your answer"
          />
        )}
        <Button onClick={handleSubmit} disabled={!answer}>
          Submit
        </Button>
        {feedback && (
          <p className={feedback.correct ? "text-green-500" : "text-red-400"}>
            {feedback.correct ? "Correct. " : "Not quite. "}
            {feedback.explanation}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
