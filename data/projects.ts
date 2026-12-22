export type Project = {
  title: string;
  description: string;
  stack: string[];
  status: "done" | "in-progress";
  link?: string;
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    title: "Payroll & Staff Management System — Rescate Wildlife Rescue Center",
    description:
      "Staff and payroll management system for a wildlife rescue center: weekly PDF pay slips, Christmas bonus (aguinaldo) and severance calculations under Costa Rican labor law.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
    status: "done",
    caseStudy: "/projects/RescateWildlifeRescueCenter",
  },
  {
    title: "Smart Restaurant Management System",
    description:
      "Inventory, product, employee and payroll management for a restaurant, built at Universidad Fidélitas.",
    stack: ["Vue.js", "PostgreSQL", "Supabase"],
    status: "done",
    link: "https://github.com/MaripasSalgado/Sistema-Inteligente-Restaurante",
  },
  {
    title: "Neon Fitness Web",
    description:
      "Web application for a gym with authentication, user roles and a REST API.",
    stack: ["C#", "ASP.NET Core MVC", "SQL Server"],
    status: "done",
    link: "https://github.com/MaripasSalgado/NeonFitnessGym",
  },
  {
    title: "Data Science Projects — IBM Certificate",
    description:
      "Data analysis, visualization and machine learning projects from the IBM Data Science Professional Certificate. In progress.",
    stack: ["Python", "SQL", "pandas"],
    status: "in-progress",
  },
];