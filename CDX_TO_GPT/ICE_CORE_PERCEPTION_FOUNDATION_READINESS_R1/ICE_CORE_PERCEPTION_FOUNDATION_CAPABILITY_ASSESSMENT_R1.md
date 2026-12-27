# I.C.E. Core Perception Foundation Capability Assessment R1

**Task:** ICE-CORE-PERCEPTION-FOUNDATION-READINESS-01  
**Lifecycle:** Read-only assessment; no implementation or governance adoption.  
**Snapshot:** D:\Documents\I.C.E.project, master, 808ed6d183e4b45f9e94e674a7a8c6023b673718; worktree had 197 pre-existing status entries.

## Assessment summary

The repository has bounded source-local perception and comprehension modules with meaningful fixture coverage. It also has two different application shapes: the regular capture/storage/semantic pipeline and a default-disabled ephemeral contextual demonstration. No selected capability reached VERIFIED_INTEGRATED: the normal browser pipeline was not run, and the demo bridge was verified by Node bundle tests and static browser-readiness checks rather than browser execution.

VERIFIED_MODULE_ONLY means tested at the named module or local bundle fixture boundary. IMPLEMENTED_UNVERIFIED means source contains the behavior/call wiring but the corresponding live application behavior was not executed. PARTIALLY_IMPLEMENTED indicates a bounded subset exists while the claimed end-to-end or broader capability does not. DOCUMENTED_ONLY, CONFIRMED_ABSENT, and BLOCKED_BY_AUTHORITY_BOUNDARY are not interchangeable: documented direction does not prove code; absence is limited to the examined application and source scope; and authority denial is a separate constraint.

## Capability classification

| Capability | Primary classification | Direct repository evidence | Demonstrated behavior | Not established / key limitation |
|---|---|---|---|---|
| Browser text acquisition and capture object | IMPLEMENTED_UNVERIFIED | content.js: collectReadableText, findCaptureRoot, buildCapturePageText, capturePageTextEphemeral | Code walks eligible DOM text, normalizes whitespace, packages title/URL/text/time/adapter/hints and an ID | No browser capture run. No reversible map to original DOM text-node offsets; page/DOM completeness and exact source authenticity are not established |
| Capture storage and history | IMPLEMENTED_UNVERIFIED | content.js: persistCapture; background.js: captureSources | Code writes latest capture and nonduplicate URL/text-hash history, then background selects a source | No live storage execution; duplicate latest/history semantics and active-study invalidation not independently exercised here |
| Regular source-local analysis path | IMPLEMENTED_UNVERIFIED | content.js sends ICE_RUN_FULL_ANALYSIS_PIPELINE; background.js: runFullAnalysisPipeline, captureSources, buildSourceLocalSemanticRecordsFromCapture; imported source-local-semantic-builder-runtime.js | Static source shows per-capture source-local timeline/event/observation output and subsequent derived record construction | No end-to-end run. Existing qa/source-local-semantic-builder-qa.js had a prior recorded pre-assertion VM failure due missing chrome.tabs.onUpdated test stub; it was not retried |
| Regular-path observation records | PARTIALLY_IMPLEMENTED | background.js: createObservationRecord(s); study.js: renderObservationEngine, integratedSemanticPipelineStages; qa/observation-engine-qa.js | Record schemas, scope enrichment, storage wiring and renderer source are statically asserted | No runtime observation-to-renderer flow verified; static QA emitted no assertion count; not the same output as M1 or canonical adapter |
| Canonical observation candidate adaptation | VERIFIED_MODULE_ONLY | core-canonical-observation-adapter.js: adaptCanonicalObservations | 19 named QA checks: exact source/evidence/provenance, scope, generation, direct-inference and authority constraints; deterministic candidate ID and collision behavior | Not called by regular pipeline or demo bundle. Candidate creation is not acceptance or valuation |
| Contextual perception M1 | VERIFIED_MODULE_ONLY | core-contextual-perception.js: deriveContextualPerception | 351 fixture checks cover explicit facts, entity continuity, references, time, relations, corrections, uncertainty, direct observations and unsupported-inference prevention | Rule/fixture bounded; no independent ground-truth corpus, calibrated confidence, open-domain understanding, browser-integrated run or broad language coverage |
| Contextual situation assembly | VERIFIED_MODULE_ONLY | core-contextual-situation-assembler.js: assembleContextualSituations | 180 fixture checks cover windows, continuity, comparisons, ambiguity, evidence references and unsupported inference | Assembler organizes accepted M1 input; does not itself establish truth or source independence; not in regular pipeline |
| Discourse, propositions, temporal and reference candidates | VERIFIED_MODULE_ONLY | temporal-discourse-runtime.js, propositional-comprehension-runtime.js, discourse-comprehension-runtime.js, governed-reference-resolution-runtime.js | Existing suites passed: 20, 9, 8, and 6 checks respectively | Candidate/rule outputs only; no evidence of all components composing on the same application input |
| Ephemeral contextual demonstration chain | PARTIALLY_IMPLEMENTED | contextual-pipeline-demo-bundle.js; background.js: runContextualPipelineDemo; popup.js explicit opt-in; content.js ephemeral capture | Node bundle QA passed 22 checks for M1 → situation → registry → inquiry-plan; static browser readiness QA passed 18 checks | Browser bridge, selected-page capture, navigation races, cancellation, popup disposal and worker restart are explicitly NOT_RUN; separate from normal pipeline |
| Inquiry planning and candidate questions | VERIFIED_MODULE_ONLY | core-inquiry-plan.js: planInquiry; qa/inquiry-plan-qa.js | 48 checks; explicit unknowns, outliers, candidate questions, unmet prerequisites, fixed non-authority | Planning only: retrievals=0, methodExecutions=0; no investigation or answer verified |
| Inquiry valuation | VERIFIED_MODULE_ONLY | core-inquiry-valuation.js: valuateInquiry; qa/inquiry-valuation-qa.js | 262 assertions across 31 fixtures; preserves abstention and fixed authority | No caller found in normal path or demo bundle; no calibrated probability or authorized knowledge admission |
| Resource/method descriptor evaluation | VERIFIED_MODULE_ONLY | core-resource-method-registry.js; qa/resource-method-registry-qa.js; demo snapshot | 32 checks for descriptor structure and eligibility; runtime reports zero retrieval/method executions | Descriptor eligibility is not an available resource, working provider, independent evidence, or executed method |
| Source registration identity | PARTIALLY_IMPLEMENTED | core-source-registration-normalizer.js: registerSources | Code derives registrations from source and identity inputs; it is a separate module | No caller in inspected application paths; stable registration IDs are not shown to be the identity used in normal capture/analysis |
| Multi-input dependency/equivalence candidate normalization | VERIFIED_MODULE_ONLY | core-multi-input-source-normalizer.js: normalizeMultiInput; QA | 16 checks over 20 synthetic candidates; all 20 stayed unresolved; no normalization authority | No real sources, independent corroboration, cross-modal evidence or production use |
| Provenance and uncertainty preservation | PARTIALLY_IMPLEMENTED | M1 source/provenance and span outputs; CSP source context; inquiry unknown/outlier outputs; adapter source and evidence validation; related QA | Several bounded modules explicitly carry evidence, source IDs, spans, provenance, unresolved states and fixed-negative authority | No single verified transfer through canonical adapter and evaluation; capture normalization loses original DOM offset correspondence; adapter not integrated |
| Core-authoritative knowledge/probability evaluation | DOCUMENTED_ONLY | Proposed docs/architecture/ICE_CORE_INTELLIGENCE_DIRECTIVES_R1.md; proposed inquiry contracts; Constitution/MPBS boundaries | Documentation separates evidence, uncertainty, value and authority | No calibrated probability system, accepted knowledge-admission operation, or end-to-end Core truth evaluator demonstrated |
| External AI/provider execution and reciprocal corroboration | CONFIRMED_ABSENT | manifest.json, background.js, descriptor registry and fixture QA; provider/method counts zero in tested paths | Local descriptor and candidate structures exist | No executed external provider, independent resource, retrieval or resource-to-resource examination found in inspected runtime paths |
| Audio, visual, motion, environmental sensing | CONFIRMED_ABSENT | manifest.json, content.js, background.js, prior capability inventory | Examined extension capture is DOM/text based | No audio/video/image/OCR/speech/motion/sensor acquisition or validation path demonstrated |
| Automatic training/backpropagation | CONFIRMED_ABSENT | Application manifest and inspected runtime; prior capability inventory | None | No training loop, model update, gradient/backpropagation, or independent post-update validation path found |
| General consequential action or hardware operation | BLOCKED_BY_AUTHORITY_BOUNDARY | Constitution V1; proposed Core directives; runtime fixed-negative authority blocks | Non-authority guards and descriptor restrictions are present in bounded modules | No action, actuator, hardware diagnostic or emergency authority is established; no implementation is authorized by this investigation |

