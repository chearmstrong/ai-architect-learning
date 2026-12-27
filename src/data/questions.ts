import type { Question } from "../domain/types";

export const questions: Question[] = [
  {
    id: "agent-architecture-001",
    domain: "agent-architecture",
    examTask: "1.3",
    difficulty: "foundation",
    prompt:
      "A coordinator delegates document analysis to three specialised subagents. What is the safest way to give each subagent the context it needs?",
    choices: [
      {
        id: "a",
        text: "Pass the relevant document text and task requirements to each worker.",
      },
      { id: "b", text: "Give each worker the complete document corpus and a common objective." },
      { id: "c", text: "Pass a short task description and let the worker request evidence on demand." },
      { id: "d", text: "Send the coordinator's current conclusion along with an output template." },
    ],
    correctChoiceId: "a",
    explanation:
      "Subagents should receive the context they need explicitly. That keeps delegation observable and avoids relying on hidden or unavailable state.",
    choiceExplanations: {
      a: "Correct. Explicit context passing makes the task reproducible and auditable.",
      b: "Incorrect. Equal inputs help comparison but bury each worker's specific scope.",
      c: "Incorrect. Useful for discovery, but this task already has known evidence and constraints.",
      d: "Incorrect. The conclusion can anchor analysis without supplying the supporting material.",
    },
    sources: [
      {
        title: "Claude Agent SDK: Subagents",
        url: "https://code.claude.com/docs/en/agent-sdk/subagents",
      },
    ],
  },
  {
    id: "tool-mcp-001",
    domain: "tool-mcp",
    examTask: "2.1",
    difficulty: "applied",
    prompt:
      "A Claude integration has two similar tools, `search_customer` and `lookup_order`. What most directly reduces incorrect tool selection?",
    choices: [
      {
        id: "a",
        text: "Describe when to call each tool and what it returns.",
      },
      { id: "b", text: "Shorten both descriptions and disambiguate their output fields." },
      { id: "c", text: "Add two prompt examples before changing the tools." },
      { id: "d", text: "Give both tools the same input schema and route by identifier format." },
    ],
    correctChoiceId: "a",
    explanation:
      "Tool descriptions are a primary signal for tool choice. Distinct descriptions with usage guidance reduce ambiguity between overlapping tools.",
    choiceExplanations: {
      a: "Correct. Clear descriptions help the model choose the right tool.",
      b: "Incorrect. Output fields help consumption after selection.",
      c: "Incorrect. Examples can help, but the ambiguity remains in each tool contract.",
      d: "Incorrect. Dispatch can work if the identifier alone reliably distinguishes the operations.",
    },
    sources: [
      {
        title: "Claude docs: Define tools",
        url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
      },
    ],
  },
  {
    id: "structured-output-001",
    domain: "prompt-structured-output",
    examTask: "4.3",
    difficulty: "foundation",
    prompt:
      "An extraction consumer requires a renewal_date key on every record, even when the source has no renewal date. Which design represents absence clearly?",
    choices: [
      { id: "a", text: "Require the renewal_date key, allow a null value, and use null whenever the source does not give a renewal date." },
      { id: "b", text: "Make the key optional and omit it when evidence is missing." },
      { id: "c", text: "Require a date string and use the processing date as a fallback." },
      { id: "d", text: "Require a string and write an explanation of the missing date in that field." },
    ],
    correctChoiceId: "a",
    explanation:
      "A required key must be present. A nullable value lets the same key represent a missing fact.",
    choiceExplanations: {
      a: "Correct. Presence and nullability are separate schema constraints.",
      b: "Incorrect. Omission would break the stated consumer contract.",
      c: "Incorrect. This makes a system-generated date look like a fact from the source.",
      d: "Incorrect. This mixes a date value with prose that the consumer must interpret.",
    },
    sources: [
      {
        title: "Claude docs: Structured outputs",
        url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
      },
    ],
  },
  {
    id: "context-reliability-001",
    domain: "context-reliability",
    examTask: "5.1",
    difficulty: "applied",
    prompt:
      "A long-running support conversation accumulates large tool results. What should the architect do first to reduce context pressure?",
    choices: [
      { id: "a", text: "Return just the fields needed for each decision and compact older turns while retaining key constraints and outcomes." },
      { id: "b", text: "Raise the context budget and keep raw tool data available." },
      { id: "c", text: "Summarise the newest tool result after each call and keep older results intact." },
      { id: "d", text: "Keep raw tool results for the latest five turns and drop earlier state." },
    ],
    correctChoiceId: "a",
    explanation:
      "Context includes tool results, system instructions, and message history. Reducing unnecessary tool output and carefully preserving important state lowers context pressure.",
    choiceExplanations: {
      a: "Correct. Smaller tool results and careful summarisation preserve useful context.",
      b: "Incorrect. This buys headroom while unnecessary data keeps accumulating.",
      c: "Incorrect. This leaves most of the accumulated context in place.",
      d: "Incorrect. A fixed window can discard decisions or constraints that still matter.",
    },
    sources: [
      {
        title: "Claude docs: Context windows",
        url: "https://platform.claude.com/docs/en/build-with-claude/context-windows",
      },
    ],
  },
  {
    id: "claude-code-001",
    domain: "claude-code",
    examTask: "3.1",
    difficulty: "foundation",
    prompt: "A team wants shared Claude Code instructions for a repository. Where should those instructions live?",
    choices: [
      {
        id: "a",
        text: "In a project-level CLAUDE.md committed with the code.",
      },
      { id: "b", text: "In ~/.claude/CLAUDE.md, using a shared copy each developer installs." },
      { id: "c", text: "In a personal CLAUDE.local.md for each working copy." },
      { id: "d", text: "In a project skill invoked when developers remember to load it." },
    ],
    correctChoiceId: "a",
    explanation:
      "Shared project instructions should live with the repository so all contributors and agent sessions can use the same guidance.",
    choiceExplanations: {
      a: "Correct. Repository-level instructions are shared and reviewable.",
      b: "Incorrect. This needs separate installation and can drift from the repository.",
      c: "Incorrect. Local memory applies to the current developer and is generally not shared.",
      d: "Incorrect. A skill suits task-specific guidance. These instructions apply across sessions.",
    },
    sources: [
      {
        title: "Claude Code docs: Memory",
        url: "https://code.claude.com/docs/en/memory",
      },
    ],
  },
  {
    id: "agent-architecture-002",
    domain: "agent-architecture",
    examTask: "1.4",
    difficulty: "scenario",
    prompt:
      "A customer-support agent can search tickets, update accounts, and issue refunds. Which architecture best reduces risk before allowing refund actions?",
    choices: [
      { id: "a", text: "Separate read-only lookups from refunds and require explicit confirmation of the proposed amount and destination before execution." },
      { id: "b", text: "Separate lookup and refunds and approve the full support session once." },
      { id: "c", text: "Use one support tool with audited operation codes and approval after execution." },
      { id: "d", text: "Require the model to propose a refund twice before the application executes it." },
    ],
    correctChoiceId: "a",
    explanation:
      "Architectures should make sensitive actions explicit, constrained, and reviewable. Separating read and write capabilities reduces accidental or over-broad tool use.",
    choiceExplanations: {
      a: "Correct. Clear capability boundaries and confirmation points reduce the blast radius of state-changing tools.",
      b: "Incorrect. A session approval lacks the details of each proposed refund.",
      c: "Incorrect. The audit is useful, but post-execution review cannot prevent a refund.",
      d: "Incorrect. Agreement between calls does not supply independent authorisation.",
    },
    sources: [
      {
        title: "Claude docs: Tool use overview",
        url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview",
      },
      {
        title: "Claude docs: Define tools",
        url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
      },
    ],
  },
  {
    id: "agent-architecture-003",
    domain: "agent-architecture",
    examTask: "1.2",
    difficulty: "applied",
    prompt:
      "A planner agent delegates research and drafting to subagents. What should the planner preserve to make the final answer auditable?",
    choices: [
      { id: "a", text: "Record the task, evidence and how it informed the answer." },
      { id: "b", text: "Store the final answer and a list of source URLs." },
      { id: "c", text: "Record each invocation's latency, tokens and completion status." },
      { id: "d", text: "Store each subagent response with its name and timestamp." },
    ],
    correctChoiceId: "a",
    explanation:
      "Delegated workflows are easier to review when the coordinator records task boundaries, evidence, and synthesis decisions.",
    choiceExplanations: {
      a: "Correct. This preserves enough traceability to inspect whether delegation was appropriate.",
      b: "Incorrect. URLs alone omit how each finding was produced and used.",
      c: "Incorrect. Operational metrics do not explain how the result was justified.",
      d: "Incorrect. This preserves outputs but loses the task boundaries and synthesis decisions.",
    },
    sources: [
      {
        title: "Claude Code docs: Subagents",
        url: "https://code.claude.com/docs/en/sub-agents",
      },
    ],
  },
  {
    id: "agent-architecture-004",
    domain: "agent-architecture",
    examTask: "5.1",
    difficulty: "scenario",
    prompt:
      "A document-review workflow often exceeds context limits after many tool calls. Which design is most appropriate?",
    choices: [
      { id: "a", text: "Summarise durable findings with their source references and remove or compact stale tool results from the active context." },
      { id: "b", text: "Increase the context limit and retain full responses for audit." },
      { id: "c", text: "Keep a recent window of tool outputs and summarise the full review at the end." },
      { id: "d", text: "Keep short summaries of each finding and remove all source references." },
    ],
    correctChoiceId: "a",
    explanation:
      "Long-running agent workflows need context curation. Durable summaries and source references preserve useful state while reducing token pressure.",
    choiceExplanations: {
      a: "Correct. It keeps important state while removing low-value context.",
      b: "Incorrect. The audit record can live outside the active context.",
      c: "Incorrect. Earlier requirements and evidence may already be lost by then.",
      d: "Incorrect. This frees space at the expense of verifiability.",
    },
    sources: [
      {
        title: "Claude docs: Context windows",
        url: "https://platform.claude.com/docs/en/build-with-claude/context-windows",
      },
    ],
  },
  {
    id: "agent-architecture-005",
    domain: "agent-architecture",
    examTask: "5.2",
    difficulty: "applied",
    prompt:
      "A team wants an agent to decide when it has enough information to act. Which behaviour should the architect encourage for ambiguous requests?",
    choices: [
      { id: "a", text: "Ask a focused clarification when the missing fact affects the choice of action, and pause any irreversible step." },
      { id: "b", text: "Use the most common interpretation and disclose it in the final answer." },
      { id: "c", text: "Ask the user to restate the entire request before continuing." },
      { id: "d", text: "Apply a confidence threshold to decide whether the model should proceed." },
    ],
    correctChoiceId: "a",
    explanation:
      "Clarification is the right response when missing information materially affects the action. It avoids unsafe guesses without blocking valid work.",
    choiceExplanations: {
      a: "Correct. Targeted clarification improves reliability and user control.",
      b: "Incorrect. This can work for reversible defaults but is too late for a consequential action.",
      c: "Incorrect. A targeted question resolves material ambiguity with less effort.",
      d: "Incorrect. Confidence alone does not establish what the user intended.",
    },
    sources: [
      {
        title: "Claude docs: Define tools",
        url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
      },
    ],
  },
  {
    id: "agent-architecture-006",
    domain: "agent-architecture",
    examTask: "2.1",
    difficulty: "foundation",
    prompt:
      "Why is a narrow tool interface usually better than a general-purpose tool for an agentic workflow?",
    choices: [
      { id: "a", text: "It makes valid actions clearer and limits unintended behaviour." },
      { id: "b", text: "It reduces the need for separate tools as the workflow grows." },
      { id: "c", text: "It allows the model to infer missing arguments from the tool name." },
      { id: "d", text: "It moves validation from the service to the agent." },
    ],
    correctChoiceId: "a",
    explanation:
      "Narrow tools express intent and constraints directly. They do not remove the need for prompts, validation, or evaluation, but they reduce ambiguity.",
    choiceExplanations: {
      a: "Correct. Tool boundaries are part of the workflow's safety and reliability design.",
      b: "Incorrect. Narrow interfaces can increase the number of tools.",
      c: "Incorrect. Required information still needs to be resolved explicitly.",
      d: "Incorrect. The service still needs to enforce the contract.",
    },
    sources: [
      {
        title: "Claude docs: Define tools",
        url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
      },
    ],
  },
  {
    id: "tool-mcp-002",
    domain: "tool-mcp",
    examTask: "2.1",
    difficulty: "foundation",
    prompt: "In MCP terminology, which primitive should expose an action Claude can choose to invoke?",
    choices: [
      { id: "a", text: "A tool." },
      { id: "b", text: "An MCP resource with a URI template." },
      { id: "c", text: "An MCP prompt with typed arguments." },
      { id: "d", text: "An MCP resource subscription." },
    ],
    correctChoiceId: "a",
    explanation:
      "MCP tools represent callable actions. Resources expose contextual data, and prompts provide reusable prompt templates.",
    choiceExplanations: {
      a: "Correct. Tools are the MCP primitive for actions.",
      b: "Incorrect. A template exposes readable context for specified parameters.",
      c: "Incorrect. A prompt helps construct a reusable interaction.",
      d: "Incorrect. A subscription reports resource changes.",
    },
    sources: [
      {
        title: "MCP specification: Tools",
        url: "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
      },
    ],
  },
  {
    id: "tool-mcp-003",
    domain: "tool-mcp",
    examTask: "2.1",
    difficulty: "applied",
    prompt:
      "A tool requires `customer_id` and an optional `include_orders` flag. Which schema design is best?",
    choices: [
      { id: "a", text: "Require customer_id in the schema, represent include_orders as an optional boolean and describe what enabling it changes." },
      { id: "b", text: "Require both fields and let the model choose a boolean every time." },
      { id: "c", text: "Require the ID and accept true or false as strings for compatibility." },
      { id: "d", text: "Use two schemas selected by whether the order flag is present." },
    ],
    correctChoiceId: "a",
    explanation:
      "Tool input schemas should expose the parameters the tool needs, with accurate types and descriptions that help Claude provide valid inputs.",
    choiceExplanations: {
      a: "Correct. Required fields, precise types, and descriptions improve tool-call reliability.",
      b: "Incorrect. This forces a choice even when the caller wants the default.",
      c: "Incorrect. An actual boolean is clearer if no compatibility constraint exists.",
      d: "Incorrect. One optional flag expresses the contract without duplicating schemas.",
    },
    sources: [
      {
        title: "Claude docs: Define tools",
        url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
      },
    ],
  },
  {
    id: "tool-mcp-004",
    domain: "tool-mcp",
    examTask: "2.1",
    difficulty: "scenario",
    prompt:
      "A travel assistant needs flight search and hotel search. What is the best reason to keep these as separate tools?",
    choices: [
      { id: "a", text: "They have different required inputs, response contracts and conditions under which the assistant should invoke them." },
      { id: "b", text: "Separate tools let the two searches run against different providers." },
      { id: "c", text: "Separate tools let the app cache each category independently." },
      { id: "d", text: "Separate tools can share a single schema for departure and dates." },
    ],
    correctChoiceId: "a",
    explanation:
      "Tools should map to distinct capabilities with clear descriptions and schemas. Different actions usually deserve separate interfaces.",
    choiceExplanations: {
      a: "Correct. Distinct capabilities are easier for Claude to select and call correctly.",
      b: "Incorrect. An application can use separate providers with either interface design.",
      c: "Incorrect. The backend can cache by category even behind a combined tool.",
      d: "Incorrect. Different input requirements are a reason to model the contracts independently.",
    },
    sources: [
      {
        title: "Claude docs: Tool use overview",
        url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview",
      },
    ],
  },
  {
    id: "tool-mcp-005",
    domain: "tool-mcp",
    examTask: "4.3",
    difficulty: "applied",
    prompt:
      "When should an architect consider strict tool use or structured output constraints?",
    choices: [
      { id: "a", text: "When application code needs to consume typed data." },
      { id: "b", text: "When the main requirement is that extracted values agree with a source." },
      { id: "c", text: "When the app needs to authorise access to each requested record." },
      { id: "d", text: "When a free-text answer needs to match the team's tone guide." },
    ],
    correctChoiceId: "a",
    explanation:
      "Strict schemas are useful when application code needs reliable structure. They complement tests and tool design rather than replacing them.",
    choiceExplanations: {
      a: "Correct. Schema constraints protect downstream parsing and tool execution paths.",
      b: "Incorrect. Schema constraints cannot establish factual support.",
      c: "Incorrect. Authorisation needs application-side checks.",
      d: "Incorrect. Prose instructions and output evaluation fit this objective.",
    },
    sources: [
      {
        title: "Claude docs: Structured outputs",
        url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
      },
    ],
  },
  {
    id: "tool-mcp-006",
    domain: "tool-mcp",
    examTask: "2.4",
    difficulty: "scenario",
    prompt:
      "A filesystem MCP server exposes file reads and writes. Which production concern should be handled first?",
    choices: [
      { id: "a", text: "Restrict accessible paths and require clear authorization for write operations." },
      { id: "b", text: "Use broad read access and require a confirmation for every write." },
      { id: "c", text: "Scope reads and writes to the project but use the model's judgement for approval." },
      { id: "d", text: "Allow access based on a directory name supplied by the calling agent." },
    ],
    correctChoiceId: "a",
    explanation:
      "MCP servers that touch local or external systems need explicit capability boundaries, especially around destructive or sensitive operations.",
    choiceExplanations: {
      a: "Correct. Path scoping and write authorization reduce security and reliability risk.",
      b: "Incorrect. Write approval leaves unrelated files exposed to reads.",
      c: "Incorrect. The scope helps, but write authority should be enforced outside the model.",
      d: "Incorrect. Caller-supplied scope must be checked against actual permissions.",
    },
    sources: [
      {
        title: "MCP specification: Tools and security",
        url: "https://modelcontextprotocol.io/specification/2026-07-28/server/tools#security-considerations",
      },
    ],
  },
  {
    id: "claude-code-003",
    domain: "claude-code",
    examTask: "1.3",
    difficulty: "scenario",
    prompt:
      "A large codebase has independent frontend, backend, and data-model investigation tasks. How can Claude Code keep the main conversation focused?",
    choices: [
      { id: "a", text: "Give each independent investigation to a scoped subagent with an explicit brief and ask each to return a concise synthesis." },
      { id: "b", text: "Use one Explore agent for all areas and return its full findings." },
      { id: "c", text: "Give three subagents the same broad request and compare their conclusions." },
      { id: "d", text: "Investigate each area in separate turns of the main session and compact afterwards." },
    ],
    correctChoiceId: "a",
    explanation:
      "Subagents are useful for scoped, independent work. Clear task prompts and expected outputs help preserve focus and reduce context overload.",
    choiceExplanations: {
      a: "Correct. Scoped delegation keeps the coordinator focused while preserving useful findings.",
      b: "Incorrect. One agent can help, but combined work and a verbose return crowd the main context.",
      c: "Incorrect. Redundancy can help an uncertain investigation but wastes the independence here.",
      d: "Incorrect. Compaction helps later, while scoped workers keep intermediate material out from the start.",
    },
    sources: [
      {
        title: "Claude Code docs: Subagents",
        url: "https://code.claude.com/docs/en/sub-agents",
      },
    ],
  },
  {
    id: "claude-code-004",
    domain: "claude-code",
    examTask: "3.1",
    difficulty: "foundation",
    prompt: "What type of content belongs in a project `CLAUDE.md`?",
    choices: [
      { id: "a", text: "Stable build commands and project-wide conventions." },
      { id: "b", text: "API-specific conventions that apply only to one package." },
      { id: "c", text: "A checklist needed only when preparing a release." },
      { id: "d", text: "A rule that must block changes to protected files." },
    ],
    correctChoiceId: "a",
    explanation:
      "Claude Code memory should contain concise, stable instructions that future sessions and teammates benefit from.",
    choiceExplanations: {
      a: "Correct. Stable project guidance is exactly what shared memory is for.",
      b: "Incorrect. Keep local guidance near the relevant paths when feasible.",
      c: "Incorrect. An on-demand skill fits a specialised workflow.",
      d: "Incorrect. Enforce the restriction with permissions or an appropriate hook.",
    },
    sources: [
      {
        title: "Claude Code docs: Memory",
        url: "https://code.claude.com/docs/en/memory",
      },
    ],
  },
  {
    id: "claude-code-005",
    domain: "claude-code",
    examTask: "3.1",
    difficulty: "applied",
    prompt:
      "A team wants Claude Code to run formatting after edits but never auto-deploy. Which extension point best fits this kind of local automation?",
    choices: [
      { id: "a", text: "Run the formatter through a post-edit hook and leave deployment behind a separate human-initiated action." },
      { id: "b", text: "Describe the formatter and deployment approval in CLAUDE.md." },
      { id: "c", text: "Expose the formatter as a slash command for developers." },
      { id: "d", text: "Run formatting and deployment in the same CI job after branch approval." },
    ],
    correctChoiceId: "a",
    explanation:
      "Hooks can automate predictable local workflow steps. Sensitive actions such as deployment should remain explicit and controlled.",
    choiceExplanations: {
      a: "Correct. This automates low-risk checks without granting broad production authority.",
      b: "Incorrect. Guidance is useful but does not guarantee formatting after each edit.",
      c: "Incorrect. A command is convenient for manual use, but it does not run after edits automatically.",
      d: "Incorrect. This couples deployment to automation the team wants to keep local.",
    },
    sources: [
      {
        title: "Claude Code docs: Hooks",
        url: "https://code.claude.com/docs/en/hooks",
      },
    ],
  },
  {
    id: "prompt-structured-output-002",
    domain: "prompt-structured-output",
    examTask: "4.1",
    difficulty: "foundation",
    prompt: "Before improving a prompt, what should an architect define first?",
    choices: [
      { id: "a", text: "Define success criteria and how to measure them." },
      { id: "b", text: "Choose a more capable model and compare prompts after migration." },
      { id: "c", text: "Collect production examples and select a prompt by inspection." },
      { id: "d", text: "Set a token budget and compare prompt lengths." },
    ],
    correctChoiceId: "a",
    explanation:
      "Prompt engineering should start from clear success criteria and empirical checks. Otherwise changes cannot be judged reliably.",
    choiceExplanations: {
      a: "Correct. Evaluation criteria make prompt changes measurable.",
      b: "Incorrect. Changing model and prompt together makes attribution difficult.",
      c: "Incorrect. Examples help once criteria define what inspection should measure.",
      d: "Incorrect. Cost can be one criterion, but it does not define output quality.",
    },
    sources: [
      {
        title: "Claude docs: Prompt engineering overview",
        url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
      },
    ],
  },
  {
    id: "prompt-structured-output-003",
    domain: "prompt-structured-output",
    examTask: "4.3",
    difficulty: "applied",
    prompt:
      "A classifier must return one of three labels for downstream routing. Which output design is strongest?",
    choices: [
      { id: "a", text: "Constrain the routing label to the three allowed values in a structured schema, with a separate rationale field if needed." },
      { id: "b", text: "Use a structured string field and list the labels in its description." },
      { id: "c", text: "Return a label and accept unknown labels through a default route." },
      { id: "d", text: "Use a numeric confidence threshold and map the score to one of three routes." },
    ],
    correctChoiceId: "a",
    explanation:
      "Downstream routing benefits from constrained, parseable output. A rationale can help debugging without weakening the label contract.",
    choiceExplanations: {
      a: "Correct. It gives application code a reliable field to consume.",
      b: "Incorrect. The description guides the model but does not constrain the value set.",
      c: "Incorrect. A fallback can be useful but silently accepting unexpected labels weakens the contract.",
      d: "Incorrect. Confidence does not encode which class the input belongs to.",
    },
    sources: [
      {
        title: "Claude docs: Structured outputs",
        url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
      },
    ],
  },
  {
    id: "prompt-structured-output-004",
    domain: "prompt-structured-output",
    examTask: "4.3",
    difficulty: "scenario",
    prompt:
      "A summarisation prompt gives inconsistent formats across runs. What should the architect try before changing models?",
    choices: [
      { id: "a", text: "Specify the format, add examples and measure adherence." },
      { id: "b", text: "Keep the current prompt and lower the sampling temperature." },
      { id: "c", text: "Standardise headings in a post-processing step after generation." },
      { id: "d", text: "Add one ideal summary and judge another run informally." },
    ],
    correctChoiceId: "a",
    explanation:
      "Clear instructions, examples, and evaluation are prompt-level controls for consistency. Model changes may help, but should not be the first lever for a vague prompt.",
    choiceExplanations: {
      a: "Correct. It directly addresses ambiguity and measures whether the fix works.",
      b: "Incorrect. This does not specify the missing format requirements.",
      c: "Incorrect. Normalisation can help, but the prompt can still produce missing sections.",
      d: "Incorrect. An example helps, but representative cases and criteria establish consistency.",
    },
    sources: [
      {
        title: "Claude docs: Prompting best practices",
        url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
      },
    ],
  },
  {
    id: "prompt-structured-output-005",
    domain: "prompt-structured-output",
    examTask: "4.4",
    difficulty: "applied",
    prompt:
      "For a prompt that asks Claude to extract facts from a policy document, which instruction helps reduce hallucinated fields?",
    choices: [
      { id: "a", text: "Ask for source-backed values or null where evidence is missing." },
      { id: "b", text: "Use null only when Claude is unsure of the document's subject." },
      { id: "c", text: "Use a confidence score and accept values above the threshold." },
      { id: "d", text: "Allow estimates when a field is often present in documents of this type." },
    ],
    correctChoiceId: "a",
    explanation:
      "Allowing explicit absence and grounding extraction in the provided document reduces pressure to fabricate missing information.",
    choiceExplanations: {
      a: "Correct. It gives the model a valid way to represent missing evidence.",
      b: "Incorrect. Evidence might be missing even when the document is clearly understood.",
      c: "Incorrect. Confidence alone does not establish that a field is supported.",
      d: "Incorrect. Plausible estimates still introduce unsupported data.",
    },
    sources: [
      {
        title: "Claude docs: Structured outputs",
        url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
      },
    ],
  },
  {
    id: "prompt-structured-output-006",
    domain: "prompt-structured-output",
    examTask: "4.2",
    difficulty: "foundation",
    prompt: "Why include examples in a prompt?",
    choices: [
      { id: "a", text: "Representative examples show the expected form and how to classify edge cases that could be interpreted several ways." },
      { id: "b", text: "They let teams reduce the range of cases in the evaluation set." },
      { id: "c", text: "They make the model rely on precedent even where the new input differs." },
      { id: "d", text: "They make the requested output easier to parse by guaranteeing its syntax." },
    ],
    correctChoiceId: "a",
    explanation:
      "Examples can demonstrate expected behaviour and reduce misinterpretation, especially when the output format or classification boundary matters.",
    choiceExplanations: {
      a: "Correct. Good examples make requirements concrete.",
      b: "Incorrect. Examples guide generation while evaluations measure how it generalises.",
      c: "Incorrect. Useful examples should teach the decision boundary across varied inputs.",
      d: "Incorrect. A schema gives a stronger syntax contract.",
    },
    sources: [
      {
        title: "Anthropic prompt engineering tutorial",
        url: "https://github.com/anthropics/prompt-eng-interactive-tutorial",
      },
    ],
  },
  {
    id: "context-reliability-002",
    domain: "context-reliability",
    examTask: "5.1",
    difficulty: "foundation",
    prompt: "What does the context window represent in a Claude API workflow?",
    choices: [
      { id: "a", text: "The working token budget for a request and its generation." },
      { id: "b", text: "The budget available only for chat history after instructions are loaded." },
      { id: "c", text: "The number of tokens the model can emit in one response." },
      { id: "d", text: "The lifetime total of tokens consumed in a conversation." },
    ],
    correctChoiceId: "a",
    explanation:
      "The context window is Claude's working memory for a request. It is separate from training data and includes more than just output budget.",
    choiceExplanations: {
      a: "Correct. Context is the request-time working memory available to the model.",
      b: "Incorrect. Instructions and tools also occupy the request budget.",
      c: "Incorrect. That describes an output constraint, only part of context budgeting.",
      d: "Incorrect. Older context can be compacted or dropped before a new request.",
    },
    sources: [
      {
        title: "Claude docs: Context windows",
        url: "https://platform.claude.com/docs/en/build-with-claude/context-windows",
      },
    ],
  },
  {
    id: "context-reliability-003",
    domain: "context-reliability",
    examTask: "5.1",
    difficulty: "applied",
    prompt:
      "A workflow repeatedly sends the same large system instructions and reference material. Which feature may reduce latency and cost?",
    choices: [
      { id: "a", text: "Prompt caching for stable reusable context." },
      { id: "b", text: "Cache complete model outputs under a key shared by all users." },
      { id: "c", text: "Move the stable reference after the changing user message." },
      { id: "d", text: "Batch the requests and retain every input verbatim." },
    ],
    correctChoiceId: "a",
    explanation:
      "Prompt caching is designed for stable repeated context. It does not replace good context design, but it can improve repeated-request economics.",
    choiceExplanations: {
      a: "Correct. Stable shared prefixes are a good fit for caching.",
      b: "Incorrect. Complete outputs may depend on user-specific inputs and permissions.",
      c: "Incorrect. The changing part prevents reuse of the whole prefix.",
      d: "Incorrect. Batching fits asynchronous throughput, but cache reuse addresses repeated prefixes.",
    },
    sources: [
      {
        title: "Claude docs: Prompt caching",
        url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
      },
    ],
  },
  {
    id: "context-reliability-004",
    domain: "context-reliability",
    difficulty: "scenario",
    prompt:
      "An app starts failing under high load with rate-limit errors. What is the most appropriate architectural response?",
    choices: [
      { id: "a", text: "Honour Retry-After when present, bound retries and throttle incoming work." },
      { id: "b", text: "Use a larger queue and retry at a fixed short interval." },
      { id: "c", text: "Route all throttled calls to a second model on the same limit." },
      { id: "d", text: "Retry requests that reached the provider and increase concurrency on timeouts." },
    ],
    correctChoiceId: "a",
    explanation:
      "Production Claude integrations should handle rate limits and transient failures deliberately with retry and traffic-shaping strategies.",
    choiceExplanations: {
      a: "Correct. Backoff and queueing protect both the app and upstream service.",
      b: "Incorrect. The queue helps absorption, but synchronised retries can worsen peaks.",
      c: "Incorrect. Changing models may not resolve the saturated quota or preserve quality.",
      d: "Incorrect. More concurrency increases pressure during saturation.",
    },
    sources: [
      {
        title: "Claude docs: Rate limits",
        url: "https://platform.claude.com/docs/en/api/rate-limits",
      },
    ],
  },
  {
    id: "context-reliability-005",
    domain: "context-reliability",
    examTask: "5.6",
    difficulty: "applied",
    prompt:
      "A RAG answer cites snippets that do not support its claims. Which evaluation should be added?",
    choices: [
      { id: "a", text: "Check whether each generated claim is supported by retrieved evidence." },
      { id: "b", text: "Measure citation coverage as the percentage of answers with links." },
      { id: "c", text: "Measure retrieval relevance to the user's search query." },
      { id: "d", text: "Grade response usefulness without showing the grader the retrieved evidence." },
    ],
    correctChoiceId: "a",
    explanation:
      "For grounded workflows, reliability depends on claim support, not just citation presence or style.",
    choiceExplanations: {
      a: "Correct. Evidence support is the relevant quality criterion.",
      b: "Incorrect. Coverage does not establish whether evidence supports claims.",
      c: "Incorrect. Relevant retrieval can still be misused in the generated answer.",
      d: "Incorrect. Usefulness measures a different property from support.",
    },
    sources: [
      {
        title: "Claude docs: Define success and build evaluations",
        url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests",
      },
    ],
  },
  {
    id: "context-reliability-006",
    domain: "context-reliability",
    examTask: "5.6",
    difficulty: "scenario",
    prompt:
      "A workflow can answer either from current user-provided documents or from general model knowledge. Which instruction improves reliability when documents are required?",
    choices: [
      { id: "a", text: "Ground each answer in the supplied documents and state which information is missing when the documents do not resolve the question." },
      { id: "b", text: "Allow general knowledge when the document has no matching paragraph." },
      { id: "c", text: "Ask for citations only for claims the model rates as uncertain." },
      { id: "d", text: "Require a document link per answer but allow the agent to infer missing details." },
    ],
    correctChoiceId: "a",
    explanation:
      "Grounded workflows need an explicit policy for missing evidence. Allowing uncertainty is safer than forcing unsupported answers.",
    choiceExplanations: {
      a: "Correct. It aligns the response with available evidence and permits honest uncertainty.",
      b: "Incorrect. That violates the requirement to use the documents as evidence.",
      c: "Incorrect. Confident unsupported claims would still pass through.",
      d: "Incorrect. The presence of a link does not support those inferences.",
    },
    sources: [
      {
        title: "Claude docs: Reduce hallucinations",
        url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
      },
    ],
  },
  {
    id: "agent-architecture-007",
    domain: "agent-architecture",
    examTask: "1.6",
    difficulty: "foundation",
    prompt: "When should an architect avoid introducing a multi-agent orchestration?",
    choices: [
      { id: "a", text: "When a direct model call or a single agent meets the requirement." },
      { id: "b", text: "When carrying out tasks that have fixed steps but separate owners." },
      { id: "c", text: "When the team lacks a shared tracing dashboard." },
      { id: "d", text: "When one agent can complete the task only by exceeding the latency target." },
    ],
    correctChoiceId: "a",
    explanation:
      "Multi-agent systems add coordination overhead, latency, cost, and failure modes. Start with the simplest architecture that meets the requirement reliably.",
    choiceExplanations: {
      a: "Correct. Simpler architectures are easier to debug, test, and operate when they are sufficient.",
      b: "Incorrect. Separate ownership alone does not establish whether a multi-agent design is justified.",
      c: "Incorrect. Tracing matters, but the requirements still determine whether agents are useful.",
      d: "Incorrect. Parallel delegation might improve latency in that situation.",
    },
    sources: [
      {
        title: "Microsoft Learn: AI agent orchestration patterns",
        url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns",
      },
    ],
  },
  {
    id: "agent-architecture-008",
    domain: "agent-architecture",
    examTask: "1.6",
    difficulty: "applied",
    prompt:
      "A workflow needs one model call plus a database lookup and application-owned business logic. Which architecture is the best starting point?",
    choices: [
      { id: "a", text: "Run the lookup and business rules in application code, then use one model call for the step that needs judgement." },
      { id: "b", text: "Use an autonomous single agent to own database reads and business rules." },
      { id: "c", text: "Use an orchestrator with separate agents for lookup and rule evaluation." },
      { id: "d", text: "Use a parallel workflow that runs a lookup and a model decision independently." },
    ],
    correctChoiceId: "a",
    explanation:
      "When the app can own the control flow and only needs model reasoning plus tools, a single-agent or Responses-style design is usually enough.",
    choiceExplanations: {
      a: "Correct. It keeps orchestration explicit while still giving the model access to needed data.",
      b: "Incorrect. The application should retain the stated business logic.",
      c: "Incorrect. Extra model calls are unnecessary for steps with predictable logic.",
      d: "Incorrect. If the model needs the lookup result, the steps have a dependency.",
    },
    sources: [
      {
        title: "OpenAI docs: Agents SDK",
        url: "https://developers.openai.com/api/docs/guides/agents",
      },
      {
        title: "Microsoft Learn: AI agent orchestration patterns",
        url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns",
      },
    ],
  },
  {
    id: "agent-architecture-009",
    domain: "agent-architecture",
    examTask: "1.6",
    difficulty: "scenario",
    prompt:
      "A contract workflow must select a template, customise clauses, check compliance, and then assess risk in that order. Which orchestration pattern best fits?",
    choices: [
      { id: "a", text: "Use a fixed sequence and pass validated results forward." },
      { id: "b", text: "Route each request directly to the most relevant specialist." },
      { id: "c", text: "Run compliance and risk checks concurrently against the original template." },
      { id: "d", text: "Use an open-ended agent loop to pick and revisit steps." },
    ],
    correctChoiceId: "a",
    explanation:
      "Sequential orchestration fits workflows with clear ordered dependencies. Each stage can build on validated output from the previous stage.",
    choiceExplanations: {
      a: "Correct. The task has a predictable pipeline with dependencies between steps.",
      b: "Incorrect. Routing can select a branch but does not enforce the full required sequence.",
      c: "Incorrect. Those checks would miss the customised clauses.",
      d: "Incorrect. An adaptive loop introduces flexibility where the dependencies are already known.",
    },
    sources: [
      {
        title: "Microsoft Learn: AI agent orchestration patterns",
        url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns",
      },
    ],
  },
  {
    id: "agent-architecture-010",
    domain: "agent-architecture",
    examTask: "1.2",
    difficulty: "scenario",
    prompt:
      "A risk review benefits from independent legal, technical, and operational perspectives. What is the main design requirement for concurrent agents?",
    choices: [
      { id: "a", text: "Give each reviewer a bounded task and define who will reconcile conflicts and how the findings will be combined." },
      { id: "b", text: "Give all agents the same task and select the majority answer." },
      { id: "c", text: "Allow each agent to amend a shared assessment while the others are running." },
      { id: "d", text: "Assign separate tasks and return all assessments independently to the user." },
    ],
    correctChoiceId: "a",
    explanation:
      "Concurrent orchestration is useful for independent perspectives, but it needs task boundaries and a conflict or aggregation strategy.",
    choiceExplanations: {
      a: "Correct. Parallel work needs scoped inputs and an explicit synthesis step.",
      b: "Incorrect. Voting suits redundant assessments, while these specialists cover distinct risks.",
      c: "Incorrect. Concurrent updates need ownership and an explicit reconciliation policy.",
      d: "Incorrect. Boundaries help, but unresolved disagreements still need synthesis.",
    },
    sources: [
      {
        title: "Microsoft Learn: AI agent orchestration patterns",
        url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns",
      },
      {
        title: "OpenAI Codex docs: Subagents",
        url: "https://learn.chatgpt.com/docs/agent-configuration/subagents",
      },
    ],
  },
  {
    id: "agent-architecture-012",
    domain: "agent-architecture",
    difficulty: "foundation",
    prompt: "What is a practical reason to keep agent state and run results observable?",
    choices: [
      { id: "a", text: "It supports debugging, evaluations and handover." },
      { id: "b", text: "It allows the main agent to inherit every worker's raw context." },
      { id: "c", text: "It makes the run deterministic enough to reuse outputs as regression baselines." },
      { id: "d", text: "It means the final answer can be graded without defining task success." },
    ],
    correctChoiceId: "a",
    explanation:
      "Agent workflows are easier to operate when intermediate state, outputs, and decisions can be inspected and evaluated.",
    choiceExplanations: {
      a: "Correct. Observability makes complex workflows debuggable and auditable.",
      b: "Incorrect. Visibility does not require loading raw worker histories into the model.",
      c: "Incorrect. Traces aid evaluation without making generation deterministic.",
      d: "Incorrect. Observing the run still needs a measure of quality.",
    },
    sources: [
      {
        title: "OpenAI docs: Agents SDK",
        url: "https://developers.openai.com/api/docs/guides/agents",
      },
      {
        title: "LangGraph docs: Overview",
        url: "https://docs.langchain.com/oss/python/langgraph/overview",
      },
    ],
  },
  {
    id: "tool-mcp-007",
    domain: "tool-mcp",
    difficulty: "foundation",
    prompt: "What is the core purpose of function calling in a model application?",
    choices: [
      { id: "a", text: "To let the model request application data and actions." },
      { id: "b", text: "To constrain the final answer to a typed response object." },
      { id: "c", text: "To choose which authenticated user can execute a service operation." },
      { id: "d", text: "To register which services the backend can invoke from ordinary code." },
    ],
    correctChoiceId: "a",
    explanation:
      "Function calling connects model reasoning to application capabilities through named tools, schemas, and application execution logic.",
    choiceExplanations: {
      a: "Correct. Tools bridge natural language intent to external systems and data.",
      b: "Incorrect. A response schema is a better fit when no action needs to happen.",
      c: "Incorrect. Permissions belong to the application and service.",
      d: "Incorrect. Function calling exposes selected capabilities to the model.",
    },
    sources: [
      {
        title: "OpenAI docs: Function calling",
        url: "https://developers.openai.com/api/docs/guides/function-calling",
      },
      {
        title: "Gemini API docs: Function calling",
        url: "https://aistudio.google.com/docs/function-calling",
      },
    ],
  },
  {
    id: "tool-mcp-008",
    domain: "tool-mcp",
    difficulty: "applied",
    prompt:
      "An OpenAI function uses strict mode and has an optional `delivery_date`. How should the schema represent that optional field?",
    choices: [
      { id: "a", text: "Include the field in `required` and allow `null` as a valid type." },
      { id: "b", text: "Allow null but omit the field from required." },
      { id: "c", text: "Use an empty string as the required date value when it is missing." },
      { id: "d", text: "Make the object nullable so the entire function request can be absent." },
    ],
    correctChoiceId: "a",
    explanation:
      "Strict schemas require all fields to be listed as required, while optional semantics can be represented by allowing `null`.",
    choiceExplanations: {
      a: "Correct. This preserves schema strictness while representing absence explicitly.",
      b: "Incorrect. That does not meet OpenAI strict-mode requirements.",
      c: "Incorrect. An empty string may violate the date contract and obscures absence.",
      d: "Incorrect. That loses the distinction between a missing date and a missing request.",
    },
    sources: [
      {
        title: "OpenAI docs: Function calling",
        url: "https://developers.openai.com/api/docs/guides/function-calling",
      },
    ],
  },
  {
    id: "tool-mcp-009",
    domain: "tool-mcp",
    examTask: "2.3",
    difficulty: "scenario",
    prompt:
      "A production assistant has many tools, but one request should only be allowed to search docs and fetch records. What should the application do?",
    choices: [
      { id: "a", text: "Expose only the allowed tools for that turn." },
      { id: "b", text: "Document the read-only expectation in each tool description." },
      { id: "c", text: "Expose all tools but ask for user approval for every write." },
      { id: "d", text: "Only validate the selected tool after its handler returns." },
    ],
    correctChoiceId: "a",
    explanation:
      "Tool availability should reflect the workflow's current permissions and intent. Restricting tools reduces accidental or unauthorized actions.",
    choiceExplanations: {
      a: "Correct. The app should make only appropriate capabilities available.",
      b: "Incorrect. Prompt guidance does not enforce which calls are available.",
      c: "Incorrect. Approval is useful where writes are allowed, but this turn should be read-only.",
      d: "Incorrect. The write may already have happened by then.",
    },
    sources: [
      {
        title: "OpenAI docs: Function calling",
        url: "https://developers.openai.com/api/docs/guides/function-calling",
      },
      {
        title: "OWASP Top 10 for LLMs 2026",
        url: "https://genai.owasp.org/top-10-for-llm-applications-2026/",
      },
    ],
  },
  {
    id: "tool-mcp-010",
    domain: "tool-mcp",
    examTask: "2.1",
    difficulty: "foundation",
    prompt: "In MCP, what information should a tool definition include so a model can use it correctly?",
    choices: [
      { id: "a", text: "A unique name, description, and input schema for expected parameters." },
      { id: "b", text: "A display title, output schema and example result." },
      { id: "c", text: "A name, description and reference to the REST endpoint." },
      { id: "d", text: "A name, input schema and a role inferred by the client from prior use." },
    ],
    correctChoiceId: "a",
    explanation:
      "MCP tools are discoverable capabilities. Names, descriptions, and schemas help clients and models choose and call them correctly.",
    choiceExplanations: {
      a: "Correct. These fields form the model-facing tool contract.",
      b: "Incorrect. This describes what comes back, but omits the input contract.",
      c: "Incorrect. Endpoint details do not specify validated MCP arguments.",
      d: "Incorrect. That may be valid protocol metadata, but a description gives the model the intended use immediately.",
    },
    sources: [
      {
        title: "MCP specification: Tools",
        url: "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
      },
    ],
  },
  {
    id: "tool-mcp-011",
    domain: "tool-mcp",
    difficulty: "applied",
    prompt:
      "A tool returns structured order data that downstream code will consume. Which server behaviour is most reliable?",
    choices: [
      { id: "a", text: "Return structured content that conforms to an output schema and validate it before use." },
      { id: "b", text: "Use a schema to validate the upstream response and return it as prose." },
      { id: "c", text: "Return the order object in structured content and validate only if the client reports a failure." },
      { id: "d", text: "Return a text JSON blob and have every client infer its own schema." },
    ],
    correctChoiceId: "a",
    explanation:
      "Structured tool output with schema validation gives clients a safer contract than scraping prose or passing raw upstream responses through unchecked.",
    choiceExplanations: {
      a: "Correct. It makes the output machine-readable and enforceable.",
      b: "Incorrect. The server validates the upstream payload but loses the typed downstream contract.",
      c: "Incorrect. This defers detection of malformed responses.",
      d: "Incorrect. Clients could diverge and break when the provider changes.",
    },
    sources: [
      {
        title: "MCP specification: Tools",
        url: "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
      },
      {
        title: "OWASP Top 10 for LLMs 2026",
        url: "https://genai.owasp.org/top-10-for-llm-applications-2026/",
      },
    ],
  },
  {
    id: "tool-mcp-012",
    domain: "tool-mcp",
    examTask: "4.3",
    difficulty: "scenario",
    prompt:
      "A product assistant needs to fetch live inventory before answering, then return a typed final summary to the UI. Which design separates responsibilities best?",
    choices: [
      { id: "a", text: "Use a function call to fetch live inventory before generation, then constrain the final summary with a response schema." },
      { id: "b", text: "Ask the model to emit lookup parameters and the final summary in the same response." },
      { id: "c", text: "Call the inventory tool and use its raw payload as the UI's final data contract." },
      { id: "d", text: "Preload the full inventory on each request and ask for a prose summary." },
    ],
    correctChoiceId: "a",
    explanation:
      "Function calling is for requesting external actions or data. Structured output is best for constraining the model's final response shape.",
    choiceExplanations: {
      a: "Correct. Each mechanism is used for the part it controls best.",
      b: "Incorrect. The summary would be generated before the live result is known.",
      c: "Incorrect. The lookup data and the user-facing summary have different responsibilities.",
      d: "Incorrect. This adds context overhead and leaves the UI to interpret free text.",
    },
    sources: [
      {
        title: "OpenAI docs: Structured outputs",
        url: "https://developers.openai.com/api/docs/guides/structured-outputs",
      },
      {
        title: "Gemini API docs: Structured outputs",
        url: "https://aistudio.google.com/docs/structured-output",
      },
    ],
  },
  {
    id: "claude-code-007",
    domain: "claude-code",
    difficulty: "foundation",
    prompt:
      "For a coding-agent task, which prompt structure gives the agent the clearest starting point?",
    choices: [
      { id: "a", text: "State the goal, supply the relevant repository context, and spell out constraints and verifiable completion criteria." },
      { id: "b", text: "Give the task and require the agent to ask about any omitted detail." },
      { id: "c", text: "Provide a list of implementation steps without explaining the objective." },
      { id: "d", text: "Provide repository background and let the agent decide when the work is complete." },
    ],
    correctChoiceId: "a",
    explanation:
      "Coding agents work more reliably when task prompts define the goal, context, constraints, and completion criteria.",
    choiceExplanations: {
      a: "Correct. These elements scope the work and make verification concrete.",
      b: "Incorrect. This leaves clear constraints and success criteria implicit.",
      c: "Incorrect. It makes trade-offs harder when the proposed steps do not fit the code.",
      d: "Incorrect. The agent still needs a concrete target and verification criteria.",
    },
    sources: [
      {
        title: "OpenAI Codex docs: Best practices",
        url: "https://learn.chatgpt.com/guides/best-practices",
      },
    ],
  },
  {
    id: "claude-code-008",
    domain: "claude-code",
    difficulty: "applied",
    prompt:
      "A coding agent repeatedly needs the same repository test command, lint command, and review expectations. Where should a Codex team put this durable guidance?",
    choices: [
      { id: "a", text: "In a shared project AGENTS.md committed with the code." },
      { id: "b", text: "Put commands in a per-user AGENTS.md shared through chat." },
      { id: "c", text: "Put commands in CI and assume the agent will infer every local workflow." },
      { id: "d", text: "Copy team guidance into each task prompt." },
    ],
    correctChoiceId: "a",
    explanation:
      "Durable repository guidance belongs in a shared instruction file so future agent sessions load the same expectations.",
    choiceExplanations: {
      a: "Correct. Shared instructions make conventions visible and repeatable.",
      b: "Incorrect. User-level configuration does not travel with the repository.",
      c: "Incorrect. CI can show commands but may not cover local conventions and review expectations.",
      d: "Incorrect. This is workable for temporary context but creates repeated manual maintenance.",
    },
    sources: [
      {
        title: "OpenAI Codex docs: AGENTS.md",
        url: "https://learn.chatgpt.com/docs/agent-configuration/agents-md",
      },
    ],
  },
  {
    id: "claude-code-009",
    domain: "claude-code",
    difficulty: "scenario",
    prompt:
      "A coding agent is about to start an ambiguous, multi-file refactor. What should the user ask for before implementation?",
    choices: [
      { id: "a", text: "Ask for a plan that exposes assumptions and checks." },
      { id: "b", text: "Ask for a small first edit and let its test failures reveal the scope." },
      { id: "c", text: "Request an implementation plan that omits unknowns so decisions can wait." },
      { id: "d", text: "Ask several agents for competing patches before assessing the boundaries." },
    ],
    correctChoiceId: "a",
    explanation:
      "Planning first is useful for complex or ambiguous coding-agent tasks because it surfaces scope, assumptions, and checks before edits begin.",
    choiceExplanations: {
      a: "Correct. A plan makes the work reviewable before changes are made.",
      b: "Incorrect. A probe helps on familiar work, but premature edits can obscure the decision.",
      c: "Incorrect. Unknowns are part of what makes a planning pass valuable.",
      d: "Incorrect. This spends implementation effort before clarifying the scope.",
    },
    sources: [
      {
        title: "OpenAI Codex docs: Best practices",
        url: "https://learn.chatgpt.com/guides/best-practices",
      },
    ],
  },
  {
    id: "claude-code-010",
    domain: "claude-code",
    difficulty: "scenario",
    prompt:
      "A coding agent can split work across subagents. Which task is the best first candidate for parallel subagents?",
    choices: [
      { id: "a", text: "Scope independent investigations and request a concise result." },
      { id: "b", text: "Delegate tightly coupled changes that share a schema and migration." },
      { id: "c", text: "Use parallel agents to approve the same release independently." },
      { id: "d", text: "Delegate each step of a task where every output is needed by the next step." },
    ],
    correctChoiceId: "a",
    explanation:
      "Parallel subagents are strongest for independent read-heavy exploration, triage, testing, or summarisation. Write-heavy overlap creates coordination overhead.",
    choiceExplanations: {
      a: "Correct. It uses parallelism without causing edit conflicts.",
      b: "Incorrect. Concurrent work would need explicit sequencing and shared contract ownership.",
      c: "Incorrect. Independent review can help, but the actual release requires a single coordinated authority.",
      d: "Incorrect. Those dependencies limit the value of parallel workers.",
    },
    sources: [
      {
        title: "OpenAI Codex docs: Subagents",
        url: "https://learn.chatgpt.com/docs/agent-configuration/subagents",
      },
    ],
  },
  {
    id: "claude-code-011",
    domain: "claude-code",
    difficulty: "applied",
    prompt:
      "Why should subagents return distilled findings instead of dumping every command log into the main coding-agent thread?",
    choices: [
      { id: "a", text: "It leaves space for requirements and synthesis." },
      { id: "b", text: "It makes the coordinator trust findings without checking them." },
      { id: "c", text: "It prevents workers from consuming tokens on local investigation." },
      { id: "d", text: "It lets the coordinator discard trace records after the run." },
    ],
    correctChoiceId: "a",
    explanation:
      "Subagent summaries reduce context pollution while still preserving the findings the coordinator needs to decide and act.",
    choiceExplanations: {
      a: "Correct. The coordinator needs signal, not every intermediate detail.",
      b: "Incorrect. A useful summary preserves the evidence needed for checks.",
      c: "Incorrect. The logs still exist in the worker context.",
      d: "Incorrect. Condensing context and retaining an audit record serve separate goals.",
    },
    sources: [
      {
        title: "OpenAI Codex docs: Subagents",
        url: "https://learn.chatgpt.com/docs/agent-configuration/subagents",
      },
    ],
  },
  {
    id: "claude-code-012",
    domain: "claude-code",
    difficulty: "foundation",
    prompt: "What is the role of MCP in a coding-agent environment such as Codex?",
    choices: [
      { id: "a", text: "It connects the agent to external tools and data." },
      { id: "b", text: "It packages reusable workflow instructions for on-demand discovery." },
      { id: "c", text: "It specifies how to delegate context and merge subagent outputs." },
      { id: "d", text: "It approves new capabilities based on an instruction file in the repository." },
    ],
    correctChoiceId: "a",
    explanation:
      "MCP is an integration protocol for connecting agents to tools and context. It extends what the agent can inspect or invoke, but it does not replace project verification.",
    choiceExplanations: {
      a: "Correct. MCP provides a standard integration path for external capabilities.",
      b: "Incorrect. That describes an Agent Skill.",
      c: "Incorrect. Delegation and synthesis are responsibilities of the agent's runtime.",
      d: "Incorrect. MCP connects capabilities while the host controls access.",
    },
    sources: [
      {
        title: "OpenAI Codex docs: Model Context Protocol",
        url: "https://learn.chatgpt.com/docs/extend/mcp?surface=cli",
      },
      {
        title: "MCP docs: What is MCP?",
        url: "https://modelcontextprotocol.io/docs/getting-started/intro",
      },
    ],
  },
  {
    id: "claude-code-013",
    domain: "claude-code",
    examTask: "3.2",
    difficulty: "foundation",
    prompt: "What is the minimum required structure for an Agent Skill?",
    choices: [
      { id: "a", text: "A directory with a SKILL.md containing metadata and instructions." },
      { id: "b", text: "A directory with a README and a separate manifest listing the skill." },
      { id: "c", text: "A SKILL.md containing procedural steps with a name inferred from the filename." },
      { id: "d", text: "A manifest with name and description plus a separate unreferenced procedure file." },
    ],
    correctChoiceId: "a",
    explanation:
      "Agent Skills are portable folders. The required core is a `SKILL.md` file with metadata such as `name` and `description`, plus the instructions the agent should follow.",
    choiceExplanations: {
      a: "Correct. The skill directory and `SKILL.md` are the required portable unit.",
      b: "Incorrect. The portable format specifies SKILL.md as the entry point.",
      c: "Incorrect. The name and description are required metadata.",
      d: "Incorrect. Metadata and instructions belong together in the required entry point.",
    },
    sources: [
      {
        title: "Agent Skills: Specification",
        url: "https://agentskills.io/specification",
      },
    ],
  },
  {
    id: "claude-code-014",
    domain: "claude-code",
    examTask: "3.2",
    difficulty: "applied",
    prompt:
      "A team writes a skill for handling release notes. Which `description` best helps an agent activate it at the right time?",
    choices: [
      {
        id: "a",
        text: "Draft release notes from changelogs and merged PRs. Use when asked for release announcements.",
      },
      { id: "b", text: "Apply the repository's editorial conventions to text generated for release communication." },
      { id: "c", text: "Prepare release content whenever working on a branch close to a release date." },
      { id: "d", text: "Summarise merged changes from PR titles, changelog entries and commit descriptions." },
    ],
    correctChoiceId: "a",
    explanation:
      "A useful skill description says what the skill does and when to use it. Specific trigger phrases help discovery without causing unrelated tasks to load the skill.",
    choiceExplanations: {
      a: "Correct. It combines capability, inputs, and clear activation cues.",
      b: "Incorrect. This describes a style concern but omits typical release-note tasks and inputs.",
      c: "Incorrect. Branch timing is a weak signal for whether the user wants release notes.",
      d: "Incorrect. It names inputs but omits when a release-note workflow should activate.",
    },
    sources: [
      {
        title: "Agent Skills: Specification",
        url: "https://agentskills.io/specification",
      },
      {
        title: "Agent Skills: Optimizing skill descriptions",
        url: "https://agentskills.io/skill-creation/optimizing-descriptions",
      },
    ],
  },
  {
    id: "claude-code-015",
    domain: "claude-code",
    examTask: "3.2",
    difficulty: "scenario",
    prompt:
      "A repository has twenty specialised Agent Skills. What makes this practical without loading every instruction into the model at startup?",
    choices: [
      { id: "a", text: "Load descriptions first, then open the matching skill on demand." },
      { id: "b", text: "Load the full body of each skill and postpone reading optional references." },
      { id: "c", text: "Load only skill names and use them as the complete selection signal." },
      { id: "d", text: "Have the user choose a skill before every task starts." },
    ],
    correctChoiceId: "a",
    explanation:
      "Progressive disclosure keeps many skills available with a small discovery footprint. The agent loads more detail only after a task matches a skill.",
    choiceExplanations: {
      a: "Correct. Discovery metadata is cheap, while full instructions are loaded on demand.",
      b: "Incorrect. That still spends context on all skill instructions.",
      c: "Incorrect. Descriptions contribute purpose and trigger information.",
      d: "Incorrect. Manual invocation works, but discovery makes selection possible on relevant requests.",
    },
    sources: [
      {
        title: "Agent Skills: Overview",
        url: "https://agentskills.io/home",
      },
      {
        title: "Agent Skills: Specification",
        url: "https://agentskills.io/specification",
      },
    ],
  },
  {
    id: "claude-code-016",
    domain: "claude-code",
    examTask: "3.2",
    difficulty: "applied",
    prompt:
      "A skill needs detailed API tables and a reusable report template, but the core procedure is short. How should the skill be organised?",
    choices: [
      {
        id: "a",
        text: "Keep SKILL.md concise and link to bundled references and assets.",
      },
      { id: "b", text: "Put the full tables in SKILL.md and load the template when needed." },
      { id: "c", text: "Move both the procedure and references into separate files loaded together." },
      { id: "d", text: "Bundle only the template and fetch API tables from arbitrary links at runtime." },
    ],
    correctChoiceId: "a",
    explanation:
      "Skills can bundle optional resources. Keeping the core instructions concise and loading references or assets only when needed preserves context while retaining reusable material.",
    choiceExplanations: {
      a: "Correct. This follows progressive disclosure and keeps the skill maintainable.",
      b: "Incorrect. Large tables still consume context each time the skill is invoked.",
      c: "Incorrect. Loading everything together loses the main benefit of progressive disclosure.",
      d: "Incorrect. Unpinned live sources may be unnecessary for repeated local work.",
    },
    sources: [
      {
        title: "Agent Skills: Specification",
        url: "https://agentskills.io/specification",
      },
      {
        title: "Agent Skills: Best practices",
        url: "https://agentskills.io/skill-creation/best-practices",
      },
    ],
  },
  {
    id: "claude-code-017",
    domain: "claude-code",
    examTask: "3.2",
    difficulty: "scenario",
    prompt:
      "A team is deciding whether to create a new Agent Skill after repeatedly correcting agents during incident-summary work. What is the strongest reason to add one?",
    choices: [
      {
        id: "a",
        text: "The same exceptions recur and a reusable procedure can capture them.",
      },
      { id: "b", text: "The team needs a rule to block submissions that contain restricted data." },
      { id: "c", text: "The procedure is still changing each time and the team wants a shared draft." },
      { id: "d", text: "The organisation wants a short preference applied to every task in the repository." },
    ],
    correctChoiceId: "a",
    explanation:
      "Skills are most valuable when they capture reusable expertise, concrete procedures, and project-specific gotchas that improve repeated agent work.",
    choiceExplanations: {
      a: "Correct. Real repeated corrections are strong source material for a useful skill.",
      b: "Incorrect. An enforceable validation check better serves a mandatory block.",
      c: "Incorrect. Gather representative cases before turning an unstable workflow into durable instructions.",
      d: "Incorrect. Persistent project instructions suit a broad preference.",
    },
    sources: [
      {
        title: "Agent Skills: Best practices",
        url: "https://agentskills.io/skill-creation/best-practices",
      },
      {
        title: "Agent Skills: Evaluating skill output quality",
        url: "https://agentskills.io/skill-creation/evaluating-skills",
      },
    ],
  },
  {
    id: "prompt-structured-output-007",
    domain: "prompt-structured-output",
    examTask: "4.3",
    difficulty: "foundation",
    prompt: "What is the main advantage of schema-based structured outputs over basic JSON mode?",
    choices: [
      { id: "a", text: "A declared schema constrains fields and allowed values." },
      { id: "b", text: "It guarantees every extracted fact matches its original source." },
      { id: "c", text: "It makes malformed response recovery unnecessary across all stop reasons." },
      { id: "d", text: "It standardises syntax so that any valid application object can be inferred." },
    ],
    correctChoiceId: "a",
    explanation:
      "Structured outputs provide a stronger contract than valid JSON alone by constraining fields, types, and allowed values.",
    choiceExplanations: {
      a: "Correct. Schema adherence is the key reliability improvement.",
      b: "Incorrect. Structure constrains syntax and values, but evidence still needs checking.",
      c: "Incorrect. Refusal and truncation still need handling.",
      d: "Incorrect. Basic JSON already provides syntax; a schema describes the expected shape.",
    },
    sources: [
      {
        title: "OpenAI docs: Structured outputs",
        url: "https://developers.openai.com/api/docs/guides/structured-outputs",
      },
    ],
  },
  {
    id: "prompt-structured-output-009",
    domain: "prompt-structured-output",
    examTask: "4.4",
    difficulty: "scenario",
    prompt:
      "A schema-compliant extraction returns a valid date field, but the date is not present in the source document. What should the application do?",
    choices: [
      { id: "a", text: "Reject the field as unsupported, then use evidence checks or route ambiguous dates for review before consuming the record." },
      { id: "b", text: "Retry after tightening the date's format constraint." },
      { id: "c", text: "Accept a valid date above a model-reported confidence threshold." },
      { id: "d", text: "Convert the date to an application default when evidence is missing." },
    ],
    correctChoiceId: "a",
    explanation:
      "Structured outputs can enforce format, but the application still needs to validate whether values are supported by source evidence and business rules.",
    choiceExplanations: {
      a: "Correct. Format validation and factual validation are different checks.",
      b: "Incorrect. The existing value already passes the type and format checks.",
      c: "Incorrect. Confidence cannot establish source support.",
      d: "Incorrect. A default can blur the difference between absence and a verified date.",
    },
    sources: [
      {
        title: "Gemini API docs: Structured outputs",
        url: "https://aistudio.google.com/docs/structured-output",
      },
      {
        title: "OpenAI docs: Structured outputs",
        url: "https://developers.openai.com/api/docs/guides/structured-outputs",
      },
    ],
  },
  {
    id: "prompt-structured-output-011",
    domain: "prompt-structured-output",
    difficulty: "applied",
    prompt:
      "A reasoning model receives a highly detailed prompt that specifies every micro-step. It performs worse on varied tasks. What adjustment is most appropriate?",
    choices: [
      { id: "a", text: "Specify the goal and output contract, then allow flexible reasoning." },
      { id: "b", text: "Add examples that demonstrate the same detailed sequence for more inputs." },
      { id: "c", text: "Drop the output contract and ask the model to infer what the consumer needs." },
      { id: "d", text: "Require a fixed number of intermediate steps and simplify the wording." },
    ],
    correctChoiceId: "a",
    explanation:
      "Prompting should give enough direction for the task without overfitting the model to brittle procedural instructions.",
    choiceExplanations: {
      a: "Correct. Clear goals and constraints preserve flexibility where the model should reason.",
      b: "Incorrect. This may reinforce the procedural constraint that is hurting generalisation.",
      c: "Incorrect. The output contract remains useful even when the reasoning process is flexible.",
      d: "Incorrect. The added step count preserves the main source of rigidity.",
    },
    sources: [
      {
        title: "OpenAI docs: Prompt engineering",
        url: "https://developers.openai.com/api/docs/guides/prompt-engineering",
      },
    ],
  },
  {
    id: "prompt-structured-output-012",
    domain: "prompt-structured-output",
    examTask: "4.3",
    difficulty: "scenario",
    prompt:
      "A UI needs a model response with separate fields for `summary`, `risk_level`, and `next_action`. The model does not need to call any external system. Which mechanism fits best?",
    choices: [
      { id: "a", text: "Structured output for the final response shape." },
      { id: "b", text: "A client-side function whose handler only serialises the three fields." },
      { id: "c", text: "JSON mode with the field names listed in the prompt." },
      { id: "d", text: "A fixed Markdown template validated after parsing." },
    ],
    correctChoiceId: "a",
    explanation:
      "When the goal is to shape the model's final answer for application consumption, structured output is the natural fit.",
    choiceExplanations: {
      a: "Correct. The response needs a typed final format, not a tool call.",
      b: "Incorrect. A function can carry fields, but the task only needs a final response contract.",
      c: "Incorrect. Valid JSON alone does not constrain the field names or types.",
      d: "Incorrect. Post-hoc parsing adds a failure point for a contract the model can enforce directly.",
    },
    sources: [
      {
        title: "OpenAI docs: Structured outputs",
        url: "https://developers.openai.com/api/docs/guides/structured-outputs",
      },
      {
        title: "Gemini API docs: Structured outputs",
        url: "https://aistudio.google.com/docs/structured-output",
      },
    ],
  },
  {
    id: "context-reliability-007",
    domain: "context-reliability",
    difficulty: "foundation",
    prompt: "Why should teams run evaluations before upgrading the model used by an LLM application?",
    choices: [
      { id: "a", text: "Run representative application cases against explicit acceptance criteria and compare the outcomes with the current model." },
      { id: "b", text: "To compare average latency and token use on a single reference prompt." },
      { id: "c", text: "To approve a change once the new model matches the previous model's wording." },
      { id: "d", text: "To reuse a public benchmark as a proxy for the application's workload." },
    ],
    correctChoiceId: "a",
    explanation:
      "Model changes can improve some behaviours while regressing others. Evaluations give teams evidence before rollout.",
    choiceExplanations: {
      a: "Correct. Representative evals catch regressions and guide iteration.",
      b: "Incorrect. Performance matters, but a single case cannot reveal behaviour across tasks.",
      c: "Incorrect. Identical wording is unnecessary when meaningful behaviour is preserved.",
      d: "Incorrect. External benchmarks can supplement application-specific evidence.",
    },
    sources: [
      {
        title: "OpenAI docs: Evaluation best practices",
        url: "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
      },
    ],
  },
  {
    id: "context-reliability-008",
    domain: "context-reliability",
    difficulty: "applied",
    prompt:
      "A user asks for current regulatory information that may have changed recently. Which architecture best improves answer reliability?",
    choices: [
      { id: "a", text: "Retrieve current authoritative sources and cite the evidence." },
      { id: "b", text: "Fetch the most recent search result and use its publication date as the only check." },
      { id: "c", text: "Use a cache of past model answers and refresh it when users report errors." },
      { id: "d", text: "Search only if the model says its prior knowledge may be stale." },
    ],
    correctChoiceId: "a",
    explanation:
      "Fresh or changing topics need runtime grounding in current sources. Evidence also lets users and evaluators inspect support for claims.",
    choiceExplanations: {
      a: "Correct. Retrieval or search grounds the answer in current evidence.",
      b: "Incorrect. Recent results can still lack authority or omit jurisdiction.",
      c: "Incorrect. User reports are a delayed signal for time-sensitive information.",
      d: "Incorrect. The model's confidence does not establish that a regulation is current.",
    },
    sources: [
      {
        title: "Gemini API docs: Google Search grounding",
        url: "https://aistudio.google.com/docs/google-search",
      },
    ],
  },
  {
    id: "context-reliability-009",
    domain: "context-reliability",
    difficulty: "scenario",
    prompt:
      "A banking assistant must avoid illegal investment advice and redact personally identifiable information. What should the architecture include?",
    choices: [
      { id: "a", text: "Configurable guardrails or policy checks around both user input and model responses." },
      { id: "b", text: "Screen user messages for sensitive data and let an output prompt handle advice." },
      { id: "c", text: "Filter generated responses but send raw personal data to every model and tool." },
      { id: "d", text: "Log requests for a scheduled human review and apply filters only when incidents occur." },
    ],
    correctChoiceId: "a",
    explanation:
      "High-risk applications need explicit safeguards for harmful content, denied topics, sensitive information, and response handling.",
    choiceExplanations: {
      a: "Correct. Guardrails make safety policy enforceable and testable.",
      b: "Incorrect. The response path still lacks independent policy enforcement.",
      c: "Incorrect. Output filtering does not protect data already shared upstream.",
      d: "Incorrect. Retrospective review cannot prevent an unsafe response.",
    },
    sources: [
      {
        title: "AWS docs: Amazon Bedrock Guardrails",
        url: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
      },
      {
        title: "NIST AI Risk Management Framework",
        url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10",
      },
    ],
  },
  {
    id: "context-reliability-010",
    domain: "context-reliability",
    difficulty: "applied",
    prompt:
      "A support agent reads customer-provided webpages before deciding whether to call internal tools. What is the main security concern?",
    choices: [
      { id: "a", text: "The page can contain instructions that steer internal tool calls." },
      { id: "b", text: "The retrieved page may be stale even when its instructions are trustworthy." },
      { id: "c", text: "The agent may have too little space to include all webpages in its answer." },
      { id: "d", text: "The page could contain incorrect product data that should be cross-checked." },
    ],
    correctChoiceId: "a",
    explanation:
      "Retrieved or user-controlled content should be treated as untrusted data, especially before tool use or sensitive decisions.",
    choiceExplanations: {
      a: "Correct. Prompt injection can target the model's instructions and tool choices.",
      b: "Incorrect. Freshness is a data-quality concern, separate from untrusted instructions influencing actions.",
      c: "Incorrect. Context budgeting is a different issue from tool-use integrity.",
      d: "Incorrect. Factual errors matter, but retrieved instructions also threaten how the agent acts.",
    },
    sources: [
      {
        title: "OWASP Top 10 for LLMs 2026",
        url: "https://genai.owasp.org/top-10-for-llm-applications-2026/",
      },
    ],
  },
  {
    id: "context-reliability-011",
    domain: "context-reliability",
    difficulty: "scenario",
    prompt:
      "An agent can read private documents, send emails, and delete records. Which risk does this most directly create if permissions are too broad?",
    choices: [
      { id: "a", text: "Excessive agency due to permissions beyond the intended task." },
      { id: "b", text: "Sensitive information disclosure from retaining transcripts in observability tools." },
      { id: "c", text: "Improper output handling when generated text is passed to other systems." },
      { id: "d", text: "Unbounded consumption from repeatedly querying the same documents." },
    ],
    correctChoiceId: "a",
    explanation:
      "Agents should receive the least privilege needed for the task. Broad read and write powers increase the blast radius of mistakes or attacks.",
    choiceExplanations: {
      a: "Correct. Excessive permissions are a core agentic application risk.",
      b: "Incorrect. Disclosure is possible, but wide authority directly creates excessive agency.",
      c: "Incorrect. This concerns how outputs are consumed, even with scoped tools.",
      d: "Incorrect. Excess resource use is a separate risk from granting unnecessary capabilities.",
    },
    sources: [
      {
        title: "OWASP Top 10 for LLMs 2026",
        url: "https://genai.owasp.org/top-10-for-llm-applications-2026/",
      },
      {
        title: "MCP specification: Tools",
        url: "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
      },
    ],
  },
  {
    id: "context-reliability-012",
    domain: "context-reliability",
    difficulty: "foundation",
    prompt: "What is the role of an AI risk management framework in an LLM application programme?",
    choices: [
      { id: "a", text: "To help teams identify and manage risks through the lifecycle." },
      { id: "b", text: "To supply a catalogue of approved models for common use cases." },
      { id: "c", text: "To define a single release threshold across all AI applications." },
      { id: "d", text: "To delegate responsibility for product risks to the model provider." },
    ],
    correctChoiceId: "a",
    explanation:
      "Risk management frameworks provide a governance structure for trustworthy AI work, but they do not replace implementation-specific tests or accountability.",
    choiceExplanations: {
      a: "Correct. Frameworks help teams reason systematically about risk across the lifecycle.",
      b: "Incorrect. A risk framework does not pre-approve product choices.",
      c: "Incorrect. Thresholds depend on the context, impact and intended use.",
      d: "Incorrect. The deploying organisation still needs to assess and manage risks.",
    },
    sources: [
      {
        title: "NIST AI Risk Management Framework",
        url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10",
      },
    ],
  },
  {
    id: "agent-architecture-013",
    domain: "agent-architecture",
    examTask: "1.1",
    caseStudy: "service-desk",
    difficulty: "scenario",
    prompt:
      "The Claude Messages API returns a client-side tool request for a warranty check. The same run can finish after it receives the result. What should the runner do?",
    choices: [
      { id: "a", text: "Run the allowed lookup and return its result with the same tool ID." },
      { id: "b", text: "Start a fresh request with the lookup result in the system prompt." },
      { id: "c", text: "Treat any successful API response as the end of the run and display its text blocks." },
      { id: "d", text: "Repeat the original Messages request with a higher output limit." },
    ],
    correctChoiceId: "a",
    explanation:
      "The result completes the tool exchange and the turn budget bounds the loop.",
    choiceExplanations: {
      a: "Correct. The result completes the tool exchange and the turn budget bounds the loop.",
      b: "Incorrect. A fresh request loses the tool-use context and correlation.",
      c: "Incorrect. A successful response can be an intermediate tool request.",
      d: "Incorrect. The runner needs to provide the requested data, not ask for the same call again.",
    },
    sources: [
      { title: "Handle tool calls", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls" },
    ],
  },
  {
    id: "agent-architecture-014",
    domain: "agent-architecture",
    examTask: "1.4",
    caseStudy: "service-desk",
    difficulty: "scenario",
    prompt:
      "The replacement endpoint times out after receiving a valid request. The service might already have created the shipment. What should the runner do?",
    choices: [
      { id: "a", text: "Check status or reuse the same idempotency key if supported." },
      { id: "b", text: "Retry with a fresh request ID after a short backoff." },
      { id: "c", text: "Use the user's approval as evidence that the shipment was created." },
      { id: "d", text: "Switch to a second shipment tool and correlate both results later." },
    ],
    correctChoiceId: "a",
    explanation:
      "The stable operation identity prevents duplicate actions.",
    choiceExplanations: {
      a: "Correct. The stable operation identity prevents duplicate actions.",
      b: "Incorrect. A new operation ID can create a second shipment.",
      c: "Incorrect. Approval records intent, not execution status.",
      d: "Incorrect. A second tool can repeat the side effect before reconciliation.",
    },
    sources: [
      { title: "AWS Builders' Library: Making retries safe", url: "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/" },
    ],
  },
  {
    id: "agent-architecture-015",
    domain: "agent-architecture",
    examTask: "1.5",
    caseStudy: "service-desk",
    difficulty: "scenario",
    prompt:
      "A support policy requires every proposed shipment to pass an account eligibility check before execution. Where should that check run?",
    choices: [
      { id: "a", text: "In a pre-execution hook with a deterministic check against account state." },
      { id: "b", text: "In a post-execution hook that marks ineligible shipments for review." },
      { id: "c", text: "In a skill included in the agent's default instructions." },
      { id: "d", text: "In a pre-execution hook that passes through while the policy service is unavailable." },
    ],
    correctChoiceId: "a",
    explanation:
      "The check can block the call before it changes state.",
    choiceExplanations: {
      a: "Correct. The check can block the call before it changes state.",
      b: "Incorrect. The shipment may already have been created.",
      c: "Incorrect. The skill can guide selection but does not enforce the check.",
      d: "Incorrect. A mandatory prerequisite requires a deliberate stop when eligibility cannot be checked.",
    },
    sources: [
      { title: "Claude Agent SDK hooks", url: "https://code.claude.com/docs/en/agent-sdk/hooks" },
    ],
  },
  {
    id: "agent-architecture-016",
    domain: "agent-architecture",
    examTask: "1.7",
    difficulty: "scenario",
    prompt:
      "An Agent SDK investigation has reached a common checkpoint. Two engineers want to explore different fixes without mixing their follow-up messages. How should they proceed?",
    choices: [
      { id: "a", text: "Fork the checkpoint and brief each branch on current repository state." },
      { id: "b", text: "Resume the same session for both fixes and tag each message with the branch name." },
      { id: "c", text: "Start two clean sessions with only the latest user message." },
      { id: "d", text: "Compact the checkpoint and run both fixes in a single conversation." },
    ],
    correctChoiceId: "a",
    explanation:
      "Forking preserves the shared baseline and keeps session histories separate.",
    choiceExplanations: {
      a: "Correct. Forking preserves the shared baseline and keeps session histories separate.",
      b: "Incorrect. Tags do not isolate the history of concurrent investigations.",
      c: "Incorrect. This isolates the work but loses shared findings and constraints.",
      d: "Incorrect. Compaction changes history size but still gives both investigations one session.",
    },
    sources: [
      { title: "Claude Agent SDK sessions", url: "https://code.claude.com/docs/en/agent-sdk/sessions" },
    ],
  },
  {
    id: "agent-architecture-017",
    domain: "agent-architecture",
    examTask: "1.6",
    difficulty: "scenario",
    prompt:
      "A repository migration has known mechanical changes but also depends on discovering legacy integrations. How should you split the work?",
    choices: [
      { id: "a", text: "Fix the mechanical steps and adapt investigation to discovered dependencies." },
      { id: "b", text: "Specify every investigation task before inspecting the repository." },
      { id: "c", text: "Let one adaptive loop determine the order of all known mechanical changes each time." },
      { id: "d", text: "Give each worker a directory and have it migrate everything it finds independently." },
    ],
    correctChoiceId: "a",
    explanation:
      "Predictable work benefits from fixed steps; uncertain discovery benefits from adaptation.",
    choiceExplanations: {
      a: "Correct. Predictable work benefits from fixed steps; uncertain discovery benefits from adaptation.",
      b: "Incorrect. A fixed list can miss dependencies you do not yet know about.",
      c: "Incorrect. This sacrifices predictable control for steps with established dependencies.",
      d: "Incorrect. Directory boundaries may cut across contracts that need coordination.",
    },
    sources: [
      { title: "Building effective agents", url: "https://www.anthropic.com/research/building-effective-agents" },
    ],
  },
  {
    id: "tool-mcp-013",
    domain: "tool-mcp",
    examTask: "2.2",
    caseStudy: "service-desk",
    difficulty: "scenario",
    prompt:
      "The warranty MCP tool can fail with an upstream timeout or a rejected product identifier. How should it return these failures?",
    choices: [
      { id: "a", text: "Return a tool error with a category and retry guidance." },
      { id: "b", text: "Return an empty successful result and add the error to an operator log." },
      { id: "c", text: "Return the same retryable error for both failures with different messages." },
      { id: "d", text: "Report both failures as an unknown tool at the protocol layer." },
    ],
    correctChoiceId: "a",
    explanation:
      "The caller can distinguish a transient failure from input that needs correction.",
    choiceExplanations: {
      a: "Correct. The caller can distinguish a transient failure from input that needs correction.",
      b: "Incorrect. The caller could mistake lack of data for absence of warranty coverage.",
      c: "Incorrect. Repeating an invalid request does not address the validation failure.",
      d: "Incorrect. The tool exists and ran, so the protocol error would misstate what happened.",
    },
    sources: [
      { title: "MCP tools: Error handling", url: "https://modelcontextprotocol.io/specification/2026-07-28/server/tools#error-handling" },
    ],
  },
  {
    id: "tool-mcp-014",
    domain: "tool-mcp",
    examTask: "2.4",
    difficulty: "scenario",
    prompt:
      "A team needs one Claude Code MCP server shared across the repository and one personal experimental server. How should they configure them?",
    choices: [
      { id: "a", text: "Use project scope for the shared server and user scope for the experiment." },
      { id: "b", text: "Put both in project scope and ask colleagues to skip the experimental server." },
      { id: "c", text: "Put both in user scope and document how to copy them after every change." },
      { id: "d", text: "Commit a project configuration including the production token so every clone works immediately." },
    ],
    correctChoiceId: "a",
    explanation:
      "The team configuration travels with the repository while personal configuration stays local.",
    choiceExplanations: {
      a: "Correct. The team configuration travels with the repository while personal configuration stays local.",
      b: "Incorrect. Both configurations are then shared.",
      c: "Incorrect. That makes the shared configuration drift across developers.",
      d: "Incorrect. Shared configuration can reference environment values without committing credentials.",
    },
    sources: [
      { title: "Claude Code MCP scopes", url: "https://code.claude.com/docs/en/mcp" },
    ],
  },
  {
    id: "tool-mcp-015",
    domain: "tool-mcp",
    examTask: "2.5",
    difficulty: "scenario",
    prompt:
      "You know the validator emits an unusual error string but do not know which file contains it. Which first step best narrows the search?",
    choices: [
      { id: "a", text: "Use Grep to find the string and then Read the relevant source file." },
      { id: "b", text: "Use Glob to list all validator-like filenames and read the largest file." },
      { id: "c", text: "Use Read on the project entry point and follow imports one by one." },
      { id: "d", text: "Use a repository-wide file listing and inspect recently modified files first." },
    ],
    correctChoiceId: "a",
    explanation:
      "A content search identifies candidates before loading their full contents.",
    choiceExplanations: {
      a: "Correct. A content search identifies candidates before loading their full contents.",
      b: "Incorrect. A filename match might miss the code that emits the error.",
      c: "Incorrect. This is slower when a distinctive search term is known.",
      d: "Incorrect. Modification dates do not reliably identify the source of the message.",
    },
    sources: [
      { title: "Claude Code tools reference", url: "https://code.claude.com/docs/en/tools-reference" },
    ],
  },
  {
    id: "claude-code-018",
    domain: "claude-code",
    examTask: "3.1",
    caseStudy: "ci-review",
    difficulty: "scenario",
    prompt:
      "The team wants coding conventions shared and access to deployment credentials blocked. How should the two requirements be expressed?",
    choices: [
      { id: "a", text: "Share conventions through CLAUDE.md and enforce credential boundaries in Claude Code permissions and the CI environment itself." },
      { id: "b", text: "Put both requirements in CLAUDE.md and verify the transcript after the run." },
      { id: "c", text: "Add a path rule for conventions and ask for a warning after each credential read." },
      { id: "d", text: "Put deployment credentials in project settings and ask the agent to ignore them." },
    ],
    correctChoiceId: "a",
    explanation:
      "The two mechanisms cover guidance and enforceable access respectively.",
    choiceExplanations: {
      a: "Correct. The two mechanisms cover guidance and enforceable access respectively.",
      b: "Incorrect. A transcript can reveal violations only after access may have happened.",
      c: "Incorrect. A warning does not block the initial access.",
      d: "Incorrect. This makes credentials available when the requirement is to block access.",
    },
    sources: [
      { title: "Claude Code permissions", url: "https://code.claude.com/docs/en/permissions" },
    ],
  },
  {
    id: "claude-code-019",
    domain: "claude-code",
    examTask: "3.3",
    difficulty: "scenario",
    prompt:
      "A convention applies to test files scattered across a monorepo. How do you load it only when Claude works on matching files?",
    choices: [
      { id: "a", text: "Use a project rule with a paths glob for the test files." },
      { id: "b", text: "Put the convention in the root CLAUDE.md under a Tests heading." },
      { id: "c", text: "Add directory guidance to the first package that uses the convention." },
      { id: "d", text: "Make a manually invoked skill and rely on each developer to load it first." },
    ],
    correctChoiceId: "a",
    explanation:
      "A path-scoped rule can span multiple directories.",
    choiceExplanations: {
      a: "Correct. A path-scoped rule can span multiple directories.",
      b: "Incorrect. A heading does not affect when the guidance is loaded.",
      c: "Incorrect. That does not automatically cover test files elsewhere.",
      d: "Incorrect. Manual invocation cannot ensure automatic loading based on the path.",
    },
    sources: [
      { title: "Claude Code project memory and rules", url: "https://code.claude.com/docs/en/memory" },
    ],
  },
  {
    id: "claude-code-020",
    domain: "claude-code",
    examTask: "3.6",
    caseStudy: "ci-review",
    difficulty: "scenario",
    prompt:
      "An automated review sometimes loops over the same diff until the CI job times out. What should the team add at launch?",
    choices: [
      { id: "a", text: "Cap turns and spend, and report when a review is incomplete." },
      { id: "b", text: "A larger output limit and a shorter CI timeout with an implicit pass." },
      { id: "c", text: "A prompt asking for a short review and one automatic restart on timeout." },
      { id: "d", text: "A path-scoped conventions file and more time for every review run." },
    ],
    correctChoiceId: "a",
    explanation:
      "Both limits constrain the run and the status avoids treating truncation as approval.",
    choiceExplanations: {
      a: "Correct. Both limits constrain the run and the status avoids treating truncation as approval.",
      b: "Incorrect. The outer timeout does not bound spending or distinguish incomplete results.",
      c: "Incorrect. A prompt may guide verbosity but will not cap agent turns.",
      d: "Incorrect. Those settings do not address repeated agent iterations.",
    },
    sources: [
      { title: "Claude Code CLI limits", url: "https://code.claude.com/docs/en/cli-reference" },
    ],
  },
  {
    id: "claude-code-021",
    domain: "claude-code",
    examTask: "3.4",
    difficulty: "scenario",
    prompt:
      "A dependency migration has two credible designs with different effects on several packages. What is the first step in Claude Code?",
    choices: [
      { id: "a", text: "Use plan mode to inspect dependencies and agree on an approach." },
      { id: "b", text: "Start direct execution with the smallest patch and treat passing unit tests as approval." },
      { id: "c", text: "Use a project hook to select the migration approach from the changed files." },
      { id: "d", text: "Ask Claude to apply both options to the same worktree and choose from the resulting diff." },
    ],
    correctChoiceId: "a",
    explanation:
      "The main uncertainty is architectural and can be resolved before edits.",
    choiceExplanations: {
      a: "Correct. The main uncertainty is architectural and can be resolved before edits.",
      b: "Incorrect. A small patch can pass while committing the team to the wrong design.",
      c: "Incorrect. A hook enforces predictable behaviour; it does not substitute for design judgement.",
      d: "Incorrect. Overlapping changes make the alternatives harder to compare safely.",
    },
    sources: [
      { title: "Claude Code permission modes", url: "https://code.claude.com/docs/en/permission-modes" },
    ],
  },
  {
    id: "claude-code-022",
    domain: "claude-code",
    examTask: "3.5",
    difficulty: "scenario",
    prompt:
      "Claude keeps misinterpreting how a rule should transform date ranges. The team can provide known boundary cases. What should they do?",
    choices: [
      { id: "a", text: "Provide input-output examples and iterate on boundary tests." },
      { id: "b", text: "Increase the turn budget and let Claude infer how the edge cases should work." },
      { id: "c", text: "Put the prose rule in a longer persistent instruction and reuse the existing tests." },
      { id: "d", text: "Ask for two independent implementations and select the shorter patch." },
    ],
    correctChoiceId: "a",
    explanation:
      "Examples resolve interpretation and tests verify the behaviour.",
    choiceExplanations: {
      a: "Correct. Examples resolve interpretation and tests verify the behaviour.",
      b: "Incorrect. More steps do not supply the missing expected outcomes.",
      c: "Incorrect. The same wording may carry the same ambiguity into future sessions.",
      d: "Incorrect. Patch length does not establish the expected transformation.",
    },
    sources: [
      { title: "Claude prompting best practices", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
    ],
  },
  {
    id: "claude-code-023",
    domain: "claude-code",
    examTask: "3.2",
    difficulty: "scenario",
    prompt:
      "A team wants a repository-wide command for a specialised dependency review that reads a large set of policies only when invoked. Where should that workflow live?",
    choices: [
      { id: "a", text: "Use a project skill with linked policy references." },
      { id: "b", text: "In a root CLAUDE.md that imports every policy file." },
      { id: "c", text: "In a PostToolUse hook that runs on every source read." },
      { id: "d", text: "In a user-scoped skill each maintainer copies locally." },
    ],
    correctChoiceId: "a",
    explanation:
      "A project skill is shareable and loads task-specific material when needed.",
    choiceExplanations: {
      a: "Correct. A project skill is shareable and loads task-specific material when needed.",
      b: "Incorrect. This loads specialised context for unrelated work.",
      c: "Incorrect. A lifecycle hook would trigger for unrelated file access.",
      d: "Incorrect. Copies can drift and are not delivered with the repository.",
    },
    sources: [
      { title: "Claude Code skills", url: "https://code.claude.com/docs/en/skills" },
    ],
  },
  {
    id: "prompt-structured-output-013",
    domain: "prompt-structured-output",
    examTask: "4.5",
    caseStudy: "invoice-pipeline",
    difficulty: "scenario",
    prompt:
      "The same extractor serves interactive uploads and overnight archive imports. The imports can finish later and contain independent documents. How should the two paths call Claude?",
    choices: [
      { id: "a", text: "Use synchronous requests for interactive uploads and Message Batches for archive imports." },
      { id: "b", text: "Queue both in the same batch and poll more often for interactive uploads." },
      { id: "c", text: "Use synchronous requests for both paths with a single worker per document type." },
      { id: "d", text: "Concatenate the archive into one synchronous request and recover failed items from the combined output." },
    ],
    correctChoiceId: "a",
    explanation:
      "Each path gets an execution model suited to its latency needs.",
    choiceExplanations: {
      a: "Correct. Each path gets an execution model suited to its latency needs.",
      b: "Incorrect. Polling more often does not make the batched request complete sooner.",
      c: "Incorrect. This can work, but misses the batch economics available for latency-tolerant work.",
      d: "Incorrect. One large request couples unrelated failures and makes recovery difficult.",
    },
    sources: [
      { title: "Claude Message Batches", url: "https://platform.claude.com/docs/en/build-with-claude/batch-processing" },
    ],
  },
  {
    id: "prompt-structured-output-014",
    domain: "prompt-structured-output",
    examTask: "4.1",
    caseStudy: "ci-review",
    difficulty: "scenario",
    prompt:
      "A pull-request reviewer reports harmless style differences as defects. The team wants it to catch functional regressions without flooding reviewers. What change is most direct?",
    choices: [
      { id: "a", text: "Define reportable defects and test against labelled examples." },
      { id: "b", text: "Raise the confidence threshold without changing issue definitions." },
      { id: "c", text: "Add a maximum of three findings and keep the existing criteria." },
      { id: "d", text: "Use a larger model and count comments across a typical week." },
    ],
    correctChoiceId: "a",
    explanation:
      "Specific criteria make precision measurable.",
    choiceExplanations: {
      a: "Correct. Specific criteria make precision measurable.",
      b: "Incorrect. Confidence is not a substitute for a clear label boundary.",
      c: "Incorrect. The cap can suppress good findings as well as noise.",
      d: "Incorrect. Comment volume cannot distinguish precision from under-reporting.",
    },
    sources: [
      { title: "Claude evaluation design", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
    ],
  },
  {
    id: "prompt-structured-output-015",
    domain: "prompt-structured-output",
    examTask: "4.6",
    caseStudy: "ci-review",
    difficulty: "scenario",
    prompt:
      "A CI reviewer needs to catch regressions in a patch written by another Claude session. Which design gives the strongest independent check?",
    choices: [
      { id: "a", text: "Start a fresh review session with the diff, requirements and tests." },
      { id: "b", text: "Resume the author session and ask for a stricter self-review." },
      { id: "c", text: "Review only the files the first session marked risky." },
      { id: "d", text: "Require the author session to generate two versions of the same review and merge them." },
    ],
    correctChoiceId: "a",
    explanation:
      "This gives the reviewer evidence without inheriting the author's interpretation.",
    choiceExplanations: {
      a: "Correct. This gives the reviewer evidence without inheriting the author's interpretation.",
      b: "Incorrect. It preserves assumptions that may have led to the defect.",
      c: "Incorrect. The first session's omissions become the reviewer scope.",
      d: "Incorrect. This duplicates review effort without independent context.",
    },
    sources: [
      { title: "Claude Code headless workflows", url: "https://code.claude.com/docs/en/headless" },
    ],
  },
  {
    id: "prompt-structured-output-016",
    domain: "prompt-structured-output",
    examTask: "4.4",
    caseStudy: "invoice-pipeline",
    difficulty: "scenario",
    prompt:
      "The extractor returns JSON for one invoice, but Claude reports that the response ended at the token limit. The API call itself succeeded. What should ingestion do?",
    choices: [
      { id: "a", text: "Flag the response as incomplete and retry within a budget before ingestion." },
      { id: "b", text: "Accept fields already parsed and fill the rest using the document type defaults." },
      { id: "c", text: "Re-submit with the same token budget and accept the first parseable response." },
      { id: "d", text: "Clean up the JSON manually and mark the extraction as complete." },
    ],
    correctChoiceId: "a",
    explanation:
      "The stop reason matters even when the API call succeeds.",
    choiceExplanations: {
      a: "Correct. The stop reason matters even when the API call succeeds.",
      b: "Incorrect. A partial response can silently lose source data.",
      c: "Incorrect. Parsing alone does not establish that generation completed.",
      d: "Incorrect. Syntactic repair does not recover omitted information.",
    },
    sources: [
      { title: "Claude stop reasons and fallback", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    ],
  },
  {
    id: "context-reliability-013",
    domain: "context-reliability",
    examTask: "5.3",
    difficulty: "scenario",
    prompt:
      "One worker in a research run times out while checking a required source. It already verified three related claims. What should it return after bounded retries?",
    choices: [
      { id: "a", text: "Return verified findings, the coverage gap and attempted recovery." },
      { id: "b", text: "A generic failure so the coordinator can relaunch the entire task." },
      { id: "c", text: "The three verified findings as a normal success result." },
      { id: "d", text: "An inferred answer for the missing check with a lower confidence score." },
    ],
    correctChoiceId: "a",
    explanation:
      "The coordinator can retain supported results and target the gap.",
    choiceExplanations: {
      a: "Correct. The coordinator can retain supported results and target the gap.",
      b: "Incorrect. It loses completed work and obscures the recovery decision.",
      c: "Incorrect. The missing source becomes invisible during synthesis.",
      d: "Incorrect. A score does not supply absent evidence.",
    },
    sources: [
      { title: "Anthropic agent evaluations", url: "https://www.anthropic.com/research/demystifying-evals-for-ai-agents" },
    ],
  },
  {
    id: "context-reliability-014",
    domain: "context-reliability",
    examTask: "5.5",
    caseStudy: "invoice-pipeline",
    difficulty: "scenario",
    prompt:
      "A new vendor layout produces more extraction errors than familiar layouts at the same reported confidence. How should review routing change?",
    choices: [
      { id: "a", text: "Calibrate confidence on labelled examples by layout and field, and sample auto-accepted records to detect high-confidence errors." },
      { id: "b", text: "Raise one global confidence threshold and stop reviewing results over that threshold." },
      { id: "c", text: "Review only the lowest-confidence fields from every vendor." },
      { id: "d", text: "Use JSON schema failures as the only trigger for human review." },
    ],
    correctChoiceId: "a",
    explanation:
      "Segmented validation catches errors hidden by aggregate accuracy.",
    choiceExplanations: {
      a: "Correct. Segmented validation catches errors hidden by aggregate accuracy.",
      b: "Incorrect. A higher threshold may not correct a layout-specific calibration problem.",
      c: "Incorrect. High-confidence errors in the new layout remain unseen.",
      d: "Incorrect. Format checks miss valid-looking but unsupported values.",
    },
    sources: [
      { title: "Claude evaluation design", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
    ],
  },
  {
    id: "context-reliability-015",
    domain: "context-reliability",
    examTask: "5.6",
    difficulty: "scenario",
    prompt:
      "Two retrieved sources give conflicting shipment dates. Both are relevant and one is more recent, but the team cannot establish precedence. How should synthesis report the date?",
    choices: [
      { id: "a", text: "Report the conflict and link each date to its source." },
      { id: "b", text: "Choose the later publication's date and omit the older source." },
      { id: "c", text: "Average the dates and cite both records." },
      { id: "d", text: "Give both dates in the summary without linking each to its record." },
    ],
    correctChoiceId: "a",
    explanation:
      "The reader can verify provenance and see which fact still needs resolution.",
    choiceExplanations: {
      a: "Correct. The reader can verify provenance and see which fact still needs resolution.",
      b: "Incorrect. Recency alone does not resolve authority in this scenario.",
      c: "Incorrect. Averaging invents a date unsupported by either source.",
      d: "Incorrect. The reader cannot trace which source supports each value.",
    },
    sources: [
      { title: "Claude citations", url: "https://platform.claude.com/docs/en/build-with-claude/citations" },
    ],
  },
  {
    id: "context-reliability-016",
    domain: "context-reliability",
    examTask: "5.2",
    caseStudy: "service-desk",
    difficulty: "scenario",
    prompt:
      "Two active customer accounts match the shipping address. A replacement will create a charge on one account immediately. What should the agent do?",
    choices: [
      { id: "a", text: "Ask for a distinguishing account detail and withhold the order until the match is confirmed." },
      { id: "b", text: "Choose the account with the most recent activity and let the customer correct it afterwards." },
      { id: "c", text: "Ask the model to compare both accounts and proceed if its confidence is high." },
      { id: "d", text: "Create pending orders on both accounts and cancel the unused one after the reply." },
    ],
    correctChoiceId: "a",
    explanation:
      "The missing identity materially affects a consequential action.",
    choiceExplanations: {
      a: "Correct. The missing identity materially affects a consequential action.",
      b: "Incorrect. That heuristic does not authorise a charge on the selected account.",
      c: "Incorrect. Confidence is not identity verification.",
      d: "Incorrect. This creates unnecessary state changes before ambiguity is resolved.",
    },
    sources: [
      { title: "Building effective agents", url: "https://www.anthropic.com/research/building-effective-agents" },
    ],
  },
  {
    id: "context-reliability-017",
    domain: "context-reliability",
    examTask: "5.4",
    difficulty: "scenario",
    prompt:
      "An investigation across a large codebase produced thousands of lines of search output and the main agent is losing the user's constraints. What should change?",
    choices: [
      { id: "a", text: "Use scoped subagents and keep their cited findings in the main context." },
      { id: "b", text: "Tell the main agent to read fewer lines from every file without narrowing the search." },
      { id: "c", text: "Keep the full exploration logs and shorten the original request to one sentence." },
      { id: "d", text: "Move the search logs into the system prompt so the agent considers them first." },
    ],
    correctChoiceId: "a",
    explanation:
      "This preserves the evidence needed for follow-up while keeping the main context focused.",
    choiceExplanations: {
      a: "Correct. This preserves the evidence needed for follow-up while keeping the main context focused.",
      b: "Incorrect. It still spans the full codebase and may omit the useful lines.",
      c: "Incorrect. The logs remain expensive and the condensed request may drop constraints.",
      d: "Incorrect. Changing the role does not reduce the context footprint.",
    },
    sources: [
      { title: "Claude Code subagents", url: "https://code.claude.com/docs/en/sub-agents" },
    ],
  },
  {
    id: "agent-architecture-018",
    domain: "agent-architecture",
    examTask: "1.1",
    difficulty: "scenario",
    prompt:
      "Claude returns a tool-use block that ends halfway through the arguments at the output token limit. What should the runner do?",
    choices: [
      { id: "a", text: "Retry generation with a sufficient budget before executing the call." },
      { id: "b", text: "Use the available fields and let the tool apply defaults to the remaining fields." },
      { id: "c", text: "Return a successful tool result so Claude can finish the rest of the call." },
      { id: "d", text: "Interpret the partial arguments as a text response and close the session." },
    ],
    correctChoiceId: "a",
    explanation:
      "The incomplete block is unsafe to execute as a typed request.",
    choiceExplanations: {
      a: "Correct. The incomplete block is unsafe to execute as a typed request.",
      b: "Incorrect. The missing fields can alter which operation would run.",
      c: "Incorrect. This fabricates execution before there is a valid request.",
      d: "Incorrect. The application can often recover without ending the workflow.",
    },
    sources: [
      { title: "Claude stop reasons and fallback", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    ],
  },
  {
    id: "agent-architecture-019",
    domain: "agent-architecture",
    examTask: "1.2",
    difficulty: "scenario",
    prompt:
      "Independent reviewers report conflicting conclusions about whether a proposed change meets a contract. How should the coordinator resolve it?",
    choices: [
      { id: "a", text: "Compare the evidence, run a targeted check and record any remaining uncertainty." },
      { id: "b", text: "Use majority voting after discarding findings whose wording differs from the task prompt." },
      { id: "c", text: "Adopt the first completed review and use later reviews to evaluate response latency." },
      { id: "d", text: "Merge the findings into one report without marking their disagreement." },
    ],
    correctChoiceId: "a",
    explanation:
      "Targeted verification can distinguish conclusions that are independently plausible.",
    choiceExplanations: {
      a: "Correct. Targeted verification can distinguish conclusions that are independently plausible.",
      b: "Incorrect. Vote counts and wording do not establish which conclusion matches the contract.",
      c: "Incorrect. Completion order is not a quality criterion.",
      d: "Incorrect. Unlabelled conflict leaves the reader to infer what has been verified.",
    },
    sources: [
      { title: "Building effective agents", url: "https://www.anthropic.com/research/building-effective-agents" },
    ],
  },
  {
    id: "agent-architecture-020",
    domain: "agent-architecture",
    examTask: "1.3",
    difficulty: "scenario",
    prompt:
      "A coordinator sends UI and data reviews to two workers. Each worker receives useful results but repeatedly investigates APIs outside its remit. What is the best change?",
    choices: [
      { id: "a", text: "Give each worker a clear scope, relevant inputs and a bounded tool set." },
      { id: "b", text: "Give both workers all tools and require a shorter output summary." },
      { id: "c", text: "Assign both workers the coordinator's entire task with instructions to divide it independently." },
      { id: "d", text: "Keep broad tools and add a separate reviewer to remove irrelevant findings." },
    ],
    correctChoiceId: "a",
    explanation:
      "Scoped context and capabilities reduce accidental cross-role work.",
    choiceExplanations: {
      a: "Correct. Scoped context and capabilities reduce accidental cross-role work.",
      b: "Incorrect. Output length does not constrain investigation scope.",
      c: "Incorrect. Independent decomposition can create duplicate or missing work.",
      d: "Incorrect. This filters results after the wasted or out-of-scope calls.",
    },
    sources: [
      { title: "Claude Agent SDK subagents", url: "https://code.claude.com/docs/en/agent-sdk/subagents" },
    ],
  },
  {
    id: "agent-architecture-021",
    domain: "agent-architecture",
    examTask: "1.7",
    difficulty: "scenario",
    prompt:
      "A saved investigation cites generated reports that have since been replaced. The team wants to reuse its decision log. How should the agent restart?",
    choices: [
      { id: "a", text: "Start with a structured summary and reload the changed evidence." },
      { id: "b", text: "Resume the original session and reuse all earlier tool results until the next scheduled refresh." },
      { id: "c", text: "Fork the original session twice and compare the two interpretations of the earlier reports." },
      { id: "d", text: "Clear prior decisions and retain only the final recommendation." },
    ],
    correctChoiceId: "a",
    explanation:
      "This preserves relevant decisions while preventing stale reports from guiding analysis.",
    choiceExplanations: {
      a: "Correct. This preserves relevant decisions while preventing stale reports from guiding analysis.",
      b: "Incorrect. The evidence is already known to be stale.",
      c: "Incorrect. Forking reproduces the same stale baseline.",
      d: "Incorrect. That loses the reasoning the team needs to reassess affected conclusions.",
    },
    sources: [
      { title: "Claude Agent SDK sessions", url: "https://code.claude.com/docs/en/agent-sdk/sessions" },
    ],
  },
];
