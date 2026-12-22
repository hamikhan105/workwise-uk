import { notFound } from "next/navigation";
import { PLATFORM_TOOLS } from "@/config/site";
import { PhaseStubPage } from "@/components/layout/phase-stub-page";

export default async function ToolStubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = PLATFORM_TOOLS.find((item) => item.slug === slug);

  if (!tool) {
    notFound();
  }

  return (
    <PhaseStubPage
      phase="Phase 2"
      eyebrow={tool.eyebrow}
      title={tool.title}
      description={tool.description}
      plannedItems={[
        ...tool.highlights,
        "Dedicated SEO page with usage instructions & FAQ",
      ]}
    />
  );
}
