---
description: "Use when modifying the ukr-learn project, adding features, changing UI behavior, editing app HTML/CSS/JavaScript, updating the Ukrainian word dataset, or revising project documentation. Covers the project's static app conventions and repo-level preferences."
name: "Ukr Learn Static App Conventions"
applyTo: "README.md, app/**"
---

# Ukr Learn Static App Conventions

- Prefer keeping the project as a lightweight static app with minimal tooling. Frameworks, package managers, and build steps are allowed when they materially improve the project and fit an explicit implementation need.
- Preserve the current file split: structure in `index.html`, behavior in `app.js`, styles in `style.css`, and vocabulary data in `data.js`.
- In `app.js`, keep shared runtime state in the `STATE` object and cache any new frequently used elements in the `DOM` object instead of repeatedly querying the document.
- Prefer extending the existing mode-based flow instead of introducing a new architecture. Changes should fit the flashcard, speed-reading, and typing organization already in the code.
- Keep vocabulary entries in `data.js` as plain objects with the exact shape `{ word, transliteration, meaning }`.
- Keep learner-facing interactions fast and mobile-safe: no layout that depends on hover, no tiny tap targets, and no features that require a network connection to function.
- Preserve existing browser-native integrations such as LocalStorage and SpeechSynthesis. If behavior changes around them, keep graceful fallbacks for browsers where they are unavailable or restricted.
- Prefer English-first user-facing copy for any new or revised interface text unless a screen or feature is intentionally Ukrainian-focused for learning purposes.
- When updating documentation, keep setup and deployment guidance aligned with the actual project structure and current tooling.

Example pattern for new UI wiring:

```javascript
STATE.newFeature = { enabled: false };
DOM.newFeatureToggle = document.getElementById("new-feature-toggle");
DOM.newFeatureToggle.addEventListener("click", toggleNewFeature);
```
