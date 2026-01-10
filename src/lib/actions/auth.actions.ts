"use server";

import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Некорректный email"),
  password: z.string().min(6, "Минимум 6 символов"),
});

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const validated = loginSchema.safeParse({ email, password });
  if (!validated.success) {
    return { error: validated.error.issues[0].message };
  }

  // Note: Actual sign in is handled client-side with next-auth/react signIn
  return { success: true, email, password };
}

export async function loginWithGoogle() {
  // Note: Actual sign in is handled client-side with next-auth/react signIn
  return { provider: "google" };
}

export async function loginWithYandex() {
  // Note: Actual sign in is handled client-side with next-auth/react signIn
  return { provider: "yandex" };
}

export async function logout() {
  // Note: Actual sign out is handled client-side with next-auth/react signOut
  return { success: true };
}
