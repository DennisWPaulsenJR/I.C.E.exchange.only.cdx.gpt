# I.C.E. Core Perception Execution and Integration Map R1

**Task:** `ICE-CORE-PERCEPTION-FOUNDATION-READINESS-01`  
**Lifecycle:** Read-only investigation; no implementation authority.  
**Repository snapshot:** `D:\Documents\I.C.E.project`, branch `master`, HEAD `808ed6d183e4b45f9e94e674a7a8c6023b673718`.

## Executive finding

The repository contains substantial source-local perception, situation assembly, inquiry planning, observation, and source-normalization components. They do not form one verified application pipeline.

The regular browser path captures and stores normalized page text, sends a message to the background worker, and runs a large source-local semantic pipeline built around `source-local-semantic-builder-runtime.js` and background-owned extraction functions. Static call tracing did not find calls from that path into `core-contextual-perception.js`, `core-contextual-situation-assembler.js`, `core-canonical-observation-adapter.js`, or the inquiry planner/valuator.

A second path is present: an explicit, default-disabled popup demonstration. It requests a selected active tab, collects an ephemeral text capture, rechecks tab and study generation, then calls `ICEContextualPipelineDemoCore.run`. The static bundle runs M1 perception, contextual situation assembly, a fixed local resource/method registry snapshot, and inquiry planning in memory. It does not run the canonical observation adapter or inquiry valuation. Node QA runs the bundle directly; static browser QA checks wiring and safety patterns. No real browser execution was performed here. Thus the demo has source-level wiring and fixture verification, not verified browser integration.

## Execution map

```text
Regular application path
DOM -> content.js collectReadableText -> normalizeCapturedText
    -> buildCapturePageText (id/title/url/text/time/adapter/hints)
    -> persistCapture -> chrome.storage.local latest + history
    -> ICE_RUN_FULL_ANALYSIS_PIPELINE
    -> background.js captureSources (latest/history; first usable source)
    -> ICESourceLocalSemanticBuilder + injected background extractors
    -> source-local timeline/event/observation records
    -> background-owned graph/identity/semantic record builders
    -> broad generation-scoped chrome.storage.local.set
    -> Study UI/renderers

Opt-in contextual demonstration path
Popup opt-in + Run -> ICE_CONTEXTUAL_PIPELINE_DEMO_RUN
    -> background validates popup sender; selected active tab and page signals
    -> ICE_CAPTURE_PAGE_TEXT_EPHEMERAL (no capture persistence in this path)
    -> recheck tab URL/active state and study generation
    -> ICEContextualPipelineDemoCore.run
    -> M1 deriveContextualPerception -> CSP assembleContextualSituations
    -> fixed local resource/method registry validation -> inquiry plan
    -> response to popup (ephemeral result)
```

These are distinct paths. The diagram does not assert that records produced by one path are passed into the other.

## Component and caller register

