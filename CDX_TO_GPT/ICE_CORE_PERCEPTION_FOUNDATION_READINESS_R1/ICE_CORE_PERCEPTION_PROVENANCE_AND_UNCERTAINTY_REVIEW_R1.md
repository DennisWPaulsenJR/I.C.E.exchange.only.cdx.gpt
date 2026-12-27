# I.C.E. Core Perception Provenance and Uncertainty Review R1

**Task:** ICE-CORE-PERCEPTION-FOUNDATION-READINESS-01  
**Lifecycle:** Read-only review; no source or contract changes.  
**Repository snapshot:** D:\Documents\I.C.E.project, master at 808ed6d183e4b45f9e94e674a7a8c6023b673718.

## Scope and conclusion

The repository has useful source-preserving design at module boundaries, but source identity and evidence do not yet travel through one verified chain that includes capture, contextual perception, canonical observation adaptation and evaluation. The normal browser pipeline and the default-disabled contextual demonstration are separate. The former writes captures and derived records to extension storage; the latter receives ephemeral capture and returns an in-memory M1/CSP/inquiry-plan result. No browser run was performed.

This review separates the data forms below. They are not interchangeable and a later record’s presence does not establish that every earlier form was retained.

| Data form | Evidence in current system | What is preserved | Limitation / transition not established |
|---|---|---|---|
| Page/selection source | content.js DOM reader and capture functions; capture history | Current page title, URL, normalized text, capture time, adapter, count metadata, DOM semantic hints and source-discovery links | Raw page DOM and original text-node boundaries are not retained by the capture object; normalization is not reversible in general |
| Normalized capture | content.js buildCapturePageText / persistCapture | One capture text string; capture ID combines timestamp and text hash; history dedupes by URL and text hash | ID is not a durable semantic identity; page changes and captures have operational lifecycle behavior not run here |
| Normal-pipeline source context | background.js captureSources, buildSourceContext | Capture ID, title, URL and bounded scripture/book/chapter context | Selects first acceptable capture, not a reconciled multi-source source set; no M1 or canonical-adapter handoff |
| Normal-pipeline candidate records | background.js createObservationRecords and source-local builder | Record fields include source text/matched text, source refs/scope, extraction rule, context rule, evidence distance, inference level, confidence, provenance and boundary | These records are made from background event candidates and are generation-scoped into storage; they are not shown to pass through core-canonical-observation-adapter |
| M1 perception | core-contextual-perception.js deriveContextualPerception | Source text, source/capture IDs, capture provenance, scope and generation; paragraph/sentence spans; evidence spans with quote; findings for entities, events, references, claims, corrections, contradictions, perspectives, direct observations and unresolved items | Spans index the normalized capture string; rule-based candidates do not establish general meaning, truth or calibration |
| Situation assembly | core-contextual-situation-assembler.js assembleContextualSituations | Perception/source IDs, scope, generation, capture/provenance, windows, comparisons and unresolved comparisons | Only consumes M1 output; not connected to normal pipeline; comparison is candidate organization, not independent corroboration |
| Canonical observation candidate | core-canonical-observation-adapter.js adaptCanonicalObservations | Validates source/evidence/provenance/scope and emits derived candidate with fixed non-authority and unassessed valuation slots | Separate module. No actual mapping from M1 or normal background observation output into this adapter was found |
| Candidate question | core-inquiry-plan.js planInquiry | Links unknowns/outliers to evidence and situation-window references; retains unmet prerequisites, limitations and fixed non-authority | Planning only. It does not retrieve, call a method, investigate, answer or admit knowledge |
| Inquiry valuation | core-inquiry-valuation.js valuateInquiry | Strictly validates a plan, target, evidence and authority before bounded fixture valuation/abstention | Standalone fixture-tested module; no caller in normal app or demo bundle was found. Its output does not establish accepted knowledge |
| External resource contribution | core-resource-method-registry.js descriptor and eligibility | Candidate descriptors can be validated and eligibility described | No provider invocation or independent contribution was executed; eligibility is not availability, reliability or authority |
| Persisted application result | background.js broad storageUpdate, chrome.storage.local.set | Generation-stamped arrays/history/markers in source | Browser storage was not executed; no full lifecycle, correction-retention or source-to-renderer result was independently observed |

## Provenance handoffs

### Capture boundary

content.js walks eligible DOM text nodes, skips configured tags/excluded/hidden/editable areas, joins chunks and normalizes whitespace. buildCapturePageText emits a capture object with id, title, URL, text, counts, timestamp, source adapter, DOM hints and discovery links. persistCapture writes the latest capture and optionally history. The output is a useful source snapshot, but it is a normalized text projection, not a reversible copy of the DOM. The resulting M1 evidence offsets are offsets into this projected string.

The regular pipeline reads latest and history. captureSources filters candidates by source-isolation checks and returns the first acceptable item with text. It does not combine records from multiple sources. This choice limits cross-source confusion but also means there is no demonstrated dependency-aware source reconciliation in this path.

### Normal semantic record boundary

background.js uses source-local semantic builder with dependencies injected from background-owned functions. The builder returns timeline items, event items, ordered events and observation records. It labels processing source-local and states authority activation false, authorization false, cross-source correlation false, and network zero. The normal background pipeline later builds multiple semantic/graph families and writes a generation-scoped storage update.

The observation engine static QA verifies field inventory, direct-observation labels, provenance/boundary strings, storage wiring and renderer source. It does not run that entire path or prove that a UI-rendered item exactly corresponds to a source string.

### Contextual perception boundary

core-contextual-perception validates a closed top-level request, clones accepted input, computes deterministic spans against input.source.text, and returns source identity, capture provenance, scope and generation with findings. Direct observations and source claims are different finding arrays. Reference candidates can remain unresolved. Corrections and contradictions carry explicit candidate relationships. The output authority block fixes acceptedKnowledge false, executionAuthority none, persistenceAuthority none, and externalProviderCalls zero.

