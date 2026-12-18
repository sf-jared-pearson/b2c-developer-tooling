---
'@salesforce/b2c-tooling-sdk': minor
'@salesforce/b2c-cli': minor
'@salesforce/b2c-agent-plugins': minor
'@salesforce/b2c-dx-docs': patch
---

Add `b2c agentic-search readiness inspect`, `check`, and `show` (beta) to review downloaded Business Manager exports before Agentic Commerce Search onboarding. The review runs 59 local checks on catalog, price book, inventory, site, and metadata exports (product IDs, online and searchable flags, variations, categories, content, images, prices, stock, activation dates, custom attributes, and search refinement and sorting settings) and writes an HTML, JSON, and CSV report. It needs no credentials, makes no network requests, and changes nothing. Checks that couldn't run list what they need, and `show` marks checks that named items stopped. Reports use schema version 2 and identify checks solely by `error_code`; use the same canonical error code with `show --check`. Regenerate earlier reports by running the readiness check again. The SDK adds the `operations/agentic-search-readiness` module, and the new `b2c-agentic-search-readiness` skill walks agents through getting the exports, running the review, and explaining each finding.

Reports with a missing or non-array `checks` field are rejected with a malformed-report error in all output modes.
