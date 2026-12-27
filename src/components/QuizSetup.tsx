import { useState } from "react";
import { caseStudies } from "../data/domains";
import { questions } from "../data/questions";
import { filterQuizQuestions } from "../quiz/quizEngine";
import type { CaseStudy, Domain, QuizMode } from "../domain/types";

export type QuizSetupValues = {
  mode: QuizMode;
  domain: Domain | "all";
  count: number;
  caseStudy?: CaseStudy;
};

type QuizSetupProps = {
  maxCount: number;
  onCancel: () => void;
  onStart: (values: QuizSetupValues) => void;
};

const domainOptions: Array<{ value: Domain | "all"; label: string }> = [
  { value: "all", label: "All domains" },
  { value: "agent-architecture", label: "Agent architecture" },
  { value: "tool-mcp", label: "Tool design and MCP" },
  { value: "claude-code", label: "Claude Code workflows" },
  { value: "prompt-structured-output", label: "Prompting and structured output" },
  { value: "context-reliability", label: "Context and reliability" },
];

export function QuizSetup({ maxCount, onCancel, onStart }: QuizSetupProps) {
  const [selectedDomain, setSelectedDomain] = useState<Domain | "all">("all");
  const [mode, setMode] = useState<QuizMode>("practice");
  const [caseStudy, setCaseStudy] = useState<CaseStudy | "">("");
  const selectedCase = mode === "exam" ? caseStudy || undefined : undefined;
  const domain = selectedCase ? "all" : selectedDomain;
  const selectedMaxCount = mode === "practice" && domain === "all"
    ? maxCount
    : filterQuizQuestions(questions, mode, domain, selectedCase).length;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const requestedCount = Number(form.get("count"));
    const count = Number.isFinite(requestedCount)
      ? Math.min(Math.max(requestedCount, 1), selectedMaxCount)
      : 1;

    onStart({ mode, domain, count, ...(selectedCase ? { caseStudy: selectedCase } : {}) });
  }

  return (
    <form className="panel quiz-setup" onSubmit={handleSubmit}>
      <h1>Start quiz</h1>

      <label>
        Mode
        <select name="mode" value={mode} onChange={(event) => setMode(event.currentTarget.value as QuizMode)}>
          <option value="practice">Practice - show explanations immediately</option>
          <option value="exam">Exam-style - December 2026 blueprint</option>
        </select>
      </label>

      {mode === "exam" ? (
        <label>
          Scenario
          <select value={caseStudy} onChange={(event) => setCaseStudy(event.currentTarget.value as CaseStudy | "")}>
            <option value="">Mixed questions</option>
            {Object.entries(caseStudies).map(([id, scenario]) => (
              <option key={id} value={id}>{scenario.title}</option>
            ))}
          </select>
        </label>
      ) : null}

      <label>
        Domain
        <select
          name="domain"
          value={domain}
          disabled={Boolean(selectedCase)}
          onChange={(event) => setSelectedDomain(event.currentTarget.value as Domain | "all")}
        >
          {domainOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span className="label-row">
          Question count
          <span>Max: {selectedMaxCount}</span>
        </span>
        <input
          aria-label="Question count"
          required
          min={1}
          max={maxCount}
          name="count"
          type="number"
          defaultValue={Math.min(5, maxCount)}
        />
      </label>

      <div className="button-row">
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="primary-button">
          Start
        </button>
      </div>
    </form>
  );
}
