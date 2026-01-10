"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function NotificationsForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState({
    emailNewDocument: true,
    emailSubscription: true,
    emailNews: false,
    emailTips: true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      await fetch("/api/v1/user/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Новые документы</Label>
            <p className="text-sm text-muted-foreground">
              Уведомления о готовых документах
            </p>
          </div>
          <Switch
            checked={settings.emailNewDocument}
            onCheckedChange={(checked) =>
              setSettings({ ...settings, emailNewDocument: checked })
            }
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label>Подписка</Label>
            <p className="text-sm text-muted-foreground">
              Напоминания о продлении подписки
            </p>
          </div>
          <Switch
            checked={settings.emailSubscription}
            onCheckedChange={(checked) =>
              setSettings({ ...settings, emailSubscription: checked })
            }
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label>Новости</Label>
            <p className="text-sm text-muted-foreground">
              Новости и обновления сервиса
            </p>
          </div>
          <Switch
            checked={settings.emailNews}
            onCheckedChange={(checked) =>
              setSettings({ ...settings, emailNews: checked })
            }
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label>Советы</Label>
            <p className="text-sm text-muted-foreground">
              Полезные советы по созданию ТЗ
            </p>
          </div>
          <Switch
            checked={settings.emailTips}
            onCheckedChange={(checked) =>
              setSettings({ ...settings, emailTips: checked })
            }
          />
        </div>
      </div>

      <Button type="submit" disabled={isLoading}>
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Сохранить
      </Button>
    </form>
  );
}
