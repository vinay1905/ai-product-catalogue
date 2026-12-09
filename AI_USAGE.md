# AI usage notes

> Complete this file truthfully before submission. Replace the example placeholders with the actual tools, models, prompts and time used. Do not claim tools or reviews that did not happen.

## Tools and models
- AI assistant/model: [record actual name and version]
- Coding environment: [record actual editor/agent]
- Other tools: [record, or "None"]

## Agent instructions
- This repository does not require a specific agent instruction file. If one is added, commit it and describe it here.

## Plan
1. Translate the five acceptance criteria into routes and UI flows.
2. Establish provider/service/controller boundaries.
3. Implement the backend API and enquiry validation.
4. Implement the React pages and API client.
5. Test the critical backend paths and review generated code.

## Key prompts / decisions
Record 3–5 real prompts or interactions used during implementation. Suggested topics to document:
1. Ask the AI to propose a maintainable React/Express monorepo for the stated acceptance criteria.
2. Ask for a provider abstraction so Fake Store API can be replaced without changing controllers.
3. Ask for server-side search/category filtering and robust upstream error handling.
4. Ask for enquiry validation and a replaceable email adapter with a no-credentials local mode.
5. Ask the AI to review tests and identify edge cases; record what you independently verified.

## Errors caught and review
Record concrete AI mistakes you encountered and how you corrected them. If none, say so honestly and explain what you manually inspected. Review API boundaries, validation, error handling, accessibility, tests and secrets before submission.

## Time spent
Fill in actual elapsed time:
- Planning: [ ] minutes
- Building: [ ] minutes
- Testing: [ ] minutes
- Reviewing/documentation: [ ] minutes
- Total: [ ] minutes
