import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { db } from "@/lib/db";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await db.article.findUnique({
    where: { slug },
  });

  if (!article) return { title: "Статья не найдена" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await db.article.findUnique({
    where: { slug, published: true },
  });

  if (!article) {
    notFound();
  }

  // Увеличиваем счётчик просмотров
  await db.article.update({
    where: { id: article.id },
    data: { views: { increment: 1 } },
  });

  // Похожие статьи
  const relatedArticles = await db.article.findMany({
    where: {
      published: true,
      category: article.category,
      id: { not: article.id },
    },
    take: 3,
  });

  return (
    <>
      {/* Header */}
      <section className="py-12 bg-gradient-to-b from-primary-50 to-background">
        <div className="mx-auto max-w-4xl px-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Назад к блогу
          </Link>

          <div className="flex items-center gap-3 mb-4">
            {article.category && (
              <Badge>{article.category}</Badge>
            )}
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              {article.publishedAt && formatDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />5 мин чтения
            </span>
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-4 text-xl text-muted-foreground">
              {article.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Cover Image */}
      {article.coverImage && (
        <div className="mx-auto max-w-5xl px-4 -mt-4">
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4">
          <article className="prose prose-lg max-w-none">
            {/* Рендерим Markdown контент */}
            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(article.content) }} />
          </article>

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="mt-8 pt-8 border-t">
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Share */}
          <div className="mt-8 pt-8 border-t">
            <p className="font-medium mb-4">Поделиться статьёй</p>
            <div className="flex gap-3">
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-2xl bg-primary-50 p-8 text-center">
            <h3 className="text-xl font-bold">Готовы создать своё ТЗ?</h3>
            <p className="mt-2 text-muted-foreground">
              Попробуйте PlayShot бесплатно
            </p>
            <Button className="mt-4" asChild>
              <Link href="/wizard/website">Создать ТЗ</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-2xl font-bold mb-8">Похожие статьи</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {relatedArticles.map((related) => (
                <Link key={related.id} href={`/blog/${related.slug}`}>
                  <article className="group">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100">
                      {related.coverImage ? (
                        <Image
                          src={related.coverImage}
                          alt={related.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
                          <span className="text-4xl">📝</span>
                        </div>
                      )}
                    </div>
                    <h3 className="mt-4 font-semibold group-hover:text-primary-600">
                      {related.title}
                    </h3>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

// Простой рендер Markdown в HTML
function renderMarkdown(content: string): string {
  return content
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/\n/gim, '<br>');
}
