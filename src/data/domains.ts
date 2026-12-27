import { questions } from "./questions";
import type { CaseStudy, Domain } from "../domain/types";

export const domainLabels: Record<Domain, string> = {
  "agent-architecture": "Agent architecture",
  "tool-mcp": "Tool design and MCP",
  "claude-code": "Claude Code workflows",
  "prompt-structured-output": "Prompting and structured output",
  "context-reliability": "Context and reliability",
};

export function getQuestionCountForDomain(domain: Domain | "all"): number {
  if (domain === "all") {
    return questions.length;
  }

  return questions.filter((question) => question.domain === domain).length;
}


export const examDomainWeights: ReadonlyArray<{ domain: Domain; weight: number }> = [
  { domain: "agent-architecture", weight: 27 },
  { domain: "tool-mcp", weight: 18 },
  { domain: "claude-code", weight: 20 },
  { domain: "prompt-structured-output", weight: 20 },
  { domain: "context-reliability", weight: 15 },
];

export const caseStudies: Record<CaseStudy, { title: string; context: string }> = {
  "service-desk": {
    title: "Warranty service desk",
    context: "A support agent checks warranties and proposes replacement shipments. A shipment charges one customer account, so the application needs clear eligibility, identity and recovery controls.",
  },
  "ci-review": {
    title: "Pull-request review",
    context: "A team runs Claude Code on pull requests. The reviewer checks changes for functional regressions and posts its findings through a CI job with limited credentials and budget.",
  },
  "invoice-pipeline": {
    title: "Invoice extraction",
    context: "An accounts team extracts invoice fields from live uploads and overnight archives. Several vendors use different layouts, and approved records feed downstream accounting.",
  },
};
