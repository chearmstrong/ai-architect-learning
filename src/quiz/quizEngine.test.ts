import { describe, expect, it } from "vitest";
import type { Question } from "../domain/types";
import { answerQuestion, createQuizSession, finishSession } from "./quizEngine";

const questions: Question[] = [
  {
    id: "agent-architecture-001",
    domain: "agent-architecture",
    difficulty: "foundation",
    examTask: "1.2",
    prompt: "Which design best preserves observability in a multi-agent system?",
    choices: [
      { id: "a", text: "Route all subagent work through a coordinator." },
      { id: "b", text: "Let subagents communicate privately." },
      { id: "c", text: "Store hidden state in each subagent." },
      { id: "d", text: "Avoid explicit task boundaries." },
    ],
    correctChoiceId: "a",
    explanation: "A coordinator keeps delegation and aggregation visible.",
    choiceExplanations: {
      a: "This is correct because coordinator-mediated delegation preserves observability.",
      b: "Private subagent communication makes behaviour harder to audit.",
      c: "Hidden state makes results hard to reproduce.",
      d: "Unclear task boundaries reduce reliability.",
    },
    sources: [{ title: "Claude docs", url: "https://platform.claude.com/docs/en/intro" }],
  },
  {
    id: "tool-mcp-001",
    domain: "tool-mcp",
    difficulty: "applied",
    examTask: "2.1",
    prompt: "What most directly reduces incorrect tool selection?",
    choices: [
      { id: "a", text: "Write distinct tool descriptions." },
      { id: "b", text: "Use shorter descriptions." },
      { id: "c", text: "Hide input constraints." },
      { id: "d", text: "Use the same schema for every tool." },
    ],
    correctChoiceId: "a",
    explanation: "Distinct descriptions reduce ambiguity.",
    choiceExplanations: {
      a: "Correct. Clear descriptions help tool selection.",
      b: "Incorrect. Terse descriptions can increase ambiguity.",
      c: "Incorrect. Constraints should be visible before tool calls.",
      d: "Incorrect. Shared schemas do not explain semantic differences.",
    },
    sources: [{ title: "Claude docs: Tool use", url: "https://platform.claude.com/docs/en/build-with-claude/tool-use" }],
  },
];

const orderedQuestions: Question[] = [
  { ...questions[0], id: "q1", domain: "agent-architecture" },
  { ...questions[0], id: "q2", domain: "agent-architecture" },
  { ...questions[0], id: "q3", domain: "agent-architecture" },
  { ...questions[0], id: "q4", domain: "agent-architecture" },
];

