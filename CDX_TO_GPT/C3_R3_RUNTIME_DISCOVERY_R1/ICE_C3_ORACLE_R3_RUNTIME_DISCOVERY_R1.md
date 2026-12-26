# C3 R3 Existing Runtime Discovery and Selector Interface Mapping

Task ID: C3-R3-RUNTIME-DISCOVERY-01  
Task mode: READ_ONLY_INVESTIGATION_AND_DOCUMENTATION  
Lifecycle: FOUNDER_AUTHORIZED_DISCOVERY_ONLY  
Inspection time: 2026-12-26 23:50 UTC

## Executive disposition

The local project worktree contains a Representation C-R2 candidate whose source exports retrieveRepresentation and contains source branches for each of the eleven selector names in the C3 retrieval specification. A separate Representation B-R1 source file also contains the same selector set and dispatch. Both are untracked files in the current local worktree, not artifacts established by the current master commit or any available local Git commit. Neither was executed in this task.

For the required evidence-level classification, all eleven selectors are PARTIALLY_SUPPORTED: each has a concrete source branch and a visible request/selection path, while executable behavior, dependency-complete reproduction, and accepted C3 conformance remain unestablished. No selector is classified UNSUPPORTED because a branch is present; none is INDETERMINATE at the source-branch-presence level. These classifications do not mean the selectors passed tests or are accepted.

The current C-R2 candidate is not present in the preserved R3 intermediate source-review archive. That archive contains R3 accounting/formula files, the imported R2 ledger, a proposed D01-D08 decision document, and a manifest. Its NAR runner has its own internal selection model for four selector-shaped cases; it does not import or invoke the C-R2 retrieval runtime. It therefore does not supply execution evidence for any selector.

This discovery corrects one broad statement in the earlier R3 Evidence Plan: a selector-capable candidate source does exist locally. The narrower observation remains accurate: the R3 NAR runner itself does not call a selector-capable runtime. No source, QA, governing specification, archive, repository branch, or production artifact was changed.

## Scope and method

Read-only inspection covered:

- Project checkout D:\Documents\I.C.E.project, on local branch master at HEAD 808ed6d183e4b45f9e94e674a7a8c6023b673718.
- The C-R2 and B-R1 candidate source files and their direct Stage-1 dependency in that worktree.
- C1 runtime source and the proposed C3 retrieval specification.
- The R2 and R3 download workspaces under D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R2 and D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3.
- The R3 intermediate source-review archive at D:\Downloads\ICE_C3_ORACLE_R3_INTERMEDIATE_SOURCE_REVIEW_R1.zip, including its entry list and entry hashes.
- The existing R3 Evidence Plan, R3 NAR runner, its source imports, and its scenario/selection dispatch.

Source identities were computed from file bytes. Git status and available local refs were inspected. The preserved ZIP was read without extracting or changing it. The selector interface assessment is from source inspection only.

No Node command, syntax check, QA, selector invocation, NAR scenario, fixture validator, or runtime was executed. No result or execution evidence was generated.

## Runtime candidates and provenance

### Representation C-R2 candidate

Path: D:\Documents\I.C.E.project\qa\experiments\foundational-intelligence\experiment-local-representation-c-r2.js  
SHA-256: CF6CC38FD5D415F872CCB937B098C11095D6BB39A68615744241D006404F7573  
Size: 64,327 bytes; LF count: 291.  
Checkout context: current local worktree is master at 808ed6d183e4b45f9e94e674a7a8c6023b673718. Git reports this path as untracked; git ls-files does not resolve it and no commit-path history was found in available refs. The checkout HEAD is therefore context, not committed provenance for this file.

The module exports buildRepresentationC, reconstructCanonicalFoundation, and retrieveRepresentation (source line 289). Its direct imports are Node's built-in node:util and ./experiment-local-foundation-r1 (source lines 3-4); the latter exports validateExperimentLocalFoundation and is also untracked in this checkout. A retrieval handle is held in a module-local WeakMap populated by buildRepresentationC, so source use requires a handle created by the same loaded module instance. This task did not execute that flow.

The retrieval request source inventory is schemaVersion, handle, operation, selector, and authority (line 216). The source names request and result schemas ice-stage2c-numerical-retrieval-request-r1 and ice-stage2c-numerical-retrieval-result-r1 (lines 210-214). The success path emits a VALID result with classification, records, limitations, and fixed-negative authority through emitRetrievalResult (lines 229-246); rejection source returns a REJECTED envelope (line 214).

