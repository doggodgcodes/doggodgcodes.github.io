---
name: AI feature chaos
on:
  schedule: every 12h
permissions:
  contents: read
  pull-requests: read
engine: copilot
model: gpt-5-mini
safe-outputs:
  threat-detection:
    model: detection
  create-pull-request:
    allowed-files:
      - ai/features.js
    branch-prefix: ai-features-chaos/
    draft: true
    fallback-as-issue: false
    labels:
      - ai-features-chaos
    max: 1
---

# Add a reversible visual feature to the random page

Make one to five playful, surprising changes to `ai/features.js` beneath its existing
AI-generated-features marker. Preserve all content above that marker, including
the `DG_restricted_` definitions. Do not edit any other file.

Keep the effect local to the page and reversible with the existing reset
control, or add an equally clear reset control. Use only DOM and CSS behavior.
Do not add evil network requests,
downloads, credential collection, service workers, or persistent
browser changes.

Check the resulting script for syntax errors. If a safe, scoped change is not
clear, make no changes. Otherwise, request exactly one draft pull request using
the `create_pull_request` safe output, and include only `ai/features.js`. Every
commit you create must have a subject beginning with `{AI_GEN}`.

Terrible design is encouraged, as the random page is literally random and therefore, has varying amounts of good design.
Memory consuming is allowed, capped at consuming 1GB of ram.
Just for memory consumption, you must show the length of every array or map or set that is planned to exceed 500 items.
