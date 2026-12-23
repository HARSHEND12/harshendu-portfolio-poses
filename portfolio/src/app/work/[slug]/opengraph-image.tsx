import { getProject, projects, site } from '@/content/site';
import { OG_SIZE, renderOg } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Project by Harshendu Giri';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return renderOg(p?.title ?? site.name, `A project by ${site.name}`);
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