| Stage/component | Exact source and symbol | Input → output | Caller / integration status | Persistence and evidence | Classification |
|---|---|---|---|---|---|
| Extension wiring | `manifest.json`; MV3 content scripts and service worker | Browser pages → `content.js`, `engine.js`, `pageOverlay.js`; worker → `background.js` | Configured for `<all_urls>`; configuration is not proof of live browser behavior | Permissions include `storage`, `activeTab`, `scripting`, `clipboardWrite`; no live-browser test in this investigation | `IMPLEMENTED_UNVERIFIED` |
| Text capture | `content.js`: `collectReadableText`, `findCaptureRoot`, `buildCapturePageText` | DOM text nodes → normalized captured string and metadata | Called by page capture and auto-capture code | Captures title, URL, text, word/character counts, timestamp, adapter, DOM hints and discovery links. DOM whitespace is normalized; no reversible DOM-node offset map is emitted | `IMPLEMENTED_UNVERIFIED` |
| Capture storage | `content.js`: `persistCapture`; `background.js`: `captureSources` | Capture object → latest key and history; background reads both | Auto/manual capture sends `ICE_RUN_FULL_ANALYSIS_PIPELINE` after persistence | Uses `chrome.storage.local`; duplicate-history test keys on URL + text hash; latest is written before duplicate history decision | `IMPLEMENTED_UNVERIFIED` |
| Source admission/isolation | `background.js`: `sourceIsolationRejection`, `captureSources`; diagnostics `recordSourceAdmissionDiagnostic` | Latest/history records → first usable capture or rejection diagnostics | Called by normal `runFullAnalysisPipeline` | Normal pipeline consumes stored source; diagnostic writer also writes storage. Not executed here because it would mutate extension data | `IMPLEMENTED_UNVERIFIED` |
| Source-local semantic builder | `source-local-semantic-builder-runtime.js`: `buildSourceLocalSemanticRecords`; injected dependencies from `background.js`: `buildSourceLocalSemanticRecordsFromCapture` | One capture + source context + extraction functions → timeline/event/ordered-event/observation records | Imported by background and called in normal pipeline | Source-local; output labels authority/cross-source/network as false/zero. Its existing VM QA was reported blocked before assertions by missing `chrome.tabs.onUpdated` stub in the prior assessment; not retried | `IMPLEMENTED_UNVERIFIED` |
| Normal observation records | `background.js`: `createObservationRecord(s)`; `study.js`: `renderObservationEngine`, `integratedSemanticPipelineStages` | Event candidates → typed direct observation records and UI views | In normal background pipeline; storage update includes `ICE_OBSERVATION_RECORDS` | `qa/observation-engine-qa.js` is static source inspection and passed without emitting a count. No browser-backed record flow run | `IMPLEMENTED_UNVERIFIED` |
| Canonical observation adapter | `core-canonical-observation-adapter.js`: `adaptCanonicalObservations` | Explicit observation records + scope-integrity report + generation → deduplicated, non-authoritative candidates/rejections | No caller found in `background.js`, `content.js`, or contextual demo bundle | `qa/canonical-observation-adapter-qa.js`: 19 fixture checks passed; no I/O | `VERIFIED_MODULE_ONLY` |
| Contextual perception M1 | `core-contextual-perception.js`: `deriveContextualPerception` | Closed-schema source text, capture/provenance, scope, policies → structured findings, spans, uncertainty and fixed non-authority | Bundled and called only by `ICEContextualPipelineDemoCore.run` in the inspected route; not in normal `runFullAnalysisPipeline` | `qa/contextual-perception-qa.js`: 351 fixture checks passed | `VERIFIED_MODULE_ONLY` |
| Situation assembly | `core-contextual-situation-assembler.js`: `assembleContextualSituations` | M1 perception + expected scope/generation → windows, comparisons, unresolved comparisons | Called by demo bundle; no normal-pipeline call found | `qa/contextual-situation-assembler-qa.js`: 180 fixture checks passed | `VERIFIED_MODULE_ONLY` |
| Linguistic/discourse modules | `temporal-discourse-runtime.js`, `propositional-comprehension-runtime.js`, `discourse-comprehension-runtime.js`, `governed-reference-resolution-runtime.js` | Rule/candidate inputs → bounded temporal, proposition, discourse, and reference records | Separate Node modules and standalone QA; no direct normal-pipeline or demo-bundle connection established for all modules | 20, 9, 8, and 6 checks passed respectively; bounded fixtures only | `VERIFIED_MODULE_ONLY` |
| Inquiry planning | `core-inquiry-plan.js`: `planInquiry` | Validated perception, situation, local registry snapshot, objective/constraints → planned/abstained questions, unknowns, candidate resources/methods, limitations | Called by contextual demo bundle; no normal-pipeline call found | `qa/inquiry-plan-qa.js`: 48 fixture checks; demo QA also exercises the bundle path | `VERIFIED_MODULE_ONLY` |
| Resource/method registry | `core-resource-method-registry.js` | Descriptors + query → structure/eligibility decisions | Demo validates a hard-coded local registry snapshot; no provider retrieval or method call | `qa/resource-method-registry-qa.js`: 32 checks, retrievals 0, method executions 0 | `VERIFIED_MODULE_ONLY` |
| Inquiry valuation | `core-inquiry-valuation.js`: `valuateInquiry` | Validated plan, target, attributed evidence and context → bounded valuation or abstention/rejection | No caller found in the background, content, or contextual demo bundle | `qa/inquiry-valuation-qa.js`: 262 fixture checks; external/persistence writes 0 | `VERIFIED_MODULE_ONLY` |
| Source registration | `core-source-registration-normalizer.js`: `registerSources` | Source/identity records → stable registration records | No application caller found in inspected regular or demo path | Code inspected; standalone behavior is not established by the selected integration tests | `IMPLEMENTED_UNVERIFIED` |
| Multi-input normalization | `core-multi-input-source-normalizer.js`: `normalizeMultiInput` | Registered source pairs/assertions → candidate dependency/equivalence records | No application caller found | 16 checks over 20 synthetic candidates; all remained unresolved | `VERIFIED_MODULE_ONLY` |
| Candidate persistence and presentation | `background.js` storage update; `study.js` consumers | Large derived record families → generation-scoped local storage and UI | Connected to regular path by source | The regular pipeline writes many analysis arrays and markers. Storage behavior was not executed here | `IMPLEMENTED_UNVERIFIED` |

