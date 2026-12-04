import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading, CtaLink } from "./primitives";

// Últimas novedades del blog (se publican desde NETGROW).
const BLOG_API = "https://api-crm.goxt.io/api/blog-widget/blg_seENlOEbs58BmiwmIvQBujpz/posts";

type Post = { title: string; slug: string; thumbnail_url: string; tags: string; published_at: string };

async function getPosts(): Promise<Post[]> {
  try {
    // Las miniaturas son URLs firmadas que vencen en 1 h: revalidamos cada 30 min.
    const res = await fetch(BLOG_API, { next: { revalidate: 1800 } });
    if (!res.ok) return [];
    const json = await res.json();
    return (json.data?.posts ?? []).slice(0, 3);
  } catch {
    return [];
  }
}

export async function BlogPreview() {
  const posts = await getPosts();
  if (posts.length === 0) return null;
  return (
    <Section>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Blog"
          title="Novedades del lab"
          lead="Lanzamientos, convocatorias, aprendizajes de los proyectos y todo lo nuevo de GOXT."
        />
        <CtaLink href="/blog" variant="secondary">
          Ver todas las novedades
        </CtaLink>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col gap-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-noche">
              {p.thumbnail_url && (
                <Image
                  src={p.thumbnail_url}
                  alt={p.title}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              )}
            </div>
            <span className="text-sm text-muted-foreground">
              {new Date(p.published_at).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })}
            </span>
            <span className="text-xl font-medium tracking-tight group-hover:underline underline-offset-4">{p.title}</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