The source contains two declarations named retrieveRepresentation (lines 221 and 248), and module.exports names that binding at line 289. Both visible bodies contain the eleven-operation set/dispatch. This duplicate declaration is recorded as a source-maintenance and executable-verification qualification; this task did not resolve it by loading or executing the module.

### Representation B-R1 alternate candidate

Path: D:\Documents\I.C.E.project\qa\experiments\foundational-intelligence\experiment-local-representation-b-r1.js  
SHA-256: FF41BB308A2E0F4DCAF35E4F33709E1CDE2156976841786061C45AC5B3BFEF1C  
Size: 35,352 bytes; LF count: 421.  
This file is also untracked in the same checkout. Its source has an eleven-name retrieval operation set at line 79 and selector mapping/dispatch later in the file. It is an alternate conventional representation source, not proof of C-R2 behavior or R3 accounting conformance. It directly depends on the local Stage-1 validator source. It was not executed.

### C1 runtime predecessor

Path: D:\Documents\I.C.E.project\qa\experiments\foundational-intelligence\experiment-local-representation-c-r1.js  
SHA-256: 3430A467743E7680143CB14977F48650AE3C64248A4DE803318137516A4F5D98  
Size: 42,404 bytes; LF count: 210.  
Its export inventory at line 210 contains buildRepresentationC and reconstructCanonicalFoundation; it does not export retrieveRepresentation. This is only a source-level predecessor comparison.

## Eleven-selector implementation matrix

The contract request shapes and intended result summaries below are taken from the proposed C3 specification §2. The implementation references are in the local C-R2 candidate. Every row is PARTIALLY_SUPPORTED under this task's evidence-level rule: a source implementation branch exists, but no selector execution or accepted C3 conformance is established. All successful branches converge on retrieval result emission; the evidence gap for every row is an unexecuted public-interface witness, including match, valid nonmatch, output correspondence, and relevant rejection/boundary cases.

| Selector identity | Existing source implementation and interface | Dependencies and source behavior | Disposition and evidence gap |
|---|---|---|---|
| BY_LOGICAL_REFERENCE | retrieveRepresentation; selector {kind: LOGICAL_REFERENCE, reference}; C-R2 lines 259-264, 271-284 | Validates the reference then compares full logical references while visiting directory entries; matching owner indexes are admitted and decoded for output. | PARTIALLY_SUPPORTED; exact-match and valid-nonmatch execution and rejection envelope not demonstrated. |
| BY_RUNTIME_REFERENCE | Selector {kind: RUNTIME_REFERENCE, runtimeRef}; lines 265-267 | Checks safe integer range 1..4294967295, subtracts one, checks directory bounds and stored runtime identity, then admits if mapped. | PARTIALLY_SUPPORTED; mapped, valid-unmapped, and boundary/error executions not demonstrated. |
| BY_LEXICAL_FORM | Selector {kind: LEXICAL_FORM, lexicalForm}; lines 268-270 | Checks UTF-16 length 1..4096, visits directory entries, filters lexical type code, decodes lexical dictionary value, and admits exact string matches. | PARTIALLY_SUPPORTED; match/nonmatch, multiple-match order, and UTF-16 boundary execution not demonstrated. |
| SEMANTIC_BY_REFERENCE | Selector {kind: REFERENCE, reference}; lines 259-262, 274-278 | Restricts reference class to SEMANTIC and filters matched rows to semantic type index 1. | PARTIALLY_SUPPORTED; semantic match, valid nonmatch, wrong-class rejection, and complete output not demonstrated. |
| EVIDENCE_BY_REFERENCE | Selector {kind: REFERENCE, reference}; lines 259-262, 274-278 | Restricts reference class to EVIDENCE and filters matched rows to evidence type index 3. | PARTIALLY_SUPPORTED; evidence/source/version/classification/span output correspondence and rejection behavior not demonstrated. |
| PROVENANCE_BY_REFERENCE | Selector {kind: REFERENCE, reference}; lines 259-262, 278 | Compares the reference across directory entries; selected owners flow to full record decoding and result emission, not a provenance-only projection. | PARTIALLY_SUPPORTED; full-owner output correspondence and match/nonmatch execution not demonstrated. |
| REVISION_BY_REFERENCE | Selector {kind: REFERENCE, reference}; lines 259-262, 274-278 | Restricts reference class to REVISION and matched rows to revision type index 4. | PARTIALLY_SUPPORTED; prior-reference order, provenance/limitations, and boundary behavior not demonstrated. |
| OUTGOING_RELATIONSHIPS | Selector {kind: ENDPOINT, reference}; lines 259-262, 274-280 | Visits relationship type index 2 and compares its subject reference with the requested endpoint. | PARTIALLY_SUPPORTED; subject match/nonmatch, object-side inapplicability, and output order not demonstrated. |
| INCOMING_RELATIONSHIPS | Selector {kind: ENDPOINT, reference}; lines 259-262, 274-280 | Visits relationship type index 2 and compares its object reference with the requested endpoint. | PARTIALLY_SUPPORTED; object match/nonmatch and subject-side inapplicability not demonstrated. |
| INCIDENT_RELATIONSHIPS | Selector {kind: ENDPOINT, reference}; lines 259-262, 274-281 | Visits relationship rows and compares subject or object reference; source uses one admission after the OR expression, so a relationship matching both sides is admitted once by this branch. | PARTIALLY_SUPPORTED; same-endpoint and distinct-endpoint cases, one-result behavior, and output order not demonstrated. |
| UNKNOWN_BY_TARGET | Selector {kind: UNKNOWN_TARGET, target}; lines 259-262, 272-282 | Restricts target reference class to LEXICAL, SEMANTIC, RELATIONSHIP, or EVIDENCE; compares the target runtime reference on UNKNOWN type index 5 and admits matches. | PARTIALLY_SUPPORTED; all accepted target classes, nonmatch, UNKNOWN-state output, and rejection behavior not demonstrated. |

