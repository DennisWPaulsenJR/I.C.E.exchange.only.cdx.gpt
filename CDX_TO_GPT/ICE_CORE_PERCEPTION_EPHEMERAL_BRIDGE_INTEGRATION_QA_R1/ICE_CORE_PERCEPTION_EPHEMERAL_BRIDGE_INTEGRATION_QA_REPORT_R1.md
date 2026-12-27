# I.C.E. Core Perception Ephemeral Bridge Integration QA — Report R1

**Task:** ICE-CORE-PERCEPTION-EPHEMERAL-BRIDGE-INTEGRATION-QA-01  
**Disposition:** QA implementation only. GPT review is the next acceptance gate.  
**Repository:** D:\Documents\I.C.E.project, branch master.

## Route exercised

The integration QA loads and executes the existing background.js source, actual content.js ephemeral message listener and capture implementation, and generated contextual-pipeline-demo-bundle.js inside isolated Node VM contexts. Chrome tab, storage, scripting and runtime APIs and the DOM are deterministic synthetic stubs. The background’s actual demo run message handler is called with the existing popup sender URL and request shape. The script injected by chrome.scripting.executeScript is executed against a synthetic page document.

This verifies the content ephemeral capture boundary through the existing background handler into M1, contextual situation assembly (CSP), and inquiry planning. It does not launch or control a real browser. popup.js UI activation itself (checkbox/button, lifecycle events and actual extension message transport) remains NOT EXERCISED; the pre-existing browser-readiness QA provides static wiring checks.

## Assertions and outcomes

The new QA passes 99 checks per execution, twice. It verifies:

- Popup sender authorization and closed request fields; unauthorized or extra-field requests stop before tab capture.
- Invalid tab ID, inactive tab, unsupported file URL, sensitive-page signals, private-message marker, oversized input, capture failure, navigation, active-tab loss, generation change, and in-flight cancellation.
- Capture ID, URL, title, captured text length, adapter identity and capture timestamp pass through the content handler and remain represented in M1 provenance/source identity.
- M1, CSP and inquiry planning carry the same derived source scope and generation. M1 sees the exact captured text.
- Each emitted M1 evidence span has valid offsets and its quote equals the corresponding captured-text slice. Offsets are against the normalized capture string returned by the content capture implementation; the capture does not expose a reversible map to original DOM nodes.
- M1 uncertainty, CSP unresolved comparisons and explicit inquiry unknowns remain visible. Candidate questions remain non-authoritative.
- Persistent storage writes/removals, external provider calls, consequential method execution, and entry into the normal full-analysis pipeline are blocked or observed at zero. The demo registry methods remain restricted and ineligible.

The exact individual test cases and assertions are in the QA source artifact.

## Regression execution

Environment: Node v25.9.0, Windows x64. All commands exited 0.

| Command | Outcome |
|---|---|
| node --check qa/contextual-pipeline-demo-integration-qa.js | PASS |
| node qa/contextual-pipeline-demo-integration-qa.js | PASS, 99 checks |
| node qa/contextual-pipeline-demo-integration-qa.js | PASS, 99 checks |
| node qa/contextual-pipeline-demo-qa.js | PASS, 22 checks; browserVerification NOT_RUN |
| node qa/contextual-pipeline-demo-browser-qa.js | PASS, 18 static checks; browserVerification NOT_RUN |
| node qa/contextual-perception-qa.js | PASS, 351 checks |
| node qa/contextual-situation-assembler-qa.js | PASS, 180 checks |
| node qa/inquiry-plan-qa.js | PASS, 48 checks |
| node qa/inquiry-valuation-qa.js | PASS, 262 assertions |
| node qa/canonical-observation-adapter-qa.js | PASS, 19 named checks |
| node qa/multi-input-source-normalizer-qa.js | PASS, 16 named checks; 20 synthetic candidates unresolved |
| node qa/temporal-discourse-r34-qa.js | PASS, 20 checks |
| node qa/propositional-comprehension-r32-qa.js | PASS, 9 checks |
| node qa/discourse-comprehension-r33-qa.js | PASS, 8 checks |
| node qa/governed-reference-resolution-r31-qa.js | PASS, 6 checks |
| node qa/causal-evidence-governance-r39-qa.js | PASS, 28 checks |
| node qa/observation-engine-qa.js | PASS; no count emitted |
| node qa/resource-method-registry-qa.js | PASS, 32 checks; retrievals and method executions 0 |
| node qa/source-set-admission-qa.js | PASS, 38 checks |
| node qa/source-set-ephemeral-selection-registry-qa.js | PASS, 30 checks; storage writes 0 |

The 17 existing-suite runs emitted 1,087 checks; Observation Engine QA passed without an emitted count. Including both new integration runs, the total emitted count is 1,285. Counts combine fixture/module/static checks and bridge checks; they are not claims of browser-integrated production assertions.

During QA authoring, initial runs exposed harness-only issues: the VM initially lacked URL, the expected adapter label did not match the content script’s plain-text fallback, and the first synthetic text did not produce a CSP unresolved comparison. Those were corrected in the new QA source. No existing runtime or test file was changed. Final syntax and QA gates pass.

## Repository preservation

Before this task: HEAD 808ed6d183e4b45f9e94e674a7a8c6023b673718, branch master, 12 modified tracked paths and 185 untracked status entries (197 total). After the sole authorized QA addition: same HEAD and branch, 12 modified tracked paths and 186 untracked entries (198 total). The only newly created repository path is qa/contextual-pipeline-demo-integration-qa.js. No existing worktree item was intentionally edited, staged, committed, or pushed.

## Limitations and authority

- Real Chrome popup activation, actual extension transport, browser permissions, navigation races in a running browser, popup disposal delivery and service-worker restart were not exercised.
- Chrome APIs and page DOM are stubs; no real page or external website was accessed.
- No source-to-original-DOM offset mapping exists; span checks use the content script’s normalized capture string.
- This is QA coverage of existing behavior only. Runtime integration, operational authority and production readiness are not established.
- The earlier source-local semantic builder QA was reported as blocked before assertions because its VM stub lacked chrome.tabs.onUpdated. It was not part of this demo-bridge regression gate and was not retried.
- No C3-R3 artifact was modified or executed.

**Next gate:** independent GPT review of the new QA and evidence.
