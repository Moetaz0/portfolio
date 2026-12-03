import type { Metadata } from "next";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";

export const metadata: Metadata = {
  title: "Prospera | Moetaz Abdallah",
  description: "Architecture overview of the Prospera financial analytics and AI coaching API.",
};

export default function ProsperaPage() {
  return <ProjectCaseStudy project={{
    title: "Prospera",
    category: "Financial analytics · AI coaching API",
    summary: "A financial analytics and AI coaching API built with ASP.NET Core. The documented capabilities cover spending, savings, liquidity, risk, and portfolio analytics.",
    technologies: ["C#", "ASP.NET Core", "Clean Architecture", "CQRS", "FluentValidation", "BCrypt"],
    flow: [
      { name: "API boundary", detail: "ASP.NET Core endpoints accept requests and apply FluentValidation." },
      { name: "Application layer", detail: "Clean Architecture and CQRS separate commands from analytical queries." },
      { name: "Financial analytics", detail: "Capabilities include spending, savings, liquidity, risk, and portfolio analysis." },
      { name: "AI advisory", detail: "An advisory layer provides coaching alongside the financial analytics." },
    ],
    engineeringNotes: [
      "Keep deterministic financial calculations distinct from generated advice.",
      "Validate requests at the API boundary and keep application responsibilities separated.",
      "Protect user credentials with BCrypt hashing.",
    ],
  }} />;
}