The retrieval output source returns records in the order of the admitted directory indexes. No ordering claim is made beyond the source loop and result construction; deterministic output equivalence was not executed.

## R3 NAR runner versus runtime interface

The R3 workspace runner D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-nar-operation-ledger-r2.js imports the R3 canonical layout enumerator, an R2 ledger, request/lookup formula helpers, decode/output formula helpers, and a structural fixture. It does not import experiment-local-representation-c-r2.js and has no retrieveRepresentation call.

Its internal scenario mapping at lines 359-370 uses four selector operation names across NAR-01 through NAR-08: BY_RUNTIME_REFERENCE, BY_LEXICAL_FORM, OUTGOING_RELATIONSHIPS, and UNKNOWN_BY_TARGET. Its internal select function begins at line 230 and contains accounting/model logic. This is not a direct call to the candidate public runtime and is not selector execution evidence. The other seven selector names are not exercised by those NAR scenario definitions.

The preserved source archive D:\Downloads\ICE_C3_ORACLE_R3_INTERMEDIATE_SOURCE_REVIEW_R1.zip has SHA-256 5274AEB65A266505F6579F5DE7D3A7D390A9F0DC99CA44CFB16807EE3093D6A9 and 14,261 bytes. Its seven entries are the two R3 alignment files, two R3 NAR files, c3-oracle-ledger-r2.js, the D01-D08 decision candidate, and manifest.json. Its c3-oracle-ledger-r2.js member is byte-identical to the R3-imported candidate identified below. It does not include the C-R2 runtime, B-R1 runtime, or Stage-1 runtime dependency.

## R2 ledger identities preserved independently

| Identity | Exact path | SHA-256 | Bytes / LF | Finding |
|---|---|---|---:|---|
| Workspace-root R2 ledger | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R2\c3-oracle-ledger-r2.js | 2A0333BAA6E23F533EA4D31ABBC7936493FFECAD26B907DD72C273339A1A4DDA | 4,389 / 11 | Distinct workspace-root file; not replaced or selected. |
| R3-imported R2 ledger | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-ledger-r2.js | 14007C871DF76353267F764D39A54C0F9127BCD3C685071D36E69B971A3CD94E | 7,404 / 202 | Distinct R3-workspace file and matching intermediate-archive member; not replaced or selected. |

These identities remain distinct. No adoption or authority decision is made.

## Source identity register

All hashes below were computed from the listed current files or, for archive members, directly from the ZIP entry stream. LF counts are byte counts where available; ZIP files are not text.

