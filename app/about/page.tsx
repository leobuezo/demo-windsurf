import Image from "next/image";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContainer } from "@/components/PageContainer";
import { CTAButton } from "@/components/CTAButton";
import { SectionHeader } from "@/components/SectionHeader";
import { TalkCard } from "@/components/TalkCard";
import { talks } from "@/lib/talks";

export default function About() {
  const projects = [
    {
      id: 1,
      title: "Launchpad interno",
      image: "/vercel.svg",
    },
    {
      id: 2,
      title: "Design system",
      image: "/next.svg",
    },
    {
      id: 3,
      title: "AI workflows",
      image: "/file.svg",
    },
    {
      id: 4,
      title: "Data toolbox",
      image: "/globe.svg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <Header />

      <main className="py-12">
        <PageContainer className="space-y-14">
          <section className="grid grid-cols-1 gap-8 rounded-3xl border border-blue-500/30 bg-slate-900/60 p-6 shadow-lg shadow-blue-900/20 md:grid-cols-[1fr_1.2fr] md:p-10">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <div className="relative h-64 w-full">
                <span className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-slate-900 to-slate-950" />
                <span className="absolute inset-0 m-6 rounded-2xl bg-slate-800" />
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-300">About me</p>
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">
                Construyo productos claros y mantenibles
              </h1>
              <p className="text-base leading-relaxed text-slate-200">
                Combino estrategia de producto, diseño y ejecución técnica para lanzar experiencias que la gente quiera usar.
                Me enfoco en reducir fricción, comunicar con claridad y entregar resultados medibles.
              </p>
              <p className="text-base leading-relaxed text-slate-300">
                Trabajo iterando rápido, validando con usuarios y documentando decisiones. Disfruto colaborar con equipos
                multifuncionales para que las ideas lleguen a producción sin sacrificar calidad.
              </p>
              <CTAButton href="mailto:contacto@example.com">Contactar</CTAButton>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">Projects</h2>
            </div>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-md shadow-blue-900/20"
                >
                  <div className="flex h-28 items-center justify-center overflow-hidden rounded-xl bg-slate-800">
                    <Image src={project.image} alt={project.title} width={160} height={160} className="h-full w-full object-contain" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-50">{project.title}</h3>
                </article>
              ))}
            </div>
          </section>

          <section id="talks" className="space-y-6">
            <SectionHeader title="Talks" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {talks.map((talk) => (
                <TalkCard key={talk.id} talk={talk} variant="compact" />
              ))}
              {talks.length === 0 ? (
                <p className="text-sm text-slate-300">Aún no hay charlas publicadas.</p>
              ) : null}
            </div>
          </section>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
