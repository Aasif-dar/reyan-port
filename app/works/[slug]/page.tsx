
import { ProjectPageClient } from "./ProjectPageClient";

async function getProject(slug: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/projects/${slug}`,
    
  );
  if (!res.ok) return null;
  const data = await res.json();
  return data.data;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  return <ProjectPageClient project={project} />;
}















