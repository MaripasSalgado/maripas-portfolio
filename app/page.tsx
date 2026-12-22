import { projects } from "@/data/projects";
import { Suspense } from "react";
import { io } from "next/cache";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6">
        <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
          Hola, soy
        </p>
        <h1 className="mt-2 text-5xl font-bold sm:text-6xl">
          Maripas Salgado
        </h1>
        <p className="mt-4 text-xl text-zinc-300">
          Computer Systems Engineer transitioning to Data Science
        </p>
        <p className="mt-4 max-w-xl text-zinc-400">
  Technical Support Engineer L2 experienced in Azure and SQL Server.
  Now building data projects with SQL, R and Python from Costa Rica.
</p>
        <div className="mt-8 flex gap-4">
          <a
            href="https://github.com/MaripasSalgado"
            target="_blank"
            className="rounded-full bg-emerald-500 px-5 py-2.5 font-medium text-zinc-950 transition hover:bg-emerald-400"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/maripasalgadofer"
            target="_blank"
            className="rounded-full border border-zinc-700 px-5 py-2.5 font-medium transition hover:border-zinc-500"
          >
            LinkedIn
          </a>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-24">
  <h2 className="text-3xl font-bold">Proyects</h2>
  <div className="mt-8 grid gap-6 sm:grid-cols-2">
    {projects.map((project) => (
      <article
        key={project.title}
        className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          {project.status === "in-progress" && (
            <span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
              In progress
            </span>
          )}
        </div>
        <p className="mt-3 text-sm text-zinc-400">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300"
              
            >
              
              {tech}
              
            </li>
          ))}
        </ul>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            className="mt-4 inline-block text-sm font-medium text-emerald-400 hover:text-emerald-300"
          >
            Check on GitHub →
          </a>
        )}
        {project.caseStudy && (
  <a
    href={project.caseStudy}
    className="mt-4 inline-block text-sm font-medium text-emerald-400 hover:text-emerald-300"
  >
    Read the case study →
  </a>
)}
      </article>
    ))}
  </div>
</section>

<section className="mx-auto max-w-3xl px-6 pb-24">
  <h2 className="text-3xl font-bold">About me</h2>
  <p className="mt-6 text-zinc-400">
    I'm a Computer Systems Engineer graduated from Universidad Fidélitas. I worked as a Technical Support Engineer L1 and L2, 
    resolving incidents across Azure, IIS, ASP.NET and SQL Server with an SLA above 95% — 
    and that's where I discovered what I enjoy most: working with data, analyzing logs, 
    finding root causes and turning numbers into answers.
  </p>
  <p className="mt-4 text-zinc-400">
    Now I'm transitioning into data science: 
    I finished my first R course and I'm currently taking the IBM Data Science Professional Certificate, 
    building projects with SQL, Python and data visualization.
  </p>
</section>

<section className="mx-auto max-w-3xl px-6 pb-24">
  <h2 className="text-3xl font-bold">Skills</h2>
  <ul className="mt-6 flex flex-wrap gap-2">
    {[
      "SQL",
      "Data Analysis",
      "R",
      "Python",
      "Microsoft Azure",
      "SQL Server",
      "PostgreSQL",
      "TypeScript",
      "Next.js",
      "Git & GitHub",
      "Root Cause Analysis",
      "Technical Support",
    ].map((skill) => (
      <li
        key={skill}
        className="rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1.5 text-sm text-zinc-300"
      >
        {skill}
      </li>
    ))}
  </ul>
</section>

<footer className="border-t border-zinc-800">
  <div className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center">
    <p>
  ©{" "}
  <Suspense fallback={<span>2026</span>}>
    <CurrentYear />
  </Suspense>{" "}
  Maripas Salgado — San José, Costa Rica
</p>
    <div className="flex gap-4">
      <a href="https://github.com/MaripasSalgado" target="_blank" className="hover:text-zinc-300">
        GitHub
      </a>
      <a href="https://www.linkedin.com/in/maripasalgadofer" target="_blank" className="hover:text-zinc-300">
        LinkedIn
      </a>
    </div>
  </div>
</footer>
    </main>
  );
}

async function CurrentYear() {
  await io();
  return <>{new Date().getFullYear()}</>;
}