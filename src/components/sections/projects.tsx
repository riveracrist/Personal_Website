import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/profile";
import { SectionHeading } from "../section-heading";
import { Reveal } from "../reveal";
import { GithubIcon } from "../icons";

type Project = (typeof projects)[number];

function Tags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-medium text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ p, featured = false }: { p: Project; featured?: boolean }) {
  return (
    <article
      className={`card card-glow group relative flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-accent/10 ${
        featured ? "lg:grid lg:grid-cols-[1.35fr_1fr]" : ""
      }`}
    >
      <div className={`relative overflow-hidden border-b border-border bg-surface-2 ${featured ? "aspect-[16/9] lg:aspect-auto lg:border-b-0 lg:border-r" : "aspect-[16/9]"}`}>
        <Image
          src={p.image}
          alt={`Captura del proyecto ${p.title}`}
          fill
          sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
      </div>
      <div className={`flex flex-1 flex-col gap-4 p-6 ${featured ? "lg:justify-center lg:p-10" : ""}`}>
        {featured ? <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Proyecto destacado</p> : null}
        <h3 className={`font-display font-semibold tracking-tight ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {p.title}
          </a>
        </h3>
        <p className="text-sm leading-relaxed text-muted sm:text-[15px]">{p.description}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <Tags tags={p.tags} />
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-full border border-border transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-transparent group-hover:bg-accent-solid group-hover:text-accent-fg"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
      <span className="sr-only">(abre en una pestaña nueva)</span>
    </article>
  );
}

function ProjectTapeCard({ p, decorative = false }: { p: Project; decorative?: boolean }) {
  return (
    <article
      role={decorative ? undefined : "listitem"}
      aria-hidden={decorative || undefined}
      className="project-tape-card card group relative isolate overflow-hidden"
    >
      <Image
        src={p.image}
        alt={decorative ? "" : `Captura del proyecto ${p.title}`}
        fill
        sizes="(min-width: 1024px) 24rem, 82vw"
        className="object-cover object-top"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg/90 to-transparent" aria-hidden />
      {decorative ? (
        <h3 className="absolute inset-x-0 bottom-0 z-10 min-w-0 break-words p-5 font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
          {p.title}
        </h3>
      ) : (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={p.title}
          className="absolute inset-0 z-10 flex items-end p-5 focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-3px]"
        >
          <h3 className="min-w-0 break-words font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
            {p.title}
          </h3>
          <span className="sr-only">(abre en una pestaña nueva)</span>
        </a>
      )}
      <div className="project-tape-card__details pointer-events-none absolute inset-0 z-20 flex flex-col justify-end gap-3 overflow-y-auto bg-surface/85 p-5 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
        <h3 className="min-w-0 break-words font-display text-lg font-semibold leading-tight text-fg">{p.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{p.description}</p>
        <Tags tags={p.tags} />
      </div>
    </article>
  );
}

export function Projects() {
  const [featured, ...rest] = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Proyectos"
          title={<span id="proyectos-title">Proyectos personales</span>}
          description="Dashboards, aplicaciones y documentos interactivos construidos principalmente con R, Shiny, Quarto y Arduino."
        />
        <Reveal className="mb-6">
          <ProjectCard p={featured} featured />
        </Reveal>
        <div className="projects-tape" role="region" aria-label="Más proyectos personales">
          <div className="projects-tape-track">
            <div className="projects-tape-group" role="list">
              {rest.map((p) => <ProjectTapeCard key={p.title} p={p} />)}
            </div>
            <div className="projects-tape-group projects-tape-clone" aria-hidden="true">
              {rest.map((p) => <ProjectTapeCard key={`${p.title}-clone`} p={p} decorative />)}
            </div>
          </div>
        </div>
        <Reveal className="mt-6">
          <a
            href="https://github.com/riveracrist"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-fg"
          >
            <span className="grid size-10 place-items-center rounded-full border border-border bg-surface text-fg">
              <GithubIcon className="size-5" />
            </span>
            <span>
              <span className="block font-display text-base font-semibold text-fg">Más en GitHub</span>
              <span className="block">Explora otros repositorios y experimentos en mi perfil.</span>
            </span>
            <span className="sr-only">(abre en una pestaña nueva)</span>
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
