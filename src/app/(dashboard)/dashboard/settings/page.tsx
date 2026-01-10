import { Metadata } from "next";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { User, Lock, Bell } from "lucide-react";

import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { ProfileForm } from "./_components/profile-form";
import { PasswordForm } from "./_components/password-form";
import { NotificationsForm } from "./_components/notifications-form";

export const metadata: Metadata = {
  title: "Настройки",
};

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) return null;

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
    },
  });

  if (!user) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Настройки"
        description="Управление профилем и предпочтениями"
      />

      <div className="grid gap-6">
        {/* Profile */}
        <Card>
          <div className="flex items-center gap-3 p-6 border-b">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
              <User className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <h2 className="font-semibold">Профиль</h2>
              <p className="text-sm text-muted-foreground">
                Основная информация о вас
              </p>
            </div>
          </div>
          <CardContent className="pt-6">
            <ProfileForm user={user} />
          </CardContent>
        </Card>

        {/* Password */}
        <Card>
          <div className="flex items-center gap-3 p-6 border-b">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
              <Lock className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <h2 className="font-semibold">Безопасность</h2>
              <p className="text-sm text-muted-foreground">
                Изменение пароля
              </p>
            </div>
          </div>
          <CardContent className="pt-6">
            <PasswordForm />
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="flex items-center gap-3 p-6 border-b">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
              <Bell className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <h2 className="font-semibold">Уведомления</h2>
              <p className="text-sm text-muted-foreground">
                Настройка email-уведомлений
              </p>
            </div>
          </div>
          <CardContent className="pt-6">
            <NotificationsForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
