# Scope Intelligence and Comprehension Boundary Analysis R1

**Lifecycle:** Proposed, non-operational analysis for GPT review. **Not an adopted runtime schema.**

## Scope dimensions must remain independent

| Dimension | What it bounds | Evidence/representation rule | Failure handling |
|---|---|---|---|
| Subject | Entity, person, object, concept or group discussed. | Keep candidate identity, expression, class and identity status separate. | Namesake or unresolved referent stays ambiguous; similarity is not identity. |
| Context | Surrounding phrase, sentence, paragraph, section and conditions needed for reading. | Link selected context and boundary policy to the exact source. | Missing required context produces incomplete/unknown, not a forced sense. |
| Source | Origin, artifact, version, acquisition route, provenance and scope. | Preserve capture/source IDs, edition, evidence spans and direct/derived distinction. | A source's statement is evidence, not authority; normalized offsets need explicit mapping semantics. |
| Temporal | Observation time, applicable interval, order/currentness. | Store observed-at separately from valid-time and temporal relation. | Unknown ordering/currentness remains unknown; capture time does not establish current validity. |
| Spatial | Place/environment associated with a claim or observation. | Store location candidate and source basis separately from coordinates/presence. | Mention is not physical presence or sensor confirmation. |
| Domain | Subject area, language, vocabulary and edition. | Bind candidate senses to declared domain/language/version. | Do not transfer a word sense across domain/language without evidence. |
| Relationship | Supported endpoints, predicate, direction, conditions and context. | Typed relation candidate linked to each source/evidence and scope. | Missing endpoints/direction or contradiction remains partial/conflicting. |
| Claim | Exact proposition or speech act, polarity, modality, actor, target and conditions. | Keep exact words separate from normalized interpretation. | A topic mention is not a proposition; question, command, description and intent differ. |
| Permission | What component/resource may access, inspect or perform and for what purpose. | Record grantor, object, purpose, operations, limits and decision evidence. | Descriptor capability is not permission; unknown permission is not allow. |
| Authority | Who may interpret, value, allocate, accept, place, persist or execute. | Separate authority owner and decision record from evidence, confidence and outputs. | Candidate/Lens/resource cannot grant itself authority or self-promote. |
| Confidence/evidence | Evidence supporting the specific reading, its independence, completeness and conflict. | Preserve evidence set, directness, provenance, assumptions, limitations and per-claim confidence basis. | One score cannot conceal dependency, missing evidence, contradiction or scope. |

## Proposed scope envelope (concept only)

A future envelope could contain independently typed `subjectScope`, `contextScope`, `sourceScope`, `temporalScope`, `spatialScope`, `domainScope`, `relationshipScope`, `claimScope`, `permissionScope`, `authorityScope`, and `evidenceScope`, with stable identifiers, version and lifecycle state. Each dimension should carry its own evidence references, applicability conditions, limits, provenance, and explicit state. Illustrative states might distinguish `PRESENT`, `UNKNOWN`, `MISSING`, `CONFLICTING`, `PARTIAL`, and `UNVERIFIED`; these are not existing adopted vocabulary. A missing Boolean is not false and a missing number is not zero. A summarized score or Lens view may only supplement the underlying dimensions.

## Comprehension boundary states

Keep the following separate: direct observation; normalized/derived representation; candidate interpretation; partially understood; unknown (recognized question without answer); missing (required input absent); conflicting (incompatible supported records); unverified (not reviewed); evidence-supported conclusion within explicit limits; and accepted knowledge after an authorized lifecycle decision. Current components implement only subsets, such as source-local observation candidates, explicit unknowns, rejections and non-authoritative Inquiry Valuation results.

## Failure and conflict handling

- Reject malformed schema, unsafe input, missing required provenance/span, stale generation, invalid scope and unauthorized authority claims under existing module-specific codes.
- Mark partial capture incomplete and do not treat it as a complete source.
- Preserve conflicting records independently until a governed rule reconciles them. Newer, repeated or confident wording alone does not overwrite prior evidence.
- Preserve ambiguous references and candidate senses; abstain or ask a question when evidence does not distinguish them.
- Unsupported intent, causal relation, equivalence, historical sense or cross-source identity remains a candidate/unknown.
- A scope check must identify which dimension is unsupported and the evidence boundary; narrow or reject rather than silently generalize.
- Keep permission, authority, availability, reliability and execution capability distinct.
- Stale source conditions trigger re-review/invalidation under a future accepted rule; original observation is not rewritten.

## Existing evidence and gap

M1/CSP carry bounded source/scope/generation and evidence structures; InquiryPlan preserves selected unknowns; Inquiry Valuation handles a narrow supplied plan and evidence role. The canonical adapter validates source records and authority-negative candidate output but has no production caller in inspected routes. Proposed semantic-reference lifecycle documents are expressly non-operational. Lens validators are structural. No unified validated scope envelope or integrated flow across all eleven dimensions was found.

## CIDR-01

Core Intelligence Directives R1 §2 proposes Core-owned Lens construction. `THREAD_ARCHIVE/LENS_ARCHITECTURE.md` §4 describes independent Lens evaluation with parallel attributable outputs. The directive records CIDR-01 and suggests, but does not adopt, a future reconciliation. A separate governance decision must assign construction/evaluation/admission/placement ownership, preserve evidence immutability and attribution, define lifecycle/scope/rejection/revocation/retention, and set the Core's final authority boundary. This task does not resolve it.

## Validation categories

Test correct and incorrect interpretations; ambiguous and context-missing input; similar wording/different meaning and different wording/similar meaning without assumed equivalence; conflicting sources; namesake/alias/group identity; wrong relation, direction and scope; historical language changes; partial/stale/unavailable evidence; unsupported inference; and correct abstention or clarification. Each fixture needs immutable input identity, expected alternatives, scope, evidence and a specific failure/abstention criterion. A confidently unsupported result must fail. No aggregate mastery score is established.
