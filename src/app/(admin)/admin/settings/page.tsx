import { Metadata } from "next";
import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SiteSettingsForm } from "./_components/site-settings-form";

export const metadata: Metadata = {
  title: "Настройки — Админ",
};

async function getSettings() {
  const settings = await db.setting.findMany();
  return settings.reduce((acc, s) => {
    acc[s.key] = s.value;
    return acc;
  }, {} as Record<string, unknown>);
}

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Настройки</h1>
        <p className="text-muted-foreground">Общие настройки системы</p>
      </div>

      {/* Site Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Сайт</CardTitle>
        </CardHeader>
        <CardContent>
          <SiteSettingsForm settings={(settings.site as Record<string, string>) || {}} />
        </CardContent>
      </Card>
    </div>
  );
}
