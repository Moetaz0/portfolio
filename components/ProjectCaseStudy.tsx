import Link from "next/link";

type CaseStudy = {
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  flow: Array<{ name: string; detail: string }>;
  engineeringNotes: string[];
};

export function ProjectCaseStudy({ project }: { project: CaseStudy }) {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <Link href="/#projects" className="inline-block text-sm text-accent hover:underline">← Back to projects</Link>
      <header className="py-12">
        <p className="font-mono text-sm uppercase tracking-widest text-accent">{project.category}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">{project.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>
      </header>

      <section aria-labelledby="architecture-heading" className="py-8">
        <h2 id="architecture-heading" className="font-mono text-sm uppercase tracking-widest text-accent">{"// Architecture overview"}</h2>
        <ol className="mt-5 grid gap-3 md:grid-cols-4">
          {project.flow.map((step, index) => (
            <li key={step.name} className="card relative p-4">
              <span className="font-mono text-xs text-accent">0{index + 1}</span>
              <h3 className="mt-2 font-semibold">{step.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
              {index < project.flow.length - 1 && <span aria-hidden="true" className="absolute -end-3 top-1/2 z-10 hidden -translate-y-1/2 text-accent md:block">→</span>}
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-8 py-8 md:grid-cols-2">
        <section aria-labelledby="technology-heading">
          <h2 id="technology-heading" className="font-mono text-sm uppercase tracking-widest text-accent">{"// Technology"}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => <li key={technology} className="card px-3 py-1 font-mono text-sm">{technology}</li>)}
          </ul>
        </section>
        <section aria-labelledby="engineering-heading">
          <h2 id="engineering-heading" className="font-mono text-sm uppercase tracking-widest text-accent">{"// Engineering notes"}</h2>
          <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted">
            {project.engineeringNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </section>
      </div>
      <p className="border-t border-line py-6 text-sm text-muted">This case study reflects the project details currently documented in the portfolio. Add verified outcomes and personal lessons when available.</p>
    </main>
  );
}
