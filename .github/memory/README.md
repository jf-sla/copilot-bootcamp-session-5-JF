# Development Memory System

This directory provides a lightweight memory system for development work in this repository.

## Purpose
Track patterns, decisions, and lessons discovered during implementation, testing, linting, and debugging so future sessions can build on prior learning instead of starting from scratch.

## Two Types of Memory

1. Persistent memory
   - Location: `.github/copilot-instructions.md`
   - Scope: Foundational, always-on project guidance
   - Content: Core principles, testing constraints, workflow rules, and shared standards

2. Working memory
   - Location: `.github/memory/`
   - Scope: Session discoveries and evolving technical patterns
   - Content: What was learned while doing the work, why decisions were made, and reusable implementation patterns

## Directory Structure

- `session-notes.md`
  - Historical summaries of completed sessions
  - Committed to git as a durable record

- `patterns-discovered.md`
  - Accumulated engineering patterns and conventions discovered over time
  - Committed to git for team-wide reuse

- `scratch/working-notes.md`
  - Active notes for the current session
  - Not committed (ephemeral workspace memory)

- `scratch/.gitignore`
  - Ignores active scratch files so temporary notes do not become repository history

## How To Use During Workflows

### TDD workflow (Red -> Green -> Refactor)
1. In `scratch/working-notes.md`, capture:
   - Current failing test and expected behavior
   - Candidate implementation approaches
   - Why one approach was chosen
2. If a reusable pattern emerges, add it to `patterns-discovered.md`.
3. At session end, summarize outcomes and decisions in `session-notes.md`.

### Lint and code quality workflow
1. In `scratch/working-notes.md`, note recurring lint categories and root causes.
2. When a repeatable fix pattern appears, document it in `patterns-discovered.md`.
3. Record final resolution and quality outcomes in `session-notes.md`.

### Debugging workflow
1. In `scratch/working-notes.md`, track hypotheses, checks performed, and signals from test failures.
2. Promote stable debugging heuristics and architecture insights to `patterns-discovered.md`.
3. Summarize the incident timeline, fix, and verification results in `session-notes.md`.

## How AI Uses This Memory
When generating suggestions, implementation plans, or fixes, AI should:

1. Read `copilot-instructions.md` for foundational constraints.
2. Read `patterns-discovered.md` for repository-specific coding patterns.
3. Read `session-notes.md` for recent historical context and prior decisions.
4. Use `scratch/working-notes.md` during active work to maintain continuity across steps in the same session.

This allows context-aware recommendations that reflect both project rules and recent discoveries.

## Important Difference: Historical vs Active Notes
- `session-notes.md`:
  - For completed session summaries
  - Committed to git
  - Acts as a historical development log

- `scratch/working-notes.md`:
  - For active in-progress thinking and temporary notes
  - Not committed to git
  - Acts as short-lived working memory for the current session

## End-of-Session Routine
1. Review `scratch/working-notes.md`.
2. Distill key outcomes and durable decisions into `session-notes.md`.
3. Add reusable patterns to `patterns-discovered.md`.
4. Leave scratch notes as ephemeral working material.
