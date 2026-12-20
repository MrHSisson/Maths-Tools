# Building a tool — earlier notes

Archived on 2026-12-18. For current decisions see [the active playbook](../building-a-tool.md). These records include superseded instructions and past rollout states.

- Scaffold: `npm run new-tool -- --name "..." --category <Folder> --path /url --description "..."`. Registry: `src/registry.ts`. Test hook: `export const __test = { TOOL_CONFIG, generateQuestion }`.
