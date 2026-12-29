import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import ParallaxImage from "./ParallaxImage";
import Reveal from "./Reveal";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-card">
        <ParallaxImage
          src={project.image.src}
          alt={project.image.alt}
          sizes="(min-width: 64rem) 46vw, 94vw"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className="text-2xl font-semibold tracking-[-0.025em] font-stretch-[110%]">{project.name}</h3>
        <p className="text-muted">
          {project.category}
          {project.isConcept && ", konsep"}
        </p>
      </div>
      <p className="mt-2 max-w-[32rem] leading-relaxed text-muted">{project.summary}</p>
      <Link
        href={`/work/${project.slug}`}
        className="mt-3 inline-block py-2 font-semibold underline decoration-accent-soft decoration-2 underline-offset-[6px] transition-[text-underline-offset] duration-200 group-hover:underline-offset-[9px] after:absolute after:inset-0"
      >
        Lihat Project<span className="sr-only">: {project.name}</span>
      </Link>
    </article>
  );
}

export default function Portfolio() {
  const hasConcepts = projects.some((project) => project.isConcept);

  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="py-16 md:py-20">
      <div className="shell">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 id="portfolio-heading" className="display display-section lg:col-span-7">
            Contoh Karya Kami.
          </h2>
          <p className="lead lg:col-span-4 lg:col-start-9">
            {hasConcepts
              ? "Project bertanda konsep adalah eksplorasi desain, bukan pekerjaan klien."
              : "Lihat lebih dekat solusi digital yang kami rancang."}
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-x-8 gap-y-10 md:mt-14 md:grid-cols-2 lg:gap-y-14">
          {projects.map((project) => (
            <li key={project.slug}>
              <Reveal>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