| Artifact | Absolute path or archive member | SHA-256 | Bytes | LF |
|---|---|---|---:|---:|
| Proposed C3 retrieval specification | D:\Documents\I.C.E.project\qa\contextual-comprehension\ICE_CORE_EXPERIMENT_LOCAL_INTELLIGENCE_REPRESENTATION_C3_ISOLATED_RETRIEVAL_SPECIFICATION_R1.md | 22107953246F77FEE92F82A5F5ACDF1473C88426B6B79AB871FC9E7801D5FC7C | 19,649 | 137 |
| C-R2 candidate runtime | D:\Documents\I.C.E.project\qa\experiments\foundational-intelligence\experiment-local-representation-c-r2.js | CF6CC38FD5D415F872CCB937B098C11095D6BB39A68615744241D006404F7573 | 64,327 | 291 |
| C1 predecessor runtime | D:\Documents\I.C.E.project\qa\experiments\foundational-intelligence\experiment-local-representation-c-r1.js | 3430A467743E7680143CB14977F48650AE3C64248A4DE803318137516A4F5D98 | 42,404 | 210 |
| B-R1 alternate candidate | D:\Documents\I.C.E.project\qa\experiments\foundational-intelligence\experiment-local-representation-b-r1.js | FF41BB308A2E0F4DCAF35E4F33709E1CDE2156976841786061C45AC5B3BFEF1C | 35,352 | 421 |
| C-R2 direct Stage-1 dependency | D:\Documents\I.C.E.project\qa\experiments\foundational-intelligence\experiment-local-foundation-r1.js | C21AB91D71448F52100AE1B5688E17ED3FC58391312A34B069C8B14FCB510E8E | 31,319 | 238 |
| R3 NAR accounting runner | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-nar-operation-ledger-r2.js | E6E90E0306154FE89DDC4DF679433C03ED41C221BBD25373732806EF9147C28B | 29,338 | 526 |
| R3 layout enumerator dependency | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-canonical-layout-r2.js | CB1617A67ECEAA06926AD3D278981DF30A4D2E20D166F12DDD92F2D4CE16D48D | 27,174 | 572 |
| R3 imported R2 ledger dependency | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-ledger-r2.js | 14007C871DF76353267F764D39A54C0F9127BCD3C685071D36E69B971A3CD94E | 7,404 | 202 |
| Workspace-root R2 ledger | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R2\c3-oracle-ledger-r2.js | 2A0333BAA6E23F533EA4D31ABBC7936493FFECAD26B907DD72C273339A1A4DDA | 4,389 | 11 |
| R3 lookup formula helper | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-formulas-r2-request-lookup.js | 993C05686ECB548A923DC7EE9559728964FB64198E0175CFC059FCFD26DB86DB | 8,185 | 139 |
| R3 decode/output formula helper | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-formulas-r2-decode-output.js | 9A58FF3645A5EDF4504D80D6A8126E181985815B07592DC6EEB716ACC6611B54 | 4,462 | 74 |
| R3 structural fixture dependency | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\experiment-local-foundation-structural-r1.js | 8D2A9EAB817C62C40E48969DB9DA29C5A5B0511C2C1C44A0C2A4A3FA4039DB21 | 4,082 | 26 |
| R3 NAR R3 runner | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-nar-operation-ledger-r3.js | 12DECB000777E374B0C9310B4405D1728A08D2095CE8CEC98D7BEED44BDDC6D6 | 2,175 | 7 |
| R3 NAR R3 QA source | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-nar-operation-ledger-r3-qa.js | 5C799B545895AC5C721B5F6FC9F0A4FA5FB26C620453CAE011469FAC3D76F3E4 | 640 | 1 |
| R3 alignment helper | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-normative-alignment-r3.js | 2BF2E65F34CCE15D0615EA2CA09D22AFF1D60AD8147F0813625AC85EBD0A90A9 | 695 | 5 |
| R3 alignment QA source | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\c3-oracle-normative-alignment-r3-qa.js | FBCD8E2EBEE04D0F99584BA8313B771E8D45BF3E40C2C404C96FE7FB93E4AD03 | 846 | 1 |
| R3 workspace manifest | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\manifest.json | F52ACAADDB7912628F043DC5A54C6BACDCB6E86A4C9DB2FCC1F503E538349589 | 850 | 27 |
| Existing R3 Evidence Plan | D:\Downloads\ICE_C3_ORACLE_R3_EVIDENCE_PLAN_PREPARATION_R1\ICE_C3_ORACLE_R3_EVIDENCE_PLAN_PREPARATION_R1.md | 21E8D775DB2D1B84A332861B73BC5D6FE7BD66A3709EE5CACDFE5A01B07E6BA4 | 25,241 | 167 |
| R3 D01-D08 decision candidate | D:\Downloads\ICE_C3_OPERATION_LEDGER_ORACLE_R3\GPT_FOUNDER_APPROVED_ALIGNMENT_CANDIDATE_R1\ICE_CORE_REPRESENTATION_C3_NORMATIVE_ACCOUNTING_DECISION_CANDIDATE_R3.md | 0C2FA835947880A078155C9EA5EA43F4F967085D18A1492C275DFF65B80C0CB9 | 19,021 | 90 |
| Preserved R3 intermediate archive | D:\Downloads\ICE_C3_ORACLE_R3_INTERMEDIATE_SOURCE_REVIEW_R1.zip | 5274AEB65A266505F6579F5DE7D3A7D390A9F0DC99CA44CFB16807EE3093D6A9 | 14,261 | N/A |

