import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { SessionProvider } from "@/components/providers/session-provider";
import "@/styles/globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "PlayShot — Генератор ТЗ для IT-проектов",
    template: "%s | PlayShot",
  },
  description:
    "Создавайте профессиональные технические задания для сайтов, приложений и ботов за 10 минут.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
