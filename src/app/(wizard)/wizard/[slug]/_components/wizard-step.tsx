"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface WizardStepProps {
  step: {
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
  };
  answer: unknown;
  onAnswer: (answer: unknown, nextStepId?: string) => void;
  onComplete: () => void;
  isSubmitting: boolean;
}

export function WizardStep({
  step,
  answer,
  onAnswer,
  onComplete,
  isSubmitting,
}: WizardStepProps) {
  const [selected, setSelected] = useState<string[]>(
    Array.isArray(answer) ? answer : answer ? [answer as string] : []
  );
  const [formData, setFormData] = useState<Record<string, string>>(
    (answer as Record<string, string>) || {}
  );
  const [sliderValue, setSliderValue] = useState<number>(
    (answer as number) || step.min || 0
  );

  // Question type (single select)
  if (step.type === "question" && step.options) {
    return (
      <div>
        <h2 className="text-2xl font-bold">{step.title}</h2>
        {step.description && (
          <p className="mt-2 text-muted-foreground">{step.description}</p>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {step.options.map((option) => (
            <button
              key={option.id}
              onClick={() => onAnswer({ selected: option.id, ...option.data }, option.nextStepId)}
              className={cn(
                "flex flex-col items-start rounded-xl border-2 p-6 text-left transition-all hover:border-primary-300 hover:shadow-md",
                selected.includes(option.id)
                  ? "border-primary-500 bg-primary-50"
                  : "border-gray-200"
              )}
            >
              {option.icon && (
                <span className="text-3xl mb-3">{getEmoji(option.icon)}</span>
              )}
              <span className="font-semibold">{option.label}</span>
              {option.description && (
                <span className="mt-1 text-sm text-muted-foreground">
                  {option.description}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Multi-select type
  if (step.type === "multi-select" && step.options) {
    const minSelections = step.minSelections || 1;
    const maxSelections = step.maxSelections || step.options.length;

    const toggleOption = (optionId: string) => {
      setSelected((prev) => {
        if (prev.includes(optionId)) {
          return prev.filter((id) => id !== optionId);
        }
        if (prev.length < maxSelections) {
          return [...prev, optionId];
        }
        return prev;
      });
    };

    const canContinue = selected.length >= minSelections;

    return (
      <div>
        <h2 className="text-2xl font-bold">{step.title}</h2>
        {step.description && (
          <p className="mt-2 text-muted-foreground">{step.description}</p>
        )}
        <p className="mt-1 text-sm text-muted-foreground">
          Выберите от {minSelections} до {maxSelections}
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {step.options.map((option) => {
            const isSelected = selected.includes(option.id);
            return (
              <button
                key={option.id}
                onClick={() => toggleOption(option.id)}
                className={cn(
                  "flex items-center gap-3 rounded-lg border-2 p-4 text-left transition-all",
                  isSelected
                    ? "border-primary-500 bg-primary-50"
                    : "border-gray-200 hover:border-gray-300"
                )}
              >
                <div
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-md border-2",
                    isSelected
                      ? "border-primary-500 bg-primary-500"
                      : "border-gray-300"
                  )}
                >
                  {isSelected && <Check className="h-4 w-4 text-white" />}
                </div>
                <span className="font-medium">{option.label}</span>
              </button>
            );
          })}
        </div>

        <Button
          className="mt-8"
          onClick={() => onAnswer({ selected })}
          disabled={!canContinue}
        >
          Продолжить
        </Button>
      </div>
    );
  }

  // Slider type
  if (step.type === "slider") {
    const min = step.min || 0;
    const max = step.max || 100;
    const stepValue = step.step || 1;
    const unit = step.unit || "";

    return (
      <div>
        <h2 className="text-2xl font-bold">{step.title}</h2>
        {step.description && (
          <p className="mt-2 text-muted-foreground">{step.description}</p>
        )}

        <div className="mt-8">
          <div className="text-center mb-6">
            <span className="text-4xl font-bold text-primary-600">
              {sliderValue.toLocaleString("ru-RU")}
            </span>
            <span className="text-xl text-muted-foreground ml-2">{unit}</span>
          </div>

          <input
            type="range"
            min={min}
            max={max}
            step={stepValue}
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
          />

          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            <span>
              {min.toLocaleString("ru-RU")} {unit}
            </span>
            <span>
              {max.toLocaleString("ru-RU")} {unit}
            </span>
          </div>
        </div>

        <Button className="mt-8" onClick={() => onAnswer({ value: sliderValue })}>
          Продолжить
        </Button>
      </div>
    );
  }

  // Input type (form)
  if (step.type === "input" && step.fields) {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onAnswer(formData);
    };

    const isValid = step.fields
      .filter((f) => f.required)
      .every((f) => formData[f.id]?.trim());

    return (
      <div>
        <h2 className="text-2xl font-bold">{step.title}</h2>
        {step.description && (
          <p className="mt-2 text-muted-foreground">{step.description}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {step.fields.map((field) => (
            <div key={field.id} className="space-y-2">
              <Label htmlFor={field.id}>
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </Label>
              {field.type === "textarea" ? (
                <textarea
                  id={field.id}
                  value={formData[field.id] || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.id]: e.target.value })
                  }
                  placeholder={field.placeholder}
                  required={field.required}
                  rows={4}
                  className="w-full rounded-lg border px-3 py-2"
                />
              ) : (
                <Input
                  id={field.id}
                  type={field.type}
                  value={formData[field.id] || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.id]: e.target.value })
                  }
                  placeholder={field.placeholder}
                  required={field.required}
                />
              )}
            </div>
          ))}

          <Button type="submit" disabled={!isValid}>
            Продолжить
          </Button>
        </form>
      </div>
    );
  }

  // Result type
  if (step.type === "result") {
    return (
      <div className="text-center py-8">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 mx-auto">
          <Check className="h-10 w-10" />
        </div>
        <h2 className="mt-6 text-2xl font-bold">{step.title}</h2>
        {step.description && (
          <p className="mt-2 text-muted-foreground">{step.description}</p>
        )}
        <Button className="mt-8" onClick={onComplete} disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Генерация документа...
            </>
          ) : (
            "Получить документ"
          )}
        </Button>
      </div>
    );
  }

  return <div>Неизвестный тип шага: {step.type}</div>;
}

// Helper для эмодзи из icon name
function getEmoji(iconName: string): string {
  const icons: Record<string, string> = {
    ShoppingCart: "🛒",
    Briefcase: "💼",
    Building: "🏢",
    Target: "🎯",
    MessageSquare: "💬",
    Users: "👥",
    Globe: "🌐",
    Smartphone: "📱",
    Bot: "🤖",
  };
  return icons[iconName] || "📋";
}
