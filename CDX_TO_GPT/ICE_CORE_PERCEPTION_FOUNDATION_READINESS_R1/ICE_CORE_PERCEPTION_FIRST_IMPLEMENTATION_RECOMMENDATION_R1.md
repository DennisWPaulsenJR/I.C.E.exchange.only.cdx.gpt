# I.C.E. Core Perception First Implementation Recommendation R1

**Task:** ICE-CORE-PERCEPTION-FOUNDATION-READINESS-01  
**Lifecycle:** Recommendation for separate GPT review and Owner authorization.  
**No implementation is authorized by this document.**

## Exactly one recommended objective

### Objective: Add deterministic integration-verification coverage for the existing opt-in ephemeral perception route

Before expanding perception logic or routing it into the normal storage pipeline, verify the existing bounded route from explicit popup request through background validation and ephemeral page capture into M1 perception, contextual situation assembly and inquiry planning.

This is the earliest safe improvement because current evidence has a gap at the browser message/capture boundary. The existing Node demo QA exercises the bundle directly; the browser-readiness QA is static. Neither proves the bridge’s runtime behavior. Closing that test gap establishes whether the current components preserve input provenance and uncertainty when actually connected through the authorized opt-in route. The objective adds no new semantic inference, valuation system, provider, persistence or authority.

## Proposed authorized file scope

Create one QA-only file:

- qa/contextual-pipeline-demo-integration-qa.js

Do not change runtime modules, generated bundle, manifest, storage schema, fixture data in other files, governance contracts or proposed architectures in this objective. If a later independent finding demonstrates that an existing implementation defect prevents the test from passing, stop and report it for separate scope review rather than editing runtime under this test-only scope.

## Expected behavior to verify

Use deterministic, synthetic browser/Chrome stubs in an isolated Node VM. Exercise the existing handler and call path; do not launch a real browser, visit an external page, or send a network request.

For one accepted synthetic selected-page capture, establish that:

1. The popup-only message gate accepts the valid demo request and rejects a non-popup sender or unexpected request fields.
2. The bridge obtains the active tab, inspects only bounded page signals, requests ICE_CAPTURE_PAGE_TEXT_EPHEMERAL, and rechecks tab URL/active state and study generation before returning a result.
3. The same capture ID, URL, title, text, adapter, and capture timestamp supplied by the stub reach the contextual pipeline inputs without silent rewriting after the content capture boundary.
4. M1 output retains the source/capture identity, provenance, scope and generation. For every asserted source quote/span, the quote equals the captured-text slice at the reported offsets.
5. The situation assembler keeps references to the same perception/source context and preserves unresolved comparisons.
6. The inquiry plan remains planning-only: unknowns/outliers and unmet prerequisites are retained, no retrieval or method execution occurs, and fixed-negative authority remains unchanged.
7. The demonstration route performs no storage write and does not call the normal runFullAnalysisPipeline.
8. Sensitive/private-page markers, invalid schemes, oversized capture, invalid generation, navigation or generation change cause the expected bounded rejection/abort and no successful result.

Use a small, deterministic positive input with a clearly stated event and a correction/explicit unknown so the test checks both source-linked positive candidates and unresolved information. Assertions must test exact values and links, not generic presence alone. Keep a separate no-match/abstention fixture if needed to ensure a plan is not forced.

## Dependencies

- Existing background.js demo bridge and message listener.
- Existing content.js ephemeral capture message path.
- Existing contextual-pipeline-demo-bundle.js and its included M1/CSP/resource-registry/inquiry-plan modules.
- Existing qa/contextual-pipeline-demo-qa.js and qa/contextual-pipeline-demo-browser-qa.js as regression references.
- Minimal, explicit Chrome API stubs for sender identity, tabs, scripting, runtime messaging and study-generation reads.

No proposed governance contract is a prerequisite for this QA-only test. This scope does not connect the core-canonical-observation-adapter or core-inquiry-valuation module, because neither is in the current demo path.

## Risks and limits

- A VM stub is not a Chrome browser. It can establish the exercised message and function path under specified stubs, but not browser permission behavior, browser lifecycle scheduling, DOM selection quality, service-worker restarts, popup close delivery, or actual extension storage.
- The browser event surface in background.js is broad; a complete safe VM setup may expose initialization dependencies. If setup requires broad unrelated mocks or source rewriting, stop and report the blocker. Do not mutate source or invoke production endpoints to get green results.
- M1 and downstream outputs remain rule/fixture bounded. Passing this test is not a comprehension-accuracy claim, truth decision, accepted-knowledge admission, source-authenticity guarantee, or calibration result.
- The normal persisted pipeline remains separate and unverified by this objective.
- The existing pre-assertion source-local builder QA stub issue is unrelated and remains open.

## Acceptance tests and regression

For a separately authorized test task, require:

- node --check qa/contextual-pipeline-demo-integration-qa.js succeeds.
- Positive route test proves exact capture identity, source text, provenance/generation, quote-span equality, situation links, and inquiry-plan non-authority.
- Each rejection/abort family above has an exact expected result and proves no successful result is returned.
- Instrumented Chrome stubs count zero storage writes, zero network/provider calls, zero resource method executions, and zero normal-pipeline calls.
- Repeated identical deterministic input gives equivalent semantic outputs (excluding explicitly time-varying fields).
- Existing regression commands pass with their existing expected checks: contextual-pipeline demo 22; static browser-readiness 18; M1 351; situation assembly 180; inquiry plan 48; valuation 262; canonical adapter 19; and the applicable temporal/discourse/reference, resource registry, source-set and observation checks listed in the evidence map. Do not call them integrated assertions.
- A clean, identity-recorded report states that browser execution remains NOT_RUN and lists all VM-stub assumptions.

## Deferred work

After this one test-only objective is reviewed and separately authorized, its results can guide a new task. Do not bundle in capture schema changes, canonical-adapter mapping, normal pipeline migration, inquiry valuation integration, external resources, multimodal sensing, training, probability calibration, Lens construction, persistence changes, or hardware/action features. Each would require its own dependency, contract and authority review.

## Decision boundary

Recommendation status: READY FOR GPT REVIEW.  
Implementation status: NOT STARTED.  
Runtime integration authorization: NOT ESTABLISHED.  
Production or operational authority: NOT ESTABLISHED.
