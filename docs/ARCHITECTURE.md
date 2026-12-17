# Architecture

React renders TSX pages. The landing page, dashboard calendar, theme control and box breathing exercise use React state or external store subscriptions. Other routes use typed feature modules with direct imports. A route mounts its interaction module once after rendering and calls its returned actions from React event handlers. Browser-only modules still manipulate elements, timers, canvas and audio directly. Most navigation uses a fresh document to isolate page listeners. Refactor those listeners with explicit teardown before enabling persistent client-side navigation everywhere.

## Message decisions

```mermaid
flowchart TD
 Input --> Urgent{Urgent wording?}
 Urgent -->|Yes| Safety[Local safety response]
 Urgent -->|No| Active{Exercise or consent pending?}
 Active -->|Yes| Dictionary
 Active -->|No| Command{Planner or command?}
 Command -->|Yes| Local[Run local action]
 Command -->|No| Eligible{Approved local question and consent?}
 Eligible -->|No| Dictionary
 Eligible -->|Yes| API{Validated and enabled?}
 API -->|No| Dictionary
 API -->|Yes| Gemini
 Gemini -->|Failure| Dictionary
 Gemini -->|Valid text| Display
 Dictionary --> Display
```

## Demo authentication

```mermaid
flowchart TD
 Login --> Existing[Check local verifier]
 Login --> Register[Derive salted verifier]
 Login --> Guest --> Temporary[Session storage]
 Existing --> Remember{Remember me?}
 Register --> Remember
 Remember -->|Yes| Persistent[Local storage]
 Remember -->|No| Temporary
 Temporary --> Journey
 Persistent --> Journey
 Journey --> Logout --> Login
```

Neither branch establishes trusted server identity. GitHub and reset are simulations. The Google popup uses the modular Firebase SDK and requires NEXT_PUBLIC_FIREBASE_API_KEY, NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN and NEXT_PUBLIC_FIREBASE_PROJECT_ID from the original web application. Do not provide service account keys. Enable the Google provider and verify the exact deployed hostname in Firebase Authentication settings before testing with a dedicated account. No Firebase project was present in the baseline.

## Browser records

```mermaid
flowchart LR
 Theme --> Browser[Local storage]
 Preferences --> Browser
 Journal --> Browser
 Mood --> Browser
 Assessment --> Browser
 Planner --> Browser
 Guest --> Session[Session storage]
 Redirect --> Session
```

A different hostname, protocol or port has a separate storage area. Legacy unscoped keys remain a privacy limitation. Never demonstrate with actual personal records.

## Intended release

```mermaid
flowchart LR
 Developer --> Branch[GitHub migration branch]
 Branch --> PR[Pull request checks]
 PR --> Tests
 Tests --> Review
 Review --> Main
 Main --> Build[Vercel build]
 Environment --> Build
 Build --> Preview[Validate candidate]
 Preview --> Promotion
 Promotion --> Verification
```

This is the target process. A deployed project and active production branch have not been confirmed.
