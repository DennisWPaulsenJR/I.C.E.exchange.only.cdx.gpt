# Gap and Dependency Analysis — Canonical Observation Handoff R1

**Scope:** Read-only evidence of existing pathways. This is not an implementation plan or authorization.

## 1. Current boundary map

The repository has three distinct source flows:

1. **Normal application flow:** `content.js` captures and persists page text/metadata; `background.js` reads the capture and runs source-local application analysis. This flow does not call the standalone canonical observation adapter, contextual M1/CSP, InquiryPlan, or Inquiry Valuation in the inspected production path.
2. **Ephemeral contextual demo:** the popup makes an explicit opt-in request; background verifies active tab and generation, requests an ephemeral content capture, rechecks lifecycle, and invokes the bundled M1 → CSP → InquiryPlan path. This route is separate and bounded; it does not call canonical observation intake or Inquiry Valuation.
3. **Canonical/intake and valuation modules:** adapter, inquiry planner, inquiry valuation, evidence-role producer/handoff, descriptor registry and Lens compatibility modules exist and have focused QA. Source search found no normal production edge connecting both capture routes into the adapter and complete governed lifecycle.

## 2. Missing handoffs and dependencies

| Gap | Current evidence | Required evidence before claiming closure | Dependency / boundary |
|---|---|---|---|
| G1: normal capture → canonical observation adapter | Normal capture and source-local event observations exist. No non-QA `adaptCanonicalObservations` call found. | A source-to-source call chain with input mapping for each required adapter field, scope-integrity report, active generation, output candidate/rejection handling, and integration QA using the normal capture route. | Mapping must preserve source identity/provenance and distinguish direct source evidence from normalized/derived text. No adapter contract is changed here. |
| G2: observation field correspondence | `background.js:createObservationRecord` emits capture/source metadata, evidence, descriptive `textSpan`, inference and provenance. Adapter validation requires `sourceUri`, generation and a set of nonempty fields. | Explicit accepted mapping and tests that prove exact field ownership, valid URI/capture id, generation, source spans, and correct failure for missing/partial inputs. | Do not fill missing fields by assumption or label normalized offsets as original DOM offsets. |
| G3: reversible evidence spans | Capture normalization and sentence-level evidence strings exist. The inspected observation record says `textSpan: "sentence-level explicit source phrase"` and no original DOM range map. | Tests from exact DOM text nodes through normalization to evidence offsets, including whitespace, repeated phrase, nested nodes, exclusions and mutation/navigation cases. | Stable source snapshot and offset semantics are prerequisites; current text equality alone is not a reversible coordinate mapping. |
| G4: ordinary capture → comprehension and inquiry | M1/CSP/planner calls are in the demo bundle; normal `runFullAnalysisPipeline` follows other builders. | Integration QA proving the intended ordinary caller, request identity, capture provenance, scope/generation propagation, result handling, unknown preservation and failure atomicity. | Demo QA cannot stand in for normal route. Any change requires separate implementation authorization. |
| G5: inquiry plan/evidence → valuation in app flow | Valuator and producer/handoff wrapper have local APIs and QA. No capture-path call edge was located. | End-to-end caller/callee trace, evidence-role binding to original source, independent-source and uncertainty treatment, valuation output and abstention/rejection propagation. | Valuation is non-authoritative; its output is not accepted knowledge. |
| G6: evaluated candidate → governed semantic-reference acceptance | Proposed lifecycle contract distinguishes candidates and accepted references; source-set and governed-selection components are bounded. No complete transition was demonstrated. | Controlling accepted contract, exact allocator/reuse decision owner, lifecycle transitions, validation/rejection/revision records, provenance and dependency preservation, plus public-interface QA. | Proposed non-operational contracts cannot be treated as active authority. Repetition is not acceptance. |
| G7: Lens definition and value placement | Structural Lens definition/reference compatibility modules exist; readiness document says no placement builder located. | Accepted reconciliation for construction/evaluation/admission ownership; placement contract and decision record; implementation call graph; evidence-backed placement QA. | CIDR-01 is unresolved. No inference from function names or application display arrays. |
| G8: real extension behavior | Node integration suite uses synthetic Chrome and DOM; browser-ready suite is static and reports `NOT_RUN`. | Real-browser verification of popup opt-in, active-tab capture, Chrome messaging, navigation, cancellation, popup close, worker restart, stale generation and non-persistence behavior of demo. | Not executed in this task; no browser interaction authorized. |
| G9: failure and stale/partial capture handling across connected route | Demo source includes explicit validation, timeout, cancellation, URL and generation rechecks; normal capture has guards and source isolation. | Executed integration witnesses across each route and verification that incomplete/unavailable/cancelled/stale/conflicting cases remain distinguishable across every handoff. | A branch existing in source is not an observed runtime event. |
| G10: resource/method and external authority | Registry validates descriptors and eligibility. QA reports zero retrieval/method execution/network and no execution authority. | If later needed: separately governed capability/availability/permission contract and QA that proves actual invocation boundary without confusing descriptor metadata with action authority. | This task executed no methods or external calls. |

## 3. CIDR-01

`docs/architecture/ICE_CORE_INTELLIGENCE_DIRECTIVES_R1.md` §2 describes proposed Core-owned Lens construction and explicitly records CIDR-01. `THREAD_ARCHIVE/LENS_ARCHITECTURE.md` §4 states that each Lens performs its own evaluation, with parallel attributable outputs. The directive suggests a future Core-validated LensDefinition while preserving attributable bounded evaluation. The relationship among construction, evaluation, admission, reference ownership and value placement remains unresolved. This report does not select or adopt a resolution.

To close CIDR-01, a separate governance review would need to decide and document at least: construction authority; evaluation execution and attribution; immutable observation/evidence/provenance handling; parallel Lens output identity; Lens-definition versioning; semantic-reference and candidate lifecycle; placement rationale and scope; admission/rejection/revocation; retention/persistence; and the Core's final acceptance/authority boundary. Then public call-path QA must demonstrate those decisions. No such resolution or implementation is created here.

## 4. Evidence classification reminders

- A module plus unit QA establishes only the bounded function tested.
- A test fixture or synthetic Chrome VM does not establish production routing or real Chrome transport.
- A documented architectural stage does not establish runtime behavior.
- Descriptor validation/eligibility does not establish resource availability, method execution, reliability, permission or authority.
- `derived-candidate`, `nonAuthoritative`, or an inquiry valuation does not establish accepted knowledge.
- Application structures named “Lens” do not establish Core-governed Lens construction, placement or admission.
- The absence of a call site is based on source search at the recorded repository HEAD, not a claim about uninspected future code.

## 5. Suggested evidence sequence (not authorized work)

1. Resolve the accepted canonical observation field/span mapping, including the adapter's required scope and generation evidence.
2. Define a caller-level integration boundary and distinguish ordinary capture from demo-only flow.
3. Exercise canonical intake and M1/CSP with the same captured artifact identity, then prove evidence-span correspondence and stale/partial rejection.
4. Connect planning to valuation only under a separate accepted caller contract; retain abstention/UNKNOWN and explicit provenance through the handoff.
5. Reconcile semantic-reference allocation/acceptance authority and candidate lifecycle before any promotion claim.
6. Resolve CIDR-01 before describing any Lens value-placement behavior as governed.
7. Verify real Chrome lifecycle only when separately authorized.

Each step requires separate implementation authority. This handoff closes only the read-only assessment.
