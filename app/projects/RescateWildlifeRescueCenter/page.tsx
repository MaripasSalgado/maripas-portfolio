import Link from "next/link";

export default function RescateWildlifeRescueCenter() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <article className="mx-auto max-w-3xl px-6 py-16">
        <Link href="/" className="text-sm text-emerald-400 hover:text-emerald-300">
          ← Back to home
        </Link>

        <h1 className="mt-6 text-4xl font-bold">
          Payroll & Staff Management System — RescateWildlifeRescueCenter
        </h1>
        <p className="mt-3 text-zinc-400">
          Next.js · TypeScript · PostgreSQL · Supabase · Nodemailer
        </p>

        <h2 className="mt-12 text-2xl font-semibold">The problem</h2>
        <p className="mt-4 text-zinc-400">
          A wildlife rescue center in Costa Rica managed its staff and payroll
          manually. Weekly pay slips, the Christmas bonus (aguinaldo) and
          severance payments all follow Costa Rican labor law, so every
          calculation had to be exact — and doing them by hand was slow and
          error-prone.
        </p>

        <h2 className="mt-10 text-2xl font-semibold">What I built</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-400">
          <li>Staff management with employee records and schedules</li>
          <li>Weekly payroll calculation with PDF pay slip generation</li>
          <li>Aguinaldo and severance calculations under Costa Rican labor law</li>
          <li>Automatic email delivery of pay slips with Nodemailer</li>
          <li>PostgreSQL database hosted on Supabase</li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold">Technical highlights</h2>
        <p className="mt-4 text-zinc-400">
          The hardest part was modeling the labor-law rules — aguinaldo and
          severance depend on salary history, time worked and type of
          termination — so I separated those calculations into pure,
          testable functions instead of scattering them across the UI.
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Screenshots</h2>
        <p className="mt-4 text-zinc-400">
          Coming soon — screenshots will use sample data only.
        </p>

        <p className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-sm text-zinc-400">
          The source code is private as it belongs to the organization.
          I'm happy to walk through the architecture and the decisions
          behind it in an interview.
        </p>
      </article>
    </main>
  );
}