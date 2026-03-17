import Image from "next/image";

import { CTAButton } from "@/components/CTAButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContainer } from "@/components/PageContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { TalkCard } from "@/components/TalkCard";
import { fetchTalks } from "@/lib/talks-api";

export default async function Talks() {
  const talks = await fetchTalks();
  const hasTalks = talks.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <Header />

      <main className="space-y-14 py-12">
        <PageContainer className="space-y-12">
          <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/30 via-slate-900 to-slate-950 shadow-2xl shadow-blue-900/40">
              <Image
                src="/globe.svg"
                alt="Ilustración de charlas"
                width={900}
                height={700}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-300">Talks</p>
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">
                Charlas sobre producto, diseño y desarrollo
              </h1>
              <p className="text-base leading-relaxed text-slate-200">
                Sesiones enfocadas en prácticas accionables: entrega continua, AI-first, UX para productos técnicos y más.
                Explora los resúmenes y accede a cada charla.
              </p>
              <CTAButton href="/about#talks" variant="ghost">
                Ver trayectoria
              </CTAButton>
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeader
              eyebrow="Charlas"
              title="Últimas charlas"
              ctaLabel={hasTalks ? "About" : undefined}
              ctaHref={hasTalks ? "/about#talks" : undefined}
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {hasTalks ? (
                talks.map((talk) => <TalkCard key={talk.id} talk={talk} variant="list" />)
              ) : (
                <p className="text-sm text-slate-300">Aún no hay charlas publicadas.</p>
              )}
            </div>
          </section>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
