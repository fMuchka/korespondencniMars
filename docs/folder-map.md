# Folder Map Diagram (Mermaid)

```mermaid
flowchart TB
  ROOT[korespondencniMars/]

  ROOT --> SRC[src/]
  ROOT --> TESTS[tests/]
  ROOT --> DEV[dev/ tools]
  ROOT --> SCRIPTS[scripts/]
  ROOT --> PUBLIC[public/]
  ROOT --> CONFIG[config files]
  ROOT --> VITEST[vitest.setup.ts]

  SRC --> APP[App.tsx + main.tsx]
  SRC --> FB[firebase.ts]
  SRC --> THEME[theme.ts]
  SRC --> COMPONENTS[components/]

  TESTS --> E2E[Playwright e2e]
```
