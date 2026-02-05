# User Flows Diagram (Mermaid)

```mermaid
flowchart TD
  A[Open App] --> B{Authenticated?}
  B -- No --> C[Login with nickname]
  C --> D[Firebase Auth]
  D --> E[Home / Submit Game]
  B -- Yes --> E
  E --> F[Open Submit Game Dialog]
  F --> G[Enter players & scores]
  G --> H[Compute ranks]
  H --> I{Mock Mode?}
  I -- Yes --> J[Save to localStorage]
  I -- No --> K[Write to Firestore]
  J --> L[Success + UI update]
  K --> L
```
