# Architecture Diagram (Mermaid)

```mermaid
flowchart LR
  U[Player Browser] -->|Vite App| FE[React + TS UI]
  FE -->|Auth| FA[Firebase Auth]
  FE -->|Games & Scores| FS[Firestore]
  FE -->|Dev-only| LS[localStorage Mock Saves]
  FE -->|Emulators in Dev| EMU[Firebase Emulators<br/>Auth + Firestore + UI]
  FE -->|Theme| TH[Custom MUI Theme]
  FE -->|Testing| TESTS[Vitest + Playwright]
```
