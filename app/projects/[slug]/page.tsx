import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProjects } from "@/lib/content";
import { CaseStudyBody } from "@/components/case-study";
import Tilt from "@/components/tilt";
import Footer from "@/components/footer";
import SiteMotion from "@/components/site-motion";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getProjects()).find((x) => x.id === slug);
  if (!p) return { title: "Project not found" };
  const title = `${p.title} | Karthikeyan S`;
  return {
    title,
    description: p.shortDesc,
    alternates: { canonical: `/projects/${p.id}` },
    openGraph: { title, description: p.shortDesc, url: `/projects/${p.id}`, images: [{ url: p.image, alt: `${p.title} project preview` }] },
    twitter: { card: "summary_large_image", title, description: p.shortDesc, images: [p.image] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((x) => x.id === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-fg px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className="container-x flex items-center justify-between pt-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-full" aria-label="Karthikeyan S, home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-red-deep font-heading text-sm font-bold text-white">
            KS
          </span>
          <span className="hidden font-heading text-sm font-semibold tracking-tight sm:inline">Karthikeyan S</span>
        </Link>
        <Link href="/#projects" className="btn-outline !min-h-[40px] !px-4">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>
      </header>

      <main id="main" className="page-in container-x pb-24 pt-14">
        <p className="label text-red">{p.badge}</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          {p.title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">{p.shortDesc}</p>

        <Tilt className="mt-10" max={3}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-panel shadow-card">
            <Image
              src={p.image}
              alt={`${p.title} project preview`}
              fill
              priority
              sizes="(min-width: 1200px) 1136px, 94vw"
              className="object-cover"
            />
          </div>
        </Tilt>

        <div className="mt-12 max-w-3xl">
          <CaseStudyBody p={p} level={2} />
        </div>

        {next && next.id !== p.id && (
          <nav aria-label="More projects" className="mt-16 border-t border-line pt-8">
            <Link href={`/projects/${next.id}`} className="group inline-flex flex-col gap-2">
              <span className="label text-muted">Next project</span>
              <span className="inline-flex items-center gap-3 font-heading text-2xl font-semibold tracking-tight">
                {next.title}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </nav>
        )}
      </main>
      <Footer />
      <SiteMotion />
    </>
  );
}
