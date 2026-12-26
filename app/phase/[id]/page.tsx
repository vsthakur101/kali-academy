import { notFound } from "next/navigation";
import { getPhase, phases } from "@/lib/content";
import { PhaseView } from "@/components/PhaseView";

export function generateStaticParams() {
  return phases.map((p) => ({ id: p.id }));
}

export default async function PhasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const phase = getPhase(id);
  if (!phase) notFound();
  return <PhaseView phase={phase} />;
}
