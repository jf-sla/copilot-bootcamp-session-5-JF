# Patterns Discovered

Document reusable implementation patterns and lessons learned in this repository.

Accumulated learnings over time should be appended here so future work can follow proven approaches.

## Pattern Template

### Pattern Name
- Name: <clear pattern name>
- Context: <where this pattern applies>
- Problem: <what repeated issue this solves>
- Solution: <recommended approach>
- Example: <brief code snippet or behavior description>
- Related Files: <paths that show this pattern>

---

## Example Pattern

### Service Initialization Defaults
- Name: Service initialization (empty array vs null)
- Context: In-memory service state initialization for TODO storage.
- Problem: Initializing with `null` forces repeated null checks and branching in handlers/services.
- Solution: Initialize collections with an empty array (`[]`) so CRUD flows can operate consistently.
- Example:
  - Avoid: `let todos = null`
  - Prefer: `let todos = []`
- Related Files:
  - `packages/backend/src/app.js`
  - `packages/backend/__tests__/app.test.js`