core-contextual-situation-assembler validates and clones perception, builds situation windows and comparisons, and emits unresolved comparisons where identity/evidence is insufficient. It preserves references to the input perception and source context. It cannot recover provenance that was already absent upstream.

The demo bundle sets M1 source identity from capture URL/title/adapter; capture provenance from adapter ID and capturedAt; and source scope/generation from a local derived scope. It passes the M1 result to CSP, then to a local registry and inquiry planner. The result is cloned for response. This route is in-memory and separate from normal storage. It does not invoke the canonical observation adapter.

### Canonical adapter boundary

core-canonical-observation-adapter requires exact source fields, sourceContext, evidence equal to sourceText, context rule, provenance/boundary, current generation, direct-observation inference level, evidence distance, confidence and a scope integrity report. It emits a derived, non-authoritative candidate with valuation marked unassessed. QA exercises these controls. It is not called by M1, the demo bundle or the regular path in the inspected source. Consequently, passing the adapter QA does not establish that either application path preserves its guarantees end-to-end.

## Uncertainty and interpretation

| Concern | Existing bounded behavior | Remaining weakness |
|---|---|---|
| Explicit vs. derived | M1 separates direct observations, events, source claims, references, corrections, contradictions, perspectives and unresolved candidates; the adapter limits inference to direct observation | No complete common typed lineage maps these categories across the normal and demo paths |
| Missing or ambiguous information | M1 emits unresolved reference/withheld-information records; CSP emits unresolved comparisons; inquiry planning creates explicit unknowns, abstention reasons and planning limitations | Fixture coverage is finite; no broad ambiguity or domain-shift validation |
| Conflicting statements | M1 can emit correction/contradiction relationship candidates; CSP compares source observations; inquiry plan preserves outliers | A candidate conflict is not resolved by independent sources and does not establish which statement is true |
| Confidence and valuation | Records may carry confidence; inquiry valuation accepts constrained fixture inputs and preserves fixed authority | No independent calibration set, reliability curve, false-positive/negative rate, probability model or accepted threshold |
| Source independence | Multi-input normalization can preserve asserted dependency relationships and leave candidates unresolved | Synthetic 20-candidate QA only; actual source independence is not established |
| Semantic/entity distinction | M1 uses explicit rules and source-local spans; discourse/propositional/temporal modules have bounded suites | Similar-language discrimination and unfamiliar-language recognition are limited to rule/fixture scope |
| Authority | M1, CSP, inquiry plan, resource registry and adapter return/check non-authority fields | Regular persisted record lifecycle is not demonstrated end-to-end; no general knowledge admission process is established |

## Risk points where provenance or uncertainty can be lost

1. **Normalization:** whitespace cleanup, root selection and formatting can alter the input string before source spans are created. There is no source map to the original DOM.
2. **Source identity:** capture ID is time/hash based; source registration has a separate deterministic ID scheme but is not wired into the regular capture path. These identities should not be treated as equivalent without a contract and tests.
3. **Path split:** normal observations and M1 findings have distinct schemas. A module’s QA does not prove a lossless handoff between them.
4. **Scope/generation:** source isolation and generation guards are visible in the regular path; M1/CSP validate scope/generation in their own path. No common integrated replay trace covers both.
5. **Candidate-to-valuation:** inquiry planning produces questions; valuation is a separate module and not connected. No candidate can be described as Core-approved because a plan or valuation fixture passes.
6. **Storage:** normal pipeline persists many arrays. Browser persistence, stale-write behavior and exact rendering were not executed in this assessment. The demo path is intentionally ephemeral and must not be described as persistent capability.
7. **External resources:** the registry validates descriptors; method/resource eligibility does not establish that output from an external agent was received, independently checked or admitted.

## QA coverage and blind spots

For this assessment, selected existing suites passed under Node v25.9.0: demo bundle 22 checks, M1 351, CSP 180, inquiry plan 48, inquiry valuation 262, canonical adapter 19, multi-input normalizer 16, static demo bridge 18, Observation Engine static QA pass with no count, resource registry 32, source-set admission 38, ephemeral source selection 30, temporal discourse 20, propositional comprehension 9, discourse comprehension 8, governed reference resolution 6, causal evidence governance 28. Total emitted checks: 1,087; Observation Engine adds one pass with no emitted count. All were in-memory fixtures or static inspection. External calls, network and persistence writes were reported zero by relevant suites.

Blind spots remain: no real extension/browser run; no actual capture-to-background-to-rendered-result trace; no held-out ground truth; no corpus-level accuracy or calibration; no live source independence; no external provider; no cross-modal input; no failure/restart evidence beyond static claims; no C1/C2 production integration or C3-R3 activity. A previous source-local semantic builder VM QA was documented as failing before assertions due a missing Chrome event stub; it was not retried.

## Safe-next-step boundary

The proposed first engineering objective is limited to an integration-verification harness for the existing opt-in, ephemeral route. Its purpose is to establish whether exact capture text, source identity, provenance, generation, evidence quote/spans, unresolved states and fixed-negative authority traverse the existing popup/background/content/demo route without persistent writes. It must not join the standard pipeline, invoke inquiry valuation, call resources or promote records. The detailed single recommendation and acceptance gates are in ICE_CORE_PERCEPTION_FIRST_IMPLEMENTATION_RECOMMENDATION_R1.md.

## Authority

This assessment does not resolve the proposed Core-owned Lens versus independent Lens evaluation conflict, adopt proposed inquiry valuation or evidence-role contracts, authorize production use, change schemas, or establish knowledge admission. No implementation task is authorized by this report.
