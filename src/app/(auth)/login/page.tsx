import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { LoginForm } from "./_components/login-form";

export const metadata: Metadata = {
  title: "Вход",
  description: "Войдите в свой аккаунт PlayShot",
};

export default function LoginPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Вход в аккаунт</h1>
        <p className="text-muted-foreground mt-2">
          Введите email и пароль для входа
        </p>
      </div>

      <Suspense fallback={<div>Загрузка...</div>}>
        <LoginForm />
      </Suspense>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Нет аккаунта?{" "}
        <Link href="/register" className="text-primary-600 hover:text-primary-500 font-medium">
          Зарегистрируйтесь
        </Link>
      </p>
    </>
  );
}
