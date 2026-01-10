import { Mail, MessageCircle, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ContactsPage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-b from-primary-50 to-background">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <Badge className="mb-4">Контакты</Badge>
          <h1 className="text-4xl font-bold">Свяжитесь с нами</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Мы всегда рады помочь! Выберите удобный способ связи
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Контактная информация</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                    <Mail className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-muted-foreground">hello@playshot.ru</p>
                    <p className="text-muted-foreground">support@playshot.ru</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                    <MessageCircle className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Telegram</h3>
                    <p className="text-muted-foreground">@playshot_support</p>
                    <p className="text-sm text-muted-foreground">
                      Отвечаем в течение часа
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                    <Phone className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Телефон</h3>
                    <p className="text-muted-foreground">+7 (999) 123-45-67</p>
                    <p className="text-sm text-muted-foreground">
                      Пн-Пт 10:00-19:00 МСК
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                    <MapPin className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Адрес</h3>
                    <p className="text-muted-foreground">
                      Россия, Москва
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-gray-50">
                <h3 className="font-semibold mb-2">Время ответа</h3>
                <p className="text-muted-foreground text-sm">
                  Email — до 24 часов<br />
                  Telegram — до 1 часа в рабочее время<br />
                  Для пользователей PRO и выше — приоритетная поддержка
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border bg-white p-8">
              <h2 className="text-2xl font-bold mb-6">Напишите нам</h2>

              <form className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Имя</Label>
                    <Input id="name" placeholder="Ваше имя" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Тема</Label>
                  <Input id="subject" placeholder="Тема обращения" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Сообщение</Label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Ваше сообщение..."
                    className="w-full rounded-lg border px-3 py-2 resize-none"
                  />
                </div>

                <Button type="submit" className="w-full">
                  Отправить
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
