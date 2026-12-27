import { caseStudies, examDomainWeights } from "./domains";
import type { Question } from "../domain/types";

export function validateQuestionBank(bank: Question[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();

  for (const question of bank) {
    if (ids.has(question.id)) {
      errors.push(`${question.id} must be unique`);
    }
    ids.add(question.id);

    const [domain, task, ...extraParts] = question.examTask?.split(".") ?? [];
    const weight = examDomainWeights[Number(domain) - 1];
    if (question.examTask && (!weight || !/^[1-7]$/.test(task ?? "") || extraParts.length > 0)) {
      errors.push(`${question.id} must have a valid exam task`);
    }
    if (question.caseStudy && (!question.examTask || !Object.hasOwn(caseStudies, question.caseStudy))) {
      errors.push(`${question.id} must reference an exam case study`);
    }

    if (question.choices.length !== 4) {
      errors.push(`${question.id} must have exactly four choices`);
    }

    const choiceIds = new Set(question.choices.map((choice) => choice.id));
    if (choiceIds.size !== question.choices.length) {
      errors.push(`${question.id} choice ids must be unique`);
    }

    if (!choiceIds.has(question.correctChoiceId)) {
      errors.push(`${question.id} correctChoiceId must match a choice id`);
    }

    const hasEveryChoiceExplanation = question.choices.every(
      (choice) =>
        typeof question.choiceExplanations[choice.id] === "string" &&
        question.choiceExplanations[choice.id].trim().length > 0,
    );
    if (!hasEveryChoiceExplanation) {
      errors.push(`${question.id} must explain every choice`);
    }

    if (question.sources.length < 1) {
      errors.push(`${question.id} must have at least one source`);
    }

    for (const source of question.sources) {
      try {
        const url = new URL(source.url);
        if (url.protocol !== "https:" && url.protocol !== "http:") {
          errors.push(`${question.id} source must use HTTP or HTTPS`);
        }
      } catch {
        errors.push(`${question.id} source must be a valid URL`);
      }
    }
  }

  return errors;
}