The intermediate archive's seven entry names and byte identities were read directly from the ZIP: c3-oracle-normative-alignment-r3.js (2BF2E65F34CCE15D0615EA2CA09D22AFF1D60AD8147F0813625AC85EBD0A90A9, 695 bytes); c3-oracle-normative-alignment-r3-qa.js (FBCD8E2EBEE04D0F99584BA8313B771E8D45BF3E40C2C404C96FE7FB93E4AD03, 846 bytes); c3-oracle-nar-operation-ledger-r3.js (12DECB000777E374B0C9310B4405D1728A08D2095CE8CEC98D7BEED44BDDC6D6, 2,175 bytes); c3-oracle-nar-operation-ledger-r3-qa.js (5C799B545895AC5C721B5F6FC9F0A4FA5FB26C620453CAE011469FAC3D76F3E4, 640 bytes); c3-oracle-ledger-r2.js (14007C871DF76353267F764D39A54C0F9127BCD3C685071D36E69B971A3CD94E, 7,404 bytes); ICE_CORE_REPRESENTATION_C3_NORMATIVE_ACCOUNTING_DECISION_CANDIDATE_R3.md (0C2FA835947880A078155C9EA5EA43F4F967085D18A1492C275DFF65B80C0CB9, 19,021 bytes); and manifest.json (06F35FA12AEAFF91FDA43BC10F6B7D7CFE9DCC8135BB1663DC785CA1433FCD15, 1,456 bytes). The separate workspace manifest at the candidate directory path is F52ACAADDB7912628F043DC5A54C6BACDCB6E86A4C9DB2FCC1F503E538349589 (850 bytes); these are distinct artifacts. The archive does not contain the C-R2 runtime, B-R1 runtime, or direct Stage-1 dependency.

## Findings and evidence limitations

1. Existing C-R2 source has a retrieval export and all eleven operation branches. The source file is local and untracked, so it is not currently an immutable commit-addressed review artifact in the project repository.
2. The Stage-1 validator dependency is also untracked and must accompany any future isolated execution package. Node version and execution environment were not established because no runtime was run.
3. C-R2 source contains duplicate retrieveRepresentation declarations at lines 221 and 248. Both include selector dispatch, but no syntax/load or execution verification was authorized here.
4. The available R3 NAR runner is an accounting/model runner, not a bridge to C-R2. It models four selector names, omits seven, and does not call the runtime.
5. The C3 retrieval specification and D01-D08 decision candidate remain proposed/non-operational. The discovery does not adopt D01-D08, NAR values, either R2 ledger, C3, or R3.
6. The prior Evidence Plan's general claim that a selector-capable runtime is absent is superseded by this local source discovery. Its narrower conclusion about the R3 runner and lack of executed selector evidence remains valid.

## Recommended next decision gate

Do not authorize a new selector implementation: a candidate source already exists. The next bounded decision should be GPT's read-only review of the exact C-R2 source and dependency identities, followed—only if separately authorized—by an isolated, identity-pinned execution plan that covers all eleven selector families, valid nonmatches, malformed references, UTF-16 and ordering boundaries, detached-output correspondence, and atomic rejection. Any source correction or publication of the untracked runtime should require its own explicit authorization. This recommendation does not select a runtime as authoritative.

## Preserved boundaries

- C-R2, B-R1, C1, Stage-1, ledger, formula, fixture, specification, archive, and branch contents were not modified by this task.
- No runtime, selector, NAR scenario, QA suite, or syntax check was executed.
- No implementation, accounting, or verification result is inferred from source presence alone.
- D01-D08 remains proposed and non-operational; C3/R3 acceptance and production promotion remain unestablished.