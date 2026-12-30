import { notFound, redirect } from "next/navigation";

export const instant = false;

type PageProps = { params: Promise<{ slug: string }> };

export default async function LegacyVehicleRoute({ params }: PageProps) {
  const { slug } = await params;
  if (slug === "2025-tesla-model-3") notFound();
  const canonicalSlug = slug === "tesla-model-y-l" ? "2026-tesla-model-y-l" : slug;
  redirect(`/us/cars/${encodeURIComponent(canonicalSlug)}`);
}
