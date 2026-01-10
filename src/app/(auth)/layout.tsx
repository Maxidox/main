import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Левая часть - форма */}
      <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">PlayShot</span>
          </Link>
          {children}
        </div>
      </div>

      {/* Правая часть - декоративная */}
      <div className="hidden lg:block relative bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-900" />
        <div className="absolute inset-0 bg-hero-pattern opacity-10" />
        <div className="relative h-full flex flex-col justify-center px-12 text-white">
          <blockquote className="space-y-4">
            <p className="text-2xl font-medium leading-relaxed">
              &ldquo;PlayShot сэкономил нам 2 недели на составлении ТЗ.
              Разработчики сразу поняли, что мы хотим.&rdquo;
            </p>
            <footer className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">
                АК
              </div>
              <div>
                <p className="font-semibold">Алексей Козлов</p>
                <p className="text-white/70">CEO, TechStart</p>
              </div>
            </footer>
          </blockquote>

          <div className="mt-16 grid grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold">10+</p>
              <p className="text-white/70 text-sm mt-1">тысяч ТЗ создано</p>
            </div>
            <div>
              <p className="text-4xl font-bold">15</p>
              <p className="text-white/70 text-sm mt-1">минут в среднем</p>
            </div>
            <div>
              <p className="text-4xl font-bold">98%</p>
              <p className="text-white/70 text-sm mt-1">довольных клиентов</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
