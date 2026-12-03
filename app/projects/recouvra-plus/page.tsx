import type { Metadata } from "next";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";

export const metadata: Metadata = {
  title: "Recouvra Plus | Moetaz Abdallah",
  description: "Architecture overview of the Recouvra Plus invoice and payment recovery API.",
};

export default function RecouvraPlusPage() {
  return <ProjectCaseStudy project={{
    title: "Recouvra Plus",
    category: "Invoice & payment recovery · REST API",
    summary: "A REST API for invoice and payment recovery, with authentication, input validation, API documentation, and statistics capabilities.",
    technologies: ["Node.js", "Express", "MongoDB", "JWT", "Joi", "Swagger", "Jest"],
    flow: [
      { name: "REST API", detail: "Express routes expose the invoice and payment recovery operations." },
      { name: "Request validation", detail: "Joi validates incoming data before it reaches application logic." },
      { name: "Recovery workflows", detail: "The API includes invoice, payment recovery, and statistics modules." },
      { name: "Persistence", detail: "MongoDB stores application data; JWT is used for authentication." },
    ],
    engineeringNotes: [
      "Validate request payloads before processing recovery operations.",
      "Keep authentication and data validation explicit at the API boundary.",
      "Swagger documentation and Jest tests support API use and verification.",
    ],
  }} />;
}
