import Link from "next/link";
import Image from "next/image";
import { db } from "@/lib/db";
import { Calendar, Clock, ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default async function BlogPage() {
  const articles = await db.article.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  // Группировка по категориям
  const categories = [...new Set(articles.map((a) => a.category).filter(Boolean))];

  return (
    <>
      {/* Header */}
      <section className="py-20 bg-gradient-to-b from-primary-50 to-background">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <Badge className="mb-4">Блог</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Полезные статьи о создании ТЗ
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Советы, инструкции и лучшие практики для тех, кто работает с IT-проектами
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-4 py-4 overflow-x-auto">
            <Link
              href="/blog"
              className="px-4 py-2 rounded-full bg-primary-500 text-white text-sm font-medium"
            >
              Все статьи
            </Link>
            {categories.map((category) => (
              <Link
                key={category}
                href={`/blog?category=${category}`}
                className="px-4 py-2 rounded-full border text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          {articles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Статей пока нет</p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, index) => (
                <article
                  key={article.id}
                  className={`group ${
                    index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <Link href={`/blog/${article.slug}`}>
                    <div
                      className={`relative overflow-hidden rounded-2xl bg-gray-100 ${
                        index === 0 ? "aspect-[2/1]" : "aspect-video"
                      }`}
                    >
                      {article.coverImage ? (
                        <Image
                          src={article.coverImage}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
                          <span className="text-6xl">📝</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        {article.category && (
                          <Badge variant="secondary">{article.category}</Badge>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {article.publishedAt && formatDate(article.publishedAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />5 мин
                        </span>
                      </div>

                      <h2
                        className={`mt-2 font-bold group-hover:text-primary-600 transition-colors ${
                          index === 0 ? "text-2xl" : "text-lg"
                        }`}
                      >
                        {article.title}
                      </h2>

                      {article.excerpt && (
                        <p className="mt-2 text-muted-foreground line-clamp-2">
                          {article.excerpt}
                        </p>
                      )}

                      <span className="inline-flex items-center gap-1 mt-4 text-primary-600 font-medium">
                        Читать
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-xl px-4 text-center">
          <h2 className="text-2xl font-bold">Подпишитесь на рассылку</h2>
          <p className="mt-2 text-muted-foreground">
            Получайте полезные статьи и советы раз в неделю
          </p>
          <form className="mt-6 flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-lg border px-4 py-2"
            />
            <button
              type="submit"
              className="rounded-lg bg-primary-500 px-6 py-2 text-white font-medium hover:bg-primary-600"
            >
              Подписаться
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
