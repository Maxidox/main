export type UserRole = "USER" | "ADMIN";

export type SubscriptionPlan = "FREE" | "START" | "PRO" | "AGENCY";

export type SubscriptionStatus = "ACTIVE" | "CANCELED" | "PAST_DUE" | "TRIALING";

export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED" | "REFUNDED";

export type WizardSessionStatus = "IN_PROGRESS" | "COMPLETED" | "ABANDONED";

export type DocumentFormat = "PDF" | "DOCX" | "MD";

export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: UserRole;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
}

export interface WizardTree {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  initialStepId: string;
  steps: WizardStep[];
}

export interface WizardStep {
  id: string;
  type: "question" | "multi-select" | "input" | "slider" | "result";
  title: string;
  description?: string;
  options?: WizardOption[];
  fields?: WizardField[];
  nextStepId?: string;
  minSelections?: number;
  maxSelections?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

export interface WizardOption {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  nextStepId?: string;
  data?: Record<string, unknown>;
}

export interface WizardField {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  required: boolean;
  placeholder?: string;
}

export interface WizardSession {
  id: string;
  userId?: string;
  wizardTreeId: string;
  status: WizardSessionStatus;
  currentStepId: string;
  answers: Record<string, unknown>;
  completedAt?: Date;
}

export interface Document {
  id: string;
  userId: string;
  title: string;
  type: string;
  format: DocumentFormat;
  fileUrl?: string;
  createdAt: Date;
}

export interface PlanLimits {
  documents: number;
  projects: number;
  wizardSessions: number;
}

export const PLAN_LIMITS: Record<SubscriptionPlan, PlanLimits> = {
  FREE: { documents: 3, projects: 1, wizardSessions: 5 },
  START: { documents: 20, projects: 5, wizardSessions: 50 },
  PRO: { documents: -1, projects: -1, wizardSessions: -1 },
  AGENCY: { documents: -1, projects: -1, wizardSessions: -1 },
};

export const PLAN_PRICES: Record<Exclude<SubscriptionPlan, "FREE">, number> = {
  START: 490,
  PRO: 990,
  AGENCY: 2990,
};
