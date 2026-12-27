import { examDomainWeights } from "../data/domains";
import type { CaseStudy, Domain, Question, QuizMode } from "../domain/types";

export type QuizAnswer = {
  selectedChoiceId: string;
  isCorrect: boolean;
  answeredAt: string;
  isRevealed: boolean;
};

export type QuizSession = {
  id: string;
  mode: QuizMode;
  questions: Question[];
  currentIndex: number;
  startedAt: string;
  answers: Record<string, QuizAnswer>;
  isComplete: boolean;
};

export type CreateQuizSessionInput = {
  questions: Question[];
  mode: QuizMode;
  domain: Domain | "all";
  count: number;
  caseStudy?: CaseStudy;
  now: Date;
  sessionId?: string;
  random?: () => number;
};

function createSessionId(now: Date): string {
  const randomPart =
    typeof globalThis.crypto?.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : Math.random().toString(36).slice(2);
  return `session-${now.getTime()}-${randomPart}`;
}

function shuffleItems<T>(items: T[], random: () => number): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function randomizeQuestionChoices(question: Question, random: () => number): Question {
  const originalCorrectChoice = question.choices.find((choice) => choice.id === question.correctChoiceId);
  const choiceIds = question.choices.map((choice) => choice.id);
  const choiceExplanations: Question["choiceExplanations"] = {};
  const choices = shuffleItems(question.choices, random).map((choice, index) => {
    const id = choiceIds[index];
    choiceExplanations[id] = question.choiceExplanations[choice.id];
    return {
      ...choice,
      id,
    };
  });
  const correctChoice = choices.find((choice) => choice.text === originalCorrectChoice?.text);

  return {
    ...question,
    choices,
    correctChoiceId: correctChoice?.id ?? question.correctChoiceId,
    choiceExplanations,
  };
}

function getExamDomain(question: Question): Domain | undefined {
  const domainNumber = Number(question.examTask?.split(".")[0]);
  return examDomainWeights[domainNumber - 1]?.domain;
}

export function filterQuizQuestions(
  questions: Question[],
  mode: QuizMode,
  domain: Domain | "all",
  caseStudy?: CaseStudy,
): Question[] {
  return questions.filter((question) => {
    const questionDomain = mode === "exam" ? getExamDomain(question) : question.domain;
    return questionDomain
      && (domain === "all" || questionDomain === domain)
      && (!caseStudy || question.caseStudy === caseStudy);
  });
}

function selectWeightedQuestions(questions: Question[], count: number): Question[] {
  const buckets = examDomainWeights.map(({ domain, weight }) => ({
    weight,
    available: questions.filter((question) => getExamDomain(question) === domain),
    selected: 0,
  }));
  const selected: Question[] = [];

  while (selected.length < Math.min(count, questions.length)) {
    const position = selected.length + 1;
    const priority = (bucket: (typeof buckets)[number]) => position * bucket.weight / 100 - bucket.selected;
    const next = buckets
      .filter((bucket) => bucket.available.length > 0)
      .sort((a, b) => priority(b) - priority(a))[0];
    const question = next.available.pop();
    if (question) {
      selected.push(question);
      next.selected += 1;
    }
  }

  return selected;
}

export function createQuizSession(input: CreateQuizSessionInput): QuizSession {
  const filtered = filterQuizQuestions(input.questions, input.mode, input.domain, input.caseStudy);
  const random = input.random ?? Math.random;
  const shuffled = shuffleItems(filtered, random);
  const selected = input.mode === "exam" && input.domain === "all" && !input.caseStudy
    ? shuffleItems(selectWeightedQuestions(shuffled, input.count), random)
    : shuffled.slice(0, input.count);
  const selectedQuestions = selected.map((question) => ({
    ...randomizeQuestionChoices(question, random),
    domain: input.mode === "exam" ? getExamDomain(question) ?? question.domain : question.domain,
  }));

  return {
    id: input.sessionId ?? createSessionId(input.now),
    mode: input.mode,
    questions: selectedQuestions,
    currentIndex: 0,
    startedAt: input.now.toISOString(),
    answers: {},
    isComplete: selectedQuestions.length === 0,
  };
}

export function answerQuestion(session: QuizSession, selectedChoiceId: string, now: Date): QuizSession {
  const currentQuestion = session.questions[session.currentIndex];
  if (!currentQuestion) {
    return session;
  }

  const isCorrect = selectedChoiceId === currentQuestion.correctChoiceId;
  const answers = {
    ...session.answers,
    [currentQuestion.id]: {
      selectedChoiceId,
      isCorrect,
      answeredAt: now.toISOString(),
      isRevealed: session.mode === "practice",
    },
  };

  const answeredCount = Object.keys(answers).length;

  return {
    ...session,
    answers,
    currentIndex: session.currentIndex + 1,
    isComplete: answeredCount === session.questions.length,
  };
}

export function finishSession(session: QuizSession): QuizSession {
  const revealedAnswers = Object.fromEntries(
    Object.entries(session.answers).map(([questionId, answer]) => [
      questionId,
      { ...answer, isRevealed: true },
    ]),
  );
  const answeredQuestionIds = new Set(Object.keys(revealedAnswers));

  return {
    ...session,
    questions: session.questions.filter((question) => answeredQuestionIds.has(question.id)),
    answers: revealedAnswers,
    isComplete: true,
  };
}
