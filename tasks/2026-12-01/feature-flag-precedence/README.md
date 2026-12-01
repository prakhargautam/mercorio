# Resolve feature flags with explicit override precedence

## Task brief
This synthetic admin panel resolves feature access from user, organization, and default settings. It uses boolean OR, so an explicit user-level false is mistaken for “not configured” and an organization-level true wins. Resolve the most specific configured value, including false.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

The first row demonstrates a user opt-out while the organization default is enabled.

## Work plan and completion checks
1. Inspect the flag with user=false and organization=true.
2. Reproduce the incorrect enabled result.
3. Resolve user value when it is defined, then organization, then default.
4. Verify explicit false is preserved at both user and organization scope.
5. Run tests and confirm the displayed effective states match the precedence.

Done when the resolver distinguishes an unset value from an explicit false and returns the most specific configured value.

## Narration script
“I’ll inspect the effective value for a user who opted out while the organization enabled the flag. I’ll replace truthiness-based fallback with explicit presence checks, then verify user, organization, and default precedence.”

All rollout values and product labels are synthetic. Check the official Project Odin Writer Guidelines before recording or submitting.
