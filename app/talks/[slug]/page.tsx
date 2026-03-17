import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContainer } from "@/components/PageContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { TalkCard } from "@/components/TalkCard";
import { fetchTalkBySlug, fetchTalks } from "@/lib/talks-api";

type Params = {
  slug: string;
};

export default async function TalkPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const talk = await fetchTalkBySlug(slug);

  if (!talk) {
    notFound();
  }

  const allTalks = await fetchTalks();
  const related = allTalks.filter((item) => item.slug !== slug);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <Header />

      <main className="py-12">
        <PageContainer className="space-y-14">
          <section className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/30 via-slate-900 to-slate-950 shadow-2xl shadow-blue-900/40">
              <Image
                src={talk.image}
                alt={talk.title}
                width={1200}
                height={640}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
                <span className="rounded-full bg-slate-800 px-3 py-1 font-semibold text-slate-100">{talk.speaker}</span>
                <span className="rounded-full bg-slate-800 px-3 py-1">{talk.date}</span>
                <span className="rounded-full bg-slate-800 px-3 py-1">{talk.duration}</span>
                <div className="flex flex-wrap items-center gap-2">
                  {talk.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-blue-500/20 px-3 py-1 text-blue-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-300">Talk</p>
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">
                {talk.title}
              </h1>
              <p className="text-base leading-relaxed text-slate-200">{talk.summary}</p>
            </div>

            <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-blue-900/20">
              {talk.content.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-slate-200">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {related.length > 0 && (
            <section className="space-y-6">
              <SectionHeader
                title="Más charlas"
                ctaLabel="Ver todas"
                ctaHref="/about#talks"
              />

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {related.map((item) => (
                  <TalkCard key={item.id} talk={item} variant="compact" />
                ))}
                {related.length === 0 ? (
                  <p className="text-sm text-slate-300">Aún no hay charlas relacionadas.</p>
                ) : null}
              </div>
            </section>
          )}
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
