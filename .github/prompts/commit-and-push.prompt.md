---
description: "Analyze changes, generate conventional commit message, and push to feature branch"
tools: ["read", "execute", "todo"]
---

# Commit and Push Changes

Analyze current changes, generate a descriptive commit message using conventional commit format, and push to a feature branch.

## Input Parameters

Branch name (REQUIRED): ${input:branch-name:Feature branch name (e.g., feature/add-todo-route)}

## Instructions

### 1. Verify Branch Name Provided

If no branch name was provided:
- Ask the user: "Please provide a feature branch name (e.g., feature/add-todo-route)"
- Stop and wait for input

### 2. Analyze Changes

Run: `git status`
Run: `git diff`

Review:
- Which files were modified, added, or deleted
- The nature of the changes (feature, fix, refactor, etc.)
- The scope of changes (backend, frontend, docs, etc.)

### 3. Generate Conventional Commit Message

Based on the changes, create a commit message following conventional commit format (from Git Workflow in project instructions):

Format: `<type>: <description>`

Types:
- `feat:` - New feature
- `fix:` - Bug fix
- `chore:` - Maintenance tasks, dependency updates
- `docs:` - Documentation changes
- `test:` - Test additions or modifications
- `refactor:` - Code restructuring without behavior change
- `style:` - Code style/formatting changes

Example messages:
- `feat: add TODO creation endpoint with validation`
- `fix: resolve null reference in todo service`
- `test: add integration tests for TODO routes`
- `chore: update ESLint configuration`

### 4. Create or Switch to Feature Branch

Check if branch exists: `git branch --list ${branch-name}`

If branch does NOT exist:
- Create and switch: `git checkout -b ${branch-name}`

If branch exists:
- Switch to it: `git checkout ${branch-name}`

**IMPORTANT**: Do NOT commit to `main` or any other branch. ONLY use the user-provided branch name.

### 5. Stage All Changes

Run: `git add .`

This stages all modified, added, and deleted files.

### 6. Commit with Generated Message

Run: `git commit -m "<generated-commit-message>"`

Use the conventional commit message generated in step 3.

### 7. Push to Remote Branch

Run: `git push origin ${branch-name}`

This pushes the feature branch to the remote repository.

### 8. Confirm Completion

Report to the user:
- Branch name used
- Commit message applied
- Push status
- Next steps (e.g., "Create a pull request or continue with next step")

## Important Constraints

- **Branch name required**: Do not proceed without a branch name
- **No main branch commits**: Never commit directly to `main`
- **Stage all changes**: Always use `git add .` to stage everything
- **Conventional commits**: Follow the format strictly
- **Push to origin**: Always push to `origin <branch-name>`

## Reference

This prompt relies on:
- **Git Workflow** section in `.github/copilot-instructions.md` for conventional commit format and branch strategies