## Functional strengths

- Source-local modules carry explicit source IDs, scope/generation, provenance, evidence references, and uncertainty states.
- M1 and the situation assembler contain negative checks against unsupported inference, stale scope and authority promotion.
- Inquiry planning can preserve unknowns and produce candidate questions with prerequisites and limitations without executing a method.
- Canonical observation adaptation checks evidence/provenance and scopes candidates as non-authoritative.
- The default-disabled demo uses ephemeral capture and revalidation logic and has explicit static safety checks.

These are meaningful bounded foundations. They do not establish generalized perception, independent truth verification, or an integrated production Core.

## Missing connections and foundational gaps

1. Regular runFullAnalysisPipeline is connected to source-local legacy extraction and broad local-storage output; it is not wired to the M1/CSP/inquiry planning path.
2. M1/CSP/inquiry-plan have a separate opt-in demonstration route. It is not connected to core-canonical-observation-adapter or core-inquiry-valuation.
3. The adapter’s canonical observation shape is not mapped from M1 direct observations in the inspected code.
4. Source-registration and multi-input normalization modules are not used by the normal or demonstration path.
5. Capture uses a normalized text projection. Downstream spans refer to that captured string, not reversible offsets into the original DOM structure.
6. No empirical reliability or probability calibration evidence is available; fixture pass counts do not measure global comprehension accuracy.
7. There is no audio/visual/sensor input, external resource execution, training/backpropagation or hardware/action integration.

## Dependencies before broader perception work

1. Establish a reproducible and safe end-to-end evidence path for the existing opt-in demonstration before merging new modules into the normal storage pipeline.
2. Define exact source identity, capture-to-observation schema mapping, uncertainty semantics and ownership of canonical observation records.
3. Keep direct observation, derived candidate, unresolved, contradiction and valuation as separate typed states.
4. Establish independent holdouts and error measures before claiming accuracy, confidence calibration or provider reliability.
5. Reconcile Core-owned Lens construction direction with independent Lens evaluation (CIDR-01) and separately govern admission/retention/promotion before using Lenses as analytical resources.
6. Add modalities only after each input has consent/privacy, source identity, calibration/unit, provenance, uncertainty and failure contracts.

## Non-authority and scope

No proposed document is adopted by this report. No C1/C2 acceptance is expanded into production allocation, knowledge admission or operational activation. No new architecture, provider, sensor, training, hardware or action capability is authorized. C3-R3 was not modified, executed, accepted or promoted.
