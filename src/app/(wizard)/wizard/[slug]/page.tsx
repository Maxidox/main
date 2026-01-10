import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { WizardContainer } from "./_components/wizard-container";

interface WizardPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ session?: string }>;
}

export default async function WizardPage({ params, searchParams }: WizardPageProps) {
  const { slug } = await params;
  const { session: sessionId } = await searchParams;

  const wizardTree = await db.wizardTree.findUnique({
    where: { slug, published: true },
  });

  if (!wizardTree) {
    notFound();
  }

  // Если есть session ID, загружаем её
  let session = null;
  if (sessionId) {
    session = await db.wizardSession.findUnique({
      where: { id: sessionId },
    });
  }

  return (
    <WizardContainer
      wizardTree={wizardTree}
      initialSession={session}
    />
  );
}
