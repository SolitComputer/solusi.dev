import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ButtonLink";
import Footer from "@/components/Footer";
import { getProject, projects } from "@/data/projects";
import { SITE } from "@/lib/constants";

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const kind = project.isConcept ? `Konsep ${project.category}` : project.category;
  const title = `${project.name}, ${kind}`;
  const features = project.features.slice(0, 2).join(" dan ").toLowerCase();
  const description = `${project.summary} ${kind} dari ${SITE.name} dengan fitur ${features}.`;
  const url = `/work/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "id_ID",
      title,
      description,
      url,
      images: [
        {
          url: project.image.src,
          alt: project.image.alt,
          width: project.image.width,
          height: project.image.height,
        },
      ],
    },
    // Project konsep tidak diindeks Google dan tidak masuk sitemap (sitemap.ts).
    robots: project.isConcept ? { index: false, follow: true } : undefined,
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
    <article className="shell pt-24 pb-16 md:pt-28 md:pb-24">
      <Link
        href="/#portfolio"
        className="inline-block py-2 text-muted underline decoration-line-strong underline-offset-[6px] transition-colors duration-200 hover:text-ink"
      >
        Kembali ke semua project
      </Link>

      <header className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <h1 className="display text-[clamp(2.5rem,6vw,5rem)]">{project.name}</h1>
          <p className="mt-4 text-lg text-muted">{project.category}</p>
        </div>
        <p className="lead lg:col-span-5 lg:col-start-8">{project.overview}</p>
      </header>

      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        sizes="(min-width: 82rem) 77rem, 94vw"
        loading="eager"
        fetchPriority="high"
        className="mt-12 h-auto w-full rounded-xl border border-line md:mt-16"
      />

      <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] font-stretch-[110%]">Fitur yang tersedia</h2>
          <ul className="mt-5">
            {project.features.map((feature) => (
              <li key={feature} className="border-t border-line py-4 text-lg text-muted">
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:col-start-8">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] font-stretch-[110%]">
            Butuh sesuatu seperti ini?
          </h2>
          {project.isConcept && (
            <p className="leading-relaxed text-muted">
              {project.name} adalah project konsep. Project ini menunjukkan cara kami mengerjakan jenis pekerjaan
              ini dan bukan dibuat untuk klien.
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/#contact">Mulai Project</ButtonLink>
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} variant="secondary">
                Kunjungi website
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </article>
    <Footer />
    </>
  );
}
