import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContainer } from "@/components/PageContainer";
import { PostCard } from "@/components/PostCard";
import { SectionHeader } from "@/components/SectionHeader";
import { fetchPostBySlug, fetchPosts } from "@/lib/posts-api";

type Params = {
  slug: string;
};

export default async function BlogPost({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = await fetchPosts();
  const related = allPosts.filter((item) => item.slug !== slug).slice(0, 6);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <Header />

      <main className="py-12">
        <PageContainer className="space-y-14">
          <section className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/30 via-slate-900 to-slate-950 shadow-2xl shadow-blue-900/40">
              <Image
                src={post.image}
                alt={post.title}
                width={1200}
                height={640}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-300">Blog</p>
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">
                {post.title}
              </h1>
              <p className="text-base leading-relaxed text-slate-200">{post.excerpt}</p>
            </div>

            <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-blue-900/20">
              {post.content.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-slate-200">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeader
              title="Más artículos"
              ctaLabel="Ver todos"
              ctaHref="/blog"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((item) => (
                <PostCard key={item.id} post={item} variant="compact" />
              ))}
              {related.length === 0 ? (
                <p className="text-sm text-slate-300">Aún no hay artículos relacionados.</p>
              ) : null}
            </div>
          </section>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
