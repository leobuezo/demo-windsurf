import Image from "next/image";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContainer } from "@/components/PageContainer";
import { PostCard } from "@/components/PostCard";
import { SectionHeader } from "@/components/SectionHeader";
import { fetchPosts } from "@/lib/posts-api";

export default async function Blog() {
  const posts = await fetchPosts();
  const [featured] = posts;

  if (!featured) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
        <Header />
        <main className="py-12">
          <PageContainer>
            <SectionHeader eyebrow="Posts" title="Últimos artículos" />
            <p className="mt-6 text-sm text-slate-300">Aún no hay artículos publicados.</p>
          </PageContainer>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <Header />

      <main className="space-y-14 py-12">
        <PageContainer>
          <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/30 via-slate-900 to-slate-950 shadow-2xl shadow-blue-900/40">
              <Image
                src="/globe.svg"
                alt="Ilustración destacada"
                width={900}
                height={700}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-300">Blog destacado</p>
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">
                {featured.title}
              </h1>
              <p className="text-base leading-relaxed text-slate-200">
                {featured.excerpt}
              </p>
              <p className="text-base leading-relaxed text-slate-300">
                Explora los detalles, hallazgos y aprendizajes detrás de este proyecto. Cada sección
                está pensada para compartir procesos, decisiones y resultados con transparencia.
              </p>
              <Link
                href={featured.href}
                className="inline-flex w-fit items-center justify-center rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-blue-400"
              >
                Leer más
              </Link>
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeader
              eyebrow="Posts"
              title="Últimos artículos"
              ctaLabel="Ver todos"
              ctaHref="/blog"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} variant="list" />
              ))}
              {posts.length === 0 ? (
                <p className="text-sm text-slate-300">Aún no hay artículos publicados.</p>
              ) : null}
            </div>
          </section>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
