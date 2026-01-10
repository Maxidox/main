import { Metadata } from "next";
import Link from "next/link";

import { RegisterForm } from "./_components/register-form";

export const metadata: Metadata = {
  title: "Регистрация",
  description: "Создайте аккаунт PlayShot",
};

export default function RegisterPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Создать аккаунт</h1>
        <p className="text-muted-foreground mt-2">
          Зарегистрируйтесь, чтобы сохранять ТЗ и отслеживать проекты
        </p>
      </div>

      <RegisterForm />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Уже есть аккаунт?{" "}
        <Link href="/login" className="text-primary-600 hover:text-primary-500 font-medium">
          Войдите
        </Link>
      </p>
    </>
  );
}
