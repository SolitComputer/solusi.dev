import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import ParallaxImage from "./ParallaxImage";
import Reveal from "./Reveal";

function ProjectCard({ project }: { project: Project }) {
  const isWide = project.size === "wide";

  return (
    <article className="group relative">
      <div
        className={`relative overflow-hidden rounded-xl border border-line bg-card lg:aspect-auto lg:h-[clamp(20rem,33vw,29rem)] ${
          isWide ? "aspect-[7/5]" : "aspect-square"
        }`}
      >
        <ParallaxImage
          src={project.image.src}
          alt={project.image.alt}
          sizes={isWide ? "(min-width: 64rem) 58vw, 94vw" : "(min-width: 64rem) 42vw, 94vw"}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className="text-2xl font-semibold tracking-[-0.025em] font-stretch-[110%]">{project.name}</h3>
        <p className="text-muted">
          {project.category}
          {project.isConcept && ", project konsep"}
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
    <section id="portfolio" aria-labelledby="portfolio-heading" className="py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <h2 id="portfolio-heading" className="display text-[clamp(2.25rem,6vw,5rem)]">
            Contoh Karya.
          </h2>
          <p className="lead mt-5 max-w-[38rem]">
            Lihat lebih dekat solusi digital yang kami rancang.
            {hasConcepts && " Project bertanda konsep adalah eksplorasi desain, bukan pekerjaan klien."}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-x-8 gap-y-12 md:mt-16 lg:grid-cols-12 lg:gap-y-16">
          {projects.map((project) => (
            <li key={project.slug} className={project.size === "wide" ? "lg:col-span-7" : "lg:col-span-5"}>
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