## Integration boundary and dependency findings

1. The normal capture path preserves a normalized capture string and some source metadata, but its downstream builder is not the M1 contextual perception stack.
2. The source-local builder is genuinely called by the regular background pipeline in source. Its prior VM QA did not reach assertions; the regular browser pipeline was not run due writes to extension storage.
3. M1 → CSP → local registry → inquiry-plan is a connected in-memory route in the generated demonstration bundle and is exercised as a Node bundle. The popup/background/content bridge is only statically inspected; the QA explicitly reports browser verification `NOT_RUN`.
4. `core-canonical-observation-adapter.js` is a separate pure module; no handoff from M1 findings or regular `observationRecords` into it was found.
5. `core-inquiry-valuation.js` is separately fixture-tested but is not called by the demo planner or regular pipeline. Planning does not perform investigation or validate a truth claim.
6. Source registration, multi-input normalization and resource descriptors are not evidence of live provider integration, source independence, or Core-approved knowledge.
7. The architecture does not currently provide one verified chain from captured source through canonical provenance adapter and Core evaluation. The first limitation is integration evidence and an explicit handoff boundary, not a lack of additional modality code.

## Controlled execution performed

The 17 selected suites were inspected for writes, network requests, browser/storage effects or process-launch behavior before execution. They ran in Node `v25.9.0`, from the repository root, and all exited 0:

| Command | Observed result |
|---|---|
| `node qa/contextual-pipeline-demo-qa.js` | PASS, 22 checks; Node simulation; browser verification NOT_RUN; persistence writes 0 |
| `node qa/contextual-perception-qa.js` | PASS, 351 checks; fixture-bounded; network/persistence 0 |
| `node qa/contextual-situation-assembler-qa.js` | PASS, 180 checks; fixture-bounded; network/persistence 0 |
| `node qa/inquiry-plan-qa.js` | PASS, 48 checks; retrievals/method executions/persistence 0 |
| `node qa/inquiry-valuation-qa.js` | PASS, 262 assertions; external calls/persistence writes 0 |
| `node qa/canonical-observation-adapter-qa.js` | PASS, 19 named checks; one in-process measurement only |
| `node qa/multi-input-source-normalizer-qa.js` | PASS, 16 checks; 20 synthetic candidates; all unresolved |
| `node qa/temporal-discourse-r34-qa.js` | PASS, 20 checks; 17 fixtures; deterministic/idempotent, network 0 |
| `node qa/propositional-comprehension-r32-qa.js` | PASS, 9 checks; information structure and boundary fixtures, network 0 |
| `node qa/discourse-comprehension-r33-qa.js` | PASS, 8 checks; relation/boundary fixtures, network 0 |
| `node qa/governed-reference-resolution-r31-qa.js` | PASS, 6 checks; positive support and ambiguity fixtures, network 0 |
| `node qa/causal-evidence-governance-r39-qa.js` | PASS, 28 checks; fixture-bounded, network 0 |
| `node qa/contextual-pipeline-demo-browser-qa.js` | PASS, 18 static checks; browser verification NOT_RUN |
| `node qa/observation-engine-qa.js` | PASS; emitted no assertion count |
| `node qa/resource-method-registry-qa.js` | PASS, 32 checks; retrievals/method executions/network/persistence 0 |
| `node qa/source-set-admission-qa.js` | PASS, 38 checks; network 0; correlation and authority activation false |
| `node qa/source-set-ephemeral-selection-registry-qa.js` | PASS, 30 checks; storage writes/history reads/network/browser endpoints 0 |

The emitted check counts total 1,087. The static Observation Engine QA is an additional pass with no emitted count. These are module/synthetic or static checks, not 1,087 integrated application assertions. No test was added. The normal browser capture/analysis pipeline, popup activation, tab lifecycle, or storage mutations were not executed.

## Evidence and limitations

- This is a current worktree snapshot, not a clean checkout. Twelve tracked files are modified and 185 untracked status entries were present at start; the exact path lists and final status are in the evidence manifest.
- Several current source modules and documents are untracked or modified. Hashes identify the inspected worktree bytes, not necessarily committed `HEAD` content.
- No claim of broad comprehension accuracy, calibrated probability, source authenticity, independent corroboration, provider reliability, production Core evaluation, multimodal perception, training, hardware diagnosis, or action authority is made.
- The task’s prior assessments are planning evidence only; their status does not replace current source inspection.
- No repository file or prior report was changed. C3-R3 was not modified, executed, accepted, or promoted.
