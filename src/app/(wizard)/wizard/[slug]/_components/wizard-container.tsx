"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { WizardStep } from "./wizard-step";
import type { WizardTree, WizardSession } from "@prisma/client";

interface WizardContainerProps {
  wizardTree: WizardTree;
  initialSession: WizardSession | null;
}

interface WizardStepData {
  id: string;
  type: string;
  title: string;
  description?: string;
  options?: Array<{
    id: string;
    label: string;
    description?: string;
    icon?: string;
    nextStepId?: string;
    data?: Record<string, unknown>;
  }>;
  fields?: Array<{
    id: string;
    label: string;
    type: string;
    required: boolean;
    placeholder?: string;
  }>;
  nextStepId?: string;
  minSelections?: number;
  maxSelections?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

export function WizardContainer({
  wizardTree,
  initialSession,
}: WizardContainerProps) {
  const router = useRouter();
  const content = wizardTree.content as unknown as { initialStepId: string; steps: WizardStepData[] };

  const [sessionId, setSessionId] = useState<string | null>(initialSession?.id || null);
  const [currentStepId, setCurrentStepId] = useState(
    initialSession?.currentStepId || content.initialStepId
  );
  const [answers, setAnswers] = useState<Record<string, unknown>>(
    (initialSession?.answers as Record<string, unknown>) || {}
  );
  const [history, setHistory] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentStep = content.steps.find((s) => s.id === currentStepId);
  const totalSteps = content.steps.length;
  const completedSteps = Object.keys(answers).length;
  const progress = Math.min((completedSteps / totalSteps) * 100, 100);

  // Создание сессии при первом ответе
  async function createOrUpdateSession(newAnswers: Record<string, unknown>, stepId: string) {
    setIsLoading(true);
    try {
      const res = await fetch("/api/v1/wizard/session", {
        method: sessionId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: sessionId,
          wizardTreeId: wizardTree.id,
          currentStepId: stepId,
          answers: newAnswers,
        }),
      });

      const data = await res.json();
      if (!sessionId) {
        setSessionId(data.id);
      }
    } finally {
      setIsLoading(false);
    }
  }

  function handleAnswer(stepId: string, answer: unknown, nextStepId?: string) {
    const newAnswers = { ...answers, [stepId]: answer };
    setAnswers(newAnswers);
    setHistory([...history, currentStepId]);

    // Определяем следующий шаг
    const next = nextStepId || currentStep?.nextStepId;

    if (next) {
      setCurrentStepId(next);
      createOrUpdateSession(newAnswers, next);
    }
  }

  function handleBack() {
    if (history.length > 0) {
      const previousStepId = history[history.length - 1];
      setHistory(history.slice(0, -1));
      setCurrentStepId(previousStepId);
    }
  }

  async function handleComplete() {
    setIsSubmitting(true);
    try {
      // Завершаем сессию
      await fetch("/api/v1/wizard/session", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: sessionId,
          status: "COMPLETED",
          completedAt: new Date().toISOString(),
        }),
      });

      // Генерируем документ
      const docRes = await fetch("/api/v1/documents/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wizardSessionId: sessionId,
          type: "tz",
          format: "PDF",
        }),
      });

      const doc = await docRes.json();

      // Перенаправляем на документ
      router.push(`/dashboard/documents/${doc.id}`);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!currentStep) {
    return <div>Шаг не найден</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-semibold">{wizardTree.name}</h1>
            <span className="text-sm text-muted-foreground">
              {completedSteps + 1} / {totalSteps}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStepId}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <WizardStep
              step={currentStep}
              answer={answers[currentStepId]}
              onAnswer={(answer, nextStepId) =>
                handleAnswer(currentStepId, answer, nextStepId)
              }
              onComplete={handleComplete}
              isSubmitting={isSubmitting}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={history.length === 0 || isLoading}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Назад
          </Button>

          {isLoading && (
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          )}
        </div>
      </main>
    </div>
  );
}
