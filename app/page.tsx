import Image from "next/image";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContainer } from "@/components/PageContainer";
import { CTAButton } from "@/components/CTAButton";
import { PostCard } from "@/components/PostCard";
import { SectionHeader } from "@/components/SectionHeader";
import { fetchPosts } from "@/lib/posts-api";

export default async function Home() {
  const posts = await fetchPosts();
  const [featured, ...restPosts] = posts;

  if (!featured) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
        <Header />
        <main className="py-12">
          <PageContainer>
            <SectionHeader eyebrow="Blog" title="Ideas, notas y experimentos" />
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

      <main className="space-y-16 py-12">
        <PageContainer>
          <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/30 via-slate-900 to-slate-950 shadow-2xl shadow-blue-900/40">
              <Image
                src="/next.svg"
                alt="Retrato o imagen representativa"
                width={800}
                height={600}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-300">
                About me
              </p>
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">
                Construyo productos digitales con intención
              </h1>
              <p className="text-base leading-relaxed text-slate-200">
                Soy un desarrollador enfocado en crear experiencias claras y efectivas. Me apasiona
                combinar un diseño intencional con código mantenible para lanzar productos que la gente
                realmente quiera usar.
              </p>
              <p className="text-base leading-relaxed text-slate-300">
                Aquí comparto aprendizajes, experimentos y procesos. Siempre estoy iterando, aprendiendo
                y buscando nuevas formas de construir mejor.
              </p>
              <CTAButton href="/about">Ver más</CTAButton>
            </div>
          </section>

          <section className="space-y-8">
            <SectionHeader
              eyebrow="Blog"
              title="Ideas, notas y experimentos"
              ctaLabel="Ver todos"
              ctaHref="/blog"
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <article className="flex h-full flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-blue-900/20">
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
                    Destacado
                  </p>
                  <h3 className="text-2xl font-semibold text-slate-50">{featured.title}</h3>
                  <p className="text-base leading-relaxed text-slate-200">{featured.excerpt}</p>
                </div>
                <CTAButton href={featured.href}>Leer más</CTAButton>
              </article>

              <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-blue-900/20">
                {restPosts.slice(0, 3).map((post) => (
                  <PostCard key={post.id} post={post} variant="compact" />
                ))}
                {restPosts.length === 0 ? (
                  <p className="text-sm text-slate-300">Aún no hay más artículos publicados.</p>
                ) : null}
              </div>
            </div>
          </section>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