describe("quizEngine", () => {
  it("creates a practice session filtered by domain and count", () => {
    const session = createQuizSession({
      questions,
      mode: "practice",
      domain: "agent-architecture",
      count: 1,
      now: new Date("2026-06-16T10:00:00.000Z")
    });

    expect(session.mode).toBe("practice");
    expect(session.questions).toHaveLength(1);
    expect(session.questions[0].domain).toBe("agent-architecture");
  });

  it("uses a caller-provided session id when supplied", () => {
    const session = createQuizSession({
      questions,
      mode: "practice",
      domain: "all",
      count: 1,
      now: new Date("2026-06-16T10:00:00.000Z"),
      sessionId: "session-custom-1"
    });

    expect(session.id).toBe("session-custom-1");
  });

  it("randomises selected question order using the provided random source", () => {
    const session = createQuizSession({
      questions: orderedQuestions,
      mode: "practice",
      domain: "agent-architecture",
      count: 3,
      now: new Date("2026-06-16T10:00:00.000Z"),
      sessionId: "session-custom-1",
      random: () => 0,
    });

    expect(session.questions.map((question) => question.id)).toEqual(["q2", "q3", "q4"]);
  });

  it("randomises answer choice order and relabels the correct choice for the displayed order", () => {
    const session = createQuizSession({
      questions,
      mode: "practice",
      domain: "agent-architecture",
      count: 1,
      now: new Date("2026-06-16T10:00:00.000Z"),
      sessionId: "session-custom-1",
      random: () => 0,
    });

    expect(session.questions[0].choices.map((choice) => choice.id)).toEqual(["a", "b", "c", "d"]);
    expect(session.questions[0].choices.map((choice) => choice.text)).toEqual([
      "Let subagents communicate privately.",
      "Store hidden state in each subagent.",
      "Avoid explicit task boundaries.",
      "Route all subagent work through a coordinator.",
    ]);
    expect(session.questions[0].correctChoiceId).toBe("d");

    const updated = answerQuestion(session, "d", new Date("2026-06-16T10:01:00.000Z"));
    expect(updated.answers[session.questions[0].id]?.isCorrect).toBe(true);
    expect(session.questions[0].choiceExplanations.d).toBe(
      "This is correct because coordinator-mediated delegation preserves observability.",
    );
  });

  it("creates distinct default session ids for the same millisecond", () => {
    const now = new Date("2026-06-16T10:00:00.000Z");
    const first = createQuizSession({
      questions,
      mode: "practice",
      domain: "all",
      count: 1,
      now
    });
    const second = createQuizSession({
      questions,
      mode: "practice",
      domain: "all",
      count: 1,
      now
    });

    expect(first.id).toMatch(/^session-1781604000000-/);
    expect(second.id).toMatch(/^session-1781604000000-/);
    expect(first.id).not.toBe(second.id);
  });

  it("marks an empty session complete", () => {
    const session = createQuizSession({
      questions,
      mode: "practice",
      domain: "claude-code",
      count: 1,
      now: new Date("2026-06-16T10:00:00.000Z")
    });

    expect(session.questions).toEqual([]);
    expect(session.isComplete).toBe(true);
  });

  it("reveals feedback immediately in practice mode", () => {
    const session = createQuizSession({
      questions,
      mode: "practice",
      domain: "agent-architecture",
      count: 1,
      now: new Date("2026-06-16T10:00:00.000Z")
    });

    const updated = answerQuestion(session, session.questions[0].correctChoiceId, new Date("2026-06-16T10:01:00.000Z"));
    expect(updated.answers[session.questions[0].id]?.isRevealed).toBe(true);
  });

  it("advances the current index and completes after the last answer", () => {
    const session = createQuizSession({
      questions,
      mode: "practice",
      domain: "agent-architecture",
      count: 1,
      now: new Date("2026-06-16T10:00:00.000Z")
    });

    const updated = answerQuestion(session, session.questions[0].correctChoiceId, new Date("2026-06-16T10:01:00.000Z"));
    expect(updated.currentIndex).toBe(1);
    expect(updated.isComplete).toBe(true);
  });

  it("samples the December exam weights and excludes supplementary questions", () => {
    const bank: Question[] = Array.from({ length: 5 }, (_, domain) =>
      Array.from({ length: 30 }, (_, index) => ({
        ...questions[0],
        id: `${domain}-${index}`,
        examTask: `${domain + 1}.1`,
      })),
    ).flat();
    bank.push({ ...questions[0], id: "supplementary", examTask: undefined });
    const session = createQuizSession({
      questions: bank, mode: "exam", domain: "all", count: 100, now: new Date(), random: () => 0.5,
    });

    const counts = [1, 2, 3, 4, 5].map((domain) =>
      session.questions.filter((question) => question.examTask === `${domain}.1`).length,
    );
    expect(counts).toEqual([27, 18, 20, 20, 15]);
    expect(new Set(session.questions.map(({ id }) => id)).size).toBe(100);
  });

  it("delays feedback in exam mode", () => {
    const session = createQuizSession({
      questions,
      mode: "exam",
      domain: "agent-architecture",
      count: 1,
      now: new Date("2026-06-16T10:00:00.000Z")
    });

    const updated = answerQuestion(session, session.questions[0].correctChoiceId, new Date("2026-06-16T10:01:00.000Z"));
    expect(updated.answers[session.questions[0].id]?.isRevealed).toBe(false);
  });

  it("marks all answers revealed when a session is finished", () => {
    const session = createQuizSession({
      questions,
      mode: "exam",
      domain: "agent-architecture",
      count: 1,
      now: new Date("2026-06-16T10:00:00.000Z")
    });

    const answered = answerQuestion(session, session.questions[0].correctChoiceId, new Date("2026-06-16T10:01:00.000Z"));
    const finished = finishSession(answered);
    expect(finished.answers[session.questions[0].id]?.isRevealed).toBe(true);
  });

  it("finishes early with only answered questions retained for review and progress", () => {
    const session = createQuizSession({
      questions: orderedQuestions,
      mode: "exam",
      domain: "agent-architecture",
      count: 3,
      now: new Date("2026-06-16T10:00:00.000Z"),
      sessionId: "session-custom-1",
      random: () => 0.999,
    });

    const answered = answerQuestion(session, session.questions[0].correctChoiceId, new Date("2026-06-16T10:01:00.000Z"));
    const finished = finishSession(answered);

    expect(finished.questions.map((question) => question.id)).toEqual(["q1"]);
    expect(finished.isComplete).toBe(true);
    expect(finished.answers.q1?.isRevealed).toBe(true);
  });
});
