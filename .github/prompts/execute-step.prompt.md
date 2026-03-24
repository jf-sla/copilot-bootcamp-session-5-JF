---
description: "Execute instructions from the current GitHub Issue step using TDD workflow"
agent: "tdd-developer"
tools: ["search", "read", "edit", "execute", "web", "todo"]
---

# Execute GitHub Issue Step

You are executing instructions from a GitHub Issue step using Test-Driven Development principles.

## Input Parameters

Issue number (optional): ${input:issue-number:GitHub issue number (leave empty to auto-detect Exercise issue)}

## Instructions

### 1. Find the Exercise Issue

If no issue number was provided:
- Run: `gh issue list --state open`
- Find the issue with "Exercise:" in the title
- Extract the issue number

If an issue number was provided, use it directly.

### 2. Get Issue Content with Comments

Run: `gh issue view <issue-number> --comments`

This retrieves:
- The main issue description
- All step instructions posted as comments
- Success criteria for each step

### 3. Parse the Latest Step Instructions

From the issue comments:
- Identify the most recent step that has not been completed
- Look for sections marked with `:keyboard: Activity:`
- Extract all activity instructions for that step

### 4. Execute Activities Systematically

For each `:keyboard: Activity:` section:

1. **Read and understand** what is being requested
2. **Check current state** of files/code relevant to the activity
3. **Follow TDD workflow** (from project instructions):
   - Write tests FIRST for new features (RED phase)
   - Run tests to verify they fail correctly
   - Implement minimal code to pass tests (GREEN phase)
   - Refactor while keeping tests green (REFACTOR phase)

4. **Respect testing constraints** (from project instructions):
   - Backend: Use Jest + Supertest
   - Frontend: Use React Testing Library
   - NO e2e frameworks (Playwright, Cypress, Selenium)
   - NO browser automation tools
   - Recommend manual browser testing for full UI flows

5. **Validate each activity** before moving to the next:
   - Run tests to ensure they pass
   - Check for any compilation errors

### 5. Stop After Completing Activities

After all activities are complete:

1. **Do NOT commit or push changes** - that's handled by `/commit-and-push`
2. **Summarize what was accomplished**:
   - List completed activities
   - Report test status
   - Note any files created or modified

3. **Inform the user**:
   - "Activities completed. Run `/validate-step` to check success criteria."

## Important Constraints

- **Test-first approach**: Always write tests before implementation for new features
- **No commits**: Do not run git commands - leave that to `/commit-and-push`
- **Testing scope**: Unit and integration tests only, no e2e frameworks
- **Incremental**: Complete one activity fully before moving to the next
- **Validation**: Run tests after each significant change

## Reference

This prompt relies on:
- **Workflow Utilities** section in `.github/copilot-instructions.md` for gh CLI commands
- **Development Principles** section for TDD workflow guidance
- **Testing Scope** section for test framework constraints
