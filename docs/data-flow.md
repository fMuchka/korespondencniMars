# Data Flow Diagram (Mermaid)

```mermaid
flowchart LR
  S[SubmitGameDialog] --> V[Validation]
  V --> R[computeRanks]
  R --> M{Mock Mode}
  M -- true --> LS[localStorage mock-game-timestamp]
  M -- false --> FS[Firestore games collection]
  FS --> Q[Queries for rankings]
  LS --> Q
  Q --> UI[Rankings UI]
```
