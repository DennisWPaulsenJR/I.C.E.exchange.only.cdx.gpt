# I.C.E. Representation C3 Oracle R3
## Selector-Level Execution Evidence Plan Preparation R1

Task ID: C3-R3-EVIDENCE-PLAN-01  
Mode: READ-ONLY INVESTIGATION AND DOCUMENTATION ONLY  
Lifecycle: PROPOSED_NON_OPERATIONAL  
Disposition: PREPARED FOR GPT REVIEW — NO EXECUTION OR AUTHORITY DECISIONS

## 1. Executive disposition

The C3 specification proposal lists eleven exact selectors in §2. The inspected R3 NAR runner does not dispatch any of them. Its eight NAR labels select accounting demonstration branches in `run(id)` and `nar08()`; they are not C3 operation values, selector objects, or fixture-driven calls to a retrieval runtime. The runner imports the R2 ledger and R3 formula helpers, creates ledger operations directly, and records accounting snapshots. It does not construct or submit a C3 retrieval request.

The R3 NAR QA source contains 11 assertions and the formula QA source contains 13 assertions. Those are source-level assertion counts, not evidence that selectors were executed in this task. No R3 tests or NAR scenarios were run for this plan. No raw per-invocation R3 trace was located in the inspected materials.

A future evidence run needs a selector-capable runtime and fixture path authorized for that run. The reviewed R3 package supplies accounting helpers, a ledger demonstration, a QA-only layout enumerator, and a structural fixture. The layout source does not establish Stage 1 validator acceptance. The plan separates future execution evidence from source inspection and arithmetic examples.

The C3 specification and D01–D08 decision candidate remain `PROPOSED_NON_OPERATIONAL`. D01–D08 and derived NAR-01/02 values are not adopted here. C3 §§5–6 remain unchanged. Both R2 ledger artifacts remain distinct and unselected. The task-supplied imported-candidate hash contains `...D39D54...`, while the file and its R2 manifest verify as `...D39A54...`. This is an identity transcription discrepancy; neither artifact is substituted.

## 2. Scope and method

This is read-only source and evidence-plan work. The exact selector inventory was taken from C3 specification §2. Runner coverage was assessed from source control flow and calls, not scenario labels. No `node` command, syntax check, QA run, NAR scenario, fixture validation, or synthetic calculation was initiated. No result or trace was fabricated. Existing assertion counts are described as source content only; no prior execution claim is upgraded to verified evidence.

All source identities below were recomputed from accessible files. LF counts are counts of line-feed bytes; ZIP line counts are not applicable.

## 3. Source inventory and identities

