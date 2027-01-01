import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Dashboard } from "./Dashboard";

describe("Dashboard", () => {
  it("shows a named accuracy meter and percentage for each weakest domain", () => {
    render(
      <Dashboard
        stats={{
          totalAnswered: 4,
          accuracy: 50,
          currentStreak: 0,
          weakestDomains: [
            { domain: "agent-architecture", accuracy: 0, answered: 1 },
            { domain: "prompt-structured-output", accuracy: 50, answered: 2 },
            { domain: "tool-mcp", accuracy: 100, answered: 1 },
          ],
          recentSessions: [],
        }}
        onStartQuiz={() => undefined}
        onResetProgress={() => undefined}
      />,
    );

    const domains = [
      { name: "Agent architecture", accuracy: 0 },
      { name: "Prompting and structured output", accuracy: 50 },
      { name: "Tool design and MCP", accuracy: 100 },
    ];
    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(domains.length);

    domains.forEach(({ name, accuracy }, index) => {
      const row = within(rows[index]);
      expect(row.getByText(name)).toBeVisible();
      expect(row.getByText(`${accuracy}%`)).toBeVisible();
      expect(row.getByRole("meter", { name: `${name} accuracy` })).toMatchObject({
        min: 0,
        max: 100,
        value: accuracy,
      });
    });
  });
});
