---
description: "Validate that all success criteria for the current step are met"
agent: "code-reviewer"
tools: ["search", "read", "execute", "web", "todo"]
---

# Validate GitHub Issue Step

Validate that all success criteria for the current step have been met.

## Input Parameters

Step number (REQUIRED): ${input:step-number:Step number to validate (e.g., 5-0, 5-1)}

## Instructions

### 1. Verify Step Number Provided

The step number must be provided in format like "5-0", "5-1", etc.

If not provided:
- Ask the user: "Please provide the step number to validate (e.g., 5-0, 5-1)"
- Stop and wait for input

### 2. Find the Exercise Issue

Use gh CLI to find the main exercise issue (from Workflow Utilities in project instructions):

Run: `gh issue list --state open`

Look for the issue with "Exercise:" in the title and extract its number.

### 3. Get Issue with Comments

Run: `gh issue view <issue-number> --comments`

This retrieves all step instructions which are posted as comments.

### 4. Find the Target Step

Search through the issue output for:

`# Step ${step-number}:`

Example: If step-number is "5-1", search for "# Step 5-1:"

### 5. Extract Success Criteria

From the target step comment, locate the section:

```
### :white_check_mark: Success Criteria
```

Extract all criteria listed under this section. These are the validation checkpoints.

### 6. Check Each Criterion

For each success criterion:

1. **Understand what it requires**:
   - File existence
   - Test passing
   - Code behavior
   - Lint status

2. **Verify against current workspace**:
   - Check if files exist where expected
   - Run tests if criterion mentions test passing
   - Run lint if criterion mentions code quality
   - Review code if criterion mentions specific behavior

3. **Mark status**:
   - ✅ Complete: Criterion is fully met
   - ⚠️ Partial: Criterion is partially met (explain what's missing)
   - ❌ Incomplete: Criterion is not met (explain what needs to be done)

### 7. Check Code Quality (if applicable)

Run lint checks:
- Backend: `npm run lint --workspace=packages/backend`
- Frontend: `npm run lint --workspace=packages/frontend`

Report any lint errors that need to be addressed.

### 8. Run Tests (if applicable)

Run test suites:
- Backend: `npm test --workspace=packages/backend`
- Frontend: `npm test --workspace=packages/frontend`

Report test results and any failures.

### 9. Generate Validation Report

Provide a clear report:

```
## Step ${step-number} Validation Report

### Success Criteria Status

1. [✅/⚠️/❌] <Criterion description>
   - Status: <Complete/Partial/Incomplete>
   - Details: <What was checked and result>

2. [✅/⚠️/❌] <Next criterion>
   ...

### Code Quality
- Lint: <Pass/Fail with details>

### Tests
- Backend: <Pass/Fail with details>
- Frontend: <Pass/Fail with details>

### Overall Status
- [Complete/Incomplete]

### Next Steps
<If incomplete, provide specific guidance on what needs to be done>
<If complete, suggest running /commit-and-push or moving to next step>
```

## Important Constraints

- **Step number required**: Cannot proceed without a valid step number
- **Thorough checking**: Verify each criterion carefully
- **Specific guidance**: For incomplete items, explain exactly what needs to be done
- **Code quality focus**: Check lint and test status as part of validation
- **No fixes**: This is validation only - do not make changes to code

## Reference

This prompt relies on:
- **Workflow Utilities** section in `.github/copilot-instructions.md` for gh CLI commands
- **Testing Scope** section for understanding test requirements
- **Development Principles** section for validation standards