| ID | Full absolute path | SHA-256 | Bytes | LF | Use / evidence class |
|---|---|---|---:|---:|---|
| S01 | `D:\Documents\I.C.E.project\qa\contextual-comprehension\ICE_CORE_EXPERIMENT_LOCAL_INTELLIGENCE_REPRESENTATION_C3_ISOLATED_RETRIEVAL_SPECIFICATION_R1.md` | `22107953246F77FEE92F82A5F5ACDF1473C88426B6B79AB871FC9E7801D5FC7C` | 19,649 | 137 | C3 proposed selector/result/accounting contract |
| S02 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\ICE_CORE_REPRESENTATION_C3_NORMATIVE_ACCOUNTING_DECISION_CANDIDATE_R3.md` | `0C2FA835947880A078155C9EA5EA43F4F967085D18A1492C275DFF65B80C0CB9` | 19,021 | 90 | Proposed D01–D08 decision candidate |
| S03 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\manifest.json` | `F52ACAADDB7912628F043DC5A54C6BACDCB6E86A4C9DB2FCC1F503E538349589` | 850 | 27 | R3 package/lifecycle manifest |
| S04 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-nar-operation-ledger-r3.js` | `12DECB000777E374B0C9310B4405D1728A08D2095CE8CEC98D7BEED44BDDC6D6` | 2,175 | 7 | R3 NAR accounting runner |
| S05 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-nar-operation-ledger-r3-qa.js` | `5C799B545895AC5C721B5F6FC9F0A4FA5FB26C620453CAE011469FAC3D76F3E4` | 640 | 1 | NAR QA source; 11 assertions by inspection |
| S06 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-normative-alignment-r3.js` | `2BF2E65F34CCE15D0615EA2CA09D22AFF1D60AD8147F0813625AC85EBD0A90A9` | 695 | 5 | QA-only formula primitives |
| S07 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-normative-alignment-r3-qa.js` | `FBCD8E2EBEE04D0F99584BA8313B771E8D45BF3E40C2C404C96FE7FB93E4AD03` | 846 | 1 | Formula QA source; 13 assertions by inspection |
| S08 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-ledger-r2.js` | `14007C871DF76353267F764D39A54C0F9127BCD3C685071D36E69B971A3CD94E` | 7,404 | 202 | Exact R2 dependency imported by S04 |
| S09 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R2\GPT_NAR_OPERATION_LEDGER_CANDIDATE_R2\nar-manifest.json` | `CDD06698492AB328F6453B848038F1789391928393FF81C7DFA005DB49DE84A3` | 8,943 | 276 | R2 candidate manifest binding S08 and QA |
| S10 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R2\GPT_NAR_OPERATION_LEDGER_CANDIDATE_R2\c3-oracle-ledger-r2-qa.js` | `F739524EF3FE2B11030C63519E19789BF5CDBDB14D5C7E0E438B614D72340CAE` | 4,032 | 16 | R2 candidate QA; not executed here |
| S11 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R2\c3-oracle-ledger-r2.js` | `2A0333BAA6E23F533EA4D31ABBC7936493FFECAD26B907DD72C273339A1A4DDA` | 4,389 | 11 | Distinct R2 workspace-root ledger |
| S12 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-canonical-layout-r2.js` | `CB1617A67ECEAA06926AD3D278981DF30A4D2E20D166F12DDD92F2D4CE16D48D` | 27,174 | 572 | QA-only layout enumerator, not Stage 1 validation |
| S13 | `D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\experiment-local-foundation-structural-r1.js` | `8D2A9EAB817C62C40E48969DB9DA29C5A5B0511C2C1C44A0C2A4A3FA4039DB21` | 4,082 | 26 | Structural fixture source |
| S14 | `D:\Documents\I.C.E.project\qa\contextual-comprehension\ICE_CORE_EXPERIMENT_LOCAL_INTELLIGENCE_REPRESENTATION_C_BUILD_AND_RECONSTRUCTION_SPECIFICATION_R1.md` | `444FE5843323F72CF4A82773C398EBED5BD3D37592BAE907E654EC393628FCB2` | 36,636 | 235 | Accepted C1 layout/reconstruction reference |
| S15 | `D:\Documents\I.C.E.project\qa\contextual-comprehension\ICE_CORE_REPRESENTATION_C3_NUMERICAL_ACCOUNTING_POLICY_SUPPLEMENT_R1.md` | `76244A04D40A4EBC31F8DF59CC9AA2B924755B95A6B32B0448BC6216F0D5BA67` | 2,200 | 27 | Proposed accounting interpretation |
| S16 | `D:\Downloads\ICE_C3_NORMATIVE_ACCOUNTING_RESOLUTION_R2\ICE_CORE_REPRESENTATION_C3_NORMATIVE_ACCOUNTING_RESOLUTION_R2.md` | `1A84EF7664C4116AA42641BCBD6699B5E5B5506C5F6FB8E8A0978398BF7CD92A` | 4,455 | 40 | Historical proposed resolution |
| S17 | `D:\Downloads\ICE_C3_ORACLE_R3_NAR_EXECUTION_ADEQUACY_ANALYSIS_R1.md` | `2DC051E35812DBB8F9D60E2CF763B70BAEB821CB25B35BD46119B5C977E3DFC9` | 11,893 | 87 | Prior adequacy analysis |
| S18 | `D:\Downloads\ICE_C3_ORACLE_R3_NORMATIVE_REGISTRY_AND_DEPENDENCY_RECONCILIATION_R1\ICE_C3_ORACLE_R3_NORMATIVE_REGISTRY_AND_DEPENDENCY_RECONCILIATION_R1.md` | `87EA6341A215FAC0A1CD5A3F1BC1C8D0057467BDB19229AE49D235E3164691B2` | 22,099 | 201 | Prior registry/dependency report |
| S19 | `D:\Downloads\ICE_C3_ORACLE_R3_NORMATIVE_REGISTRY_AND_DEPENDENCY_RECONCILIATION_R1\ICE_C3_ORACLE_R3_NORMATIVE_REGISTRY_AND_DEPENDENCY_RECONCILIATION_R1.manifest.json` | `75A20938964A3E271AAE168FD02A0EDE7F36B5A9BF0C5AD410D757084695C5E8` | 7,487 | 171 | Prior report manifest |
| S20 | `D:\Downloads\ICE_C3_ORACLE_R3_AUTHORITY_BASELINE_AND_ACCEPTANCE_DISPOSITION_R1\ICE_C3_ORACLE_R3_AUTHORITY_BASELINE_AND_ACCEPTANCE_DISPOSITION_R1.md` | `F2607A1273FED6495F05CF87963942B49970C407458996828C516434DBD03E31` | 26,789 | 243 | Prior authority report |
| S21 | `D:\Downloads\ICE_C3_ORACLE_R3_AUTHORITY_BASELINE_AND_ACCEPTANCE_DISPOSITION_R1\ICE_C3_ORACLE_R3_AUTHORITY_BASELINE_AND_ACCEPTANCE_DISPOSITION_R1.manifest.json` | `C12E51DB163465B1E3B55A1017FA12AA17FB81376ED53EEFE726216F2FE43380` | 13,715 | 295 | Prior authority report manifest |
| S22 | `D:\Downloads\ICE_C3_ORACLE_R3_INTERMEDIATE_SOURCE_REVIEW_R1.zip` | `5274AEB65A266505F6579F5DE7D3A7D390A9F0DC99CA44CFB16807EE3093D6A9` | 14,261 | N/A | Preserved source-review archive |
## 4. Selector inventory and evidence matrix

C3 specification §2 defines these eleven selectors. They are entries in a proposed, non-operational specification; this matrix does not assert an accepted operational runtime exists. For every row, exact-selector dispatch in the inspected R3 runner is **ABSENT** and independently observed selector execution is **NONE**.

| Selector | Contract inputs and outcome | Future evidence required | Current R3 evidence status |
|---|---|---|---|
| `BY_LOGICAL_REFERENCE` | `{kind:'LOGICAL_REFERENCE',reference}`; exact record or `NO_MATCH`; malformed, foreign, wrong-class, or wrong-manifest reference is `INVALID_REFERENCE`. | Exact six-field logical reference; manifest match; matching, valid-local nonmatch, and permitted invalid-reference rejection. Capture comparisons, admission, owner, detached output, atomic rejection. | Not dispatched; no selector request, reference, scan, or retrieval output. |
| `BY_RUNTIME_REFERENCE` | `{kind:'RUNTIME_REFERENCE',runtimeRef}`; safe integer 1..4294967295; valid but unmapped is `NO_MATCH`. | Mapped, valid-unmapped, and authorized boundary/invalid cases. Capture checked subtraction, bounds, conditional stored confirmation, candidate work, admission only on match, result/output. | NAR labels resemble direct lookup, but no selector object or address subtraction/confirmation executes. |
| `BY_LEXICAL_FORM` | `{kind:'LEXICAL_FORM',lexicalForm}`; exact UTF-16 length 1..4096; all matches in canonical order. | Match, nonmatch, multiple-match ordering, and UTF-16 comparison cases. Capture rows, type decisions, paired lengths, comparisons, admissions, decode/output order, rejected length boundaries. | Absent; no lexical input comparison or row traversal. |
| `SEMANTIC_BY_REFERENCE` | `{kind:'REFERENCE',reference}`; existing semantic reference only. | Existing selection, valid-local nonmatch, invalid reference. Capture row/type path, full identity comparison, admission, selected owner, output, atomic rejection. | Absent; generic candidate event is not semantic dispatch. |
| `EVIDENCE_BY_REFERENCE` | `{kind:'REFERENCE',reference}`; existing evidence reference only. | Evidence selection including exact source/version/classification and UTF-16 spans, nonmatch, invalid reference. Capture decoded owner/text/span correspondence, output, rejection envelope. | Absent; no evidence owner, source, or span selected. |
| `PROVENANCE_BY_REFERENCE` | `{kind:'REFERENCE',reference}`; returns complete canonical owner, not a provenance-only projection. | Match/nonmatch; full owner reconstruction including provenance, limitations and nested order; output equivalence and atomic rejection. | Absent; no owner/provenance output. |
| `REVISION_BY_REFERENCE` | `{kind:'REFERENCE',reference}`; existing revision reference only. | Existing revision, nonmatch and invalid reference; preserve ordered `previousRefs`, provenance and limitations. Capture selected row, pools, canonical output/order. | Absent; no revision row or prior-reference pool. |
| `OUTGOING_RELATIONSHIPS` | `{kind:'ENDPOINT',reference}`; subject endpoint matches. | Subject match/nonmatch; show valid object side is not charged as selected endpoint. Capture subject resolution, six-field comparison, one admission per matching relation, output. | Absent; NAR-04 label supplies no endpoint and resolves no subject. |
| `INCOMING_RELATIONSHIPS` | `{kind:'ENDPOINT',reference}`; object endpoint matches. | Object match/nonmatch with subject-side non-applicability explicit; capture object resolution/comparison, admission, relation/output. | Absent; no object endpoint resolution. |
| `INCIDENT_RELATIONSHIPS` | `{kind:'ENDPOINT',reference}`; either endpoint; one stored relation appears once. | Subject-only, object-only, neither, both match; show ordered comparisons and at most one admission per row when both match. | Absent; no endpoint comparisons/deduplication. |
| `UNKNOWN_BY_TARGET` | `{kind:'UNKNOWN_TARGET',target}`; target only `LEXICAL`, `SEMANTIC`, `RELATIONSHIP`, or `EVIDENCE`; matching stored UNKNOWN is `EXPLICIT_UNKNOWN`, otherwise `NO_MATCH`. | Allowed target classes, match/nonmatch, invalid target/reference; preserve stored UNKNOWN state/identity. Capture target resolution, comparison, admission and complete output. | Absent; NAR-05 label does not inspect a target or UNKNOWN fixture. |

### Selector-level outcome classes

For each selector family, a future run should distinguish valid match, valid nonmatch, malformed request/reference, applicable resource boundary, resource rejection, and selector-specific applicability. Run only cases required by the then-authorized contract. “Not applicable” must be an explicit trace disposition with a reason, not a missing event. Do not record lookup events after a request rejection that prevented lookup.

## 5. Existing runner and evidence limitations

Source inspection of S04 shows `run(id)` always records two request operations (`request-closure`, `runtime-grammar`). It early-returns `NO_MATCH` for labels `NAR-02` and `NAR-07`. Other labels create one generic applicable directory candidate, one admission, optionally one generic selected-owner decode charge (NAR-04/05/06), and one output-container charge. The selected-owner decode inputs are fixed at fields 27, pool 0, UTF-16 17; they are not read from a selector-specific owner fixture. `nar08()` loops over 4,096 generic admission ledger operations and attempts a 4,097th. It does not execute a C3 selector or validate a high-cardinality source through the public runtime path.

`all()` returns eight NAR-labeled results. Exports are `all`, `run`, `nar08`, and `D`. No selector string, selector object, C3 request schema, or retrieval function is in the inspected execution path. Therefore NAR label count is not selector coverage; a classification label is not retrieval evidence; a ledger event marked D01–D08 proves only that a QA-only ledger received that operation label and charge. Source assertions are not executed assertions, and executed ledger assertions are not C3 selector integration outcomes.

S12 is a layout enumerator and S13 a structural fixture; neither establishes Stage 1 validator acceptance. The sources contain 11 NAR and 13 formula assertions, but this task did not execute them and no raw R3 per-invocation traces were found. Importing an R2 file proves dependency content, not authority to replace the distinct workspace-root file as governing baseline.
## 6. Proposed trace and provenance record

Store one immutable record per invocation plus a run manifest. Preserve observed values separately from expected values. Hash raw request/fixture bytes and result/trace files; a scenario label is not an identity.

| Field | Required? | Required content |
|---|---|---|
| Run identity | Mandatory | Unique `runId`, unique `invocationId`, deterministic sequence. |
| Time | Mandatory | Actual UTC start/end and clock source/resolution; never backfill. |
| Environment | Mandatory | Node version, OS/build, architecture, relevant locale, exact command/cwd, exit code, stdout/stderr hashes. |
| Sources | Mandatory | SHA-256/bytes for specification or policy basis, runtime, runner, QA, imported ledger, fixture/validator, and instrumented derivative if any; label candidate versus QA-only. |
| Selector | Mandatory | Exact operation string, selector kind/field names, input digest and fixture reference or safely preserved decoded inputs. |
| Authority/scope | Mandatory | Handle/manifest identity, fixed-negative authority input, lifecycle/policy identity. This documents context; it does not create authority. |
| Input | Mandatory | Fixture id/source hash, validator identity/result, canonical input hash, build-handle provenance when applicable. |
| Actual result | Mandatory | Exact status/classification, record count, rejection code/location, complete output artifact hash, and partial-output disposition. |
| Accounting events | Conditional by operation; mandatory for accounting-bearing NAR calls | Ordered event id; policy reference (mark proposed unless adopted); formula inputs; phase/charge; before/after balances; ceiling; accept/reject; rejection location. Inapplicable events carry explicit `not_applicable` and reason. |
| Storage/resource | Conditional | Temporary positions, result count, modeled bytes, applicable limits and attempted prospective increments. |
| Assertions | Mandatory | Assertion id/location, executed/pass/fail/skip, observed predicate/result and suite exit. Keep source assertion inventory separate from actual executed count. |
| Expected comparison | Conditional | Expected-value source/hash, derivation, independence from candidate counters, comparison result and authority caveat. |
| Integrity | Mandatory | Hash each invocation/result; top-level manifest hashes all members. Any signature/attestation names signer and method. |

Trace capture must be observational: it cannot alter decisions, accounting, precedence, or output. If actual private counters require instrumenting a copy, hash and label the derivative, enumerate exact changes, and compare public results against the unmodified candidate using independently constructed handles. This plan does not authorize a public diagnostic API, mutation hook, or private-state export.

## 7. NAR-01 / NAR-02 evidence requirements

Preserve the historical and previously derived values as separate evidence layers:

| Scenario | Historical C3 §6 illustration | Prior D01–D08-derived proposal | Status here |
|---|---|---|---|
| NAR-01 | Request 197; lookup 18; decode 24; output 11; aggregate 250; 1 temporary position / 4 bytes; 1 result; 7 output entries; 3 UTF-16 units | Request 198; lookup 13; decode 428; output 1,029; aggregate 1,668; modeled detached output 1,933 bytes | Preserved; no new calculation/execution; adoption deferred |
| NAR-02 | Request 197; lookup 8; decode 0; output 7; aggregate 212; no result/temp positions; 6 output entries; 0 UTF-16 units | Request 198; lookup 2; decode 0; output 343; aggregate 543; modeled detached output 642 bytes | Preserved; no new calculation/execution; adoption deferred |

The derived figures are reproduced from the prior authority report and are conditional on D01–D08. They are not accepted constants. Historical §6’s request value 197 versus the prior D02 derivation 198 remains unresolved. This plan changes neither source.

A future independent check should use exact fixture/source identities and itemize incremental request/lookup/decode/output operations under whatever policy is expressly authorized. For NAR-01, demonstrate why the runtime reference maps and which address-confirmation, candidate, admission, decode and output charges apply. For NAR-02, demonstrate a valid unmapped direct address and explicitly show why candidate/admission/decode do not occur. Capture the complete result envelope and field/element/string emission schedule, not one container charge. Keep expected and observed values separate. If D01–D08 remain proposed, mark comparison conditional; do not call it normative conformance.

## 8. R2 dependency and lineage

S04’s relative `require('./c3-oracle-ledger-r2.js')` resolves to S08 in the R3 folder. S08 is SHA-256 `14007C871DF76353267F764D39A54C0F9127BCD3C685071D36E69B971A3CD94E`, 7,404 bytes, and S09 binds that identity. The distinct workspace-root S11 is SHA-256 `2A0333BAA6E23F533EA4D31ABBC7936493FFECAD26B907DD72C273339A1A4DDA`, 4,389 bytes. No artifact is replaced or selected.

The task text states candidate hash `14007C871DF76353267F764D39D54C0F9127BCD3C685071D36E69B971A3CD94E`; that does not match the accessible candidate or manifest, whose substring is `D39A54`. Record this as a directive transcription discrepancy. Before a future hash gate, the controlling directive should state the intended exact value.

Lineage evidence needed: immutable commit/archive provenance linking exact hashes; a contemporaneous authorized record naming predecessor, successor, scope and effective date; and evidence that the R3 import was intended to select that successor. Relative import establishes dependency, not governance. Until such evidence exists, preserve both as distinct candidates.
## 9. Proposed future evidence sequence

This sequence is a plan, not implementation or execution authorization.

1. **Resolve identity and provenance:** correct the task-text hash discrepancy; preserve both R2 hashes; obtain any required provenance without rewriting historical evidence. Keep D01–D08 and NAR values proposed unless separately adopted.
2. **Identify an execution target:** identify an actual selector-capable R3/C3 runtime candidate and exact identity. The current R3 ledger runner is not a dispatcher. If no such runtime exists, a separate implementation authorization and scope are required before selector-level execution evidence can exist.
3. **Validate fixtures:** identify the accepted Stage 1 validator and exact fixtures for all selector families. A separately authorized execution task must establish fixture validity and owner/mapping correspondence; the structural layout enumerator is not a validator substitute.
4. **Freeze coverage:** define only contract-supported positive, nonmatch, invalid, resource-boundary and inapplicable cases for each of the eleven selectors. Separate expected policy outputs from observations.
5. **Execute invocations:** only under express execution authorization, invoke each selector via the actual request interface. Capture individual traces, including authorized rejection-precedence and prospective-resource cases.
6. **Reproduce:** repeat from a fresh isolated extraction, compare raw member identities and actual outputs, and record differences without normalization.
7. **Independent GPT review:** verify identities, selector-by-selector traces, expected/observed accounting, atomicity, output identity and assertion inventory. Keep unresolved policy mismatches as findings.
8. **Separate dispositions:** decide normative adoption, implementation acceptance, evidence closure and production promotion independently. Passing execution evidence makes none of these decisions.

## 10. Acceptance prerequisites for future GPT review

Before claiming complete selector-level evidence, require:

- Verified exact identities for the selected runtime, fixture, validator, runner, QA, dependency and governing source.
- A real selector-capable path invoking each exact operation in S01 §2; NAR labels and ledger-only calls do not count.
- Required match, nonmatch, rejection and applicable boundary evidence for each selector, with applicability explicit.
- One trace per invocation with actual inputs, ordered accounting transitions, actual output/rejection, process exit and hashed artifacts.
- All eleven operations and inapplicable accounting paths explicitly represented; missing events are not inferred as zero.
- Canonical output identity and detached-result/isolation evidence where supported.
- Separate source assertion inventory, executed assertion count and independently verified outcomes.
- Independent expected arithmetic with clear authority status; preserve 197/198 until resolved.
- Reproducibility from a fresh isolated package and complete manifest verification.
- Stage 1 fixture validation using the authorized validator, not layout enumeration alone.
- Explicit retained qualifications, including request-ceiling reachability and NAR-08 preemption where applicable.
- A GPT review disposition separate from Founder normative adoption and any production authorization.

## 11. Unresolved decisions and limitations

- The task-provided R2 candidate hash has `D39D54`; the accessible candidate and manifest have `D39A54`.
- Which R2 ledger, if either, is the governing historical reference remains undecided.
- D01–D08 remain proposed/non-operational; this plan does not adopt them.
- Historical C3 §6 and prior derived NAR-01/02 values remain separate and unadopted.
- Selector dispatch is absent from the inspected R3 runner; no current R3 source proves execution of the eleven selectors.
- No raw invocation traces were found in the inspected materials. No R3 execution was performed for this plan.
- Stage 1 validation of the structural fixture is not established by the layout enumerator alone.
- This task does not resolve C3 §§5–6, accept R3, close evidence, or authorize further execution.
- No production or operational authority is established.

## 12. Final status

`C3_R3_EVIDENCE_PLAN_PREPARATION_COMPLETE_READY_FOR_GPT_REVIEW`

Prepared as a read-only evidence plan only. No source, implementation, runtime, runner, QA, manifest, or normative artifact was modified. No R3 selector test or NAR scenario was executed. The plan does not adopt D01–D08 or NAR values, select an R2 ledger, accept R3, or authorize production use.
